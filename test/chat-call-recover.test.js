import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createCallController } from '../chat/src/call.js';

const track = (kind) => ({ kind, enabled: true, readyState: 'live', muted: false, stopped: false, stop() { this.stopped = true; this.readyState = 'ended'; } });
const stream = (tracks) => {
  const list = [...tracks];
  return {
    getTracks: () => [...list],
    getVideoTracks: () => list.filter((t) => t.kind === 'video'),
    getAudioTracks: () => list.filter((t) => t.kind === 'audio'),
    addTrack: (t) => list.push(t),
    removeTrack: (t) => list.splice(list.indexOf(t), 1),
  };
};

class FakePeer {
  static all = [];
  constructor() {
    this.connectionState = 'new';
    this.closed = false;
    this.senders = [];
    FakePeer.all.push(this);
  }
  addTrack(t) { const sender = { track: t, replaceTrack: async (n) => { sender.track = n; } }; this.senders.push(sender); return sender; }
  addTransceiver() { return { sender: { replaceTrack: async () => {} }, direction: '' }; }
  async createOffer() { return { type: 'offer', sdp: 'x' }; }
  async setLocalDescription() { this.localDescription = { toJSON: () => ({ type: 'offer', sdp: 'x' }) }; }
  close() { this.closed = true; }
}

async function inCall(microphones) {
  const queue = [...microphones];
  globalThis.RTCPeerConnection = FakePeer;
  globalThis.navigator ??= {};
  Object.defineProperty(globalThis.navigator, 'mediaDevices', {
    configurable: true,
    value: { getUserMedia: async (c) => stream(c.video ? [queue.shift(), track('video')] : [queue.shift()]) },
  });
  const sent = [];
  const call = createCallController({
    sendSignal: (to, data) => sent.push({ to, ...data }),
    fetchIce: async () => ({ you: { id: 'ana' }, iceServers: [] }),
  });
  await call.join();
  return { call, sent };
}

test('a microphone the phone stopped is replaced by a new one, on the call too', async () => {
  const first = track('audio');
  const second = track('audio');
  const { call } = await inCall([first, second]);
  await call.refreshMicrophone();
  assert.deepEqual(call.state().local.getAudioTracks(), [first]); // still live: nothing changes
  first.readyState = 'ended';
  await call.refreshMicrophone();
  assert.deepEqual(call.state().local.getAudioTracks(), [second]);
  assert.equal(first.stopped, true);
});

test('a connection that never comes up is set up again, not left missing', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  FakePeer.all = [];
  const { call, sent } = await inCall([track('audio')]);
  const myKey = `ana:${call.tab}`;
  // A tab with a smaller key: this side offers.
  const other = 'aaaaaaaa';
  assert.ok(myKey > `abe:${other}`, 'test needs abe to sort below ana');
  call.onSignal('abe', { kind: 'join', tab: other });
  await new Promise((r) => setImmediate(r));
  assert.equal(FakePeer.all.length, 1);
  assert.equal(sent.filter((s) => s.kind === 'offer').length, 1);
  t.mock.timers.tick(10500); // never connected
  await new Promise((r) => setImmediate(r));
  assert.equal(FakePeer.all[0].closed, true);
  assert.equal(FakePeer.all.length, 2);
  assert.equal(sent.filter((s) => s.kind === 'offer').length, 2);
});

test('a tab that has to wait for the other side\'s offer asks for a new one', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  FakePeer.all = [];
  const { call, sent } = await inCall([track('audio')]);
  // bob's key is above ours: bob offers. Pretend his offer set a peer up that never connected.
  const other = 'zzzzzzzz';
  call.onSignal('bob', { kind: 'join', tab: other });
  await new Promise((r) => setImmediate(r));
  assert.equal(sent.filter((s) => s.kind === 'offer').length, 0);
  call.onSignal('bob', { kind: 'redo', tab: other });
  await new Promise((r) => setImmediate(r));
  assert.equal(sent.filter((s) => s.kind === 'offer').length, 0); // still waiting for him
});

test('a tab that waits for an offer which never comes asks for one, three times, then stops', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  FakePeer.all = [];
  const { call, sent } = await inCall([track('audio')]);
  const other = 'zzzzzzzz'; // bob's key is above ours: bob offers
  call.onSignal('bob', { kind: 'here', tab: other });
  await new Promise((r) => setImmediate(r));
  assert.equal(FakePeer.all.length, 0);
  for (let i = 1; i <= 3; i++) {
    t.mock.timers.tick(8500);
    assert.equal(sent.filter((s) => s.kind === 'redo').length, i);
  }
  t.mock.timers.tick(8500);
  assert.equal(sent.filter((s) => s.kind === 'redo').length, 3, 'gives up after three');
});

test('a request for a new connection from a tab we have not heard of is answered', async () => {
  FakePeer.all = [];
  const { call, sent } = await inCall([track('audio')]);
  const below = 'aaaaaaaa'; // our key is above: we offer
  call.onSignal('abe', { kind: 'redo', tab: below, toTab: call.tab });
  await new Promise((r) => setImmediate(r));
  assert.equal(sent.filter((s) => s.kind === 'offer').length, 1);
});

test('leaving stops the waiting for offers', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { call, sent } = await inCall([track('audio')]);
  call.onSignal('bob', { kind: 'here', tab: 'zzzzzzzz' });
  await new Promise((r) => setImmediate(r));
  call.leave();
  t.mock.timers.tick(30000);
  assert.equal(sent.filter((s) => s.kind === 'redo').length, 0);
});
