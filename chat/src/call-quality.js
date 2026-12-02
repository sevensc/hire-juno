// Video and sound quality of a call, as choices the person can change. The
// picture is asked from the camera at that size and sent at most at that
// bit rate; the voice is sent at most at that bit rate. Higher is sharper,
// but everybody in the call is sent the picture separately (the call runs
// directly between the browsers), so the upload grows with the number of
// people; the lower choices are for a weak line or a warm phone.

export const VIDEO_PRESETS = {
  low: { label: 'Low (360p)', width: 640, height: 360, frameRate: 24, maxBitrate: 600000 },
  standard: { label: 'Standard (480p)', width: 854, height: 480, frameRate: 30, maxBitrate: 1000000 },
  high: { label: 'High (720p)', width: 1280, height: 720, frameRate: 30, maxBitrate: 1800000 },
  full: { label: 'Full HD (1080p)', width: 1920, height: 1080, frameRate: 30, maxBitrate: 3500000 },
};

export const AUDIO_PRESETS = {
  standard: { label: 'Standard (32 kbit/s)', maxBitrate: 32000 },
  high: { label: 'High (64 kbit/s)', maxBitrate: 64000 },
  studio: { label: 'Studio (128 kbit/s)', maxBitrate: 128000 },
};

// A phone starts lower: it gets warm and the line is often a mobile one.
export function defaultQuality(onPhone = false) {
  return { video: onPhone ? 'standard' : 'high', audio: 'high' };
}

// A stored or typed choice, checked: unknown values fall back to the default.
export function cleanQuality(value, onPhone = false) {
  const fallback = defaultQuality(onPhone);
  return {
    video: Object.hasOwn(VIDEO_PRESETS, value?.video) ? value.video : fallback.video,
    audio: Object.hasOwn(AUDIO_PRESETS, value?.audio) ? value.audio : fallback.audio,
  };
}

// What to ask the camera for: the size as a wish, not a demand, so a camera
// that cannot do it still gives a picture.
export function cameraConstraints(quality) {
  const p = VIDEO_PRESETS[quality.video] || VIDEO_PRESETS.high;
  return { width: { ideal: p.width }, height: { ideal: p.height }, frameRate: { ideal: p.frameRate } };
}

// Limits on a sender (the camera's or the microphone's): the bit rate, for
// the picture also the frame rate. Not every browser takes every field; what
// it refuses stays as it was.
export async function limitSender(sender, { maxBitrate, maxFramerate }) {
  if (!sender?.getParameters || !sender.setParameters) return false;
  try {
    const params = sender.getParameters();
    if (!params.encodings?.length) params.encodings = [{}];
    params.encodings[0].maxBitrate = maxBitrate;
    if (maxFramerate) params.encodings[0].maxFramerate = maxFramerate;
    await sender.setParameters(params);
    return true;
  } catch {
    return false;
  }
}
