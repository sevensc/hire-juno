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
  const camera = fakeTrack('video');
  globalThis.navigator ??= {};
  Object.defineProperty(globalThis.navigator, 'mediaDevices', {
    configurable: true,
    value: { getUserMedia: async () => fakeStream([fakeTrack('audio'), camera]) },
  });
  const sent = [];
  const call = createCallController({
    sendSignal: (to, data) => sent.push({ to, data }),
    fetchIce: async () => ({ you: { id: 'ana' }, iceServers: [] }),
    ...options,
  });
  await call.join();
  return { call, camera, sent };
}

test('without a blur loader the call offers no blur and ignores the request', async () => {
  const { call } = await joined();
  assert.equal(call.state().canBlur, false);
  await call.setBlur(true);
  assert.equal(call.state().blurOn, false);
});

test('turning the blur on swaps the camera track, turning it off brings it back', async () => {
  const blurred = fakeTrack('video');
  let stopped = false;
  const { call, camera } = await joined({ loadBlur: async (track) => {
    assert.equal(track, camera);
    return { track: blurred, stop: () => { stopped = true; } };
  } });
  assert.equal(call.state().canBlur, true);

  await call.setBlur(true);
  assert.equal(call.state().blurOn, true);
  assert.deepEqual(call.state().local.getVideoTracks(), [blurred]);

  await call.setBlur(false);
  assert.equal(call.state().blurOn, false);
  assert.deepEqual(call.state().local.getVideoTracks(), [camera]);
  assert.equal(stopped, true);
  assert.equal(camera.stopped, false);
});

test('a blur that fails to load leaves the plain camera in place and says so', async () => {
  const { call, camera } = await joined({ loadBlur: async () => { throw new Error('no model'); } });
  await call.setBlur(true);
  const state = call.state();
  assert.equal(state.blurOn, false);
  assert.equal(state.blurFailed, true);
  assert.equal(state.blurBusy, false);
  assert.deepEqual(state.local.getVideoTracks(), [camera]);
});

test('switching the camera off darkens the blurred track too, leaving stops everything', async () => {
  const blurred = fakeTrack('video');
  let stopped = false;
  const { call, camera } = await joined({ loadBlur: async () => ({ track: blurred, stop: () => { stopped = true; } }) });
  await call.setBlur(true);
  call.toggleCam();
  assert.equal(blurred.enabled, false);
  assert.equal(camera.enabled, false);
  call.leave();
  assert.equal(camera.stopped, true);
  assert.equal(stopped, true);
  assert.equal(call.state().blurOn, false);
});
