// Removes background noise from a microphone track, on this device only: a
// small neural noise filter (RNNoise, compiled to WebAssembly) runs in an
// audio worklet, the sound never leaves the browser. Built as its own file
// (chat/public/noise-suppression.js) and loaded the first time a call uses
// it, so the chat itself stays small.
import { RnnoiseWorkletNode, loadRnnoise } from '@sapphi-red/web-noise-suppressor';

const VENDOR = 'vendor/rnnoise/';

let preparing = null;

function prepare(base) {
  if (!preparing) {
    // The filter only works at 48 kHz.
    const context = new AudioContext({ sampleRate: 48000, latencyHint: 'interactive' });
    preparing = (async () => {
      const wasmBinary = await loadRnnoise({
        url: new URL(`${VENDOR}rnnoise.wasm`, base).href,
        simdUrl: new URL(`${VENDOR}rnnoise_simd.wasm`, base).href,
      });
      await context.audioWorklet.addModule(new URL(`${VENDOR}rnnoiseWorklet.js`, base).href);
      return { context, wasmBinary };
    })();
    preparing.catch(() => {
      preparing = null;
      context.close().catch(() => {});
    });
  }
  return preparing;
}

// Takes the microphone's audio track, gives back { track, stop }: a track
// with the same voice and less noise. `base` is the page's URL, the filter's
// files are loaded relative to it.
export async function startNoiseSuppression(source, base = document.baseURI) {
  const { context, wasmBinary } = await prepare(base);
  // A phone suspends audio when the app goes to the background; the call
  // should come back with it.
  context.onstatechange = () => { if (context.state === 'suspended') context.resume().catch(() => {}); };
  await context.resume().catch(() => {});
  // A browser that does not let audio start here would turn the voice into
  // silence; better to keep the plain microphone.
  if (context.state !== 'running') throw new Error('audio could not start');

  // The phone's own noise reduction and volume control on top of this filter
  // make a voice sound metallic; switch them off while the filter runs.
  await source.applyConstraints({ noiseSuppression: false, autoGainControl: false }).catch(() => {});
  const input = context.createMediaStreamSource(new MediaStream([source]));
  const filter = new RnnoiseWorkletNode(context, { maxChannels: 1, wasmBinary });
  const output = context.createMediaStreamDestination();
  input.connect(filter);
  filter.connect(output);
  const track = output.stream.getAudioTracks()[0];

  return {
    track,
    stop() {
      source.applyConstraints({ noiseSuppression: true, autoGainControl: true }).catch(() => {});
      input.disconnect();
      filter.disconnect();
      filter.destroy();
      track.stop();
    },
  };
}
