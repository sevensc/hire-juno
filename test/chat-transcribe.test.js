import assert from 'node:assert/strict';
import { test } from 'node:test';

import { cleanPiece, transcriptArtifact, transcriptMessages } from '../chat/src/transcribe.js';

test('invented closing phrases, bracketed noise and repeats are dropped, real speech stays', () => {
  assert.equal(cleanPiece('Test, test. Das war\'s. Das war\'s. Danke fürs Zuschauen.'), 'Test, test.');
  assert.equal(cleanPiece('[Musik]'), '');
  assert.equal(cleanPiece('Danke fürs Zusehen! und Test iPhone.'), 'und Test iPhone.');
  assert.equal(cleanPiece('Wir treffen uns am Donnerstag. Wir treffen uns am Donnerstag.'), 'Wir treffen uns am Donnerstag.');
  assert.equal(cleanPiece('Das war\'s mit dem ersten Punkt der Tagesordnung, jetzt kommen wir zum Budget.'), 'Das war\'s mit dem ersten Punkt der Tagesordnung, jetzt kommen wir zum Budget.');
});

test('the transcript groups lines by speaker and names the model', () => {
  const at = Date.UTC(2026, 0, 1, 10, 0);
  const [msg] = transcriptMessages({ startedAt: at, endedAt: at + 60000, model: 'whisper-small', lines: [
    { at, speaker: 'Ana', text: 'Hallo.' }, { at: at + 1, speaker: 'Ana', text: 'Wie geht es?' }, { at: at + 2, speaker: 'Ben', text: 'Gut.' },
  ] });
  assert.match(msg, /^\*\*Transcript of the call\*\* \(.+, whisper-small\)/);
  assert.match(msg, /\*\*Ana:\*\* Hallo\. Wie geht es\?\n\n\*\*Ben:\*\* Gut\./);
});

test('the transcript artifact has a title for the card and the text grouped by speaker', () => {
  const at = Date.UTC(2026, 0, 1, 10, 0);
  const { title, content } = transcriptArtifact({ startedAt: at, endedAt: at + 60000, model: 'whisper-small', lines: [
    { at, speaker: 'Ana', text: 'Hallo.' }, { at: at + 1, speaker: 'Ben', text: 'Gut.' },
  ] });
  assert.match(title, /^Call transcript /);
  assert.ok(content.startsWith(`# ${title}`));
  assert.match(content, /Speakers: Ana, Ben/);
  assert.match(content, /\*\*Ana\*\* \(.+\)\nHallo\.\n\n\*\*Ben\*\* \(.+\)\nGut\./);
});

test('a transcript backup is kept in storage and read back, a broken one is ignored', async () => {
  const { saveTranscriptBackup, loadTranscriptBackup, clearTranscriptBackup } = await import('../chat/src/transcribe.js');
  const data = new Map();
  const storage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) };
  assert.equal(loadTranscriptBackup(storage), null);
  const snap = { startedAt: 1, endedAt: 2, model: 'm', lines: [{ at: 1, speaker: 'Ana', text: 'Hallo' }] };
  saveTranscriptBackup(snap, storage);
  assert.deepEqual(loadTranscriptBackup(storage), snap);
  clearTranscriptBackup(storage);
  assert.equal(loadTranscriptBackup(storage), null);
  data.set('callTranscriptBackup', '{broken');
  assert.equal(loadTranscriptBackup(storage), null);
});

test('pausing a transcript stops listening and keeps the lines; resuming listens again; stopping while paused still returns them', async () => {
  const saved = { Worker: globalThis.Worker, AudioContext: globalThis.AudioContext, MediaStream: globalThis.MediaStream, location: globalThis.location };
  const opened = [];
  globalThis.location = { href: 'http://localhost/' };
  globalThis.Worker = class {
    postMessage(msg) { if (msg.type === 'load') queueMicrotask(() => this.onmessage({ data: { type: 'ready', device: 'cpu', model: 'test' } })); }
  };
  globalThis.MediaStream = class { constructor(tracks) { this.tracks = tracks; } };
  globalThis.AudioContext = class {
    constructor() { this.sampleRate = 16000; this.destination = {}; this.closed = false; opened.push(this); }
    createMediaStreamSource() { return { connect() {}, disconnect() {} }; }
    createScriptProcessor() { return { connect() {}, disconnect() {} }; }
    close() { this.closed = true; return Promise.resolve(); }
  };
  try {
    const { createTranscriber } = await import('../chat/src/transcribe.js');
    const changes = [];
    let finishingSeen = false;
    const transcriber = createTranscriber({ onChange: (s) => { changes.push(s.paused); if (s.finishing) finishingSeen = true; } });
    const stream = { getAudioTracks: () => [{}] };
    const people = [{ key: 'a', stream, name: 'Ann' }];

    transcriber.pause(); // nothing running: no effect
    assert.equal(transcriber.state().paused, false);

    await transcriber.start();
    transcriber.sync(people);
    assert.equal(opened.length, 1, 'listening to one track');

    transcriber.pause();
    assert.equal(transcriber.state().running, true);
    assert.equal(transcriber.state().paused, true);
    assert.equal(opened[0].closed, true, 'the track is let go');
    transcriber.sync(people);
    assert.equal(opened.length, 1, 'nothing is picked up while paused');

    transcriber.resume();
    assert.equal(transcriber.state().paused, false);
    transcriber.sync(people);
    assert.equal(opened.length, 2, 'the track is picked up again');

    transcriber.pause();
    const result = await transcriber.stop();
    assert.ok(result && Array.isArray(result.lines), 'stopping while paused returns the transcript');
    assert.equal(transcriber.state().running, false);
    assert.equal(transcriber.state().paused, false, 'a new transcript starts unpaused');
    assert.ok(changes.includes(true));
    assert.equal(finishingSeen, true, 'the page is told while the last pieces are written down');
    assert.equal(transcriber.state().finishing, false, 'and that it is over afterwards');
  } finally {
    for (const [k, v] of Object.entries(saved)) { if (v === undefined) delete globalThis[k]; else globalThis[k] = v; }
  }
});

// Drives a transcriber with a fake worker and fake audio: each loud block of
// samples followed by a quiet one becomes one piece in the queue.
async function transcriberWithFakeWorker({ answerAfterMs, stallMs }) {
  const saved = { Worker: globalThis.Worker, AudioContext: globalThis.AudioContext, MediaStream: globalThis.MediaStream, location: globalThis.location };
  const processors = [];
  globalThis.location = { href: 'http://localhost/' };
  globalThis.Worker = class {
    postMessage(msg) {
      if (msg.type === 'load') queueMicrotask(() => this.onmessage({ data: { type: 'ready', device: 'cpu', model: 'test' } }));
      if (msg.type === 'chunk' && answerAfterMs != null) setTimeout(() => this.onmessage({ data: { type: 'text', id: msg.id, text: `Satz ${msg.id}.`, ms: 1 } }), answerAfterMs);
    }
  };
  globalThis.MediaStream = class { constructor(tracks) { this.tracks = tracks; } };
  globalThis.AudioContext = class {
    constructor() { this.sampleRate = 16000; this.destination = {}; }
    createMediaStreamSource() { return { connect() {}, disconnect() {} }; }
    createScriptProcessor() { const node = { connect() {}, disconnect() {} }; processors.push(node); return node; }
    close() { return Promise.resolve(); }
  };
  const { createTranscriber } = await import('../chat/src/transcribe.js');
  const transcriber = createTranscriber({ stallMs });
  await transcriber.start();
  transcriber.sync([{ key: 'a', stream: { getAudioTracks: () => [{}] }, name: 'Ann' }]);
  const speak = (pieces) => {
    const loud = { inputBuffer: { getChannelData: () => new Float32Array(16000 * 3).fill(0.5) } };
    const quiet = { inputBuffer: { getChannelData: () => new Float32Array(16000 * 1).fill(0) } };
    for (let i = 0; i < pieces; i++) { processors[0].onaudioprocess(loud); processors[0].onaudioprocess(quiet); }
  };
  const restore = () => { for (const [k, v] of Object.entries(saved)) { if (v === undefined) delete globalThis[k]; else globalThis[k] = v; } };
  return { transcriber, speak, restore };
}

test('stopping waits for a long queue as long as pieces keep being written down', async () => {
  const { transcriber, speak, restore } = await transcriberWithFakeWorker({ answerAfterMs: 120, stallMs: 400 });
  try {
    speak(8); // eight pieces, about a second to write down: longer than stallMs in total
    assert.ok(transcriber.state().queued >= 7);
    assert.ok(transcriber.state().backlogSeconds >= 20, 'the waiting speech is counted in seconds');
    const result = await transcriber.stop();
    assert.equal(result.lines.length, 8, 'every piece made it into the transcript');
    assert.equal(result.dropped, 0);
    assert.doesNotMatch(transcriptArtifact(result).content, /could not be recognised/);
  } finally { restore(); }
});

test('stopping gives up when nothing is written down any more, and says what is missing', async () => {
  const { transcriber, speak, restore } = await transcriberWithFakeWorker({ answerAfterMs: null, stallMs: 300 });
  try {
    speak(3);
    const started = Date.now();
    const result = await transcriber.stop();
    assert.ok(Date.now() - started >= 250, 'it did wait');
    assert.equal(result.lines.length, 0);
    assert.equal(result.dropped, 3);
    assert.match(transcriptArtifact(result).content, /3 pieces at the end could not be recognised in time and are missing\./);
  } finally { restore(); }
});
