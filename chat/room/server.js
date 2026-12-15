// The team room: one shared conversation for the people of a workforce,
// for a deployment where each person runs their own chat instance on a
// server (see chat/README.md, "Running behind a login proxy"). The
// instances connect here as clients; browsers never do. Each instance
// shows the room as a channel and posts for its own person, or for a
// colleague it ran on that person's behalf.
//
// Who a connection belongs to is decided by a per-person token: the
// members file holds each member's id, display name and the SHA-256 of
// their token, never the token itself. A connection can only ever post
// as its own member, either as the person or as an agent on their behalf.

import { createHash, timingSafeEqual } from 'node:crypto';
import { chmodSync, existsSync, lstatSync, readFileSync, unlinkSync } from 'node:fs';
import { createServer } from 'node:http';
import { connect as netConnect } from 'node:net';

import DatabaseConstructor from 'better-sqlite3';
import { WebSocketServer } from 'ws';

import { excerptOf } from '../server/room.js';

const MAX_TEXT = 20000;
const MAX_ARTIFACT = 1_000_000;
const ARTIFACT_KINDS = new Set(['transcript', 'document']);
const HISTORY = 200;
// Pictures in the room: the same types a chat accepts (server/store.js).
const ATTACHMENT_TYPES = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp']);
const MAX_ATTACHMENTS = 4;
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

// A reaction is one emoji: a short run of pictographs (with their joiners,
// skin tones and variation selectors), no letters, digits or spaces.
export function cleanEmoji(value) {
  if (typeof value !== 'string' || !value || value.length > 16) return null;
  if (!/^[\p{Extended_Pictographic}\p{Emoji_Component}\u200d\ufe0f\u20e3]+$/u.test(value)) return null;
  if (!/\p{Extended_Pictographic}/u.test(value)) return null;
  return value;
}


// Attachments sent with a post: [{ name, mimeType, data (base64) }], only
// pictures, a few at most; null when one of them is not acceptable.
export function cleanAttachments(list) {
  if (list == null) return [];
  if (!Array.isArray(list) || list.length > MAX_ATTACHMENTS) return null;
  const out = [];
  for (const a of list) {
    if (!a || !ATTACHMENT_TYPES.has(a.mimeType) || typeof a.data !== 'string') return null;
    const data = Buffer.from(a.data, 'base64');
    if (!data.length || data.length > MAX_ATTACHMENT_BYTES) return null;
    const name = typeof a.name === 'string' && a.name.trim() ? a.name.trim().slice(0, 200) : 'image';
    out.push({ name, mimeType: a.mimeType, data });
  }
  return out;
}

export function hashToken(token) {
  return createHash('sha256').update(token, 'utf8').digest('hex');
}

// Members file: [{ "id": "...", "name": "...", "tokenSha256": "<hex>" }].
export function readMembers(file) {
  const list = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(list)) throw new Error('members file must be a JSON array');
  return list.map((m) => {
    if (typeof m.id !== 'string' || !m.id || typeof m.tokenSha256 !== 'string' || !/^[0-9a-f]{64}$/.test(m.tokenSha256)) {
      throw new Error('every member needs "id" and a hex "tokenSha256"');
    }
    return { id: m.id, name: typeof m.name === 'string' && m.name ? m.name : m.id, tokenSha256: m.tokenSha256 };
  });
}

export function memberForToken(members, token) {
  if (typeof token !== 'string' || !token) return null;
  const given = Buffer.from(hashToken(token), 'hex');
  for (const m of members) {
    const known = Buffer.from(m.tokenSha256, 'hex');
    if (known.length === given.length && timingSafeEqual(known, given)) return m;
  }
  return null;
}

export function openRoomStore(dbPath) {
  const db = new DatabaseConstructor(dbPath);
  db.exec(`CREATE TABLE IF NOT EXISTS room_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT NOT NULL,
    member_name TEXT NOT NULL,
    agent_id TEXT,
    agent_name TEXT,
    text TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`);
  // An artifact is a document kept in the room (a call transcript, for
  // instance); the conversation only carries a message pointing to it.
  db.exec(`CREATE TABLE IF NOT EXISTS room_artifacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT NOT NULL,
    member_name TEXT NOT NULL,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`);
  for (const column of ['artifact TEXT', 'attachments TEXT', 'reply_to TEXT']) {
    try {
      db.exec(`ALTER TABLE room_messages ADD COLUMN ${column}`);
    } catch (err) {
      if (!/duplicate column/i.test(err.message)) throw err;
    }
  }
  // Pictures posted in the room; a message lists theirs as [{id, name, mimeType}].
  db.exec(`CREATE TABLE IF NOT EXISTS room_attachments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL
  )`);
  const insertAttachment = db.prepare('INSERT INTO room_attachments (name, mime_type, data, created_at) VALUES (?, ?, ?, ?)');
  const attachmentById = db.prepare('SELECT * FROM room_attachments WHERE id = ?');
  const insert = db.prepare(
    'INSERT INTO room_messages (member_id, member_name, agent_id, agent_name, text, created_at, artifact, attachments, reply_to) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  );
  const insertArtifact = db.prepare(
    'INSERT INTO room_artifacts (member_id, member_name, kind, title, content, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const artifactById = db.prepare('SELECT * FROM room_artifacts WHERE id = ?');
  const artifactMessages = db.prepare('SELECT id, artifact FROM room_messages WHERE artifact IS NOT NULL');
  const dropMessage = db.prepare('DELETE FROM room_messages WHERE id = ?');
  const dropAttachment = db.prepare('DELETE FROM room_attachments WHERE id = ?');
  const repliesRows = db.prepare('SELECT id, reply_to FROM room_messages WHERE reply_to IS NOT NULL');
  const setReplyTo = db.prepare('UPDATE room_messages SET reply_to = ? WHERE id = ?');
  const dropArtifact = db.prepare('DELETE FROM room_artifacts WHERE id = ?');
  // Open questions of the team: what someone marked with ❓, until someone
  // marks it as done.
  db.exec(`CREATE TABLE IF NOT EXISTS room_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT NOT NULL,
    member_name TEXT NOT NULL,
    source TEXT,
    text TEXT NOT NULL,
    created_at TEXT NOT NULL,
    done_at TEXT,
    done_by TEXT
  )`);
  const openQuestions = db.prepare('SELECT * FROM room_questions WHERE done_at IS NULL ORDER BY id');
  const insertQuestion = db.prepare('INSERT INTO room_questions (member_id, member_name, source, text, created_at) VALUES (?, ?, ?, ?, ?)');
  const finishQuestion = db.prepare('UPDATE room_questions SET done_at = ?, done_by = ? WHERE id = ? AND done_at IS NULL');
  // Reactions: one emoji per member and message; reacting again with the
  // same one takes it back.
  db.exec(`CREATE TABLE IF NOT EXISTS room_reactions (
    message_id INTEGER NOT NULL,
    member_id TEXT NOT NULL,
    member_name TEXT NOT NULL,
    emoji TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (message_id, member_id)
  )`);
  const reactionRows = db.prepare('SELECT * FROM room_reactions WHERE message_id = ? ORDER BY created_at, rowid');
  const reactionOf = db.prepare('SELECT emoji FROM room_reactions WHERE message_id = ? AND member_id = ?');
  const putReaction = db.prepare(
    'INSERT INTO room_reactions (message_id, member_id, member_name, emoji, created_at) VALUES (?, ?, ?, ?, ?) ' +
      'ON CONFLICT (message_id, member_id) DO UPDATE SET emoji = excluded.emoji, member_name = excluded.member_name, created_at = excluded.created_at'
  );
  const dropReaction = db.prepare('DELETE FROM room_reactions WHERE message_id = ? AND member_id = ?');
  const messageById = db.prepare('SELECT * FROM room_messages WHERE id = ?');
  // How far each member has read: the newest message they have had in view
  // (a cursor, only ever forward). Who read which message is derived from it.
  db.exec(`CREATE TABLE IF NOT EXISTS room_reads (
    member_id TEXT PRIMARY KEY,
    up_to INTEGER NOT NULL,
    at TEXT NOT NULL
  )`);
  const readRow = db.prepare('SELECT up_to FROM room_reads WHERE member_id = ?');
  const allReads = db.prepare('SELECT member_id, up_to, at FROM room_reads');
  const putRead = db.prepare(
    'INSERT INTO room_reads (member_id, up_to, at) VALUES (?, ?, ?) ' +
      'ON CONFLICT (member_id) DO UPDATE SET up_to = excluded.up_to, at = excluded.at WHERE excluded.up_to > room_reads.up_to'
  );
  const newestId = db.prepare('SELECT MAX(id) AS id FROM room_messages');
  const newestOf = db.prepare('SELECT MAX(id) AS id FROM room_messages WHERE member_id = ? AND id <= ?');
  // [{ emoji, members: [{ id, name }] }], in the order each emoji first came.
  const reactionsFor = (messageId) => {
    const groups = [];
    for (const r of reactionRows.all(messageId)) {
      let group = groups.find((g) => g.emoji === r.emoji);
      if (!group) groups.push((group = { emoji: r.emoji, members: [] }));
      group.members.push({ id: r.member_id, name: r.member_name });
    }
    return groups;
  };
  const recent = db.prepare('SELECT * FROM room_messages ORDER BY id DESC LIMIT ?');
  const toMessage = (row) => ({
    id: row.id,
    memberId: row.member_id,
    memberName: row.member_name,
    agent: row.agent_id ? { id: row.agent_id, name: row.agent_name } : null,
    text: row.text,
    createdAt: row.created_at,
    artifact: row.artifact ? JSON.parse(row.artifact) : null,
    attachments: row.attachments ? JSON.parse(row.attachments) : [],
    replyTo: row.reply_to ? JSON.parse(row.reply_to) : null,
    reactions: reactionsFor(row.id),
  });
  // What a reply keeps of the message it answers, taken from the room's own
  // copy: { id, memberId, memberName, agent, excerpt }, or null if unknown.
  const replySnapshot = (id) => {
    const row = Number.isInteger(id) ? messageById.get(id) : null;
    if (!row) return null;
    const attachments = row.attachments ? JSON.parse(row.attachments) : [];
    return {
      id: row.id,
      memberId: row.member_id,
      memberName: row.member_name,
      agent: row.agent_id ? { id: row.agent_id, name: row.agent_name } : null,
      excerpt: excerptOf(row.text) || (attachments.length ? 'Picture' : ''),
    };
  };
  return {
    append({ member, agent, text, artifact = null, attachments = [], replyTo = null }) {
      const createdAt = new Date().toISOString();
      const reply = replySnapshot(replyTo);
      const replyRef = reply ? JSON.stringify(reply) : null;
      const ref = artifact ? JSON.stringify(artifact) : null;
      const stored = attachments.map((a) => ({
        id: Number(insertAttachment.run(a.name, a.mimeType, a.data, createdAt).lastInsertRowid),
        name: a.name,
        mimeType: a.mimeType,
      }));
      const list = stored.length ? JSON.stringify(stored) : null;
      const { lastInsertRowid } = insert.run(member.id, member.name, agent?.id ?? null, agent?.name ?? null, text, createdAt, ref, list, replyRef);
      return toMessage({
        id: Number(lastInsertRowid), member_id: member.id, member_name: member.name,
        agent_id: agent?.id ?? null, agent_name: agent?.name ?? null, text, created_at: createdAt, artifact: ref, attachments: list,
        reply_to: replyRef,
      });
    },
    // Sets, changes or (same emoji again) takes back this member's reaction.
    // Returns the message's reactions afterwards, or null if there is no
    // such message.
    react(messageId, member, emoji) {
      if (!messageById.get(messageId)) return null;
      const current = reactionOf.get(messageId, member.id);
      if (current && current.emoji === emoji) dropReaction.run(messageId, member.id);
      else putReaction.run(messageId, member.id, member.name, emoji, new Date().toISOString());
      return reactionsFor(messageId);
    },
    // This member has read up to message `upTo` (not beyond the newest one,
    // never backwards). Returns { before, after }.
    markRead(memberId, upTo) {
      const before = readRow.get(memberId)?.up_to ?? 0;
      const clamped = Math.min(upTo, newestId.get().id ?? 0);
      if (clamped > before) putRead.run(memberId, clamped, new Date().toISOString());
      return { before, after: Math.max(before, clamped) };
    },
    readUpTo(memberId) {
      return readRow.get(memberId)?.up_to ?? 0;
    },
    // What `authorId` may know about who read their messages: for each other
    // reader, the newest message *of the author's own* that reader has
    // reached (nothing about the reader's progress in other people's
    // messages).
    receiptsFor(authorId, names) {
      const out = [];
      for (const row of allReads.all()) {
        if (row.member_id === authorId || !names.has(row.member_id)) continue;
        const upTo = newestOf.get(authorId, row.up_to).id;
        if (upTo != null) out.push({ reader: { id: row.member_id, name: names.get(row.member_id) }, upTo, at: row.at });
      }
      return out;
    },
    // The newest message of `authorId` among those up to `cursor`, or null.
    ownUpTo(authorId, cursor) {
      return newestOf.get(authorId, cursor).id ?? null;
    },
    // Removes one document and the room message that shows it (its card).
    // Returns the ids of the messages removed, or null if there is no such
    // document.
    deleteArtifact(id) {
      if (!artifactById.get(id)) return null;
      const messageIds = artifactMessages.all().filter((r) => { try { return JSON.parse(r.artifact).id === id; } catch { return false; } }).map((r) => r.id);
      for (const mid of messageIds) {
        dropMessage.run(mid);
        db.prepare('DELETE FROM room_reactions WHERE message_id = ?').run(mid);
      }
      dropArtifact.run(id);
      return messageIds;
    },
    // Removes one message of this member, with its pictures and reactions.
    // Replies keep only that they answered something: the quoted text goes.
    // Returns true, or false if there is no such message, it is somebody
    // else's, or it is the card of a document (those have their own delete).
    deleteMessage(id, memberId) {
      const row = messageById.get(id);
      if (!row || row.member_id !== memberId || row.artifact) return false;
      const attachments = row.attachments ? JSON.parse(row.attachments) : [];
      for (const a of attachments) dropAttachment.run(a.id);
      db.prepare('DELETE FROM room_reactions WHERE message_id = ?').run(id);
      dropMessage.run(id);
      for (const reply of repliesRows.all()) {
        let ref;
        try { ref = JSON.parse(reply.reply_to); } catch { continue; }
        if (ref?.id === id) setReplyTo.run(JSON.stringify({ ...ref, excerpt: '' }), reply.id);
      }
      return true;
    },
    attachment(id) {
      const row = attachmentById.get(id);
      return row ? { id: row.id, name: row.name, mimeType: row.mime_type, data: row.data } : null;
    },
    addArtifact({ member, kind, title, content }) {
      const createdAt = new Date().toISOString();
      const { lastInsertRowid } = insertArtifact.run(member.id, member.name, kind, title, content, createdAt);
      return { id: Number(lastInsertRowid), kind, title };
    },
    questions() {
      return openQuestions.all().map((r) => ({ id: r.id, text: r.text, source: r.source, askedBy: r.member_name, createdAt: r.created_at }));
    },
    addQuestion({ member, text, source }) {
      insertQuestion.run(member.id, member.name, source || null, text, new Date().toISOString());
    },
    finishQuestion(id, member) {
      finishQuestion.run(new Date().toISOString(), member.name, id);
    },
    clear() {
      db.exec('DELETE FROM room_messages; DELETE FROM room_artifacts; DELETE FROM room_attachments; DELETE FROM room_reactions; DELETE FROM room_reads;');
    },
    artifact(id) {
      const row = artifactById.get(id);
      return row
        ? { id: row.id, kind: row.kind, title: row.title, content: row.content, memberId: row.member_id, memberName: row.member_name, createdAt: row.created_at }
        : null;
    },
    recent(limit = HISTORY) {
      return recent.all(limit).reverse().map(toMessage);
    },
    close() {
      db.close();
    },
  };
}

// An agent label sent by an instance: a short id and display name, nothing else.
function cleanAgent(agent) {
  if (!agent) return null;
  const id = typeof agent.id === 'string' ? agent.id.slice(0, 64) : '';
  const name = typeof agent.name === 'string' ? agent.name.slice(0, 80) : '';
  if (!/^[A-Za-z0-9_.-]+$/.test(id) || !name.trim()) return null;
  return { id, name: name.trim() };
}

async function bindSocket(server, socketPath) {
  if (existsSync(socketPath)) {
    if (!lstatSync(socketPath).isSocket()) throw new Error(`${socketPath} exists and is not a socket.`);
    const alive = await new Promise((done) => {
      const probe = netConnect(socketPath);
      probe.once('connect', () => { probe.destroy(); done(true); });
      probe.once('error', () => done(false));
    });
    if (alive) throw new Error(`Another room is already listening on ${socketPath}.`);
    unlinkSync(socketPath);
  }
  await new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(socketPath, () => {
      server.removeAllListeners('error');
      done();
    });
  });
  // Owner and group: the group is the one the chat instances' accounts share.
  chmodSync(socketPath, 0o660);
}

export async function runRoomServer({ socketPath, dbPath, membersFile }) {
  const store = openRoomStore(dbPath);
  const clients = new Set();
  const server = createServer((req, res) => res.writeHead(404).end());
  const wss = new WebSocketServer({ noServer: true });

  const send = (ws, payload) => {
    if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(payload));
  };

  server.on('upgrade', (req, socket, head) => {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    // Re-read on every connection, so adding a member needs no restart.
    let members;
    try {
      members = readMembers(membersFile);
    } catch (err) {
      console.error(`room: cannot read members: ${err.message}`);
      socket.destroy();
      return;
    }
    const member = memberForToken(members, token);
    if (!member || new URL(req.url, 'http://room').pathname !== '/ws') {
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      ws.member = member;
      clients.add(ws);
      ws.on('close', () => clients.delete(ws));
      send(ws, {
        type: 'welcome',
        you: { id: member.id, name: member.name },
        members: members.map(({ id, name }) => ({ id, name })),
        messages: store.recent(),
        questions: store.questions(),
        readUpTo: store.readUpTo(member.id),
        receipts: store.receiptsFor(member.id, new Map(members.map((m) => [m.id, m.name]))),
      });
      // Moves this member's read cursor and tells whom it concerns: their
      // own connections (the cursor), and every other member whose own
      // messages are now read further (a receipt, only about their messages).
      const advance = (upTo) => {
        const { before, after } = store.markRead(member.id, upTo);
        if (after === before) return;
        for (const client of clients) {
          if (client.member.id === member.id) {
            send(client, { type: 'cursor', upTo: after });
            continue;
          }
          const now = store.ownUpTo(client.member.id, after);
          if (now != null && now !== store.ownUpTo(client.member.id, before)) {
            send(client, { type: 'receipt', reader: { id: member.id, name: member.name }, upTo: now, at: new Date().toISOString() });
          }
        }
      };
      ws.on('message', (raw) => {
        let payload;
        try {
          payload = JSON.parse(raw.toString('utf8'));
        } catch {
          return;
        }
        // Call signalling: relayed to the addressed member's connections (or
        // to every other connection for `to: '*'`), stamped with the sender,
        // never stored. The payload is opaque to the room.
        if (payload.type === 'signal') {
          const data = payload.data;
          if (!data || typeof data !== 'object' || JSON.stringify(data).length > 64000) return;
          const to = typeof payload.to === 'string' ? payload.to : null;
          if (!to) return;
          for (const client of clients) {
            if (client === ws) continue;
            if (to !== '*' && client.member?.id !== to) continue;
            send(client, { type: 'signal', from: member.id, data });
          }
          return;
        }
        if (payload.type === 'artifact') {
          const kind = ARTIFACT_KINDS.has(payload.kind) ? payload.kind : null;
          const title = typeof payload.title === 'string' ? payload.title.trim().slice(0, 200) : '';
          const content = typeof payload.content === 'string' ? payload.content : '';
          if (!kind || !title || !content || content.length > MAX_ARTIFACT) {
            send(ws, { type: 'post_failed', ref: payload.ref, message: 'Invalid artifact.' });
            return;
          }
          const artifact = store.addArtifact({ member, kind, title, content });
          const message = store.append({ member, agent: null, text: title, artifact });
          for (const client of clients) send(client, { type: 'message', message });
          return;
        }
        // Clears the whole conversation and its artifacts, for everyone.
        if (payload.type === 'clear') {
          store.clear();
          for (const client of clients) send(client, { type: 'cleared', by: member.id });
          return;
        }
        if (payload.type === 'question_add' || payload.type === 'question_done') {
          if (payload.type === 'question_add') {
            const text = typeof payload.text === 'string' ? payload.text.trim().slice(0, 2000) : '';
            const source = typeof payload.source === 'string' ? payload.source.slice(0, 80) : null;
            if (!text) return;
            store.addQuestion({ member, text, source });
          } else if (Number.isInteger(payload.id)) {
            store.finishQuestion(payload.id, member);
          }
          const questions = store.questions();
          for (const client of clients) send(client, { type: 'questions', questions });
          return;
        }
        // Deletes one document (a call transcript, say) and its card, for
        // everyone. By hand, by any member.
        if (payload.type === 'artifact_delete') {
          const messageIds = Number.isInteger(payload.id) ? store.deleteArtifact(payload.id) : null;
          if (!messageIds) return;
          for (const client of clients) send(client, { type: 'artifact_deleted', id: payload.id, messageIds, by: member.id });
          return;
        }
        // Deletes one of this member's own messages, for everyone.
        if (payload.type === 'message_delete') {
          if (!Number.isInteger(payload.id) || !store.deleteMessage(payload.id, member.id)) return;
          for (const client of clients) send(client, { type: 'message_deleted', id: payload.id, by: member.id });
          return;
        }
        if (payload.type === 'read') {
          if (Number.isInteger(payload.upTo) && payload.upTo > 0) advance(payload.upTo);
          return;
        }
        if (payload.type === 'react') {
          const emoji = cleanEmoji(payload.emoji);
          if (!emoji || !Number.isInteger(payload.messageId)) return;
          const reactions = store.react(payload.messageId, member, emoji);
          if (!reactions) return;
          for (const client of clients) send(client, { type: 'reactions', messageId: payload.messageId, reactions });
          return;
        }
        if (payload.type === 'get_artifact') {
          const artifact = Number.isInteger(payload.id) ? store.artifact(payload.id) : null;
          send(ws, { type: 'artifact', ref: payload.ref, artifact });
          return;
        }
        if (payload.type === 'get_attachment') {
          const found = Number.isInteger(payload.id) ? store.attachment(payload.id) : null;
          const attachment = found ? { ...found, data: found.data.toString('base64') } : null;
          send(ws, { type: 'attachment', ref: payload.ref, attachment });
          return;
        }
        if (payload.type !== 'post') return;
        const text = typeof payload.text === 'string' ? payload.text.trim() : '';
        const attachments = cleanAttachments(payload.attachments);
        if (!attachments) {
          send(ws, { type: 'post_failed', ref: payload.ref, message: 'Only a few pictures (PNG, JPEG, GIF, WebP) up to 10 MB each.' });
          return;
        }
        if ((!text && !attachments.length) || text.length > MAX_TEXT) {
          send(ws, { type: 'post_failed', ref: payload.ref, message: 'Empty or too long.' });
          return;
        }
        const agent = cleanAgent(payload.agent);
        if (payload.agent && !agent) {
          send(ws, { type: 'post_failed', ref: payload.ref, message: 'Invalid agent label.' });
          return;
        }
        // `replyTo`: the id of the room message this one answers.
        const replyTo = Number.isInteger(payload.replyTo) ? payload.replyTo : null;
        const message = store.append({ member, agent, text, attachments, replyTo });
        for (const client of clients) send(client, { type: 'message', message, ref: client === ws ? payload.ref : undefined });
        // Someone who writes has read what came before (not when a colleague
        // posts through their chat).
        if (!agent) advance(message.id);
      });
    });
  });

  await bindSocket(server, socketPath);
  server.on('close', () => {
    store.close();
    try { unlinkSync(socketPath); } catch { /* already gone */ }
  });
  return server;
}
