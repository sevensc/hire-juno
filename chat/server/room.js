// Helpers for showing the team room (chat/room/server.js) as a channel in
// a chat instance. Kept apart from server/index.js so they can be tested
// without a running server.

export const ROOM_CHANNEL_ID = 'team-room';

const MENTION = /@([a-z][a-z0-9_-]*)/gi;

// Colleagues this message @mentions by id, in order, without duplicates.
// Only explicit names: "@all"/"@everyone" in the team room address the
// people, so they bring in no colleague.
export function roomMentions(text, roster) {
  const ids = new Set(roster.map((c) => c.id.toLowerCase()));
  const out = [];
  for (const match of String(text).matchAll(MENTION)) {
    const id = match[1].toLowerCase();
    if (ids.has(id) && !out.includes(id)) out.push(id);
  }
  return out;
}

// One room message as a channel history row for this instance's tabs.
// `youId`: the room member this instance belongs to. `knownIds`: the
// colleague ids of this workforce, so a colleague's reply gets her avatar.
export function roomRow(message, youId, knownIds) {
  // Pictures stay in the room; `url` is where this instance's tabs fetch them.
  const attachments = (message.attachments || []).map((a) => ({ id: a.id, name: a.name, mimeType: a.mimeType, url: `api/room-attachment?id=${a.id}` }));
  const base = {
    room_id: message.id ?? null,
    text: message.text,
    created_at: message.createdAt,
    attachments: attachments.length ? attachments : null,
    artifact: message.artifact || null,
    reply_to: replyView(message.replyTo, youId),
    reactions: message.reactions || [],
  };
  if (message.agent) {
    const onBehalf = message.memberId === youId ? '' : ` · for ${message.memberName}`;
    return {
      ...base,
      sender_id: knownIds.has(message.agent.id) ? message.agent.id : `agent:${message.agent.id}`,
      sender_name: `${message.agent.name}${onBehalf}`,
    };
  }
  if (message.memberId === youId) return { ...base, sender_id: 'you', sender_name: null };
  return { ...base, sender_id: `human:${message.memberId}`, sender_name: message.memberName };
}

// What a reply shows of the message it answers: the text without quoted
// lines, on one line, cut short.
export function excerptOf(text) {
  return String(text || '')
    .split('\n')
    .filter((line) => !line.startsWith('>'))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);
}

// The message a reply answers, as a tab shows it: { id, name, excerpt,
// mine, agent } (mine: this person's own message; agent: a colleague's),
// or null.
export function replyView(replyTo, youId) {
  if (!replyTo || !Number.isInteger(replyTo.id)) return null;
  const mine = !replyTo.agent && replyTo.memberId === youId;
  const name = replyTo.agent ? replyTo.agent.name : mine ? 'You' : replyTo.memberName;
  return { id: replyTo.id, name, excerpt: replyTo.excerpt || '', mine, agent: Boolean(replyTo.agent) };
}

// A person's @handle in the team room: the name in lower case, letters,
// digits, - and _ only. Matches personHandle in the browser code.
export function personHandle(name) {
  return String(name || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9_-]/g, '');
}

export function mentionsPerson(text, name) {
  const handle = personHandle(name);
  if (!handle) return false;
  return [...String(text || '').matchAll(MENTION)].some((m) => m[1].toLowerCase() === handle);
}

// Which team room messages notify this person (their choice in the chat):
// all | mentions (addressed to them: @name or a reply quoting them) |
// people (from people, not colleagues) | mine (colleagues' answers to
// what this person asked). `message` is the room message, `you` the room
// member this chat belongs to.
export const TEAM_NOTIFY_MODES = ['all', 'mentions', 'people', 'mine'];

// Whether a room message is addressed to this person: @name, a reply to one
// of their messages, or a quote of them.
export function addressesYou(message, you) {
  const quoted = String(message.text || '').match(/^> \*\*(.+?):\*\*/);
  const repliesToYou = Boolean(message.replyTo && !message.replyTo.agent && message.replyTo.memberId === you?.id);
  return mentionsPerson(message.text, you?.name) || repliesToYou || Boolean(quoted && quoted[1].toLowerCase() === String(you?.name || '').toLowerCase());
}

// Messages addressed to this person that they have not read yet (newer than
// their read cursor, not their own): { count, firstId }.
export function unreadMentions(messages, readUpTo, you) {
  const open = (messages || []).filter((m) => m.id > (readUpTo || 0) && !(m.memberId === you?.id && !m.agent) && addressesYou(m, you));
  return { count: open.length, firstId: open.length ? open[0].id : null };
}

export function shouldNotify(mode, message, you) {
  if (!message || message.memberId === you?.id && !message.agent) return false; // own messages
  switch (mode) {
    case 'mentions':
      return addressesYou(message, you);
    case 'people':
      return !message.agent;
    case 'mine':
      return Boolean(message.agent) && message.memberId === you?.id;
    default:
      return true;
  }
}

// " (replying to Kim: "…")" for a reply in a colleague's prompt, else ''.
export function replyNote(replyTo) {
  if (!replyTo) return '';
  return ` (replying to ${replyTo.agent ? replyTo.agent.name : replyTo.memberName}: "${replyTo.excerpt || ''}")`;
}

// The last few room messages as context lines for a colleague's prompt.
export function roomContextLines(messages) {
  return messages
    .map((m) => `[Team room] ${m.agent ? `${m.agent.name} (for ${m.memberName})` : m.memberName}${replyNote(m.replyTo)}: ${m.text}`)
    .join('\n');
}

// The colleague who reads a call transcript as soon as one is posted.
export const TRANSCRIPT_READER = process.env.HIRE_JUNO_TRANSCRIPT_READER || 'curator';
const TRANSCRIPT_MAX_CHARS = 40000;

// A transcript with at least five lines of speech (the header, the speaker
// lines and "Nothing was recognised." do not count).
export function transcriptWorthReading(content) {
  const speech = String(content || '').split('\n').filter((line) => {
    const t = line.trim();
    return t && !t.startsWith('#') && !t.startsWith('Speakers:') && !/^\*\*.+\*\* \(.+\)$/.test(t) && t !== 'Nothing was recognised.';
  });
  return speech.length >= 5;
}

// What the curator is told: read it, say what belongs in the wiki, change
// nothing yet, ask first.
export function transcriptPrompt({ operator, people, title, content }) {
  const text = String(content);
  const cut = text.length > TRANSCRIPT_MAX_CHARS;
  return (
    `[Team room — the shared group chat of the people here (${people}), not a private chat. ` +
    `${operator} has just ended a video call and its transcript was posted to the room; ` +
    `speech recognition wrote it, so wording and names may be off. Nobody asked you anything: ` +
    `read the transcript and answer in the room, in German, briefly: what in it belongs in the wiki ` +
    `(decisions, facts, changes, contradictions with what the wiki says), as a short list. ` +
    `Change nothing yet. End your message with exactly this question: "Soll ich mich darum kümmern?" ` +
    `Only after a yes do you add it to the wiki.]\n\n` +
    `${title}\n\n${cut ? text.slice(0, TRANSCRIPT_MAX_CHARS) : text}` +
    (cut ? `\n\n[The transcript is cut here, the rest is not shown to you.]` : '')
  );
}
