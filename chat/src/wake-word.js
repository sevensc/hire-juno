// Spoken commands in a call: "Hey Anton, create a ticket for that" is a
// message to the colleague named, with the words after her name as the
// request. Works on the lines the call transcript writes down (see
// transcribe.js), so it only listens while a transcript runs.
//
// A pause after the name ("Hey Anton." ... "Create a ticket.") ends the
// transcript line, so a greeting without a request waits for the same
// speaker's next line.

const GREETINGS = new Set(['hey', 'hay', 'hei', 'hi', 'hallo', 'ok', 'okay', 'okey', 'ey', 'he']);
const MIN_REQUEST_WORDS = 2;

function plain(text) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');
}

function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length];
}

// Which colleague a spoken word is: the exact name first, else a name that
// differs by one letter (speech recognition is not exact), and only when
// that is unambiguous and the name is long enough for a slip to be safe.
function colleagueFor(word, colleagues) {
  const names = colleagues.map((c) => ({ colleague: c, name: plain(String(c.name || '').split(/\s+/)[0]) })).filter((n) => n.name);
  const exact = names.filter((n) => n.name === word);
  if (exact.length) return exact.length === 1 ? exact[0].colleague : null;
  const near = names.filter((n) => n.name.length >= 5 && distance(n.name, word) <= 1);
  return near.length === 1 ? near[0].colleague : null;
}

// { colleague, request } when the text holds a greeting and a colleague's
// name right after it; `request` is what follows the name (may be empty).
export function findWake(text, colleagues) {
  const words = [...String(text).matchAll(/[\p{L}]+/gu)];
  for (let i = 0; i + 1 < words.length; i += 1) {
    if (!GREETINGS.has(plain(words[i][0]))) continue;
    const colleague = colleagueFor(plain(words[i + 1][0]), colleagues);
    if (!colleague) continue;
    const end = words[i + 1].index + words[i + 1][0].length;
    return { colleague, request: String(text).slice(end).replace(/^[\s,.:;!?–—-]+/, '').trim() };
  }
  return null;
}

const wordCount = (text) => (text.match(/[\p{L}\p{N}]+/gu) || []).length;

export function createWakeListener({ colleagues, now = Date.now, followUpMs = 20000 }) {
  const waiting = new Map(); // speaker -> { colleague, request, since }
  return {
    // One transcript line in; a command out ({ speaker, colleague, request })
    // or null while nothing was asked (yet).
    feed({ speaker, text }) {
      const t = now();
      for (const [who, w] of waiting) if (t - w.since > followUpMs) waiting.delete(who);
      const wake = findWake(text, colleagues());
      if (wake) {
        waiting.delete(speaker);
        if (wordCount(wake.request) >= MIN_REQUEST_WORDS) return { speaker, colleague: wake.colleague, request: wake.request };
        waiting.set(speaker, { colleague: wake.colleague, request: wake.request, since: t });
        return null;
      }
      const pending = waiting.get(speaker);
      if (!pending) return null;
      waiting.delete(speaker);
      const request = [pending.request, text.trim()].filter(Boolean).join(' ');
      return { speaker, colleague: pending.colleague, request };
    },
  };
}
