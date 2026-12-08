import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import WebSocket from 'ws';

import { hashToken, runRoomServer } from '../chat/room/server.js';
import { addressesYou, unreadMentions } from '../chat/server/room.js';

const PEOPLE = ['ana', 'ben', 'cy'].map((id) => ({ id, name: id[0].toUpperCase() + id.slice(1), token: `token-${id}-` + 'x'.repeat(30) }));

function setup(root) {
  const membersFile = join(root, 'members.json');
  writeFileSync(membersFile, JSON.stringify(PEOPLE.map(({ id, name, token }) => ({ id, name, tokenSha256: hashToken(token) }))));
  return { membersFile, socketPath: join(root, 'room.sock'), dbPath: join(root, 'room.db') };
}

// A connected member: every message the room sends is kept; `next` waits for one.
function member(cfg, id) {
  const token = PEOPLE.find((p) => p.id === id).token;
  const ws = new WebSocket(`ws+unix://${cfg.socketPath}:/ws`, { headers: { Authorization: `Bearer ${token}` } });
  const inbox = [];
  ws.on('message', (raw) => inbox.push(JSON.parse(raw)));
  const next = async (match, ms = 1500) => {
    const until = Date.now() + ms;
    while (Date.now() < until) {
      const i = inbox.findIndex(match);
      if (i !== -1) return inbox.splice(i, 1)[0];
      await new Promise((r) => setTimeout(r, 10));
    }
    return null;
  };
  const opened = new Promise((resolve, reject) => { ws.once('open', resolve); ws.once('error', reject); });
  return {
    ws,
    inbox,
    next,
    opened,
    post: (text, extra = {}) => ws.send(JSON.stringify({ type: 'post', text, ...extra })),
    read: (upTo) => ws.send(JSON.stringify({ type: 'read', upTo })),
  };
}

async function withRoom(fn) {
  const root = mkdtempSync(join(tmpdir(), 'hire-juno-reads-'));
  const cfg = setup(root);
  const server = await runRoomServer(cfg);
  const open = [];
  const join_ = async (id) => {
    const m = member(cfg, id);
    open.push(m);
    await m.opened;
    m.welcome = await m.next((x) => x.type === 'welcome');
    return m;
  };
  try {
    await fn({ cfg, join: join_ });
  } finally {
    for (const m of open) m.ws.close();
    server.close();
    rmSync(root, { recursive: true, force: true });
  }
}

const isMessage = (m) => m.type === 'message';
// The id the room gave a message with this text, as one member saw it.
const idOf = async (who, text) => (await who.next((m) => m.type === 'message' && m.message.text === text)).message.id;

test('a read is told to the author of the message only, and only as far as their own messages go', async () => {
  await withRoom(async ({ join }) => {
    const [ana, ben, cy] = [await join('ana'), await join('ben'), await join('cy')];
    ana.post('first from ana');
    const a1 = await idOf(ana, 'first from ana');
    ben.post('from ben');
    const b1 = await idOf(ben, 'from ben');
    ana.post('second from ana');
    const a2 = await idOf(ana, 'second from ana');
    await idOf(cy, 'second from ana');
    await new Promise((r) => setTimeout(r, 150)); // the receipts the posts themselves caused
    ana.inbox.splice(0);
    ben.inbox.splice(0);

    // Cy has read up to Ben's message: for Ana that is her first message, for Ben his own.
    cy.read(b1);
    const forAna = await ana.next((m) => m.type === 'receipt');
    assert.deepEqual([forAna.reader, forAna.upTo], [{ id: 'cy', name: 'Cy' }, a1]);
    const forBen = await ben.next((m) => m.type === 'receipt');
    assert.equal(forBen.upTo, b1);
    const own = await cy.next((m) => m.type === 'cursor');
    assert.equal(own.upTo, b1);
    assert.equal(ana.inbox.filter((m) => m.type === 'cursor').length, 0, 'the author is not told the reader\'s cursor');

    // Further: both of Ana's messages.
    cy.read(a2);
    assert.equal((await ana.next((m) => m.type === 'receipt')).upTo, a2);
  });
});

test('the cursor never moves backwards and not past the newest message', async () => {
  await withRoom(async ({ join }) => {
    const [ana, ben] = [await join('ana'), await join('ben')];
    ana.post('one');
    const one = await idOf(ana, 'one');
    ana.post('two');
    const two = await idOf(ana, 'two');
    ben.read(two);
    assert.equal((await ben.next((m) => m.type === 'cursor')).upTo, two);
    ben.read(one); // older: nothing changes, nothing is sent
    ben.read(two + 1000); // beyond the newest: clamped, so no change either
    await new Promise((r) => setTimeout(r, 150));
    assert.equal(ben.inbox.filter((m) => m.type === 'cursor').length, 0);
    ben.read(0);
    ben.ws.send(JSON.stringify({ type: 'read', upTo: 'x' }));
    await new Promise((r) => setTimeout(r, 100));
    assert.equal(ben.inbox.filter((m) => m.type === 'cursor').length, 0);
  });
});

test('who has read what survives a reconnect, and the welcome tells each person only their own', async () => {
  await withRoom(async ({ join }) => {
    const [ana, ben] = [await join('ana'), await join('ben')];
    ana.post('hello');
    const hello = await idOf(ana, 'hello');
    ben.read(hello);
    await ben.next((m) => m.type === 'cursor');
    ana.ws.close();
    ben.ws.close();
    const ana2 = await join('ana');
    assert.deepEqual(ana2.welcome.receipts.map((r) => [r.reader.id, r.upTo]), [['ben', hello]]);
    assert.equal(ana2.welcome.readUpTo, hello, 'writing moved Ana\'s own cursor');
    const ben2 = await join('ben');
    assert.equal(ben2.welcome.readUpTo, hello);
    assert.deepEqual(ben2.welcome.receipts, [], 'Ben wrote nothing, so nobody read anything of his');
  });
});

test('writing in the room counts as having read what came before, a colleague\'s post does not', async () => {
  await withRoom(async ({ join }) => {
    const [ana, ben] = [await join('ana'), await join('ben')];
    ana.post('question');
    const q = await idOf(ana, 'question');
    await idOf(ben, 'question');
    ben.post('colleague answer', { agent: { id: 'kim', name: 'Kim' } });
    await idOf(ben, 'colleague answer');
    await new Promise((r) => setTimeout(r, 100));
    assert.equal(ana.inbox.filter((m) => m.type === 'receipt').length, 0, 'a colleague writing through Ben is no sign that Ben read');
    ben.post('my answer');
    const receipt = await ana.next((m) => m.type === 'receipt');
    assert.equal(receipt.reader.id, 'ben');
    assert.equal(receipt.upTo, q);
  });
});

test('clearing the room clears the read marks', async () => {
  await withRoom(async ({ join }) => {
    const [ana, ben] = [await join('ana'), await join('ben')];
    ana.post('x');
    const x = await idOf(ana, 'x');
    ben.read(x);
    await ben.next((m) => m.type === 'cursor');
    ana.ws.send(JSON.stringify({ type: 'clear' }));
    await ana.next((m) => m.type === 'cleared');
    const fresh = await join('ana');
    assert.deepEqual(fresh.welcome.receipts, []);
  });
});

test('addressed to you: @name, a reply to your message, or a quote; unread ones are counted from the read cursor', () => {
  const you = { id: 'ben', name: 'Ben' };
  const msg = (id, text, extra = {}) => ({ id, memberId: 'ana', memberName: 'Ana', agent: null, text, replyTo: null, ...extra });
  assert.equal(addressesYou(msg(1, 'hey @ben look'), you), true);
  assert.equal(addressesYou(msg(2, 'hey @cy look'), you), false);
  assert.equal(addressesYou(msg(3, 'ok', { replyTo: { id: 1, memberId: 'ben', agent: null } }), you), true);
  assert.equal(addressesYou(msg(4, '> **Ben:** quoted\nyes'), you), true);
  const list = [msg(1, '@ben one'), msg(2, 'no one'), msg(3, '@ben two'), { ...msg(4, '@ben mine'), memberId: 'ben' }];
  assert.deepEqual(unreadMentions(list, 0, you), { count: 2, firstId: 1 });
  assert.deepEqual(unreadMentions(list, 1, you), { count: 1, firstId: 3 });
  assert.deepEqual(unreadMentions(list, 3, you), { count: 0, firstId: null });
  assert.deepEqual(unreadMentions([{ ...msg(5, 'for @ben'), memberId: 'ben', agent: { id: 'kim', name: 'Kim' } }], 0, you), { count: 1, firstId: 5 }, 'a colleague of yours addressing you counts');
});

test('a document and its card can be deleted by hand, for everyone, and nothing else goes with it', async () => {
  await withRoom(async ({ join }) => {
    const [ana, ben] = [await join('ana'), await join('ben')];
    ana.post('keep me');
    await idOf(ana, 'keep me');
    ana.ws.send(JSON.stringify({ type: 'artifact', kind: 'transcript', title: 'Call transcript', content: '# Call\nsecret words\n' }));
    const card = await ana.next((m) => m.type === 'message' && m.message.artifact);
    const artifactId = card.message.artifact.id;
    await ben.next((m) => m.type === 'message' && m.message.artifact);

    ben.ws.send(JSON.stringify({ type: 'artifact_delete', id: artifactId }));
    const told = await ana.next((m) => m.type === 'artifact_deleted');
    assert.equal(told.id, artifactId);
    assert.deepEqual(told.messageIds, [card.message.id]);
    assert.ok(await ben.next((m) => m.type === 'artifact_deleted'));

    // Gone from the history and from the store; the other message stays.
    const again = await join('ana');
    assert.deepEqual(again.welcome.messages.map((m) => m.text), ['keep me']);
    ana.ws.send(JSON.stringify({ type: 'get_artifact', id: artifactId, ref: 7 }));
    assert.equal((await ana.next((m) => m.type === 'artifact' && m.ref === 7)).artifact, null);

    // Deleting something that is not there changes nothing.
    ben.ws.send(JSON.stringify({ type: 'artifact_delete', id: 9999 }));
    ben.ws.send(JSON.stringify({ type: 'artifact_delete', id: 'x' }));
    await new Promise((r) => setTimeout(r, 120));
    assert.equal(ana.inbox.filter((m) => m.type === 'artifact_deleted').length, 0);
  });
});
