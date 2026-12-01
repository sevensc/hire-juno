// Blurs the background of a camera track, on this device only: a small
// person-segmentation model (MediaPipe selfie segmenter) runs in the
// browser, the frames never leave it. Built as its own file
// (chat/public/background-blur.js) and loaded the first time somebody turns
// the blur on, so everybody else does not download it.
import { FilesetResolver, ImageSegmenter } from '@mediapipe/tasks-vision';

const VENDOR = 'vendor/mediapipe/';
const FRAME_MS = 40; // 25 frames per second at most
const BLUR_DIVISOR = 14; // the background is drawn this much smaller, then scaled back up

let segmenterPromise = null;

function loadSegmenter(base) {
  if (!segmenterPromise) {
    segmenterPromise = (async () => {
      const files = await FilesetResolver.forVisionTasks(new URL(VENDOR, base).href);
      const make = (delegate) => ImageSegmenter.createFromOptions(files, {
        baseOptions: { modelAssetPath: new URL(`${VENDOR}selfie_segmenter.tflite`, base).href, delegate },
        runningMode: 'VIDEO',
        outputConfidenceMasks: true,
        outputCategoryMask: false,
      });
      try {
        return await make('GPU');
      } catch {
        return make('CPU');
      }
    })();
    segmenterPromise.catch(() => { segmenterPromise = null; });
  }
  return segmenterPromise;
}

function canvas(width, height) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c;
}

// A timer that is not slowed down while the tab is in the background (timers
// in a worker are not), so the others keep seeing the blurred picture.
function startTicker(onTick) {
  const code = `setInterval(() => postMessage(0), ${FRAME_MS});`;
  const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  worker.onmessage = onTick;
  return () => worker.terminate();
}

// Takes the camera's video track, gives back { track, stop }: a track with
// the same picture and a blurred background. `base` is the page's URL, the
// model and runtime files are loaded relative to it.
export async function startBlur(source, base = document.baseURI) {
  const segmenter = await loadSegmenter(base);

  const settings = source.getSettings();
  const width = settings.width || 640;
  const height = settings.height || 480;

  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.srcObject = new MediaStream([source]);
  await video.play();

  const out = canvas(width, height);
  const outCtx = out.getContext('2d');
  const small = canvas(Math.max(8, Math.round(width / BLUR_DIVISOR)), Math.max(8, Math.round(height / BLUR_DIVISOR)));
  const smallCtx = small.getContext('2d');
  const mid = canvas(Math.round(width / 4), Math.round(height / 4));
  const midCtx = mid.getContext('2d');
  smallCtx.imageSmoothingQuality = 'high';
  midCtx.imageSmoothingQuality = 'high';
  const person = canvas(width, height);
  const personCtx = person.getContext('2d');
  let maskCanvas = null;
  let maskCtx = null;
  let maskImage = null;

  let lastTime = -1;
  let running = false;
  let stopped = false;

  function drawMask(mask) {
    if (!maskCanvas || maskCanvas.width !== mask.width || maskCanvas.height !== mask.height) {
      maskCanvas = canvas(mask.width, mask.height);
      maskCtx = maskCanvas.getContext('2d');
      maskImage = maskCtx.createImageData(mask.width, mask.height);
    }
    const values = mask.getAsFloat32Array();
    const px = maskImage.data;
    for (let i = 0; i < values.length; i += 1) {
      // Sharpen the edge a little: below 0.3 background, above 0.7 person.
      const v = Math.min(1, Math.max(0, (values[i] - 0.3) / 0.4));
      px[i * 4 + 3] = v * 255;
    }
    maskCtx.putImageData(maskImage, 0, 0);
  }

  // A slow device must not be kept busy all the time: after a frame that
  // took long, wait as long again, so the page stays usable (at most half
  // the time goes into the blur).
  let notBefore = 0;

  function frame() {
    const started = performance.now();
    if (running || stopped || started < notBefore || video.readyState < 2 || video.currentTime === lastTime) return;
    running = true;
    lastTime = video.currentTime;
    try {
      const result = segmenter.segmentForVideo(video, performance.now());
      const masks = result.confidenceMasks || [];
      // Two classes: background first, person second.
      const mask = masks[1] || masks[0];
      if (mask) {
        drawMask(mask);
        // Background: the picture shrunk and scaled back up looks blurred.
        smallCtx.drawImage(video, 0, 0, small.width, small.height);
        outCtx.imageSmoothingEnabled = true;
        outCtx.imageSmoothingQuality = 'high';
        midCtx.drawImage(small, 0, 0, mid.width, mid.height);
        outCtx.drawImage(mid, 0, 0, width, height);
        // Person: the picture cut out by the mask, drawn on top.
        personCtx.globalCompositeOperation = 'source-over';
        personCtx.clearRect(0, 0, width, height);
        personCtx.drawImage(video, 0, 0, width, height);
        personCtx.globalCompositeOperation = 'destination-in';
        personCtx.drawImage(maskCanvas, 0, 0, width, height);
        outCtx.drawImage(person, 0, 0);
      }
      result.close();
    } catch {
      // A frame that fails is skipped; the next one tries again.
    } finally {
      running = false;
      notBefore = performance.now() + Math.max(0, performance.now() - started);
    }
  }

  // The first picture before the track is handed out, so nobody sees a black frame.
  frame();
  const stopTicker = startTicker(frame);
  const track = out.captureStream(25).getVideoTracks()[0];

  return {
    track,
    stop() {
      stopped = true;
      stopTicker();
      track.stop();
      video.pause();
      video.srcObject = null;
    },
  };
}
