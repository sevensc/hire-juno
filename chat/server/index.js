// The chat server. Long-running by design — unlike src/web/server.js
// (a one-shot form that closes itself once submitted), this stays up
// until the person closes the terminal: a chat isn't "submitted", it's
// an ongoing thing to come back to.
//
// Same access-control shape as the installer's browser step though, and
// for the same reason: bound to 127.0.0.1 by default, a random one-time
// token in the URL so nothing else on the machine can open it by
// guessing a port. No accounts, no passwords — this runs on your own
// machine for you alone.
//
// `lan: true` (same local network only) binds to 0.0.0.0 instead —
// deliberately opt-in, never the default. The token is still the only
// gate at that point, over plain HTTP, against a live agent session
// with real Bash/file/git execution in the target repo ("allow all tools" skips
// even the permission prompt) — worth knowing before turning it on,
// which is why runChatServer prints an explicit warning when it does
// rather than silently widening what "reaching this chat" means.
//
// `socketPath` (the `--socket` flag) is the server variant: no TCP port
// and no URL token, the chat listens on a Unix domain socket instead.
// Who may connect is decided by the socket file's owner and group, so an
// authenticating reverse proxy in that group can reach it and other
// accounts on the same machine cannot. One instance still serves exactly
// one person: several people on one server each run their own instance
// under their own system account (see chat/README.md).

import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { connect as netConnect } from 'node:net';
import { chmodSync, existsSync, lstatSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir, networkInterfaces } from 'node:os';
import { basename, dirname, join as joinPath, resolve as resolvePath } from 'node:path';
import { fileURLToPath } from 'node:url';

import open from 'open';
import { WebSocketServer } from 'ws';

import { buildServerNote, createAdapter } from './agentAdapter.js';
import { waitUntilIdle } from './drain.js';
import { cleanRef as cleanGithubRef, createGithubAssigned, createGithubPreviews, createGithubSearch, githubOwnerOf } from './githubPreview.js';
import { createGithubAccount } from './githubAccount.js';
import { createGithubActions } from './githubActions.js';
import { buildMedia } from './media.js';
import { createPermissions, VIA_ALLOW_ALL, VIA_ALWAYS_ALLOW } from './permissions.js';
import { validateModelChoice } from './modelChoice.js';
import { writeLimitLog } from './limitLog.js';
import { WaitingMessages } from './waiting.js';
import { decideRelevance } from './gatekeeper.js';
import { extractMentions, extractVocativeAddresses } from './mentions.js';
import { findLayout, readRoster, readRosterCard, resolveAvatarPath } from './roster.js';
import { ATTACHMENT_MIME_TYPES, DEFAULT_SESSION_ID, openStore } from './store.js';
import { resolveWorkforce } from './workforceId.js';
import { activateGithubWorktree, activateWorktree, canOfferWorktree, worktreeIsStartRepo, worktreeToolAllowed } from './useWorktree.js';
import { createGithubRepos } from './githubRepos.js';
import { cleanUpFinishedWorktrees, worktreeOnClose } from './worktreeCleanup.js';
import { currentBranch, gitRoot, resolveGitDir } from './worktree.js';
import { addWorkforce, listWorkforces, removeWorkforce, setActiveWorkforce } from '../../shared/workforceRegistry.js';
import { getOrCreateSession, saveSessionPort } from '../../shared/chatSessions.js';
import { portToRemember } from '../../shared/portFlag.js';
import {
  TAKEN_OVER_NOTE,
  adoptCliSession,
  cliSessionInfo,
  createHandovers,
  listCliSessions,
  readCliTranscript,
  transferToTerminal,
  withNotes,
} from './cliSession.js';
import { loadToken, removeToken, saveToken } from './claudeToken.js';
import { connectRoom } from './roomClient.js';
import { reactionHint } from './reactions.js';
import { createPusher } from './pushNotify.js';
import { turnIceServers } from './turn.js';
import { ROOM_CHANNEL_ID, TEAM_NOTIFY_MODES, excerptOf, mentionsPerson, replyNote, roomContextLines, roomMentions, roomRow, shouldNotify, transcriptPrompt, transcriptWorthReading, unreadMentions } from './room.js';

// One colleague can now have several independent, parallel
// conversations running at once (e.g. one session per topic) — each is its own adapter
// instance (own SDK session, own permission state, own history), keyed
// by colleague *and* session rather than colleague alone.
// A message id from the client: kept only if it looks like a plain uuid.
function validMessageId(id) {
  return typeof id === 'string' && /^[A-Za-z0-9-]{8,64}$/.test(id) ? id : undefined;
}

function adapterKey(colleagueId, sessionId) {
  return `${colleagueId}::${sessionId || DEFAULT_SESSION_ID}`;
}

// How many automatic colleague-to-colleague relays a single channel
// message may trigger before the chain stops on its own and hands
// back to the human — each hop is a real, billed model turn, and
// colleagues can mention each other right back. The depth is a
// deliberate tradeoff between conversational reach and cost.
const MAX_RELAY_DEPTH = 4;

// Merges one 'session_info'/'usage' adapter update (see agentAdapter.js)
// into `statsMap`'s entry for `colleagueId`, in place. A pure function
// rather than a closure over the connection so it's unit-testable
// without a real adapter or WebSocket — see test/chat-stats.test.js.
// Anything else in `update` is ignored, so callers can pass adapter
// updates through unfiltered.
export function recordStats(statsMap, colleagueId, update) {
  if (update.type !== 'session_info' && update.type !== 'usage') return;
  const stats = statsMap.get(colleagueId) || {};
  if (update.type === 'session_info') {
    stats.model = update.model;
    stats.effort = update.effort;
  } else {
    stats.inputTokens = update.inputTokens;
    stats.outputTokens = update.outputTokens;
    stats.totalTokens = update.totalTokens;
    stats.costUsd = update.costUsd;
  }
  statsMap.set(colleagueId, stats);
}

const MODULE_DIR = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = joinPath(MODULE_DIR, '..', 'public');
// The same image README.md already uses as hire-juno's own mark
// (there's no separate abstract logo — Juno's icon does double duty),
// read once at module load like src/web/server.js reads it for the
// installer's own browser step.
const LOGO_PATH = joinPath(MODULE_DIR, '..', '..', 'src', 'web', 'assets', 'juno-icon.png');
const LOGO = readFileSync(LOGO_PATH);

// A `logo.png` sitting at
// the target repo's own root (next to CONSTITUTION.md/verfassung.md,
// the other place this app already reads directly out of that repo)
// overrides the built-in mark. Same shape as resolveAvatarPath in
// roster.js (a plain PNG at a fixed, well-known path — no config field
// to keep in sync with a second source of truth), just repo-root-scoped
// instead of per-colleague. Re-checked on every request rather than
// cached at startup: dropping a new logo.png in shouldn't need a server
// restart to take effect, same as swapping a colleague's own avatar.
export function resolveCustomLogo(dir) {
  const path = joinPath(dir, 'logo.png');
  try {
    return statSync(path).isFile() ? path : null;
  } catch {
    return null;
  }
}

// Neither api/avatar nor logo.png used to send any
// caching headers at all, so the browser had no way to know a given
// avatar/logo response was still good and would (heuristically, browser-
// dependent, not something to rely on) refetch the full file — and a
// colleague avatar here is routinely 2+ MB, unresized.
// renderSidebar() in app.js rebuilds the whole sidebar from scratch on
// every typing-state change alone, 19 call sites total — that's 19
// chances per avatar per session to redownload multiple MB each, over
// real WiFi once --lan is on, not instant localhost. `Last-Modified` +
// `If-Modified-Since` (no ETag needed — a file's mtime is a perfectly
// good validator here, one fs.statSync, no extra hashing) turns a cache
// hit into a bodyless 304 instead of resending the whole image; `no-cache`
// (not a long max-age) still means every load revalidates rather than
// blindly trusting a possibly-swapped avatar for some arbitrary window —
// cheap either way once the 304 path exists.
function sendCachedFile(req, res, filePath, contentType) {
  let stat;
  try {
    stat = statSync(filePath);
  } catch {
    res.writeHead(404).end('Not found.');
    return;
  }
  const lastModified = stat.mtime.toUTCString();
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Last-Modified', lastModified);
  if (req.headers['if-modified-since'] === lastModified) {
    res.writeHead(304).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': contentType }).end(readFileSync(filePath));
}

const CONTENT_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  // manifest.webmanifest is the one other
  // text file besides index.html that needs a placeholder filled in
  // (see TEMPLATED below), not a third kind of static file.
  '.webmanifest': 'application/manifest+json',
  // The speech model runtime for call transcripts (vendor/transformers, vendor/ort).
  '.mjs': 'text/javascript',
  '.wasm': 'application/wasm',
  // The background blur's person model (vendor/mediapipe).
  '.tflite': 'application/octet-stream',
  // Only for the two fixed files in VENDOR_FILES below.
  '.svg': 'image/svg+xml',
};

// The one subdirectory of public/ that is served: the GitHub mark for
// the "Report an issue" link (see public/vendor/github/README.md).
// An exact list, not a prefix match.
const VENDOR_FILES = new Set([
  'vendor/github/GitHub_Invertocat_Black.svg',
  'vendor/github/GitHub_Invertocat_White.svg',
]);

// This package's own version, shown in the issue template. Missing or
// unreadable is not an error: the template says "unknown".
const PACKAGE_VERSION = (() => {
  try {
    return JSON.parse(readFileSync(joinPath(MODULE_DIR, '..', '..', 'package.json'), 'utf8')).version;
  } catch {
    return undefined;
  }
})();

// index.html and manifest.webmanifest both carry placeholders — this is
// the exact set, not "any .html/.webmanifest file happens to work",
// since a mismatch here would substitute into (or skip) the wrong file
// silently.
const TEMPLATED = new Set(['index.html', 'manifest.webmanifest']);

// `req` (optional — omit for a caller with nothing to validate against)
// enables the exact same Last-Modified/If-Modified-Since dance
// sendCachedFile already does for avatars/logos above. This never had
// it before: every restart used to hand out a brand-new random
// port+token (see runChatServer's own history), so no browser could
// ever have a stale cached copy of *this* URL to begin with — a missing
// cache header was harmless. Now that a workforce's URL is sticky
// across restarts (shared/chatSessions.js), the same
// URL really can get requested again after app.js/styles.css changed
// server-side, and with no validator at all here, a phone's browser
// cache had nothing telling it to ever re-check — a browser that wasn't reloaded from a fresh tab
// could keep rendering an old, broken cached copy of styles.css (icons
// with no `.icon` sizing at all, rendering at raw SVG intrinsic size)
// after server updates.
function serveStatic(route, res, token, teamName, req) {
  const file = route === '' ? 'index.html' : route;
  // No traversal beyond the known, fixed set of static files this
  // module ships — a chat message is never a path, but staying
  // deliberate here costs nothing.
  const ext = '.' + file.split('.').pop();
  const runtimeFile = /^vendor\/(transformers|ort|mediapipe|rnnoise)\/[A-Za-z0-9._-]+$/.test(file);
  if (!CONTENT_TYPES[ext] || file.includes('..') || (file.includes('/') && !VENDOR_FILES.has(file) && !runtimeFile)) {
    res.writeHead(404).end('Not found.');
    return;
  }
  const filePath = joinPath(PUBLIC_DIR, file);
  let stat;
  try {
    stat = statSync(filePath);
  } catch {
    res.writeHead(404).end('Not found.');
    return;
  }
  const lastModified = stat.mtime.toUTCString();
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Last-Modified', lastModified);
  if (req && req.headers['if-modified-since'] === lastModified) {
    res.writeHead(304).end();
    return;
  }
  try {
    const body = readFileSync(filePath);
    if (TEMPLATED.has(file)) {
      // __TOKEN__: every fetch and the WebSocket both live under
      // /<token>/ (see the file header) — index.html needs it to talk
      // back to the server at all; manifest.webmanifest doesn't (its
      // start_url/scope are "." — relative to the manifest's own URL,
      // which already carries the token by the time a browser fetches
      // it), but templating it the same way costs nothing and means one
      // substitution path, not two. __TEAM_NAME__: manifest.webmanifest
      // only, the home-screen app name (see runChatServer's api/status,
      // same source of truth as the sidebar header/tab title).
      const rendered = body
        .toString('utf8')
        .replace(/__TOKEN__/g, token || '')
        .replace(/__TEAM_NAME__/g, teamName);
      res.writeHead(200, { 'Content-Type': CONTENT_TYPES[ext] }).end(rendered);
      return;
    }
    res.writeHead(200, { 'Content-Type': CONTENT_TYPES[ext] }).end(body);
  } catch {
    res.writeHead(404).end('Not found.');
  }
}

// A look at what a colleague actually changed in the
// repo she's working in (`targetDir`, the one this whole server was
// started against), without having to leave the chat for a terminal.
// `git status --porcelain=v1` output, one row per line: `XY PATH` for
// a normal entry, `XY OLD -> NEW` for a rename. `null` (not `[]`) means
// "couldn't ask" — no `.git` here, or `git` isn't on PATH — so the
// frontend can tell that apart from "asked, nothing changed".
function gitStatus(dir) {
  try {
    const out = execFileSync('git', ['status', '--porcelain=v1'], { cwd: dir, encoding: 'utf8' });
    return out
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const status = line.slice(0, 2);
        const rest = line.slice(3);
        const renameParts = rest.split(' -> ');
        const path = renameParts.length === 2 ? renameParts[1] : rest;
        return { status, path, label: rest };
      });
  } catch {
    return null;
  }
}

// `path` must be one of `gitStatus(dir)`'s own current entries — see
// the `api/git-diff` route below for why: this is the one thing that
// checks a client-supplied path against the filesystem at all, and
// `--no-index` (needed for an untracked file, which has no diff
// against anything to ask git for otherwise) doesn't respect the repo
// boundary the way a normal `git diff -- <path>` does.
function gitDiff(dir, filePath, isUntracked) {
  try {
    const args = isUntracked ? ['diff', '--no-index', '--', '/dev/null', filePath] : ['diff', '--', filePath];
    return execFileSync('git', args, { cwd: dir, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  } catch (err) {
    // `git diff --no-index` exits 1 when the two sides actually differ
    // (the normal, expected case here, not a failure) — its stdout is
    // still on the thrown error's own `.stdout`.
    return typeof err.stdout === 'string' ? err.stdout : null;
  }
}

// The first non-internal IPv4 address across all interfaces — "the"
// address on an ordinary single-NIC machine on one WiFi, which is the
// case this is for (same local network only). A machine with several
// active interfaces (VPN, a second adapter) may have more than one LAN
// address; this picks whichever `os.networkInterfaces()` lists first,
// not necessarily the one the phone on the same WiFi would actually
// reach — good enough to print as a likely URL, not guaranteed correct
// on every machine.
function lanAddress() {
  for (const iface of Object.values(networkInterfaces())) {
    for (const addr of iface || []) {
      if (addr.family === 'IPv4' && !addr.internal) return addr.address;
    }
  }
  return null;
}

// The chat servers running in this process, by workforce folder. A server
// that was switched away from keeps running while one of its colleagues is
// mid-turn (see 'switch_workforce'); switching back finds it here and goes to
// it, instead of starting a second server beside it that knows nothing of the
// running turn (and would resume the same SDK session a second time).
const runningServers = new Map(); // resolved folder -> { url, server, closing, name, status() }

// What the running servers know about their own workforce, for the others in
// this process: how many of the human's messages wait and whether a turn runs.
// Deliberately no url and no token: each server's access token is its own and
// must not travel through another server's answer.
export function workforcesStatus(servers = runningServers) {
  const out = [];
  for (const [path, entry] of servers) {
    if (entry.closing || !entry.status) continue;
    const { waiting, busy } = entry.status();
    out.push({ path, name: entry.name, waiting, busy });
  }
  return out;
}

// The text of --context-file, or '' when there is none or it cannot be read.
function readContextFile(path) {
  if (!path) return '';
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return '';
  }
}

// Binds `server` to a Unix domain socket. A socket file left behind by a
// crashed run is removed; one that still answers belongs to a running
// instance, and taking it over would cut that instance off.
export async function listenOnSocket(server, socketPath) {
  let stat = null;
  try {
    stat = lstatSync(socketPath);
  } catch {
    // nothing there yet
  }
  if (stat) {
    if (!stat.isSocket()) throw new Error(`${socketPath} exists and is not a socket. Remove it or choose another --socket path.`);
    const alive = await new Promise((done) => {
      const probe = netConnect(socketPath);
      probe.once('connect', () => { probe.destroy(); done(true); });
      probe.once('error', () => done(false));
    });
    if (alive) throw new Error(`Another chat is already listening on ${socketPath}.`);
    unlinkSync(socketPath);
  }
  await new Promise((done, fail) => {
    server.once('error', (err) => {
      // Socket paths are capped at a little over 100 bytes (the exact limit
      // depends on the OS); the bare EINVAL does not say so.
      if (err.code === 'EINVAL' && Buffer.byteLength(socketPath) > 100) {
        fail(new Error(`The --socket path is too long for a Unix socket (${Buffer.byteLength(socketPath)} bytes). Use a shorter one, e.g. under /run.`));
        return;
      }
      fail(err);
    });
    server.listen(socketPath, () => {
      server.removeAllListeners('error');
      done();
    });
  });
}

// `port`: a port fixed with `--port`; the server uses exactly that one or fails, with no fallback.
// `socketPath`: listen on this Unix domain socket instead of a TCP port (see the file header).
// `person`: on a socket server, the name of the person this instance belongs to.
// `contextFile`: on a socket server, a file whose text every colleague is given
// about this particular server; read again for every new session, so an edit
// applies without a restart.
// `room`: on a socket server, { socketPath, tokenFile } of the team room
// (chat/room/server.js); it then shows as the channel ROOM_CHANNEL_ID.
// `turn`: { url, secretFile } of a TURN server for video calls in that room.
// `githubLoginHeader`: on a socket server behind a login proxy that signs
// people in with GitHub, the request header that carries their GitHub name
// (e.g. "X-Auth-Request-User"); the profile then knows it without a token.
// `transcriptReader`: the id of the colleague who reads a call transcript as
// soon as it is posted to the room; none by default, then nobody does.
export function runChatServer({ targetDir = process.cwd(), openBrowser = true, onReady, lan = false, port: explicitPort = null, socketPath = null, person = '', contextFile = null, room = null, turn = null, githubLoginHeader = null, transcriptReader = null } = {}) {
  const runningKey = resolvePath(targetDir);
  const running = runningServers.get(runningKey);
  if (running && !running.closing) {
    onReady?.(running.url);
    if (openBrowser) open(running.url).catch(() => {});
    return Promise.resolve({ url: running.url, server: running.server });
  }
  return new Promise((resolve, reject) => {
    // Token and preferred port both come from the same persisted-per-path record
    // now (see shared/chatSessions.js), instead of a fresh random
    // token and an OS-assigned port every single launch. Which actual
    // port gets bound (the remembered one, or a fallback if that one's
    // taken) is decided down at server.listen() below.
    // On a socket there is no token: the socket's file permissions are the
    // gate, and the per-path record only exists to keep a TCP address stable.
    const session = socketPath ? { token: null, port: null } : getOrCreateSession(targetDir);
    const token = session.token;
    // Path segments that address this server: under /<token>/ on TCP, from
    // the root on a socket. null when the request is not for this server.
    const routeParts = (pathname) => {
      const parts = pathname.split('/').filter(Boolean);
      if (!token) return parts;
      return parts[0] === token ? parts.slice(1) : null;
    };
    // Registers whatever
    // `--dir` this launch points at, every time, not only the first.
    // Covers both a fresh install (which already registers itself at
    // the end of scaffolding — see install.js) and a repo that
    // predates this feature entirely and never went through that
    // (an existing workforce): the first time chat runs
    // against it at all, it's in the switcher from then on. Idempotent
    // (addWorkforce no-ops if the path's already there) and non-fatal
    // — a registry write failing here shouldn't stop the chat itself
    // from starting.
    try {
      // A socket-mode server serves the one workforce it was started for; it
      // does not register itself as the machine's active one.
      if (socketPath) throw new Error('socket mode');
      addWorkforce(targetDir);
      // Only after addWorkforce has vouched for it (folder exists, has
      // a team/ or mitarbeiter/ in it) — "active" is what the next bare
      // launch opens, so a path that isn't a workforce must never get
      // written there, or every following launch starts in a repo with
      // no colleagues in it.
      setActiveWorkforce(targetDir);
    } catch {
      // Not a workforce repo (no team/ or mitarbeiter/) or the folder
      // doesn't exist — readRoster below will surface that the same
      // way it always has; nothing new to report here.
    }
    // Only a socket server takes a Claude token from the chat: locally the
    // person signs in to Claude Code in a terminal as usual.
    let hasClaudeToken = socketPath ? loadToken() : null;
    // Push notifications to the person's devices (socket servers only).
    const pusher = socketPath ? createPusher({ subject: 'https://github.com/sevensc/hire-juno' }) : null;
    const workforce = resolveWorkforce(targetDir);
    const store = openStore({ workforceId: workforce?.id, baseDir: workforce?.baseDir });
    // A recognised usage limit: its structural fields go to the limit log
    // (see limitLog.js); what is sent on to the tabs is the notice without them.
    const limitLogFile = workforce?.id ? joinPath(workforce.baseDir, workforce.id, 'chat', 'limit-log.jsonl') : null;
    const takeLimitNotice = ({ log, ...notice }) => {
      writeLimitLog(limitLogFile, log);
      return notice;
    };
    if (!store.persisted) {
      console.log(
        '\nNo workforce ID found (CONSTITUTION.md/verfassung.md missing or still unfilled) — chat history will not survive a restart.'
      );
    }
    // One adapter instance per (colleague, session) for the life of the
    // server — it holds a live, running agent session; re-creating
    // that per message would drop conversation context and any
    // in-flight permission state. A channel turn always uses a
    // colleague's DEFAULT_SESSION_ID adapter (calling adapterFor with
    // just the colleagueId) — the extra, parallel sessions are for the
    // human's own side-by-side 1:1 conversations, not something a
    // channel needs to pick between.
    const adapters = new Map();
    // The folder she runs in for a conversation (also what the terminal
    // command changes into). A worktree of another repo does not move her:
    // she keeps the workforce folder as cwd (her agents and settings are
    // read from there) and the prompt names the worktree (see createAdapter).
    const conversationCwd = (colleagueId, sessionId) => {
      const own = store.getWorktrees(colleagueId, sessionId).find((w) => existsSync(w.path) && worktreeIsStartRepo(w.repoPath, targetDir));
      return own ? own.path : targetDir;
    };
    // A conversation's worktrees as the tabs show them.
    const worktreeList = (colleagueId, sessionId) =>
      store.getWorktrees(colleagueId, sessionId).map((w) => ({ branch: w.branch, path: w.path, repoName: basename(w.repoPath || gitRoot(targetDir) || '') }));
    // The conversation's worktrees still on disk (all repositories).
    const conversationWorktrees = (colleagueId, sessionId) => store.getWorktrees(colleagueId, sessionId).filter((w) => existsSync(w.path));
    // Conversations handed to the terminal: the chat leaves their session alone.
    const handovers = createHandovers();
    // Conversations just pointed at a terminal session: the first message
    // after that tells her she now answers in the chat (the session itself
    // still ends in the terminal, so she would otherwise answer as if there).
    const takenOver = new Set();
    const adapterFor = (colleagueId, sessionId = DEFAULT_SESSION_ID) => {
      const key = adapterKey(colleagueId, sessionId);
      if (!adapters.has(key)) {
        const colleague = readRoster(targetDir).find((c) => c.id === colleagueId);
        if (!colleague) return null;
        // Picks up right where a previous process left off, if this
        // (colleague, session) ever ran before and got that far (see
        // store.js's adapter_sessions table and agentAdapter.js's
        // onSessionId) — `undefined` for a first-ever conversation, which
        // createAdapter/ClaudeAdapter both already treat as "start fresh".
        const resume = store.getAdapterSession(colleagueId, sessionId) || undefined;
        // The model picked for this conversation in its settings, if any.
        const model = store.getModelChoice(colleagueId, sessionId) || undefined;
        // Works in her conversation's own worktree when it has one (and the
        // folder is still there), otherwise in the workforce folder.
        const worktree = store.getWorktree(colleagueId, sessionId);
        const cwd = conversationCwd(colleagueId, sessionId);
        // Worktrees of other repositories: working-directory roots of her
        // session as well, and named in her prompt.
        const otherWorktrees = conversationWorktrees(colleagueId, sessionId).filter((w) => w.path !== cwd);
        // Remote mode without picked repositories: no writing or running.
        const mode = store.getConversationMode(colleagueId, sessionId);
        const remoteLocked = mode === 'remote' && !conversationWorktrees(colleagueId, sessionId).length;
        // She may move the conversation into a worktree herself (a tool of
        // hers, see useWorktree.js), if it can have one.
        let replaceWhenIdle = false;
        // Her own tool makes a worktree of a repo on this machine: local mode only.
        const useWorktree = mode === 'local' && canOfferWorktree({ workforceId: workforce?.id, existing: worktree })
          ? ({ repoPath } = {}) => {
              const result = activateWorktree({ store, workforceId: workforce?.id, repoDir: targetDir, repoPath, colleagueId, sessionId });
              if (result.ok) result.cwdIsWorktree = worktreeIsStartRepo(result.repoPath, targetDir);
              if (result.ok && result.created) {
                // She is mid-turn: this adapter is replaced once it is idle.
                replaceWhenIdle = true;
                broadcast({
                  type: 'worktree_changed',
                  colleagueId,
                  sessionId,
                  branch: result.branch,
                  path: result.path,
                  repoName: basename(result.repoPath),
                  worktrees: worktreeList(colleagueId, sessionId),
                });
              }
              return result;
            }
          : undefined;
        const adapter = createAdapter(colleague, {
          targetDir,
          cwd,
          resume,
          model,
          useWorktree,
          worktrees: otherWorktrees,
          remoteLocked,
          serverNote: socketPath ? buildServerNote({ server: true, person, context: readContextFile(contextFile) }) : '',
        });
        adapter.onIdle = () => {
          if (!replaceWhenIdle) return;
          adapter.close?.();
          if (adapters.get(key) === adapter) adapters.delete(key);
        };
        // Set once here, not per-message like onUpdate/onPermissionRequest
        // below (bindAdapter) — this is bookkeeping, not delivery to a
        // particular browser tab.
        adapter.onSessionId = (sdkSessionId) => store.saveAdapterSession(colleagueId, sessionId, sdkSessionId);
        // The saved session id points at a conversation the CLI no longer
        // has: forget it and drop this adapter, so the next message starts a
        // fresh session instead of failing the same way every time.
        adapter.onStaleResume = () => {
          store.clearAdapterSession(colleagueId, sessionId);
          adapter.close?.();
          if (adapters.get(key) === adapter) adapters.delete(key);
        };
        adapters.set(key, adapter);
      }
      return adapters.get(key);
    };

    // Model/effort/token stats per (colleague, session), shown in the UI.
    // Session-lifetime state, not persisted (a
    // server restart gets fresh values anyway, same as the adapters
    // themselves), but kept here rather than only inside the WS
    // connection closure so a browser reload doesn't lose it — see
    // `api/colleague-stats` below.
    const colleagueStats = new Map();
    // What the last run reported, so the header survives a restart.
    for (const [colleagueId, sessionId, stats] of store.getAllStats()) {
      colleagueStats.set(adapterKey(colleagueId, sessionId), stats);
    }
    const rememberStats = (key, update) => {
      if (update.type !== 'session_info' && update.type !== 'usage') return;
      const [colleagueId, sessionId] = key.split('::');
      store.saveStats(colleagueId, sessionId, colleagueStats.get(key));
    };

    // Mirrors the client's own pendingTrail/thinkingStreaming (see
    // chat/src/app.js) so a finished reply can be persisted with its
    // trail attached (see bindAdapter below), not just relayed live and
    // then lost on the next reload or restart.
    // Keyed by adapterKey(colleagueId, sessionId), same as `adapters`.
    // Messages sent while a turn was running, per conversation (see waiting.js).
    const waitingYou = new WaitingMessages(store);
    // History rows of messages that still wait carry that, so a reloaded tab
    // draws them as waiting (with Withdraw) instead of as read.
    const withWaitingMarks = (rows, colleagueId, sessionId) => {
      const key = adapterKey(colleagueId, sessionId);
      const entries = waitingYou.list(key);
      if (!entries.length) return rows;
      const canCancel = Boolean(adapters.get(key)?.canCancel);
      return rows.map((row) => {
        const entry = entries.find((e) => e.id === row.id && e.uuid);
        return entry ? { ...row, waiting: { id: entry.uuid, kind: entry.kind, canCancel } } : row;
      });
    };
    const pendingTrails = new Map(); // key -> [{kind:'tool_use', name, input}]
    const pendingThinking = new Map(); // key -> accumulated thinking text of the in-progress turn
    const pendingText = new Map(); // key -> accumulated reply text of the in-progress turn (live bubble)

    // The gatekeeper isn't a colleague — it's a shared, anonymous
    // classifier call, so its usage doesn't fit colleagueStats' per-
    // colleague shape. This is a running
    // total across every decideRelevance() call since the server
    // started (see gatekeeper.js's own usage return value).
    const gatekeeperUsage = { calls: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0, costUsd: 0 };
    function recordGatekeeperUsage(usage) {
      if (!usage) return;
      gatekeeperUsage.calls += 1;
      gatekeeperUsage.inputTokens += usage.inputTokens;
      gatekeeperUsage.outputTokens += usage.outputTokens;
      gatekeeperUsage.totalTokens += usage.totalTokens;
      gatekeeperUsage.costUsd += usage.costUsd;
    }

    // Sessions beyond the implicit default one, per colleague — few and
    // long-lived like channels, worth caching. Loaded lazily since most
    // colleagues will only ever have the one, implicit session.
    const sessionsByColleague = new Map();
    function sessionsFor(colleagueId) {
      if (!sessionsByColleague.has(colleagueId)) {
        sessionsByColleague.set(colleagueId, store.listSessions(colleagueId));
      }
      return sessionsByColleague.get(colleagueId);
    }

    // The tabs: her pre-sessions conversation (while it has messages and was
    // not ended) first, then the sessions.
    const listedSessions = (colleagueId) => [
      ...(store.defaultListed(colleagueId)
        ? [{ id: DEFAULT_SESSION_ID, colleagueId, title: 'Earlier conversation', createdAt: null }]
        : []),
      ...sessionsFor(colleagueId),
    ];

    // "Allow all tools" and "Always allow <tool>", per 1:1 session and per
    // channel member. In memory only (see permissions.js).
    const permissions = createPermissions({
      file: socketPath ? joinPath(homedir(), '.hire-juno', `permissions-${workforce?.id || 'chat'}.json`) : null,
    });
    // The key for the conversation a message names: a channel member when
    // it carries a channelId, else a 1:1 session.
    const permissionKey = (p) =>
      p.channelId ? adapterKey(p.colleagueId, p.channelId) : adapterKey(p.colleagueId, p.sessionId);

    // Channels are few and long-lived, worth keeping in memory rather
    // than re-querying the store on every mention lookup.
    const channelsById = new Map(store.listChannels().map((c) => [c.id, c]));
    // A colleague answering in a channel needs a name for the human's turn;
    // without one she cannot say who she is answering. Naming the user here
    // is not a per-message identity check (nothing verifies who is typing)
    // but a statement about this deployment: by default the server binds to
    // 127.0.0.1 only and the URL carries a random one-time token (see the
    // file header), so reaching this chat already requires the same
    // local-machine access a terminal session would. `--lan` (see
    // runChatServer) is where that stops being true: anyone on the same
    // network with the link is "reaching this chat" too and is still
    // answered as the user. Whether that is acceptable depends on who else
    // is on that network, which this file cannot judge.
    // On a socket server one instance belongs to one person, so the name
    // given with --person is used instead.
    const OPERATOR_NAME = (socketPath && person) || 'You';
    const displayNameFor = (senderId) =>
      senderId === 'you' ? OPERATOR_NAME : readRoster(targetDir).find((c) => c.id === senderId)?.name || senderId;

    // Issue and PR previews for GitHub links in a conversation (via `gh`).
    // The person's own GitHub token, if they set one (else `gh` as it is
    // signed in here); every GitHub call of the chat itself goes through it.
    const githubAccount = createGithubAccount();
    const githubEnv = () => githubAccount.env();
    const githubPreview = createGithubPreviews({ env: githubEnv });
    // "/issue …" and "/pr …" search, by default in the GitHub account the
    // workforce repo's origin belongs to.
    const githubSearch = createGithubSearch({ env: githubEnv });
    // The profile's "assigned to you" lists.
    const githubAssigned = createGithubAssigned({ env: githubEnv });
    // What a preview card can do: close/reopen, labels, assignees, board column.
    const githubActions = createGithubActions({ env: githubEnv });
    // GitHub repositories as the base of a conversation's worktree.
    const githubRepos = createGithubRepos({ env: githubEnv });
    const githubAccountChanged = () => {
      githubPreview.clear();
      githubSearch.clear();
      githubAssigned.clear();
    };
    let githubOwner;
    const workforceGithubOwner = () => {
      if (githubOwner === undefined) {
        try {
          githubOwner = githubOwnerOf(execFileSync('git', ['-C', targetDir, 'remote', 'get-url', 'origin'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000 }));
        } catch {
          githubOwner = null;
        }
      }
      return githubOwner;
    };
    const server = createServer(async (req, res) => {
      if (githubLoginHeader && socketPath) {
        const signedIn = req.headers[githubLoginHeader.toLowerCase()];
        if (typeof signedIn === 'string' && githubAccount.noteSignIn(signedIn)) githubAssigned.clear();
      }
      const url = new URL(req.url, 'http://127.0.0.1');
      const parts = routeParts(url.pathname);

      if (!parts) {
        res.writeHead(403).end('Not found.');
        return;
      }
      const route = parts.join('/');

      try {
        if (req.method === 'GET' && route === 'api/status') {
          // Channels are gone after a restart when the workforce ID is
          // missing/unfilled — the exact
          // condition store.js already logs to the terminal, but that's
          // easy to miss. Surfacing it in the UI itself means the next
          // person doesn't have to go read server output to find out
          // why nothing survives a restart.
          //
          // `teamName`: the sidebar header carries the
          // team's own name instead of the hardcoded product name
          // "hire-juno" — the workforce id is the one place a team
          // already names itself (the workforce id
          // is assigned once and never changes), so this
          // reuses it rather than inventing a second, unrelated name
          // field to keep in sync. Falls back to the product name when
          // there's no workforce configured yet (see store.persisted's
          // own comment above), same as the header always showed before
          // this existed.
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({
              persisted: store.persisted,
              teamName: workforce?.id || 'hire-juno',
              version: PACKAGE_VERSION,
              // Present only on a socket server: whether a Claude token is set. Never the token.
              ...(socketPath ? { claudeToken: hasClaudeToken ? 'set' : 'missing', pushKey: pusher.publicKey(), person } : {}),
            })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/colleagues') {
          // Sidebar preview needs each colleague's latest main-thread
          // message alongside the on-disk profile fields readRoster
          // already returns — one merge here rather than a second
          // round-trip per colleague from the client.
          const lastMessages = store.getLastMessages();
          const roster = readRoster(targetDir).map((colleague) => ({
            ...colleague,
            lastMessage: lastMessages.get(colleague.id) || null,
          }));
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(roster));
          return;
        }

        if (req.method === 'GET' && route === 'api/workforces-status') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(workforcesStatus()));
          return;
        }

        if (req.method === 'GET' && route === 'api/workforces') {
          // Read-only list, same GET-route convention
          // as api/colleagues/api/channels above; adding/switching are
          // mutations and go over the WebSocket instead (see
          // 'add_workforce'/'switch_workforce'/'remove_workforce'
          // below), same split this app already draws everywhere else
          // (even the branding-logo upload goes over the socket, not a
          // POST route).
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(listWorkforces(targetDir))
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/avatar') {
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const avatarPath = resolveAvatarPath(targetDir, colleagueId);
          if (!avatarPath) {
            res.writeHead(404).end('No avatar.');
            return;
          }
          sendCachedFile(req, res, avatarPath, 'image/png');
          return;
        }

        if (req.method === 'GET' && route === 'logo.png') {
          const customLogo = resolveCustomLogo(targetDir);
          // The built-in LOGO buffer (no custom logo.png set) has no
          // file on disk to stat — served as before, uncached, but it's
          // the 512x512 asset already checked into this package, not a
          // multi-MB user upload, so the same problem doesn't apply.
          if (customLogo) {
            sendCachedFile(req, res, customLogo, 'image/png');
          } else {
            res.writeHead(200, { 'Content-Type': 'image/png' }).end(LOGO);
          }
          return;
        }

        if (req.method === 'GET' && route === 'api/history') {
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(withWaitingMarks(store.getHistory(colleagueId, sessionId), colleagueId, sessionId))
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/subagent-threads') {
          // Sessions live in memory only: a window left "running" by one that
          // is gone (restart, closed session) would never get its end and so
          // never offer to be closed.
          store.finishOrphanedSubagentThreads((ownerId, sessionId) => adapters.has(adapterKey(ownerId, sessionId)));
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(store.listSubagentThreads())
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/attachment') {
          const attachment = store.getAttachment(Number(url.searchParams.get('id')));
          if (!attachment) {
            res.writeHead(404).end('Not found.');
            return;
          }
          // Only image types are ever stored (see store.js); nosniff keeps
          // the browser from guessing a different type from the bytes.
          res.writeHead(200, {
            'Content-Type': attachment.mimeType,
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'private, max-age=31536000, immutable',
          }).end(attachment.data);
          return;
        }

        if (req.method === 'GET' && route === 'api/search') {
          // Search across everything — messages and channel messages
          // together, main threads only (same scope as getLastMessages
          // — see its own comment), merged and re-sorted by recency so
          // the sidebar's global search doesn't have to care which
          // table a hit came from.
          const q = (url.searchParams.get('q') || '').trim();
          if (!q) {
            res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify([]));
            return;
          }
          const messageHits = store.searchMessages(q).map((hit) => ({
            kind: 'colleague',
            colleagueId: hit.colleagueId,
            role: hit.role,
            text: hit.text,
            createdAt: hit.createdAt,
          }));
          const channelHits = store.searchChannelMessages(q).map((hit) => ({
            kind: 'channel',
            channelId: hit.channelId,
            senderId: hit.senderId,
            text: hit.text,
            createdAt: hit.createdAt,
          }));
          const merged = [...messageHits, ...channelHits]
            .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
            .slice(0, 50);
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(merged));
          return;
        }

        if (req.method === 'GET' && route === 'api/sessions') {
          const colleagueId = url.searchParams.get('colleagueId') || '';
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(listedSessions(colleagueId))
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/profile') {
          // Her card for the view shown when no conversation is open.
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const colleague = readRoster(targetDir).find((c) => c.id === colleagueId);
          const card = colleague ? readRosterCard(targetDir, colleague) : null;
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ card }));
          return;
        }

        if (req.method === 'GET' && route === 'api/permissions') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(permissions.snapshot())
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/channels') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify([...(roomState.enabled ? [roomChannel()] : []), ...channelsById.values()])
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/colleague-stats') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(Object.fromEntries(colleagueStats))
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/cli-session') {
          // What the terminal needs to continue this 1:1 conversation. Not for
          // channels or subagent windows (the client never asks for them; an
          // unknown id answers unavailable), and nothing before the first turn.
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          const known = readRoster(targetDir).some((c) => c.id === colleagueId);
          const info = cliSessionInfo({
            sdkSessionId: known ? store.getAdapterSession(colleagueId, sessionId) : null,
            cwd: known ? conversationCwd(colleagueId, sessionId) : null,
          });
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({ ...info, handedOver: handovers.has(adapterKey(colleagueId, sessionId)) })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/cli-sessions') {
          // Terminal sessions this 1:1 conversation could take over: started
          // in the CLI, in the conversation's own folder, and not already
          // used by any conversation of the chat.
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          const known = readRoster(targetDir).some((c) => c.id === colleagueId);
          const sessions = known
            ? listCliSessions({ cwd: conversationCwd(colleagueId, sessionId), exclude: store.allAdapterSessionIds() })
            : [];
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ sessions }));
          return;
        }

        if (req.method === 'GET' && route === 'api/commands') {
          // Her slash commands and skills for the composer's "/" list, asked
          // of a session of hers that is already running (the list is the
          // same in all of them). Unlike api/models this never starts one:
          // each session is a process of its own, and typing "/" should
          // not cost one. Not running yet: `started: false`.
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          const own = adapters.get(adapterKey(colleagueId, sessionId));
          const adapter = own || [...adapters.entries()].find(([k]) => k.startsWith(`${colleagueId}::`))?.[1] || null;
          let commands = null;
          if (adapter && typeof adapter.supportedCommands === 'function') {
            try {
              commands = await adapter.supportedCommands();
            } catch {
              commands = null;
            }
          }
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({
              started: Boolean(adapter),
              supported: Array.isArray(commands),
              commands: (commands || [])
                // Internal ones ("__…") and ones the CLI marks as removed stay out.
                .filter((c) => c && /^[A-Za-z0-9][A-Za-z0-9:_-]{0,63}$/.test(c.name || '') && !/^\(removed\)/i.test(c.description || ''))
                .map((c) => ({ name: c.name, description: String(c.description || '').slice(0, 300), argumentHint: String(c.argumentHint || '').slice(0, 80) })),
            })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/models') {
          // What the conversation's settings dialog offers. Asked of the
          // colleague's own adapter, so opening the dialog starts her
          // session if it isn't running yet — the same thing the first
          // message would do. A backend without a model choice (Copilot)
          // or a failing SDK call answers `supported: false` and the
          // dialog simply leaves the section out.
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          // Not while the terminal has the session: asking would start it.
          const adapter = handovers.has(adapterKey(colleagueId, sessionId)) ? null : adapterFor(colleagueId, sessionId);
          let models = null;
          if (adapter && typeof adapter.supportedModels === 'function') {
            try {
              models = await adapter.supportedModels();
            } catch {
              models = null;
            }
          }
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({
              supported: Array.isArray(models),
              models: (models || []).map((m) => ({
                value: m.value,
                displayName: m.displayName,
                description: m.description,
                resolvedModel: m.resolvedModel,
              })),
              choice: store.getModelChoice(colleagueId, sessionId),
            })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/gatekeeper-usage') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(gatekeeperUsage)
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/usage-limits') {
          // Rate limits are per Claude.ai account, not per colleague —
          // any already-running Claude adapter can answer for all of
          // them, so this just asks the first one that supports it
          // (Copilot's ACP adapter doesn't — see getRateLimits()'s own
          // comment in claude.js). Null with no colleague messaged yet
          // this run rather than spinning up an adapter (and its
          // subprocess) purely to answer a stats question.
          const adapter = [...adapters.values()].find((a) => typeof a.getRateLimits === 'function');
          const rateLimits = adapter ? await adapter.getRateLimits() : null;
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ rateLimits }));
          return;
        }

        if (req.method === 'GET' && route === 'api/open-questions') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(roomState.enabled ? roomState.questions : null)
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/github-preview') {
          const ref = cleanGithubRef(Object.fromEntries(url.searchParams));
          if (!ref) {
            res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: 'invalid' }));
            return;
          }
          const preview = await githubPreview(ref);
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(preview));
          return;
        }

        if (req.method === 'GET' && route === 'api/media') {
          // Shared pictures, links and documents: of one conversation
          // (colleagueId + sessionId, or channelId), or of all (all=1).
          const all = url.searchParams.get('all') === '1';
          const colleagueId = url.searchParams.get('colleagueId') || null;
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          const channelId = url.searchParams.get('channelId') || null;
          const roster = readRoster(targetDir);
          const nameOf = (id) => roster.find((c) => c.id === id)?.name || id;
          const titles = new Map();
          const sessionTitle = (cid, sid) => {
            if (!sid || sid === DEFAULT_SESSION_ID) return '';
            if (!titles.has(cid)) titles.set(cid, new Map(store.listSessions(cid).map((x) => [x.id, x.title])));
            return titles.get(cid).get(sid) || '';
          };
          const where = (item) => {
            if (item.colleagueId) {
              const title = sessionTitle(item.colleagueId, item.sessionId);
              return title ? `${nameOf(item.colleagueId)} · ${title}` : nameOf(item.colleagueId);
            }
            if (item.channelId === ROOM_CHANNEL_ID) return '#team';
            return `#${channelsById.get(item.channelId)?.name || 'channel'}`;
          };
          const who = (item) => {
            if (item.memberId !== undefined) return item.agent ? item.agent.name : item.memberId === roomState.you?.id ? 'You' : item.memberName;
            if (item.sender === 'you') return 'You';
            if (item.colleagueId) return item.sender === 'system' ? '' : nameOf(item.colleagueId);
            return nameOf(item.sender);
          };
          const inRoom = roomState.enabled && (all || channelId === ROOM_CHANNEL_ID);
          const stored = all ? store.media({ all: true })
            : colleagueId ? store.media({ colleagueId, sessionId })
            : channelId && channelId !== ROOM_CHANNEL_ID ? store.media({ channelId })
            : { pictures: [], linkMessages: [] };
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(
            JSON.stringify(buildMedia({ stored, roomMessages: inRoom ? roomState.messages : [], where, who }))
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/github-repos') {
          // The repositories a conversation's worktree can start from: those
          // of the workforce repo's GitHub account.
          const owner = workforceGithubOwner();
          let body;
          try {
            body = { owner, repos: owner ? await githubRepos.list(owner) : [] };
          } catch (err) {
            body = { owner, repos: [], error: err.code === 'ENOENT' ? 'unavailable' : 'failed' };
          }
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(body));
          return;
        }

        if (req.method === 'GET' && route === 'api/github-options') {
          // The choices for a card's Labels, Assign and Board menus.
          const ref = cleanGithubRef(Object.fromEntries(url.searchParams));
          const what = url.searchParams.get('what');
          if (!ref || !['labels', 'assignees', 'boards'].includes(what)) {
            res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: 'invalid' }));
            return;
          }
          let body;
          try {
            body = { options: what === 'labels' ? await githubActions.labelOptions(ref) : what === 'assignees' ? await githubActions.assigneeOptions(ref) : await githubActions.boards(ref) };
          } catch (err) {
            body = { error: err.message };
          }
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(body));
          return;
        }

        if (req.method === 'GET' && route === 'api/github-account') {
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(
            JSON.stringify({ ...(await githubAccount.account()), canSetToken: Boolean(socketPath) })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/github-assigned') {
          const { login } = await githubAccount.account();
          const lists = login ? await githubAssigned(login) : { needsLogin: true };
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify({ login, ...lists }));
          return;
        }

        if (req.method === 'GET' && route === 'api/github-search') {
          const kind = url.searchParams.get('kind') === 'pull' ? 'pull' : 'issue';
          const words = (url.searchParams.get('q') || '').trim();
          const owner = workforceGithubOwner();
          // all=1: closed and merged ones too (the dropdown's switch).
          const found = words ? await githubSearch(words, kind, owner, { all: url.searchParams.get('all') === '1' }) : { results: [] };
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify({ ...found, owner }));
          return;
        }

        if (req.method === 'GET' && route === 'api/room-artifact') {
          const id = Number(url.searchParams.get('id'));
          const artifact = roomConnection && Number.isInteger(id) ? await roomConnection.getArtifact(id) : null;
          res.writeHead(artifact ? 200 : 404, { 'Content-Type': 'application/json' }).end(JSON.stringify(artifact));
          return;
        }

        if (req.method === 'GET' && route === 'api/room-attachment') {
          const id = Number(url.searchParams.get('id'));
          const attachment = roomConnection && Number.isInteger(id) ? await roomConnection.getAttachment(id) : null;
          if (!attachment || !ATTACHMENT_MIME_TYPES.includes(attachment.mimeType)) {
            res.writeHead(404).end('Not found.');
            return;
          }
          res.writeHead(200, {
            'Content-Type': attachment.mimeType,
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'private, max-age=31536000, immutable',
          }).end(Buffer.from(attachment.data, 'base64'));
          return;
        }

        if (req.method === 'GET' && route === 'api/ice') {
          // ICE servers for a video call in the team room: the TURN server
          // given with --turn-url, with short-lived credentials made from
          // --turn-secret-file (the "TURN REST" scheme), else none.
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({ you: roomState.you, iceServers: turn ? turnIceServers(turn, roomState.you?.id || 'user') : [] })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/channel-history') {
          const channelId = url.searchParams.get('channelId') || '';
          if (channelId === ROOM_CHANNEL_ID && roomState.enabled) {
            const known = new Set(readRoster(targetDir).map((c) => c.id));
            res.writeHead(200, { 'Content-Type': 'application/json' }).end(
              JSON.stringify(roomState.messages.map((m) => roomRow(m, roomState.you?.id, known)))
            );
            return;
          }
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify(store.getChannelHistory(channelId))
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/worktree') {
          // Whether this conversation can have its own worktree (a git repo
          // and a workforce id to keep it under) and the one it has.
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          const list = worktreeList(colleagueId, sessionId);
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({
              // The folder to branch from may also be named by the person.
              available: Boolean(workforce?.id),
              mode: store.getConversationMode(colleagueId, sessionId),
              worktree: list[0] || null,
              worktrees: list,
            })
          );
          return;
        }

        // Which folder the changes dialog reads: the conversation's own
        // worktree when `colleagueId` (+ `sessionId`) name one that still
        // exists, otherwise `targetDir`. Channels and subagent threads send
        // no colleagueId and so get `targetDir`.
        const gitScope = () => {
          const colleagueId = url.searchParams.get('colleagueId') || '';
          const sessionId = url.searchParams.get('sessionId') || DEFAULT_SESSION_ID;
          const worktree = colleagueId ? store.getWorktree(colleagueId, sessionId) : null;
          return resolveGitDir(targetDir, worktree);
        };

        if (req.method === 'GET' && route === 'api/git-status') {
          const { dir, isWorktree } = gitScope();
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(
            JSON.stringify({ cwd: dir, branch: currentBranch(dir), worktree: isWorktree, files: gitStatus(dir) })
          );
          return;
        }

        if (req.method === 'GET' && route === 'api/git-diff') {
          const filePath = url.searchParams.get('path') || '';
          // Cross-checked against gitStatus()'s own current output
          // rather than trusting the query param directly — `git diff
          // --no-index` (needed below for an untracked file) will
          // happily diff *any* two filesystem paths, repo or not, so
          // an unchecked `path` here would turn this into a generic
          // "read a file this server process can see" endpoint. Only
          // a path git itself currently reports as changed in the
          // chosen folder gets through.
          const { dir } = gitScope();
          const known = (gitStatus(dir) || []).find((f) => f.path === filePath);
          const diff = known ? gitDiff(dir, filePath, known.status.includes('?')) : null;
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ diff }));
          return;
        }

        if (req.method === 'GET') {
          serveStatic(route, res, token, workforce?.id || 'hire-juno', req);
          return;
        }

        res.writeHead(404).end('Not found.');
      } catch (err) {
        res.writeHead(500).end(String(err));
      }
    });

    // The WebSocket carries the actual conversation: one client
    // connection, messages tagged with which colleague they're for —
    // a real ACP adapter will forward session/update notifications
    // over the same socket as they stream in.
    const wss = new WebSocketServer({ noServer: true });

    // Every currently-open tab/browser
    // this server instance is serving. Used to be one `safeSend`
    // *per connection*, so only whichever tab most recently sent a
    // message got any live update at all (see bindAdapter's own old
    // comment: "delivery has to be pinned to the connection" — true for
    // reconnect-takes-over, wrong for "two tabs open at once"). Nothing
    // in this app targets one specific tab over another anywhere, so a
    // flat broadcast to everyone currently connected is the whole fix.
    const connections = new Set();

    // Pending tool-permission requests, keyed by a request id neither
    // side invents twice — server-wide now (used to be one Map per
    // connection, same reasoning as `connections` above): a broadcast
    // permission_request can be answered from *any* currently open tab,
    // not just the one whose turn triggered it. The first
    // `permission_response` for a given id resolves it and removes the
    // entry; every other tab still showing the same prompt gets told to
    // dismiss it (see the 'permission_response' handler below).
    const pendingPermissions = new Map();

    const broadcast = (payload) => {
      const json = JSON.stringify(payload);
      for (const conn of connections) {
        if (conn.readyState === conn.OPEN) conn.send(json);
      }
      if (pusher) pushIfAway(payload);
    };

    // A finished reply or someone else's message in a channel reaches the
    // person's devices as a push notification, but only while no tab of
    // the chat is in view (tabs report that, see 'visibility'): a phone
    // keeps a backgrounded connection open for a while.
    // A tab counts as in view only while it says so and still answers the
    // heartbeat below: a phone freezes a closed app before it can report
    // being hidden, and its connection stays open without answering.
    const HEARTBEAT_MS = 10000;
    // In view: the tab said so within the last 25 seconds (it repeats that
    // every 10 seconds from its own code, which a phone freezes in the
    // background) and still answers the connection heartbeat.
    const isInView = (c) =>
      c.readyState === c.OPEN &&
      c.visible !== false &&
      Date.now() - (c.lastSeen || 0) < 25000 &&
      Date.now() - (c.lastPong || 0) < 2 * HEARTBEAT_MS + 1000;
    const heartbeat = pusher
      ? setInterval(() => {
          for (const c of connections) {
            if (c.readyState !== c.OPEN) continue;
            if (Date.now() - (c.lastPong || 0) > 6 * HEARTBEAT_MS) {
              c.terminate();
              continue;
            }
            try { c.ping(); } catch { /* closing */ }
          }
        }, HEARTBEAT_MS)
      : null;
    heartbeat?.unref?.();

    const pushIfAway = (payload) => {
      const inView = [...connections].some(isInView);
      if (inView || !pusher.count()) return;
      let title = null;
      if (payload.type === 'message' && payload.role === 'colleague' && payload.colleagueId && !payload.channelId) {
        title = displayNameFor(payload.colleagueId);
      } else if (payload.type === 'channel_message' && payload.senderId !== 'you' && payload.senderId !== 'system' && payload.notify !== false) {
        const channelName = payload.channelId === ROOM_CHANNEL_ID ? 'team' : channelsById.get(payload.channelId)?.name || 'channel';
        const from = payload.senderName || displayNameFor(payload.senderId);
        title = payload.channelId === ROOM_CHANNEL_ID && mentionsPerson(payload.text, roomState.you?.name)
          ? `${from} mentioned you in #team`
          : `#${channelName} — ${from}`;
      }
      if (!title) return;
      const body = String(payload.text || '').replace(/\s+/g, ' ').slice(0, 180);
      // `open`: the conversation a tap on the notification leads to.
      const open = payload.channelId ? { channelId: payload.channelId } : { colleagueId: payload.colleagueId, sessionId: payload.sessionId || DEFAULT_SESSION_ID };
      pusher.notify({ title, body, tag: payload.channelId || payload.colleagueId, open }).catch(() => {});
    };

    // A conversation's context reset or cleared chat takes its sub-agent
    // windows with it (they are part of what she remembers).
    const subagentThreadExists = (id) => store.listSubagentThreads().some((t) => t.id === id);
    const dropSubagentThreadsOf = (colleagueId, sessionId) => {
      const ids = store.deleteSubagentThreadsOf(colleagueId, sessionId);
      for (const id of ids) pendingTrails.delete(`sub:${id}`);
      if (ids.length) broadcast({ type: 'subagent_removed', ids });
    };

    // The team room (socket servers only): the people of the workforce in
    // one conversation, shown here as a channel. Messages live in the room,
    // not in this instance's store. A colleague answers there only when
    // this instance's own person @mentions her, and then on this person's
    // Claude account; her reply goes to the room labelled as hers.
    const roomState = { enabled: Boolean(socketPath && room), connected: false, you: null, members: [], messages: [], questions: [], readUpTo: 0, receipts: [] };
    // What the tabs need about reading: who read this person's messages (only
    // about their own), and the messages addressed to them they have not read.
    const roomReadInfo = () => {
      const open = unreadMentions(roomState.messages, roomState.readUpTo, roomState.you);
      return { receipts: roomState.receipts, unreadMentions: open.count, firstUnreadMention: open.firstId };
    };
    let lastUnreadSent = '';
    const broadcastRoomUnread = () => {
      const { unreadMentions: count, firstUnreadMention } = roomReadInfo();
      const key = `${count}:${firstUnreadMention}`;
      if (key === lastUnreadSent) return;
      lastUnreadSent = key;
      broadcast({ type: 'room_unread', unreadMentions: count, firstUnreadMention });
    };
    // This person's choice of which team room messages notify them, kept in
    // ~/.hire-juno like the other per-person settings of a socket server.
    const teamNotifyFile = joinPath(homedir(), '.hire-juno', 'team-notifications.json');
    let teamNotify = 'all';
    try {
      const saved = JSON.parse(readFileSync(teamNotifyFile, 'utf8')).mode;
      if (TEAM_NOTIFY_MODES.includes(saved)) teamNotify = saved;
    } catch {
      // not chosen yet
    }
    const roomChannel = () => ({
      id: ROOM_CHANNEL_ID,
      name: 'team',
      memberIds: readRoster(targetDir).map((c) => c.id),
      room: { connected: roomState.connected, members: roomState.members, you: roomState.you, notify: teamNotify, readUpTo: roomState.readUpTo, ...roomReadInfo() },
    });
    const broadcastRoomMessage = (message) => {
      const known = new Set(readRoster(targetDir).map((c) => c.id));
      const row = roomRow(message, roomState.you?.id, known);
      // `notify`: whether this message notifies this person (their setting).
      const notify = shouldNotify(teamNotify, message, roomState.you);
      broadcast({
        channelId: ROOM_CHANNEL_ID, type: 'channel_message', senderId: row.sender_id, senderName: row.sender_name, text: row.text, artifact: row.artifact,
        roomId: row.room_id, replyTo: row.reply_to, reactions: row.reactions,
        ...(row.attachments ? { attachments: row.attachments } : {}), notify,
      });
    };
    const roomConnection = roomState.enabled
      ? connectRoom({
          socketPath: room.socketPath,
          tokenFile: room.tokenFile,
          onWelcome: ({ you, members, messages, questions = [], readUpTo = 0, receipts = [] }) => {
            roomState.questions = questions;
            roomState.readUpTo = readUpTo;
            roomState.receipts = receipts;
            broadcast({ type: 'open_questions', questions });
            roomState.you = you;
            roomState.members = members;
            roomState.messages = messages;
            // `synced`: the room's history is here now, tabs can load it.
            lastUnreadSent = '';
            broadcast({ type: 'room_state', connected: true, members, you, synced: true, readUpTo, ...roomReadInfo() });
          },
          onMessage: (message) => {
            roomState.messages.push(message);
            if (roomState.messages.length > 500) roomState.messages.splice(0, roomState.messages.length - 500);
            broadcastRoomMessage(message);
            broadcastRoomUnread();
          },
          // A document of the room (and its card) was deleted, by anybody.
          onArtifactDeleted: ({ id, messageIds = [] }) => {
            roomState.messages = roomState.messages.filter((m) => !messageIds.includes(m.id));
            broadcast({ type: 'room_artifact_deleted', id, messageIds });
            broadcastRoomUnread();
          },
          // A message (with its pictures) was deleted by the person who wrote it.
          onMessageDeleted: (id) => {
            roomState.messages = roomState.messages.filter((m) => m.id !== id);
            for (const m of roomState.messages) if (m.replyTo?.id === id) m.replyTo = { ...m.replyTo, excerpt: '' };
            broadcast({ type: 'room_message_deleted', id });
            broadcastRoomUnread();
          },
          // Somebody read further in what this person wrote.
          onReceipt: ({ reader, upTo, at }) => {
            const known = roomState.receipts.find((r) => r.reader.id === reader.id);
            if (known) Object.assign(known, { upTo: Math.max(known.upTo, upTo), at });
            else roomState.receipts.push({ reader, upTo, at });
            broadcast({ type: 'room_receipt', reader, upTo, at });
          },
          // This person's own cursor moved (read in a tab, here or on another device).
          onCursor: (upTo) => {
            roomState.readUpTo = Math.max(roomState.readUpTo, upTo);
            broadcast({ type: 'room_cursor', upTo: roomState.readUpTo });
            broadcastRoomUnread();
          },
          onSignal: (from, data) => broadcast({ type: 'call_signal', from, data }),
          onReactions: (messageId, reactions) => {
            const message = roomState.messages.find((m) => m.id === messageId);
            if (message) message.reactions = reactions;
            broadcast({ type: 'room_reactions', channelId: ROOM_CHANNEL_ID, roomId: messageId, reactions });
          },
          onQuestions: (questions) => {
            roomState.questions = questions;
            broadcast({ type: 'open_questions', questions });
          },
          onCleared: () => {
            roomState.messages = [];
            broadcast({ type: 'chat_cleared', channelId: ROOM_CHANNEL_ID });
          },
          onState: (connected) => {
            roomState.connected = connected;
            broadcast({ type: 'room_state', connected, members: roomState.members });
          },
        })
      : null;

    // Worktrees whose pull request is merged or closed are removed (rule 2
    // in worktreeCleanup.js): checked a minute after start, then every five
    // minutes. The conversation is told, and its next message runs outside
    // the removed folder.
    const checkFinishedWorktrees = () =>
      cleanUpFinishedWorktrees({
        store,
        repos: githubRepos,
        isBusy: (colleagueId, sessionId) => Boolean(adapters.get(adapterKey(colleagueId, sessionId))?.busy),
        onRemoved: ({ colleagueId, sessionId, branch, repo, pr }) => {
          const key = adapterKey(colleagueId, sessionId);
          adapters.get(key)?.close?.();
          adapters.delete(key);
          const text = `Work done: pull request #${pr.number} in ${repo} is ${pr.state === 'MERGED' ? 'merged' : 'closed'}, so the worktree of branch ${branch} in that repository was removed.`;
          store.appendMessage(colleagueId, sessionId, 'system', text);
          broadcast({ colleagueId, sessionId, type: 'message', role: 'system', text });
          const list = worktreeList(colleagueId, sessionId);
          broadcast({ type: 'worktree_changed', colleagueId, sessionId, ...(list[0] || { branch: null, path: null, repoName: null }), worktrees: list });
        },
      }).catch((err) => console.error(`Worktree cleanup: ${err.message}`));
    setTimeout(checkFinishedWorktrees, 60 * 1000).unref?.();
    setInterval(checkFinishedWorktrees, 5 * 60 * 1000).unref?.();

    // One turn of a colleague in the room, on this person's account; her
    // reply goes to the room labelled as hers.
    const runRoomTurn = async (colleagueId, prompt, attachments = []) => {
      if (handovers.has(adapterKey(colleagueId, DEFAULT_SESSION_ID))) return;
      const colleague = readRoster(targetDir).find((c) => c.id === colleagueId);
      const adapter = adapterFor(colleagueId, ROOM_CHANNEL_ID);
      if (!adapter || !colleague) return;
      const key = adapterKey(colleagueId, ROOM_CHANNEL_ID);
      let answered = false;
      let failed = false;
      adapter.onUpdate = (update) => {
        if (update.type === 'limit_notice') {
          broadcast({ channelId: ROOM_CHANNEL_ID, colleagueId, ...takeLimitNotice(update) });
          return;
        }
        if (update.type === 'message') {
          // A turn can end with an empty text (only tool calls, or stopped early): that is no answer.
          if (!String(update.text || '').trim()) return;
          answered = true;
          roomConnection.post(update.text, { id: colleague.id, name: colleague.name });
          return;
        }
        if (update.type.startsWith('subagent_') || update.type === 'message_read') return;
        recordStats(colleagueStats, key, update);
        rememberStats(key, update);
        broadcast({ channelId: ROOM_CHANNEL_ID, colleagueId, ...update });
      };
      adapter.onPermissionRequest = (request) => {
        const via = permissions.decide(key, request.toolName);
        if (via) return Promise.resolve({ allow: true, via });
        return new Promise((resolve) => {
          const requestId = randomUUID();
          const asked = { channelId: ROOM_CHANNEL_ID, colleagueId, type: 'permission_request', requestId, ...request };
          pendingPermissions.set(requestId, { resolve, asked });
          broadcast(asked);
        });
      };
      broadcast({ channelId: ROOM_CHANNEL_ID, colleagueId, type: 'channel_typing', active: true });
      // The turn runs here, so only this person's chat knows she is writing;
      // the others hear it through the room (nothing stored), renewed while
      // she works so a lost "done" does not leave it standing.
      const tellRoom = (active) => roomConnection?.signal('*', { kind: 'agent_typing', tab: 'typing', agent: { id: colleague.id, name: colleague.name }, active });
      tellRoom(true);
      const renew = setInterval(() => tellRoom(true), 20000);
      try {
        await adapter.sendMessage(prompt, attachments);
      } catch (err) {
        // The turn failed: said in the room, not left as a colleague who only started typing.
        failed = true;
        broadcast({ channelId: ROOM_CHANNEL_ID, type: 'channel_message', senderId: 'system', text: `${colleague.name} could not answer: ${err.message}` });
      } finally {
        // A turn that ends without any reply (its process was stopped, say)
        // looks like a colleague who typed and went quiet: said in the room.
        if (!answered && !failed) {
          broadcast({ channelId: ROOM_CHANNEL_ID, type: 'channel_message', senderId: 'system', text: `${colleague.name} stopped without an answer.` });
        }
        clearInterval(renew);
        tellRoom(false);
        broadcast({ channelId: ROOM_CHANNEL_ID, colleagueId, type: 'channel_typing', active: false });
      }
    };

    // A call transcript has just been posted: the wiki curator reads it, says
    // what is worth keeping and asks before she does anything.
    const handleTranscript = (title, content) => {
      if (!transcriptReader || !transcriptWorthReading(content)) return;
      const curator = readRoster(targetDir).find((c) => c.id === transcriptReader);
      if (!curator) return;
      const people = roomState.members.map((m) => m.name).join(', ');
      runRoomTurn(curator.id, transcriptPrompt({ operator: OPERATOR_NAME, people, title, content })).catch(() => {});
    };

    // The person's own message in the room: posted there (it comes back as
    // the room's echo, which is what the tabs show), then every colleague it
    // @mentions answers from this instance.
    // `replyTo`: the id of the room message this answers; when it is a
    // colleague's, she answers (no @ needed). An older tab sends her id
    // instead. `reaction`: a quick reaction key (see reactions.js).
    // `attachments`: pictures as the browser sends them ({ name, mimeType,
    // data }); the room keeps them, mentioned colleagues get them too.
    // `callContext`: for a request spoken in a call, the last minutes of the
    // transcript; it goes to the colleague with the request and is not stored.
    const postToRoom = async (text, { replyTo = null, reaction = null, attachments = [], callContext = '' } = {}) => {
      // Waits for the room's echo: the person's message reaches the tabs
      // before a colleague starts typing, else it would look like it was
      // written during her answer (and be shown below it, as waiting).
      const answered = Number.isInteger(replyTo) ? roomState.messages.find((m) => m.id === replyTo) || null : null;
      if (!roomConnection || !(await roomConnection.postAndWait(text, null, attachments, answered ? replyTo : null))) {
        broadcast({ channelId: ROOM_CHANNEL_ID, type: 'channel_message', senderId: 'system', text: 'The team room is not reachable right now; the message was not sent.' });
        return;
      }
      const roster = readRoster(targetDir);
      const targets = roomMentions(text, roster);
      const replyColleague = answered ? answered.agent?.id : typeof replyTo === 'string' ? replyTo : null;
      if (replyColleague && roster.some((c) => c.id === replyColleague) && !targets.includes(replyColleague)) targets.push(replyColleague);
      const hint = reactionHint(reaction);
      for (const colleagueId of targets) {
        const people = roomState.members.map((m) => m.name).join(', ');
        const context = roomContextLines(roomState.messages.slice(-12, -1));
        const prompt =
          `[Team room — the shared group chat of the people here (${people}), not a private chat. ` +
          `${OPERATOR_NAME} mentioned you; your reply is posted to the room for everyone. ` +
          `Only answer what you were asked.]\n` +
          (context ? `${context}\n` : '') +
          (callContext
            ? `[The request below was spoken in a video call and written down by speech recognition, so wording may be off. The last minutes of the call:\n${callContext}]\n`
            : '') +
          `[Team room] ${OPERATOR_NAME}${answered ? replyNote({ ...answered, excerpt: excerptOf(answered.text) }) : ''}: ${text}` +
          (hint ? `\n[${hint}]` : '');
        await runRoomTurn(colleagueId, prompt, attachments);
      }
    };

    server.on('upgrade', (req, socket, head) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      const parts = routeParts(url.pathname);
      if (!parts || parts[0] !== 'ws' || parts.length !== 1) {
        socket.destroy();
        return;
      }
      wss.handleUpgrade(req, socket, head, (ws) => {
        connections.add(ws);
        ws.lastPong = Date.now();
        ws.lastSeen = Date.now();
        ws.on('pong', () => { ws.lastPong = Date.now(); });
        ws.on('close', () => connections.delete(ws));

        // A tab that opens (or reloads) while a colleague is mid-turn only
        // hears the rest of the stream; what came before — thinking, reply
        // text so far, tool lines — is told to it once, here. Only for
        // turns still running (an adapter that is not busy has nothing live).
        // Sent always, also empty: it is the whole truth about running turns,
        // and the tab clears what is no longer running. Asked for again when
        // a tab comes back into view ('get_live_state').
        const sendLiveState = () => {
          const turns = [];
          for (const [key, adapter] of adapters) {
            if (!adapter.busy) continue;
            const thinking = pendingThinking.get(key);
            const text = pendingText.get(key);
            const trail = pendingTrails.get(key);
            // Messages written during the turn that are still not read: the tab
            // draws them as waiting again (with a Withdraw button if possible).
            const waiting = waitingYou
              .list(key)
              .filter((e) => e.uuid)
              .map((e) => ({ id: e.uuid, kind: e.kind, canCancel: Boolean(adapter.canCancel) }));
            if (!thinking && !text && !trail?.length && !waiting.length) continue;
            const [colleagueId, sessionId] = key.split('::');
            turns.push({ colleagueId, sessionId, thinking, text, trail, waiting });
          }
          ws.send(JSON.stringify({ type: 'live_state', turns }));
          // A colleague may be waiting for an answer that was asked before
          // this tab was there (a reload, a second device): it is asked again.
          for (const { asked } of pendingPermissions.values()) if (asked) ws.send(JSON.stringify(asked));
        };
        sendLiveState();

        // Bound on the adapter itself, not passed into each
        // sendMessage() call — see agentAdapter.js. A colleague can run
        // a Task subagent in the background and reply right away; that
        // subagent's own updates then arrive well after any single
        // sendMessage() call has resolved, so delivery has to be pinned
        // to the adapter's lifetime, not the request. Re-bound on every
        // message any connection sends this colleague — harmless now
        // that `onUpdate` broadcasts (see `broadcast` above) to every
        // open tab regardless of which one triggered the (re)bind; it
        // used to matter more, back when delivery went to only the one
        // connection that happened to bind last.
        const bindAdapter = (adapter, colleagueId, sessionId) => {
          const key = adapterKey(colleagueId, sessionId);
          adapter.onUpdate = (update) => {
            if (update.type === 'limit_notice') {
              broadcast({ colleagueId, sessionId, ...takeLimitNotice(update) });
              return;
            }
            // The session took up a waiting message (the exact moment, not an
            // estimate from a tool result): it stops waiting everywhere.
            if (update.type === 'message_read') {
              if (waitingYou.remove(key, update.uuid)) {
                broadcast({ type: 'message_read', colleagueId, sessionId, id: update.uuid });
              }
              return;
            }
            // Same three update types the client's own trail-building
            // switch reacts to (see the socket handler in
            // chat/src/app.js) — collected here too so the finished
            // 'message' below can persist them, not just relay them live.
            //
            // `trail` (only set for the 'message' branch) used to be
            // computed here purely for store.appendMessage below, never
            // broadcast — with two tabs open on the same
            // conversation, a tab that wasn't connected for the whole
            // turn only ever sees the tool_use/thinking_delta events
            // that happened to stream in *while it was listening*, so
            // its own client-built trail was silently missing whatever
            // came before. Every tab now gets the exact trail that was
            // just persisted, not just whichever fragments it personally
            // overheard — see the client's own 'message' case for the
            // matching half of this fix.
            let trail;
            if (update.type.startsWith('subagent_')) {
              // A sub-agent window is kept like a conversation of its own
              // (see store.js, subagent_threads): the brief when it starts,
              // its tool lines collected on the way, the report with that
              // trail when it ends.
              const subKey = `sub:${update.id}`;
              let endTrail;
              if (update.type === 'subagent_start') {
                const created = store.createSubagentThread({
                  id: update.id,
                  ownerId: colleagueId,
                  sessionId,
                  subagentType: update.subagentType,
                  description: update.taskDescription,
                });
                if (created && update.prompt) store.appendMessage(subKey, sessionId, 'you', update.prompt);
              } else if (update.type === 'subagent_tool_use') {
                if (!pendingTrails.has(subKey)) pendingTrails.set(subKey, []);
                pendingTrails.get(subKey).push({ kind: 'tool_use', name: update.name, input: update.input });
              } else if (update.type === 'subagent_sent') {
                // What the colleague sent the sub-agent after its start.
                if (subagentThreadExists(update.id) && update.text) {
                  store.appendMessage(subKey, sessionId, 'you', update.text);
                }
              } else if (update.type === 'subagent_message') {
                // Text between tool calls: stored in arrival order, with the
                // tool lines collected since the last message as its trail.
                const subTrail = pendingTrails.get(subKey) || [];
                pendingTrails.delete(subKey);
                endTrail = subTrail;
                if (subagentThreadExists(update.id) && update.text) {
                  store.appendMessage(subKey, sessionId, 'colleague', update.text, subTrail);
                }
              } else if (update.type === 'subagent_end') {
                const subTrail = pendingTrails.get(subKey) || [];
                pendingTrails.delete(subKey);
                endTrail = subTrail;
                // A window the user closed meanwhile has no row any more:
                // nothing is stored for it.
                if (subagentThreadExists(update.id)) {
                  // The report is often the last text block again: not stored twice.
                  const rows = store.getHistory(subKey);
                  const last = rows[rows.length - 1];
                  const same = last?.role === 'colleague' && last.text === (update.report || '') && !subTrail.length;
                  if (!same) store.appendMessage(subKey, sessionId, 'colleague', update.report || '', subTrail);
                  store.finishSubagentThread(update.id);
                }
              }
              broadcast({ colleagueId, sessionId, ...update, ...(endTrail ? { trail: endTrail } : {}) });
              return;
            }
            if (update.type === 'tool_use') {
              if (!pendingTrails.has(key)) pendingTrails.set(key, []);
              pendingTrails.get(key).push({ kind: 'tool_use', id: update.id, name: update.name, input: update.input });
            } else if (update.type === 'tool_done') {
              // A tool result is where a message sent mid-turn gets folded
              // into the turn (see waiting.js), so it no longer waits.
              waitingYou.folded(key);
              // How the call was allowed, kept with the trail so it is still
              // shown after a reload.
              const entry = (pendingTrails.get(key) || []).find((e) => e.id && e.id === update.id);
              if (entry) entry.approval = update.approval;
            } else if (update.type === 'thinking_delta') {
              pendingThinking.set(key, (pendingThinking.get(key) || '') + update.text);
            } else if (update.type === 'delta') {
              pendingText.set(key, (pendingText.get(key) || '') + update.text);
            } else if (update.type === 'message') {
              pendingText.delete(key);
              trail = pendingTrails.get(key) || [];
              if (pendingThinking.has(key)) {
                trail.push({ kind: 'thinking', text: pendingThinking.get(key) });
                pendingThinking.delete(key);
              }
              pendingTrails.delete(key);
              store.appendMessage(colleagueId, sessionId, update.role, update.text, trail);
              // This turn is over: everything that arrived while it ran
              // belongs behind this reply (see store.moveToEnd). The oldest
              // of those is what the colleague starts next, so it stops
              // waiting; the rest keep waiting under their new ids.
              waitingYou.afterReply(key);
            }
            recordStats(colleagueStats, key, update);
            rememberStats(key, update);
            broadcast(trail ? { colleagueId, sessionId, ...update, trail } : { colleagueId, sessionId, ...update });
          };
          adapter.onPermissionRequest = (request) => {
            // Allowed ahead of time ("allow all tools" / "always allow"):
            // skip the round trip entirely. Checked fresh on every request
            // (not captured once at bind time) so a change mid-conversation
            // takes effect on the very next tool call.
            const via = permissions.decide(key, request.toolName);
            if (via) return Promise.resolve({ allow: true, via });
            // Files inside the conversation's own worktrees: free to work on.
            if (worktreeToolAllowed(conversationWorktrees(colleagueId, sessionId).map((w) => w.path), request.toolName, request.input)) {
              return Promise.resolve({ allow: true, via: 'own worktree' });
            }
            return new Promise((resolve) => {
              const requestId = randomUUID();
              const asked = { colleagueId, sessionId, type: 'permission_request', requestId, ...request };
              pendingPermissions.set(requestId, { resolve, asked });
              broadcast(asked);
            });
          };
        };

        // Posts one message into a channel, persists it, shows it to
        // whoever's watching, and — this is the "talk to each other"
        // part — dispatches it to every @mentioned
        // member so she can reply. Her reply recurses back through
        // this same function one level deeper, so she can mention
        // someone else in turn. `depth` is what stops that from
        // running forever: each hop is a real, billed turn.
        //
        // A channel-triggered turn gets the exact same streaming and
        // tool-permission treatment as a 1:1 chat (same as in a normal
        // chat) — the only difference is
        // where the updates are addressed (channelId+colleagueId
        // instead of just colleagueId) and that the final `message`
        // isn't written to that colleague's own DM history, it's
        // routed back through this function as her channel reply.
        //
        // Who gets dispatched to: an explicit @name (or @all/@everyone,
        // see mentions.js) always wins, for free and unambiguously. If
        // nobody was named AND the sender is the human, the gatekeeper
        // (gatekeeper.js) decides, so colleagues can recognize themselves
        // as relevant rather than needing to be tagged every single time
        // the human writes something.
        //
        // The gatekeeper never runs for a colleague-authored message,
        // though: a plain "Moin zusammen" from the human could make
        // both colleagues reply, and each reply ("was liegt an?", "was
        // gibt's?") is itself a question the gatekeeper judged worth
        // relaying, so the two of them kept re-inviting each other
        // turn after turn until the hop limit cut it off. A
        // human message addressing the group is one-way
        // by default — it doesn't imply the group should then start
        // talking *to each other* about it. A colleague can still pull
        // another one in deliberately, the same way she always
        // could — by writing an explicit @name — but an unaddressed
        // colleague reply now never fans back out on its own.
        async function relayChannelMessage(channelId, senderId, text, depth, attachments = []) {
          const channel = channelsById.get(channelId);
          if (!channel) return;
          // Images are stored with the message (store.js, attachments
          // table), so they survive a reload; the broadcast below still
          // carries the bytes for whoever is watching live.
          store.appendChannelMessage(channelId, senderId, text, attachments);
          broadcast({ channelId, type: 'channel_message', senderId, text, attachments });

          // When two channel messages are written back
          // to back, whoever answered the second one had no idea it
          // was a continuation of the first — because a colleague's live
          // session only ever sees the channel messages she was actually
          // dispatched for (explicit @mention or a gatekeeper hit), not
          // the full channel log. A message that skipped her is simply
          // invisible to her model context, even though it's sitting
          // right there in the channel history everyone can see in the
          // UI. Full history replay would fix that completely but costs
          // a turn's worth of tokens on every single dispatch; the
          // chosen approach is narrower — bring the one immediately preceding turn
          // back, cheap insurance against exactly the two-messages-in-a-
          // row case above, not a general backfill. Skipped when she
          // wrote that previous turn herself (it's already in her own
          // session) or when there isn't one yet. Fetched before the
          // gatekeeper call below too — see recentTurns.
          const history = store.getChannelHistory(channelId);
          const previousTurn = history.length >= 2 ? history[history.length - 2] : null;

          // Loaded once here (not just inside the gatekeeper fallback
          // below, where it used to live) — extractVocativeAddresses
          // needs it for every sender, human or colleague, same as
          // extractMentions above it.
          const roster = readRoster(targetDir);
          let targets = extractMentions(text, channel.memberIds, senderId);
          // A colleague (or the human) addressing someone by plain name
          // instead of "@name" — see extractVocativeAddresses for why
          // this runs regardless of sender and stays deterministic
          // rather than falling through to the gatekeeper below.
          const nameIndex = new Map(roster.map((c) => [c.name.toLowerCase(), c.id]));
          const vocative = extractVocativeAddresses(text, nameIndex, channel.memberIds, senderId);
          if (vocative.length) targets = [...new Set([...targets, ...vocative])];
          if (targets.length === 0 && senderId === 'you') {
            // See gatekeeper.js for why explicit @mention skips this
            // entirely (free, deterministic, unambiguous) and this only
            // runs as the fallback for a message from the human that
            // named no one.
            const candidates = channel.memberIds
              .filter((id) => id !== senderId)
              .map((id) => roster.find((c) => c.id === id))
              .filter(Boolean)
              .map((c) => ({ id: c.id, name: c.name, role: c.role }));
            // A short, trailing slice of history so the classifier can
            // recognize a bare reply ("1. go. 2. ok.") as continuing an
            // open question, not judge it in a vacuum — see
            // gatekeeper.js's own comment on why this was silently
            // dropping exactly that case. `history` already has the
            // just-appended current message as its last row, so this
            // slices *before* it and excludes it explicitly.
            const priorTurns = history.slice(0, -1).slice(-6);
            const recentTurns = priorTurns.map(
              (row) => `${displayNameFor(row.sender_id)}: ${row.text}`
            );
            const decision = await decideRelevance({
              senderName: displayNameFor(senderId),
              text,
              members: candidates,
              recentTurns,
            });
            targets = decision.relevant;
            recordGatekeeperUsage(decision.usage);
            broadcast({ type: 'gatekeeper_usage', ...gatekeeperUsage });
          }
          if (targets.length === 0) return;

          if (depth >= MAX_RELAY_DEPTH) {
            const notice = 'Automatic relay stopped here (reached the hop limit) — mention them directly to keep going.';
            store.appendChannelMessage(channelId, 'system', notice);
            broadcast({ channelId, type: 'channel_message', senderId: 'system', text: notice });
            return;
          }

          for (const colleagueId of targets) {
            // Her main conversation is with the terminal: a channel turn would write into it.
            if (handovers.has(adapterKey(colleagueId, DEFAULT_SESSION_ID))) continue;
            const adapter = adapterFor(colleagueId);
            if (!adapter) continue;

            // Same update types a 1:1 turn produces (delta, thinking_delta,
            // tool_use, permission_request, message) — just tagged with
            // channelId so the frontend renders them in the channel view
            // instead of that colleague's own DM thread. `message` is the
            // one type that isn't forwarded as-is: it becomes her channel
            // reply, persisted and dispatched exactly like the human's own
            // channel message was above.
            adapter.onUpdate = (update) => {
              if (update.type === 'limit_notice') {
                broadcast({ channelId, colleagueId, ...takeLimitNotice(update) });
                return;
              }
              if (update.type === 'message') {
                relayChannelMessage(channelId, colleagueId, update.text, depth + 1);
                return;
              }
              // Subagent panels are a DM-only concept for now (they hang
              // off a colleague's own sidebar entry) — not supported from
              // a channel turn yet, so these are dropped rather than fed
              // into state that assumes a 1:1 context.
              if (update.type.startsWith('subagent_')) return;
              if (update.type === 'message_read') return; // waiting messages exist for 1:1 only
              recordStats(colleagueStats, adapterKey(colleagueId, DEFAULT_SESSION_ID), update);
              rememberStats(adapterKey(colleagueId, DEFAULT_SESSION_ID), update);
              broadcast({ channelId, colleagueId, ...update });
            };
            adapter.onPermissionRequest = (request) => {
              const via = permissions.decide(adapterKey(colleagueId, channelId), request.toolName);
              if (via) return Promise.resolve({ allow: true, via });
              return new Promise((resolve) => {
                const requestId = randomUUID();
                const asked = { channelId, colleagueId, type: 'permission_request', requestId, ...request };
                pendingPermissions.set(requestId, { resolve, asked });
                broadcast(asked);
              });
            };

            broadcast({ channelId, colleagueId, type: 'channel_typing', active: true });
            // A colleague answering in a channel
            // would have no idea anyone else was even there — "[Channel #Name]
            // Sender: text" names the channel and whoever spoke last,
            // never who else is in it. Reads as a stylistic prefix on an
            // otherwise ordinary 1:1 line, not a signal that this is a
            // shared space with named other members she could address
            // directly the same way a human would in a real group chat.
            // Sent on every single turn, not just the first, so it
            // survives however far back a colleague's own context
            // window reaches — one line is cheap compared to silently
            // wrong social context on every reply.
            const otherMembers = channel.memberIds
              .filter((id) => id !== colleagueId)
              .map((id) => displayNameFor(id));
            const channelContext =
              `[Channel #${channel.name} — a shared channel, not a private chat. ` +
              `With you here: ${otherMembers.join(', ')}.]\n`;
            const backfill =
              previousTurn && previousTurn.sender_id !== colleagueId
                ? `[Channel #${channel.name}] ${displayNameFor(previousTurn.sender_id)}: ${previousTurn.text}\n`
                : '';
            const prompt = `${channelContext}${backfill}[Channel #${channel.name}] ${displayNameFor(senderId)}: ${text}`;
            try {
              await adapter.sendMessage(prompt, attachments);
            } finally {
              broadcast({ channelId, colleagueId, type: 'channel_typing', active: false });
            }
          }
        }

        ws.on('message', async (raw) => {
          let payload;
          try {
            payload = JSON.parse(raw.toString('utf8'));
          } catch {
            return;
          }

          if (payload.type === 'permission_response') {
            const pending = pendingPermissions.get(payload.requestId);
            if (!pending) return; // late answer to a request nobody is waiting on anymore
            pendingPermissions.delete(payload.requestId);
            // `via`: set by the browser when the answer also switched on a
            // standing permission (the card's "Always allow <tool>" or
            // "Allow all tools"), so the trail can say so. Only these two
            // values are taken over.
            const via = [VIA_ALWAYS_ALLOW, VIA_ALLOW_ALL].includes(payload.via) ? payload.via : undefined;
            pending.resolve({ allow: Boolean(payload.allow), message: payload.message, via });
            // The request itself went out to every open tab (see
            // bindAdapter/relayChannelMessage's own broadcast calls); now
            // that one tab has answered it, every other tab still
            // showing the same requestId needs telling to drop its own
            // copy of the card (see app.js's 'permission_resolved'
            // handler). Broadcasting back to the answering tab too is
            // harmless — it already cleared its own card locally before
            // sending this (see app.js's respondToPermission).
            broadcast({ type: 'permission_resolved', requestId: payload.requestId });
            return;
          }

          if (payload.type === 'create_session') {
            const id = randomUUID();
            const colleagueId = payload.colleagueId;
            if (!colleagueId || !readRoster(targetDir).some((c) => c.id === colleagueId)) return;
            const title = (payload.title || '').trim().slice(0, 80) || 'New session';
            store.createSession(id, colleagueId, title);
            const session = { id, colleagueId, title, createdAt: new Date().toISOString() };
            sessionsByColleague.set(colleagueId, [...sessionsFor(colleagueId), session]);
            // requestId: lets the tab that asked send its first message into it.
            const requestId = typeof payload.requestId === 'string' ? payload.requestId.slice(0, 64) : undefined;
            broadcast({ type: 'session_created', colleagueId, session, requestId });
            return;
          }

          if (payload.type === 'close_session') {
            // Ends a conversation: her process stops, the tab goes away, the
            // messages stay stored. Her pre-sessions conversation only leaves
            // the tabs; a channel turn still runs on it.
            const colleagueId = payload.colleagueId;
            const sessionId = payload.sessionId;
            const fail = (message) => broadcast({ type: 'session_close_failed', colleagueId, sessionId, message });
            if (!colleagueId || !sessionId) return;
            if (!listedSessions(colleagueId).some((session) => session.id === sessionId)) return;
            const key = adapterKey(colleagueId, sessionId);
            const adapter = adapters.get(key);
            if (adapter?.busy) {
              fail('She is still answering. End the session once she is done.');
              return;
            }
            // Its worktree goes with it, unless work would be lost: then the
            // tab asks first and sends `discard` (see worktreeCleanup.js).
            const onClose = worktreeOnClose(store, colleagueId, sessionId, { discard: payload.discard === true });
            if (onClose.action === 'confirm') {
              ws.send(JSON.stringify({ type: 'session_close_confirm', colleagueId, sessionId, dirty: onClose.dirty, unpushed: onClose.unpushed, repos: onClose.repos.map((p) => basename(p)) }));
              return;
            }
            adapter?.close?.();
            adapters.delete(key);
            handovers.remove(key);
            if (sessionId === DEFAULT_SESSION_ID) {
              store.closeDefault(colleagueId);
            } else {
              store.closeSession(sessionId, colleagueId);
              sessionsByColleague.set(colleagueId, sessionsFor(colleagueId).filter((session) => session.id !== sessionId));
            }
            dropSubagentThreadsOf(colleagueId, sessionId);
            broadcast({ type: 'session_closed', colleagueId, sessionId });
            return;
          }

          if (payload.type === 'set_team_notify') {
            if (!TEAM_NOTIFY_MODES.includes(payload.mode)) return;
            teamNotify = payload.mode;
            try {
              writeFileSync(teamNotifyFile, JSON.stringify({ mode: teamNotify }) + '\n', { mode: 0o600 });
            } catch (err) {
              console.error(`Could not save the notification setting: ${err.message}`);
            }
            broadcast({ type: 'team_notify', mode: teamNotify });
            return;
          }

          if (payload.type === 'question_add' || payload.type === 'question_done') {
            roomConnection?.send({ type: payload.type, text: payload.text, source: payload.source, id: payload.id });
            return;
          }

          if (payload.type === 'room_artifact') {
            if (roomConnection && typeof payload.title === 'string' && typeof payload.content === 'string') {
              roomConnection.postArtifact(payload.kind, payload.title, payload.content);
              if (payload.kind === 'transcript') handleTranscript(payload.title, payload.content);
            }
            return;
          }

          if (payload.type === 'call_signal') {
            if (roomConnection && typeof payload.to === 'string' && payload.data && typeof payload.data === 'object') {
              roomConnection.signal(payload.to, payload.data);
              // The room does not send a signal back to the connection it came
              // from, so this person's other tabs (a phone and a laptop) get
              // it from here.
              const me = roomState.you?.id;
              if (me && (payload.to === '*' || payload.to === me)) {
                const json = JSON.stringify({ type: 'call_signal', from: me, data: payload.data });
                for (const conn of connections) {
                  if (conn !== ws && conn.readyState === conn.OPEN) conn.send(json);
                }
              }
            }
            return;
          }

          if (payload.type === 'room_message_delete') {
            if (roomConnection && Number.isInteger(payload.id)) roomConnection.deleteMessage(payload.id);
            return;
          }

          if (payload.type === 'room_artifact_delete') {
            if (roomConnection && Number.isInteger(payload.id)) roomConnection.deleteArtifact(payload.id);
            return;
          }

          // A tab of this person has had the room messages up to `upTo` in view.
          if (payload.type === 'room_read') {
            if (roomConnection && Number.isInteger(payload.upTo) && payload.upTo > roomState.readUpTo) roomConnection.read(payload.upTo);
            return;
          }

          if (payload.type === 'visibility') {
            ws.visible = payload.visible !== false;
            ws.lastSeen = Date.now();
            return;
          }

          if (payload.type === 'ping') {
            ws.send(JSON.stringify({ type: 'pong' }));
            return;
          }

          if (payload.type === 'get_live_state') {
            sendLiveState();
            return;
          }

          if (payload.type === 'push_subscribe' || payload.type === 'push_unsubscribe') {
            if (!pusher) return;
            if (payload.type === 'push_subscribe') {
              const ok = pusher.subscribe(payload.subscription);
              ws.send(JSON.stringify({ type: ok ? 'push_subscribed' : 'push_failed', message: ok ? undefined : 'The browser sent no usable subscription.' }));
            } else if (typeof payload.endpoint === 'string') {
              pusher.unsubscribe(payload.endpoint);
            }
            return;
          }

          if (payload.type === 'github_action') {
            // A change from a preview card; the answer goes to the tab that
            // asked, with the card's fresh data.
            const requestId = typeof payload.requestId === 'string' ? payload.requestId.slice(0, 80) : '';
            const ref = cleanGithubRef(payload);
            const reply = (body) => ws.send(JSON.stringify({ type: 'github_action_result', requestId, ...body }));
            if (!ref) return reply({ error: 'Unknown issue or pull request.' });
            try {
              if (payload.action === 'state') await githubActions.setState(ref, payload.state, payload.reason);
              else if (payload.action === 'labels') await githubActions.setLabels(ref, payload.labels);
              else if (payload.action === 'assignees') {
                const before = await githubPreview(ref);
                await githubActions.setAssignees(ref, payload.assignees, before.assignees || []);
              } else if (payload.action === 'move') await githubActions.move(payload);
              else return reply({ error: 'Unknown action.' });
            } catch (err) {
              return reply({ error: err.message });
            }
            githubPreview.forget(ref);
            githubAssigned.clear();
            return reply({ preview: await githubPreview(ref) });
          }

          if (payload.type === 'set_github_token' || payload.type === 'remove_github_token' || payload.type === 'set_github_login') {
            try {
              if (payload.type === 'set_github_token') {
                // Like the Claude token: only where nobody can sign in to
                // `gh` in a terminal for themselves.
                if (!socketPath) throw new Error('Sign in with `gh auth login` in a terminal on this computer instead.');
                await githubAccount.setToken(payload.token);
              } else if (payload.type === 'remove_github_token') {
                githubAccount.removeToken();
              } else {
                githubAccount.setLogin(payload.login);
              }
            } catch (err) {
              ws.send(JSON.stringify({ type: 'github_account_failed', message: err.message }));
              return;
            }
            githubAccountChanged();
            broadcast({ type: 'github_account', ...(await githubAccount.account()), canSetToken: Boolean(socketPath) });
            return;
          }

          if (payload.type === 'set_claude_token' || payload.type === 'remove_claude_token') {
            if (!socketPath) {
              broadcast({ type: 'claude_token_failed', message: 'Sign in to Claude Code in a terminal on this computer instead.' });
              return;
            }
            try {
              if (payload.type === 'set_claude_token') saveToken(payload.token);
              else removeToken();
            } catch (err) {
              broadcast({ type: 'claude_token_failed', message: err.message });
              return;
            }
            hasClaudeToken = payload.type === 'set_claude_token';
            // Running agents keep the environment they started with. Idle ones
            // are closed so the next message starts them with the new token;
            // busy ones are replaced as soon as their turn ends.
            for (const [key, adapter] of adapters) {
              if (adapter.busy) {
                const previous = adapter.onIdle;
                adapter.onIdle = () => {
                  previous?.();
                  adapter.close?.();
                  if (adapters.get(key) === adapter) adapters.delete(key);
                };
              } else {
                adapter.close?.();
                adapters.delete(key);
              }
            }
            broadcast({ type: 'claude_token_status', claudeToken: hasClaudeToken ? 'set' : 'missing' });
            return;
          }

          if (payload.type === 'upload_logo') {
            // An in-app upload, not just "drop a logo.png into the
            // repo yourself" (see resolveCustomLogo above, which this
            // writes into the exact same spot). `data` is base64, no
            // `data:` prefix — same convention as a chat image
            // attachment (see agentAdapter.js). A basic size cap (5 MB
            // decoded) since this writes straight to the target repo's
            // filesystem on request, unlike everything else this
            // WebSocket handles — no such write exists anywhere else in
            // this file. PNG only, matching resolveCustomLogo's fixed
            // `logo.png` name and a colleague avatar's own `<id>.png`
            // convention in roster.js.
            // Every early-return below used to be silent, e.g. when a
            // full-resolution phone photo blew past the 5 MB cap. The
            // client now downscales before ever sending (see app.js's
            // resizeImageToPngDataUrl), so this should be rare, but rare
            // isn't the same as "fine to fail silently".
            if (typeof payload.data !== 'string' || !payload.data) {
              broadcast({ type: 'logo_upload_failed', message: 'No image data received.' });
              return;
            }
            const bytes = Buffer.from(payload.data, 'base64');
            if (bytes.length === 0) {
              broadcast({ type: 'logo_upload_failed', message: 'The uploaded file was empty.' });
              return;
            }
            if (bytes.length > 5 * 1024 * 1024) {
              broadcast({ type: 'logo_upload_failed', message: 'That image is too large (over 5 MB) even after resizing.' });
              return;
            }
            try {
              writeFileSync(joinPath(targetDir, 'logo.png'), bytes);
              broadcast({ type: 'logo_updated' });
            } catch (err) {
              broadcast({ type: 'logo_upload_failed', message: err.message });
            }
            return;
          }

          if (payload.type === 'set_allow_all' || payload.type === 'set_always_allow') {
            if (!payload.colleagueId) return;
            const key = permissionKey(payload);
            if (payload.type === 'set_allow_all') {
              permissions.setAllowAll(key, Boolean(payload.enabled));
            } else {
              permissions.setAlwaysAllow(key, payload.tool, Boolean(payload.enabled));
            }
            broadcast({ type: 'permissions_changed', ...permissions.stateFor(key) });
            return;
          }

          if (payload.type === 'set_model') {
            // Applied to the running session right away (the replies that
            // follow use it) and remembered, so a restart or a context
            // reset keeps it. Only a value the SDK itself listed for this
            // account gets through (see modelChoice.js).
            const colleagueId = payload.colleagueId;
            const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
            const fail = (message) => broadcast({ type: 'model_change_failed', colleagueId, sessionId, message });
            const adapter = adapterFor(colleagueId, sessionId);
            if (!adapter || typeof adapter.setModel !== 'function') {
              fail('This colleague has no model choice.');
              return;
            }
            let supported;
            try {
              supported = await adapter.supportedModels();
            } catch (err) {
              fail(`Could not read the available models: ${err.message}`);
              return;
            }
            const checked = validateModelChoice(payload.model, supported);
            if (!checked.ok) {
              fail(checked.message);
              return;
            }
            try {
              await adapter.setModel(checked.model);
            } catch (err) {
              fail(`Could not switch the model: ${err.message}`);
              return;
            }
            store.setModelChoice(colleagueId, sessionId, checked.model);
            const shown = supported.find((m) => m.value === (checked.model ?? 'default'));
            broadcast({
              type: 'model_changed',
              colleagueId,
              sessionId,
              model: checked.model,
              resolvedModel: shown?.resolvedModel || checked.model || null,
            });
            return;
          }

          if (payload.type === 'handover_terminal' || payload.type === 'take_back_terminal') {
            // "Transfer to terminal": the chat lets go of the session so only
            // the terminal writes to it. "Take back": the next message
            // resumes it from the saved id.
            const colleagueId = payload.colleagueId;
            const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
            const key = adapterKey(colleagueId, sessionId);
            const reply = (extra) => broadcast({ type: 'terminal_handover', colleagueId, sessionId, ...extra });
            if (!readRoster(targetDir).some((c) => c.id === colleagueId)) {
              reply({ handedOver: false, failed: true, message: 'Unknown colleague.' });
              return;
            }
            if (payload.type === 'take_back_terminal') {
              handovers.remove(key);
              reply({ handedOver: false });
              return;
            }
            if (!cliSessionInfo({ sdkSessionId: store.getAdapterSession(colleagueId, sessionId), cwd: targetDir }).available) {
              reply({ handedOver: false, failed: true, message: 'There is no session to hand over yet.' });
              return;
            }
            const result = transferToTerminal({ handovers, key, adapter: adapters.get(key) });
            if (result.ok) adapters.delete(key);
            reply(result.ok ? { handedOver: true } : { handedOver: false, failed: true, message: result.message });
            return;
          }

          if (payload.type === 'adopt_cli_session') {
            // "Take over a terminal session": this conversation resumes a
            // session started in the CLI from the next message on.
            const colleagueId = payload.colleagueId;
            const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
            const reply = (extra) => broadcast({ type: 'cli_session_adopted', colleagueId, sessionId, ...extra });
            if (!readRoster(targetDir).some((c) => c.id === colleagueId)) {
              reply({ ok: false, message: 'Unknown colleague.' });
              return;
            }
            const offered = listCliSessions({
              cwd: conversationCwd(colleagueId, sessionId),
              exclude: store.allAdapterSessionIds(),
              limit: Infinity,
            });
            const result = adoptCliSession({
              store,
              handovers,
              adapters,
              key: adapterKey(colleagueId, sessionId),
              colleagueId,
              sessionId,
              sdkSessionId: payload.sdkSessionId,
              offered,
            });
            if (result.ok) {
              takenOver.add(adapterKey(colleagueId, sessionId));
              // Her last messages from the terminal, so the tab shows where it left off.
              store.importMessages(
                colleagueId,
                sessionId,
                readCliTranscript({ cwd: conversationCwd(colleagueId, sessionId), sdkSessionId: payload.sdkSessionId })
              );
            }
            reply(result);
            return;
          }

          if (payload.type === 'use_worktree') {
            // Moves this conversation into its own git worktree on a new
            // branch (see worktree.js). Her SDK session is resumed from the
            // saved id, so she keeps what she knows; only her working
            // directory changes, from the next message on.
            const colleagueId = payload.colleagueId;
            const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
            const fail = (message) => broadcast({ type: 'worktree_failed', colleagueId, sessionId, message });
            if (!readRoster(targetDir).some((c) => c.id === colleagueId)) {
              fail('Unknown colleague.');
              return;
            }
            const key = adapterKey(colleagueId, sessionId);
            // From GitHub repositories (each one's clone, fetched first), or
            // from a repo on this machine (the workforce folder or a path).
            const wanted = [
              ...(Array.isArray(payload.githubRepos) ? payload.githubRepos : []),
              ...(typeof payload.githubRepo === 'string' ? [payload.githubRepo] : []),
            ].filter((r) => typeof r === 'string' && r.trim()).slice(0, 10);
            const results = [];
            const mode = store.getConversationMode(colleagueId, sessionId);
            if (mode === 'remote' && !wanted.length) {
              fail('This conversation works on GitHub repositories: pick them from the list.');
              return;
            }
            if (mode === 'local' && wanted.length) {
              fail('This conversation works locally: switch it to GitHub repositories first.');
              return;
            }
            if (wanted.length) {
              for (const githubRepo of wanted) {
                results.push(await activateGithubWorktree({
                  store,
                  repos: githubRepos,
                  workforceId: workforce?.id,
                  githubRepo: githubRepo.trim(),
                  colleagueId,
                  sessionId,
                  busy: Boolean(adapters.get(key)?.busy),
                  onProgress: (message) => broadcast({ type: 'worktree_progress', colleagueId, sessionId, message }),
                }));
              }
            } else {
              results.push(activateWorktree({
                store,
                workforceId: workforce?.id,
                repoDir: targetDir,
                repoPath: typeof payload.repoPath === 'string' && payload.repoPath.trim() ? payload.repoPath.trim() : undefined,
                colleagueId,
                sessionId,
                busy: Boolean(adapters.get(key)?.busy),
              }));
            }
            if (results.some((r) => r.ok && r.created)) {
              // The running adapter still has the old working directories:
              // drop it; the next message creates one with all worktrees
              // (adapterFor) and resumes the saved session.
              adapters.get(key)?.close?.();
              adapters.delete(key);
            }
            const failed = results.filter((r) => !r.ok);
            const list = worktreeList(colleagueId, sessionId);
            broadcast({ type: 'worktree_changed', colleagueId, sessionId, ...(list[0] || { branch: null, path: null, repoName: null }), worktrees: list });
            if (failed.length) fail(failed.map((r) => r.message).join(' '));
            return;
          }

          if (payload.type === 'set_conversation_mode') {
            // Local (workforce folder, what her profile allows) or remote
            // (GitHub repositories picked for it; without any, no writing or
            // running). Her session restarts with the new tools once idle.
            const colleagueId = payload.colleagueId;
            const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
            const mode = payload.mode === 'remote' ? 'remote' : 'local';
            if (!readRoster(targetDir).some((c) => c.id === colleagueId)) return;
            store.setConversationMode(colleagueId, sessionId, mode);
            const key = adapterKey(colleagueId, sessionId);
            const adapter = adapters.get(key);
            if (adapter?.busy) {
              const previous = adapter.onIdle;
              adapter.onIdle = () => {
                previous?.();
                adapter.close?.();
                if (adapters.get(key) === adapter) adapters.delete(key);
              };
            } else if (adapter) {
              adapter.close?.();
              adapters.delete(key);
            }
            broadcast({ type: 'conversation_mode', colleagueId, sessionId, mode, locked: mode === 'remote' && !conversationWorktrees(colleagueId, sessionId).length });
            return;
          }

          if (payload.type === 'reset_context') {
            // Drops the live SDK session(s) so the next message starts
            // with a clean slate — needed once a colleague
            // could carry the previous channel turn forward (see
            // `previousTurn` above): if context now sticks around on its
            // own, there has to be a way to deliberately throw it away
            // again, not just wait for a server restart. Closing the
            // adapter and dropping it from `adapters` used to be treated
            // as enough on its own — it wasn't: adapterFor's own resume
            // (store.getAdapterSession) would still hand the *next*
            // adapter the exact same sdk_session_id, so "starting fresh"
            // only ever meant a fresh in-memory object still resuming
            // the same underlying SDK session — a session stuck resuming a
            // hung turn would resume straight back into it after
            // reset_context. Now also
            // clears the persisted resume pointer (store.clearAdapterSession)
            // so the next message genuinely starts a new SDK session, not
            // just a new adapter object wrapping the old one. The
            // persisted chat log itself is still untouched — this clears
            // what a colleague remembers, not what can still be scrolled
            // back through (see clearHistory below for the one that
            // takes the transcript too).
            //
            // A colleague's channel turns and her own 1:1 chat share the
            // exact same DEFAULT_SESSION_ID adapter (see adapterFor
            // above) — resetting one resets the other too. Flagged, not
            // hidden: a channel-context reset also clears that
            // colleague's 1:1 memory if she has one open under the
            // default session.
            if (payload.channelId) {
              const channel = channelsById.get(payload.channelId);
              if (!channel) return;
              for (const colleagueId of channel.memberIds) {
                const key = adapterKey(colleagueId, DEFAULT_SESSION_ID);
                const adapter = adapters.get(key);
                if (adapter) {
                  adapter.close?.();
                  adapters.delete(key);
                }
                store.clearAdapterSession(colleagueId, DEFAULT_SESSION_ID);
              }
              const notice = `Context reset for #${channel.name} — everyone starts her next reply fresh.`;
              store.appendChannelMessage(payload.channelId, 'system', notice);
              broadcast({ channelId: payload.channelId, type: 'channel_message', senderId: 'system', text: notice });
              return;
            }
            if (payload.colleagueId) {
              const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
              const key = adapterKey(payload.colleagueId, sessionId);
              const adapter = adapters.get(key);
              if (adapter) {
                adapter.close?.();
                adapters.delete(key);
              }
              store.clearAdapterSession(payload.colleagueId, sessionId);
              dropSubagentThreadsOf(payload.colleagueId, sessionId);
              const notice = 'Context reset — starting fresh from here.';
              store.appendMessage(payload.colleagueId, sessionId, 'system', notice);
              broadcast({ colleagueId: payload.colleagueId, sessionId, type: 'message', role: 'system', text: notice });
            }
            return;
          }

          // The user closed one finished sub-agent window: gone for good,
          // with everything stored for it. Other open tabs hear about it.
          if (payload.type === 'close_subagent') {
            if (typeof payload.id !== 'string' || !payload.id) return;
            store.deleteSubagentThread(payload.id);
            pendingTrails.delete(`sub:${payload.id}`);
            broadcast({ type: 'subagent_removed', ids: [payload.id] });
            return;
          }

          if (payload.type === 'clear_chat') {
            // The destructive counterpart to reset_context above — that
            // one drops only the live SDK session and says so with a
            // notice appended to the (kept) transcript; this deletes the
            // transcript itself (see store.clearHistory/
            // clearChannelHistory), so there is nothing left to append a
            // notice to. No confirmation dialog here — the client already
            // gated this behind its own two-step "Clear chat" button
            // (see conv-settings modal in app.js); a second native
            // confirm() would just be a second copy of the same gate.
            if (payload.channelId === ROOM_CHANNEL_ID && roomConnection) {
              roomConnection.clear();
              return;
            }
            if (payload.channelId) {
              const channel = channelsById.get(payload.channelId);
              if (!channel) return;
              for (const colleagueId of channel.memberIds) {
                const key = adapterKey(colleagueId, DEFAULT_SESSION_ID);
                const adapter = adapters.get(key);
                if (adapter) {
                  adapter.close?.();
                  adapters.delete(key);
                }
              }
              store.clearChannelHistory(payload.channelId);
              broadcast({ type: 'chat_cleared', channelId: payload.channelId });
              return;
            }
            if (payload.colleagueId) {
              const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
              const key = adapterKey(payload.colleagueId, sessionId);
              const adapter = adapters.get(key);
              if (adapter) {
                adapter.close?.();
                adapters.delete(key);
              }
              store.clearHistory(payload.colleagueId, sessionId);
              dropSubagentThreadsOf(payload.colleagueId, sessionId);
              broadcast({ type: 'chat_cleared', colleagueId: payload.colleagueId, sessionId });
            }
            return;
          }

          if (socketPath && ['add_workforce', 'remove_workforce', 'switch_workforce'].includes(payload.type)) {
            // Switching would start a second server on a TCP port, outside the
            // socket and the proxy in front of it.
            const failed = payload.type === 'add_workforce' ? 'workforce_add_failed' : 'workforce_switch_failed';
            broadcast({ type: failed, message: 'This chat serves one workforce only (started with --socket).' });
            return;
          }

          if (payload.type === 'add_workforce') {
            try {
              const workforce = addWorkforce(payload.path);
              broadcast({ type: 'workforce_added', workforce });
            } catch (err) {
              broadcast({ type: 'workforce_add_failed', message: err.message });
            }
            return;
          }

          if (payload.type === 'remove_workforce') {
            removeWorkforce(payload.path);
            broadcast({ type: 'workforce_removed', path: payload.path });
            return;
          }

          if (payload.type === 'switch_workforce') {
            // Deliberately not an in-place swap of this instance's own
            // store/roster/adapters/channels — those are all local
            // consts/lets captured by this same runChatServer() call's
            // closures (store, channelsById, adapters, targetDir
            // itself…), so "swap the active workforce" would mean
            // reassigning every one of them consistently everywhere
            // they're captured, all at once, mid-request, with a live
            // adapter subprocess for every colleague someone's talked to
            // possibly still running. A second, independent call to
            // this exact same function — a fresh port, a fresh token, a
            // fresh set of those same closures for the new targetDir —
            // sidesteps all of that: nothing about the running instance
            // needs to change, so there's nothing to get subtly wrong.
            // `openBrowser: false` because the *client* navigates itself
            // (see app.js's switchWorkforce) — opening a second real
            // browser window here too would just be a second tab nobody
            // asked for.
            try {
              if (!findLayout(payload.path)) {
                throw new Error(`No team/ or mitarbeiter/ folder in ${payload.path} — not a workforce repo.`);
              }
              const { url: newUrl } = await runChatServer({ targetDir: payload.path, lan, openBrowser: false });
              // "Switching" to the folder this server already serves: the tabs
              // just go to the same address, nothing to close.
              if (resolvePath(payload.path) === runningKey) {
                broadcast({ type: 'workforce_switch_ready', url: newUrl });
                return;
              }
              // Broadcast, not a reply to just this one connection —
              // every tab currently open against this instance is about
              // to lose its server out from under it (see the close()
              // below), not only the tab that clicked "Switch"; each of
              // them needs to navigate itself to the new instance, not
              // just this one.
              broadcast({ type: 'workforce_switch_ready', url: newUrl });
              // Give the broadcast above (and every tab's own navigate)
              // a moment to actually go out before this instance closes
              // — a close() called synchronously right after could race
              // the send.
              // The old instance keeps running turns alive: the 'close'
              // handler below waits for them (bounded) before it
              // closes the adapters. Their replies still reach the store.
              // Closed only once nothing runs anymore, and only if nobody is
              // connected by then (someone who switched back is using it
              // again): until then it keeps serving, so switching back finds
              // the running turn alive, live (see runningServers).
              setTimeout(async () => {
                // Waits for the tabs to have left as well as for the turns to
                // end: the broadcast above only just went out.
                await waitUntilIdle(() => connections.size > 0 || [...adapters.values()].some((a) => a.busy));
                const entry = runningServers.get(runningKey);
                if (connections.size > 0 || entry?.server !== server) return;
                entry.closing = true;
                server.close();
              }, 500);
            } catch (err) {
              broadcast({ type: 'workforce_switch_failed', message: err.message });
            }
            return;
          }

          if (payload.type === 'create_channel') {
            const id = randomUUID();
            const memberIds = Array.isArray(payload.memberIds) ? payload.memberIds : [];
            const channel = { id, name: payload.name || 'channel', memberIds };
            channelsById.set(id, channel);
            store.createChannel(id, channel.name, memberIds);
            broadcast({ type: 'channel_created', channel });
            return;
          }

          if (payload.type === 'room_react') {
            if (roomConnection && Number.isInteger(payload.roomId) && typeof payload.emoji === 'string') roomConnection.react(payload.roomId, payload.emoji);
            return;
          }

          if (payload.type === 'channel_message' && payload.channelId === ROOM_CHANNEL_ID && roomState.enabled) {
            const text = typeof payload.text === 'string' ? payload.text.trim() : '';
            const replyTo = Number.isInteger(payload.replyTo) || typeof payload.replyTo === 'string' ? payload.replyTo : null;
            const attachments = (Array.isArray(payload.attachments) ? payload.attachments : [])
              .filter((a) => a && ATTACHMENT_MIME_TYPES.includes(a.mimeType) && typeof a.data === 'string')
              .map((a) => ({ name: typeof a.name === 'string' ? a.name : 'image', mimeType: a.mimeType, data: a.data }));
            const callContext = typeof payload.callContext === 'string' ? payload.callContext.slice(-4000) : '';
            if (text || attachments.length) await postToRoom(text, { replyTo, reaction: payload.reaction, attachments, callContext });
            return;
          }

          if (payload.type === 'channel_message') {
            const attachments = Array.isArray(payload.attachments) ? payload.attachments : [];
            await relayChannelMessage(payload.channelId, 'you', payload.text, 0, attachments);
            return;
          }

          if (payload.type === 'cancel_message') {
            const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
            const key = adapterKey(payload.colleagueId, sessionId);
            const result = await waitingYou.withdraw(key, validMessageId(payload.id), adapters.get(key));
            // Every tab: the one that asked drops the bubble (or its
            // "waiting" mark), the others learn it as well.
            broadcast({
              type: 'message_cancelled',
              colleagueId: payload.colleagueId,
              sessionId,
              id: payload.id,
              ...result,
            });
            return;
          }

          const { colleagueId, text, attachments } = payload;
          const sessionId = payload.sessionId || DEFAULT_SESSION_ID;
          if (handovers.has(adapterKey(colleagueId, sessionId))) {
            // The client asks first and takes it back; a message that still
            // arrives is refused rather than written into the terminal's session.
            broadcast({ colleagueId, sessionId, type: 'message', role: 'system', text: 'This conversation is handed over to the terminal. Take it back to continue here.' });
            return;
          }
          const adapter = adapterFor(colleagueId, sessionId);
          if (!adapter) {
            broadcast({ colleagueId, sessionId, type: 'message', role: 'system', text: 'Unknown colleague.' });
            return;
          }
          bindAdapter(adapter, colleagueId, sessionId);
          // Images are stored with the message (store.js, attachments table).
          // A message that arrives mid-turn is remembered here, so the
          // reply that ends that turn can be stored in front of it.
          const wasBusy = adapter.busy;
          const savedId = store.appendMessage(colleagueId, sessionId, 'you', text, undefined, attachments);
          // The id is the client's (it names the bubble there); the session
          // gets it as the message's uuid so the message can be withdrawn.
          // "Queue message" only means something while a turn runs.
          const key = adapterKey(colleagueId, sessionId);
          let uuid = validMessageId(payload.id);
          if (!uuid || waitingYou.find(key, uuid)) uuid = randomUUID();
          const kind = wasBusy && payload.kind === 'queue' ? 'queue' : 'send';
          if (wasBusy) {
            waitingYou.add(key, savedId, { uuid, kind });
            broadcast({
              type: 'message_waiting',
              colleagueId,
              sessionId,
              id: uuid,
              kind,
              canCancel: Boolean(adapter.canCancel),
            });
          }
          // A reaction's meaning goes to her with it; the transcript keeps the emoji.
          const hint = reactionHint(payload.reaction);
          // A slash command ("/compact", a skill) goes to her session as typed:
          // a note after it would become the command's arguments.
          const isCommand = typeof text === 'string' && /^\/[A-Za-z0-9:_-]+(?:\s|$)/.test(text) && !attachments?.length;
          const prompt = isCommand ? text : withNotes(text, [hint, takenOver.delete(key) ? TAKEN_OVER_NOTE : '']);
          await adapter.sendMessage(prompt, attachments, { uuid, ...(kind === 'queue' ? { priority: 'later' } : {}) });
        });
      });
    });

    const host = lan ? '0.0.0.0' : '127.0.0.1';

    const finishListening = () => {
      // From here on, a server error is a genuine runtime problem, not
      // "the remembered port was taken" — the one case the startup
      // dance below already handles by retrying once. A bare
      // console.error rather than another reject(): the promise this
      // function returns has already settled (resolve() below), so a
      // late reject() would just be a silent no-op — this at least
      // surfaces something.
      server.removeAllListeners('error');
      server.on('error', (err) => console.error('\nChat server error:', err));

      if (socketPath) {
        // Owner and group may connect, nobody else: the proxy in front gets
        // access through the socket's group.
        chmodSync(socketPath, 0o660);
        const url = `unix:${socketPath}`;
        runningServers.set(runningKey, {
          url,
          server,
          closing: false,
          name: workforce?.id || basename(runningKey),
          status: () => ({
            waiting: waitingYou.count(),
            busy: [...adapters.values()].some((a) => a.busy),
          }),
        });
        onReady?.(url);
        console.log(`\nChat listening on ${socketPath} (owner and group only).`);
        console.log('Put an authenticating reverse proxy in front of it; this server does no login of its own.');
        resolve({ url, server });
        return;
      }

      const { port } = server.address();
      // Only writes when the bound port actually differs from what was
      // remembered (first-ever launch for this path, or the remembered
      // one was taken and this is the fallback bind) — an unconditional
      // write here would touch the file on every single ordinary
      // launch for no reason.
      const toRemember = portToRemember({ bound: port, remembered: session.port, explicit: explicitPort });
      if (toRemember != null) saveSessionPort(targetDir, toRemember);
      const url = `http://127.0.0.1:${port}/${token}/`;
      runningServers.set(runningKey, {
        url,
        server,
        closing: false,
        name: workforce?.id || basename(runningKey),
        status: () => ({
          waiting: waitingYou.count(),
          busy: [...adapters.values()].some((a) => a.busy),
        }),
      });
      onReady?.(url);
      if (lan) {
        // Explicit, every single run — this is the one thing standing
        // between "reachable from another device on the same WiFi" and
        // "reachable by anyone who can see this token, over plain HTTP,
        // by a live agent session with real Bash/file/git execution in
        // this repo" ("allow all tools" skips even the permission prompt). Not
        // a one-time warning easy to forget between runs.
        const address = lanAddress();
        console.log('\n⚠ --lan is on: this chat is reachable by anyone on the same network who has this link.');
        console.log(address
          ? `On your phone (same WiFi): http://${address}:${port}/${token}/`
          : 'Could not detect a LAN address to print — check `ifconfig`/`ipconfig` for this machine\'s IP on the network.');
      }
      if (openBrowser) {
        console.log(`\nOpening ${url} in your browser…`);
        open(url).catch(() => {
          console.log(`Could not open a browser automatically — open this URL yourself:\n${url}`);
        });
      }
      resolve({ url, server });
    };

    // Tries the
    // remembered port (see shared/chatSessions.js) first so the address
    // actually stays fixed across restarts. `session.port` is only ever
    // a *preference* though: something else may have grabbed that exact
    // port since the last run (another instance, an unrelated app), and
    // failing the whole launch over a stale number would be worse than
    // just picking a new free one and remembering that instead — so
    // EADDRINUSE on the *first* attempt falls back to port 0 (OS picks
    // any free port) exactly once. A second failure after that is a
    // real error, not a stale port, and gets rejected normally.
    // Registered once, up front, rather than passed as `.listen()`'s own
    // callback argument on each attempt below — `.listen(port, host, cb)`
    // adds `cb` as its own `once('listening', cb)` registration every
    // time it's called, so passing `finishListening` to *both* the first
    // attempt and the retry would leave the first (never-fired, since
    // that attempt errored instead of succeeding) registration still
    // attached — and when the retry's `listening` event fires, both
    // copies would run, double-executing everything below (found by
    // actually forcing the fallback path and watching the "Opening…"
    // line print twice). One `once` listener, reused across both
    // attempts, fires exactly once no matter which attempt succeeds.
    server.once('listening', finishListening);
    if (socketPath) {
      listenOnSocket(server, socketPath).catch(reject);
    } else {
      listenOnPort();
    }
    function listenOnPort() {
      server.listen(explicitPort ?? (session.port || 0), host);
      server.once('error', (err) => {
        if (err.code === 'EADDRINUSE' && explicitPort) {
          reject(new Error(`Port ${explicitPort} is already in use. Stop whatever uses it, or start with a different --port.`));
        } else if (err.code === 'EADDRINUSE' && session.port) {
          server.listen(0, host);
          server.once('error', reject);
        } else {
          reject(err);
        }
      });
    }

    server.on('close', () => {
      if (socketPath) {
        try {
          unlinkSync(socketPath);
        } catch {
          // already gone
        }
      }
      // Each adapter holds its own subprocess/session alive — without
      // this, the process this server runs in never exits by itself
      // (found by running a real one against a live colleague: the
      // WebSocket closed, the HTTP server closed, and the process sat
      // there anyway, kept up by the still-running `claude` child).
      if (runningServers.get(runningKey)?.server === server) runningServers.delete(runningKey);
      roomConnection?.close();
      if (heartbeat) clearInterval(heartbeat);
      for (const adapter of adapters.values()) adapter.close?.();
      store.close();
    });
  });
}
