import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createCallController } from '../chat/src/call.js';
import { SOUND_NAMES, createCallSounds, soundNotes } from '../chat/src/call-sounds.js';

// An AudioContext that only remembers what was played.
function fakeAudio() {
  const played = [];
  const make = () => ({
    state: 'running',
    currentTime: 10,
    destination: {},
    resume() { this.state = 'running'; },
    createOscillator() {
      const o = { frequency: {}, connect() {}, start(t) { o.startedAt = t; played.push(o); }, stop(t) { o.stoppedAt = t; } };
      return o;
    },
    createGain() {
      return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} };
    },
  });
  return { played, makeContext: make };
}

test('every sound is a few short notes in an audible range, and every event has one', () => {
  assert.deepEqual([...SOUND_NAMES].sort(), ['end', 'mute', 'peerJoin', 'peerLeave', 'start', 'transcriptOff', 'transcriptOn', 'unmute']);
  for (const name of SOUND_NAMES) {
    const notes = soundNotes(name);
    assert.ok(notes.length >= 2 && notes.length <= 3, name);
    for (const n of notes) assert.ok(n.f >= 250 && n.f <= 1500 && n.d > 0 && n.d <= 0.4, `${name} ${JSON.stringify(n)}`);
    assert.ok(Math.max(...notes.map((n) => n.at + n.d)) <= 0.6, `${name} is over in well under a second`);
  }
  assert.deepEqual(soundNotes('nope'), []);
});

test('a sound plays its notes at the right times; nothing plays when switched off or unknown', () => {
  const { played, makeContext } = fakeAudio();
  let on = true;
  const sounds = createCallSounds({ makeContext, enabled: () => on, now: () => 1000 });
  assert.equal(sounds.play('start'), true);
  assert.equal(played.length, soundNotes('start').length);
  assert.ok(played[1].startedAt > played[0].startedAt);
  assert.equal(sounds.play('nope'), false);
  on = false;
  assert.equal(sounds.play('end'), false);
  assert.equal(played.length, soundNotes('start').length);
});

test('the same sound twice in a quick row plays once; a different one plays', () => {
  const { played, makeContext } = fakeAudio();
  let t = 5000;
  const sounds = createCallSounds({ makeContext, now: () => t });
  assert.equal(sounds.play('mute'), true);
  t += 100;
  assert.equal(sounds.play('mute'), false);
  assert.equal(sounds.play('unmute'), true);
  t += 400;
  assert.equal(sounds.play('mute'), true);
  assert.equal(played.length, 2 * soundNotes('mute').length + soundNotes('unmute').length);
});

test('a browser without audio does not break the call', () => {
  const sounds = createCallSounds({ makeContext: () => { throw new Error('no audio'); } });
  assert.doesNotThrow(() => sounds.prime());
  assert.equal(sounds.play('start'), false);
});

// --- what the call tells ---------------------------------------------------
const track = (kind) => ({ kind, enabled: true, readyState: 'live', muted: false, stop() {} });
const stream = (tracks) => ({ getTracks: () => [...tracks], getVideoTracks: () => tracks.filter((t) => t.kind === 'video'), getAudioTracks: () => tracks.filter((t) => t.kind === 'audio'), addTrack() {}, removeTrack() {} });
class FakePeer {
  constructor() { this.connectionState = 'new'; }
  addTrack() { return { replaceTrack: async () => {} }; }
  addTransceiver() { return { sender: { replaceTrack: async () => {} }, direction: '' }; }
  async createOffer() { return { type: 'offer', sdp: 'x' }; }
  async setLocalDescription() { this.localDescription = { toJSON: () => ({ type: 'offer', sdp: 'x' }) }; }
  close() {}
}
function newCall() {
  globalThis.RTCPeerConnection = FakePeer;
  globalThis.navigator ??= {};
  Object.defineProperty(globalThis.navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => stream([track('audio'), track('video')]) } });
  const events = [];
  const call = createCallController({
    sendSignal: () => {},
    fetchIce: async () => ({ you: { id: 'ana' }, iceServers: [] }),
    onEvent: (name, detail) => events.push([name, detail?.on, detail?.member]),
  });
  return { call, events };
}
const tick = () => new Promise((r) => setImmediate(r));

test('the call tells when this tab joins and leaves, and when the microphone is muted', async () => {
  const { call, events } = newCall();
  await call.join();
  call.toggleMic();
  call.toggleMic();
  call.leave();
  assert.deepEqual(events.map((e) => [e[0], e[1]]), [['joined', undefined], ['mic', false], ['mic', true], ['left', undefined]]);
});

test('somebody joining, leaving and writing a transcript is told once, and only while we are in the call', async () => {
  const { call, events } = newCall();
  call.onSignal('bob', { kind: 'join', tab: 'zz1' });
  await tick();
  assert.deepEqual(events, [], 'not in the call: no sound for others');
  await call.join();
  events.length = 0;
  call.onSignal('bob', { kind: 'here', tab: 'zz1' }); // answering our join: no sound
  call.onSignal('cy', { kind: 'join', tab: 'zz2' });
  call.onSignal('cy', { kind: 'join', tab: 'zz2' }); // the same tab again
  await tick();
  assert.deepEqual(events.map((e) => [e[0], e[2]]), [['peer-joined', 'cy']]);
  events.length = 0;
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true });
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true });
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: false });
  call.onSignal('cy', { kind: 'leave', tab: 'zz2' });
  call.onSignal('dan', { kind: 'leave', tab: 'zz9' }); // never known: no sound
  await tick();
  assert.deepEqual(events.map((e) => [e[0], e[1]]), [['transcribing', true], ['transcribing', false], ['peer-left', undefined]]);
});

test('a pause of somebody else\'s transcript is told as it changes, and shows in the state', async () => {
  const { call, events } = newCall();
  await call.join();
  call.onSignal('cy', { kind: 'join', tab: 'zz2' });
  await tick();
  events.length = 0;
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true });
  assert.equal(call.state().transcriptPaused, false);
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true, paused: true });
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true, paused: true }); // same again: no sound
  assert.equal(call.state().transcriptPaused, true);
  assert.deepEqual(call.state().transcribedBy.length, 1, 'still the one transcript, nobody starts a second');
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true, paused: false });
  assert.equal(call.state().transcriptPaused, false);
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: true, paused: true });
  call.onSignal('cy', { kind: 'transcribing', tab: 'zz2', on: false });
  assert.equal(call.state().transcriptPaused, false, 'a stopped transcript is not paused');
  assert.deepEqual(events.map((e) => [e[0], e[1]]), [['transcribing', true], ['transcribing', false], ['transcribing', true], ['transcribing', false], ['transcribing', false]]);
});
