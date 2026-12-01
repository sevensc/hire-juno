import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createCallController } from '../chat/src/call.js';

function fakeTrack(kind) {
  return { kind, enabled: true, stopped: false, stop() { this.stopped = true; } };
}

function fakeStream(tracks) {
  const list = [...tracks];
  return {
    getTracks: () => [...list],
    getVideoTracks: () => list.filter((t) => t.kind === 'video'),
    getAudioTracks: () => list.filter((t) => t.kind === 'audio'),
    addTrack: (t) => list.push(t),
    removeTrack: (t) => list.splice(list.indexOf(t), 1),
  };
}

async function joined(options = {}) {
  const mic = fakeTrack('audio');
  globalThis.navigator ??= {};
  Object.defineProperty(globalThis.navigator, 'mediaDevices', {
    configurable: true,
    value: { getUserMedia: async () => fakeStream([mic, fakeTrack('video')]) },
  });
  const call = createCallController({
    sendSignal: () => {},
    fetchIce: async () => ({ you: { id: 'ana' }, iceServers: [] }),
    ...options,
  });
  await call.join();
  return { call, mic };
}

test('without a noise loader the call offers no filter and ignores the request', async () => {
  const { call } = await joined();
  assert.equal(call.state().canFilterNoise, false);
  await call.setNoiseFilter(true);
  assert.equal(call.state().noiseOn, false);
});

test('the noise filter swaps the microphone track and brings the plain one back', async () => {
  const filtered = fakeTrack('audio');
  let stopped = false;
  const { call, mic } = await joined({ loadNoise: async (track) => {
    assert.equal(track, mic);
    return { track: filtered, stop: () => { stopped = true; } };
  } });
  await call.setNoiseFilter(true);
  assert.equal(call.state().noiseOn, true);
  assert.deepEqual(call.state().local.getAudioTracks(), [filtered]);
  await call.setNoiseFilter(false);
  assert.equal(call.state().noiseOn, false);
  assert.deepEqual(call.state().local.getAudioTracks(), [mic]);
  assert.equal(stopped, true);
  assert.equal(mic.stopped, false);
});

test('a filter that cannot start leaves the plain microphone in place and says so', async () => {
  const { call, mic } = await joined({ loadNoise: async () => { throw new Error('audio could not start'); } });
  await call.setNoiseFilter(true);
  const state = call.state();
  assert.equal(state.noiseOn, false);
  assert.equal(state.noiseFailed, true);
  assert.equal(state.noiseBusy, false);
  assert.deepEqual(state.local.getAudioTracks(), [mic]);
});

test('muting silences the filtered track too, leaving stops everything', async () => {
  const filtered = fakeTrack('audio');
  let stopped = false;
  const { call, mic } = await joined({ loadNoise: async () => ({ track: filtered, stop: () => { stopped = true; } }) });
  await call.setNoiseFilter(true);
  call.toggleMic();
  assert.equal(filtered.enabled, false);
  assert.equal(mic.enabled, false);
  call.leave();
  assert.equal(mic.stopped, true);
  assert.equal(stopped, true);
  assert.equal(call.state().noiseOn, false);
});
