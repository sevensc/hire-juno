import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createCallController } from '../chat/src/call.js';
import { AUDIO_PRESETS, VIDEO_PRESETS, cameraConstraints, cleanQuality, defaultQuality, limitSender } from '../chat/src/call-quality.js';

test('a phone starts lower than a computer, and unknown choices fall back to the default', () => {
  assert.deepEqual(defaultQuality(false), { video: 'high', audio: 'high' });
  assert.deepEqual(defaultQuality(true), { video: 'standard', audio: 'high' });
  assert.deepEqual(cleanQuality({ video: 'ultra', audio: 'studio' }), { video: 'high', audio: 'studio' });
  assert.deepEqual(cleanQuality(null, true), { video: 'standard', audio: 'high' });
  assert.deepEqual(cleanQuality({ video: '__proto__' }), { video: 'high', audio: 'high' });
});

test('the camera is asked for the size as a wish', () => {
  assert.deepEqual(cameraConstraints({ video: 'full', audio: 'high' }), {
    width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 },
  });
});

test('a sender gets the bit rate and frame rate; a browser that refuses leaves it alone', async () => {
  const sender = { params: { encodings: [{}] }, getParameters() { return this.params; }, async setParameters(p) { this.params = p; } };
  assert.equal(await limitSender(sender, { maxBitrate: 64000 }), true);
  assert.equal(sender.params.encodings[0].maxBitrate, 64000);
  assert.equal(await limitSender(sender, { maxBitrate: 1800000, maxFramerate: 30 }), true);
  assert.equal(sender.params.encodings[0].maxFramerate, 30);
  const refusing = { getParameters: () => ({ encodings: [{}] }), setParameters: async () => { throw new Error('no'); } };
  assert.equal(await limitSender(refusing, { maxBitrate: 1 }), false);
  assert.equal(await limitSender({}, { maxBitrate: 1 }), false);
});

test('joining asks the camera for the chosen size, and a change reaches the camera during the call', async () => {
  const asked = [];
  const camera = { kind: 'video', enabled: true, applied: [], stop() {}, async applyConstraints(c) { this.applied.push(c); } };
  const mic = { kind: 'audio', enabled: true, stop() {} };
  const list = [camera, mic];
  globalThis.navigator ??= {};
  Object.defineProperty(globalThis.navigator, 'mediaDevices', {
    configurable: true,
    value: {
      getUserMedia: async (c) => {
        asked.push(c);
        return {
          getTracks: () => [...list],
          getVideoTracks: () => [camera],
          getAudioTracks: () => [mic],
          addTrack() {},
          removeTrack() {},
        };
      },
    },
  });
  const states = [];
  const call = createCallController({
    sendSignal: () => {},
    fetchIce: async () => ({ you: { id: 'ana' }, iceServers: [] }),
    onChange: (s) => states.push(s.quality),
    quality: { video: 'low', audio: 'standard' },
  });
  await call.join();
  assert.deepEqual(asked[0].video.width, { ideal: VIDEO_PRESETS.low.width });
  assert.equal(asked[0].video.facingMode, 'user');
  await call.setQuality({ video: 'full' });
  assert.deepEqual(camera.applied.at(-1).width, { ideal: 1920 });
  assert.deepEqual(call.state().quality, { video: 'full', audio: 'standard' });
  await call.setQuality({ audio: 'nonsense' });
  assert.equal(call.state().quality.audio, 'high'); // unknown: the default
  assert.ok(AUDIO_PRESETS.studio.maxBitrate > AUDIO_PRESETS.high.maxBitrate);
});
