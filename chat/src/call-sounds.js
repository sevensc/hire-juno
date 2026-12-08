// Short sounds for a call: you join or leave, somebody joins or leaves, the
// microphone is muted or unmuted, a transcript starts or stops. The tones are
// made in the browser (no audio files), soft and brief, and can be switched off.

// Each sound is a few notes: frequency in Hz, start and length in seconds.
const SOUNDS = {
  start: [{ f: 523.25, at: 0, d: 0.14 }, { f: 783.99, at: 0.12, d: 0.24 }],
  end: [{ f: 783.99, at: 0, d: 0.14 }, { f: 587.33, at: 0.12, d: 0.14 }, { f: 392, at: 0.24, d: 0.3 }],
  peerJoin: [{ f: 659.25, at: 0, d: 0.12 }, { f: 880, at: 0.1, d: 0.2 }],
  peerLeave: [{ f: 659.25, at: 0, d: 0.12 }, { f: 493.88, at: 0.1, d: 0.2 }],
  mute: [{ f: 392, at: 0, d: 0.1 }, { f: 293.66, at: 0.08, d: 0.14 }],
  unmute: [{ f: 440, at: 0, d: 0.1 }, { f: 587.33, at: 0.08, d: 0.14 }],
  transcriptOn: [{ f: 880, at: 0, d: 0.09 }, { f: 880, at: 0.16, d: 0.09 }, { f: 1174.66, at: 0.32, d: 0.16 }],
  transcriptOff: [{ f: 1174.66, at: 0, d: 0.09 }, { f: 880, at: 0.14, d: 0.09 }, { f: 659.25, at: 0.28, d: 0.2 }],
};

export const SOUND_NAMES = Object.keys(SOUNDS);
export const soundNotes = (name) => (SOUNDS[name] || []).map((n) => ({ ...n }));

const LEVEL = 0.09; // peak gain of one note: audible, not startling
const REPEAT_MS = 250; // the same sound twice within this is played once

// `makeContext` gives an AudioContext (replaceable in tests); `enabled` says
// whether sounds are wanted right now.
export function createCallSounds({ makeContext = () => new (globalThis.AudioContext || globalThis.webkitAudioContext)(), enabled = () => true, now = () => Date.now() } = {}) {
  let context = null;
  const lastPlayed = new Map();

  function audio() {
    if (!context) context = makeContext();
    if (context.state === 'suspended') context.resume?.();
    return context;
  }

  return {
    // Called from a click (joining the call): a browser lets audio start
    // only after a gesture, and later events then play without one.
    prime() {
      try { audio(); } catch { /* no audio in this browser */ }
    },
    play(name) {
      if (!enabled() || !SOUNDS[name]) return false;
      const t = now();
      if (t - (lastPlayed.get(name) ?? -Infinity) < REPEAT_MS) return false;
      lastPlayed.set(name, t);
      try {
        const ctx = audio();
        const start = ctx.currentTime + 0.02;
        for (const note of SOUNDS[name]) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = note.f;
          const from = start + note.at;
          gain.gain.setValueAtTime(0.0001, from);
          gain.gain.exponentialRampToValueAtTime(LEVEL, from + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, from + note.d);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(from);
          osc.stop(from + note.d + 0.03);
        }
        return true;
      } catch {
        return false;
      }
    },
  };
}
