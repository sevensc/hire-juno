// Spoken commands in a call: "Hey Anton, create a ticket for that" is a
// message to the colleague named, with the words after her name as the
// request. Works on the lines the call transcript writes down (see
// transcribe.js), so it only listens while a transcript runs.
//
// A pause after the name ("Hey Anton." ... "Create a ticket.") ends the
// transcript line, so a greeting without a request waits for the same
// speaker's next line.
//
// What follows the name is sent when the speaker pauses, with or without a
// full stop (speech recognition often leaves it out). Only a request that is
// plainly unfinished ("... I want to make sure that", ends in a comma, a
// colon or a linking word) or that starts with "Diktat" opens a collecting
// phase: everything said in the call is gathered, from whoever says it,
// until somebody says "<name> Ende" (sent) or "<name> abbrechen" (dropped),
// or five minutes go by (dropped).

const GREETINGS = new Set(['hey', 'hay', 'hei', 'hej', 'hi', 'hallo', 'ok', 'okay', 'okey', 'ey', 'he', 'heya', 'heyy']);
// A request that ends on one of these is not finished. (Not words that also
// end a finished command: "... an", "... auf", "... das", "... so".)
const LINKING = new Set(['dass', 'und', 'oder', 'aber', 'weil', 'damit', 'denn', 'sondern', 'wenn', 'ob', 'sowie', 'that', 'and', 'or', 'but', 'because', 'if', 'then', 'to', 'for', 'of', 'the', 'a', 'ein', 'eine', 'einen', 'der', 'die', 'den', 'dem']);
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
  // One slip, then two for a longer name ("Antonio" for "Anton"); only when
  // exactly one colleague comes into question.
  for (const [slack, minLength] of [[1, 5], [2, 5]]) {
    const near = names.filter((n) => n.name.length >= minLength && distance(n.name, word) <= slack);
    if (near.length === 1) return near[0].colleague;
    if (near.length > 1) return null;
  }
  return null;
}

// { colleague, request } when the text holds a greeting and a colleague's
// name right after it; `request` is what follows the name (may be empty).
export function findWake(text, colleagues) {
  const words = [...String(text).matchAll(/[\p{L}]+/gu)];
  for (let i = 0; i + 1 < words.length; i += 1) {
    const first = plain(words[i][0]);
    // "Heyanton": greeting and name run together.
    const joined = [...GREETINGS].find((g) => g.length >= 2 && first.length > g.length + 2 && first.startsWith(g));
    if (joined && i >= 0) {
      const merged = colleagueFor(first.slice(joined.length), colleagues);
      if (merged) {
        const end = words[i].index + words[i][0].length;
        return { colleague: merged, request: String(text).slice(end).replace(/^[\s,.:;!?–—-]+/, '').trim() };
      }
    }
    if (!GREETINGS.has(first)) continue;
    const colleague = colleagueFor(plain(words[i + 1][0]), colleagues);
    if (!colleague) continue;
    const end = words[i + 1].index + words[i + 1][0].length;
    return { colleague, request: String(text).slice(end).replace(/^[\s,.:;!?–—-]+/, '').trim() };
  }
  return null;
}

const wordCount = (text) => (text.match(/[\p{L}\p{N}]+/gu) || []).length;
// Plainly unfinished: ends in a comma, colon, dash or ellipsis, or on a linking word.
function isOpen(text) {
  const t = text.trim();
  if (/[,:;–—-]$|…$|\.\.\.$/u.test(t)) return true;
  if (/[.!?]["')»“”]*$/u.test(t)) return false;
  const last = [...t.matchAll(/[\p{L}]+/gu)].pop();
  return Boolean(last) && LINKING.has(plain(last[0]));
}

const END_WORDS = new Set(['ende', 'end']);
const CANCEL_WORDS = new Set(['abbrechen', 'abbruch', 'stopp', 'stop']);

// A closing or cancelling phrase for `colleague` in the text, in either
// order ("Anton Ende", "Ende Anton"): { before, kind } with the text before it.
function findClosing(text, colleague) {
  const words = [...String(text).matchAll(/[\p{L}]+/gu)];
  for (let i = 0; i < words.length; i += 1) {
    const word = plain(words[i][0]);
    const kind = END_WORDS.has(word) ? 'end' : CANCEL_WORDS.has(word) ? 'cancel' : null;
    if (!kind) continue;
    const named = (w) => w && colleagueFor(plain(w[0]), [colleague]) !== null;
    const nameAt = named(words[i - 1]) ? i - 1 : named(words[i + 1]) ? i : -1;
    if (nameAt < 0) continue;
    const first = named(words[i - 1]) ? words[i - 1] : words[i];
    return { kind, before: String(text).slice(0, first.index).replace(/[\s,.:;!?–—-]+$/, '').trim() };
  }
  return null;
}

export function createWakeListener({ colleagues, now = Date.now, followUpMs = 20000, collectMs = 5 * 60 * 1000 }) {
  const waiting = new Map(); // speaker -> { colleague, request, since }
  let session = null; // { speaker, colleague, parts, since }

  const ask = (speaker, colleague, parts) => ({ kind: 'ask', speaker, colleague, request: parts.join('\n') });

  function begin(speaker, colleague, text, t) {
    const dictation = /^diktat\b[\s,.:;!?–—-]*/iu.exec(text);
    const request = dictation ? text.slice(dictation[0].length).trim() : text;
    if (!dictation && request && !isOpen(request)) return ask(speaker, colleague, [request]);
    session = { speaker, colleague, parts: request ? [request] : [], since: t };
    return { kind: 'listening', speaker, colleague };
  }

  return {
    // Who is being dictated to right now, or null.
    active() {
      if (session && now() - session.since > collectMs) session = null;
      return session ? { speaker: session.speaker, colleague: session.colleague } : null;
    },
    // One transcript line in; out: { kind: 'ask', speaker, colleague, request },
    // { kind: 'listening', ... } when a collecting phase opens, { kind: 'cancelled' },
    // or null while nothing happens.
    feed({ speaker, text }) {
      const t = now();
      for (const [who, w] of waiting) if (t - w.since > followUpMs) waiting.delete(who);
      if (!this.active()) session = null;

      if (session) {
        const closing = findClosing(text, session.colleague);
        const said = closing ? closing.before : text.trim();
        if (said) session.parts.push(speaker === session.speaker ? said : `${speaker}: ${said}`);
        if (!closing) return null;
        const done = session;
        session = null;
        if (closing.kind === 'cancel' || !done.parts.length) return { kind: 'cancelled', speaker: done.speaker, colleague: done.colleague };
        return ask(done.speaker, done.colleague, done.parts);
      }

      const wake = findWake(text, colleagues());
      if (wake) {
        waiting.delete(speaker);
        const closing = findClosing(wake.request, wake.colleague);
        if (closing) return closing.kind === 'end' && closing.before ? ask(speaker, wake.colleague, [closing.before]) : null;
        if (wordCount(wake.request) < MIN_REQUEST_WORDS && !/^diktat\b/iu.test(wake.request)) {
          waiting.set(speaker, { colleague: wake.colleague, request: wake.request, since: t });
          return null;
        }
        return begin(speaker, wake.colleague, wake.request, t);
      }
      const pending = waiting.get(speaker);
      if (!pending) return null;
      waiting.delete(speaker);
      return begin(speaker, pending.colleague, [pending.request, text.trim()].filter(Boolean).join(' '), t);
    },
  };
}
