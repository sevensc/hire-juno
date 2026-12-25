// The seam this whole module is designed around: one chat UI, one
// small adapter interface, one implementation per agent backend —
// each using whatever mechanism is actually official for that backend,
// not a single shared transport imposed on all of them. For Claude
// today that's the Claude Agent SDK directly (see adapters/claude.js);
// for backends that speak the Agent Client Protocol natively
// (Copilot CLI, Gemini CLI), the right adapter is an ACP client. See
// the planning notes for why this isn't "everything over ACP" or
// "everything over a Claude Code wrapper" — both were considered and
// rejected.
//
// The interface every adapter implements:
//   adapter.onUpdate = fn
//   adapter.onPermissionRequest = fn
//   adapter.onSessionId = fn                        — optional, Claude-adapter
//     only: called with the backend's own resumable session id once it's
//     known (see adapters/claude.js), so the caller can save it (store.js's
//     adapter_sessions table) and pass it back in as `resume` on the next
//     createAdapter() call for the same (colleague, session) — without
//     this, a server restart drops conversation context even though the
//     chat transcript itself is still sitting in `messages`.
//   adapter.sendMessage(text, attachments): Promise<void>
//     Claude adapter only, optional third argument `{uuid, priority}`
//     (priority 'later': a turn of its own after the running one), plus
//     `canCancel` and `cancel(uuid): Promise<boolean>` to take a message
//     back that has not been read yet. An adapter without them is simply
//     not offered a "Withdraw" button.
//   adapter.busy: boolean                           — a turn is in flight (read by the
//     workforce switch, which keeps the old server alive until all are idle)
//   adapter.close()
//
// `onUpdate`/`onPermissionRequest` are adapter-level properties the
// caller assigns (and may re-assign — see server/index.js binding them
// on every incoming WebSocket message, not just once), not something
// passed into sendMessage() itself. Found the hard way: a colleague can
// spawn a Task subagent in the background and reply immediately
// without waiting; the subagent's own messages then arrive after that
// turn's sendMessage() promise already resolved. Scoping delivery to
// that one call meant those later messages had nowhere to go — a
// silent, total loss of the subagent thread, not a rendering bug.
//
// `attachments` is an array of `{ name, mimeType, data }` (data is
// base64, no `data:` prefix) — images only for this first version
// (image/png, image/jpeg, image/gif, image/webp). Both backends'
// content-block formats support documents too, but scoping this first
// pass to one attachment kind keeps the two adapters' behavior
// symmetric; broadening it is a config/UI change, not an architecture
// one.
// `onUpdate` is called with one of:
//   { type: 'delta', text }                        — a streamed text chunk
//   { type: 'thinking_delta', text }                — streamed extended-thinking text,
//     the part before a colleague acts — separate from `delta` because it's
//     not the reply itself, shown in the UI with its own, more muted styling
//   { type: 'tool_use', name, input }               — a tool call in progress
//   { type: 'message', role, text }                 — the turn's final message (persisted)
//   { type: 'subagent_start', id, subagentType, taskDescription }
//   { type: 'subagent_delta', id, text }
//   { type: 'subagent_tool_use', id, name, input }
//   { type: 'subagent_message', id, text }          — a finished text block of
//     the sub-agent between its tool calls (it streams no partial text)
//   { type: 'subagent_sent', id, text }              — a message the colleague sent that sub-agent
//     later with SendMessage (the window shows it next to the brief)
//   { type: 'session_info', model, effort }         — sent once, as soon as
//     the backend's session actually starts (the model/effort a colleague
//     is really running on can differ from what her profile.md asks for —
//     org caps, model-support downgrades, availability); `effort` is null
//     when the model doesn't support the parameter at all. Claude-adapter
//     only for now — Copilot's ACP session doesn't surface this today.
//   { type: 'usage', inputTokens, outputTokens, totalTokens, costUsd }
//     — sent after every turn's result. Cumulative for the adapter's whole
//     lifetime (one persistent session per colleague, see claude.js), not
//     just that one turn — so the frontend can just display the latest
//     value rather than summing across turns itself. Claude-adapter only.
//   { type: 'subagent_end', id, report }             — `report` is the
//     subagent's own final answer (the Task tool_result's text content),
//     not just the tool calls she made getting there. The five subagent_*
//     types, keyed by `id` (the Task tool call's own tool-use ID), become
//     their own colleague-shaped conversation in the frontend — same
//     sidebar entry, same message bubbles as a real colleague, not a
//     bespoke view (see chat/public/app.js's registerSubagentColleague).
//     Claude-adapter only for now — see adapters/claude.js for how `id`
//     is derived.
// `onPermissionRequest` is called with a tool-call description and must
// return `{ allow: boolean, message?: string }`.

import { readFileSync } from 'node:fs';
import { dirname, join as joinPath } from 'node:path';
import { fileURLToPath } from 'node:url';

import { ClaudeAdapter } from './adapters/claude.js';
import { ScriptedAdapter } from './adapters/scripted.js';
import { CopilotAdapter } from './adapters/copilot.js';
import { readConstitution, readProfileBody } from './roster.js';

// A skill loaded automatically whenever colleagues live in the chat UI —
// appended to every Claude-adapter colleague's own system prompt, not something her own profile.md has
// to reference. Read once at module load (this file's content doesn't
// change while the server runs) rather than per adapter creation.
// Covers both the general "this is a live chat, not a terminal session"
// context and channel/group-chat etiquette specifically — see the file
// itself for why: a colleague answering in a channel had no idea any
// other colleague was even there, and the
// per-turn channel-member line in relayChannelMessage (server/index.js)
// only tells her WHO is there right now, not HOW to actually treat that
// — the two are complementary, not duplicates.
const CHAT_UI_SKILL = readFileSync(joinPath(dirname(fileURLToPath(import.meta.url)), 'skills', 'chat-ui.md'), 'utf8');

// Chat instructions that only one colleague gets, by her id. The hiring-process
// marker is for Juno alone: it only means something in the chat interface, so
// it does not belong in her personnel file, which has to work on any platform.
const SKILLS_DIR = joinPath(dirname(fileURLToPath(import.meta.url)), 'skills');
const CHAT_SKILL_FOR_COLLEAGUE = {
  juno: readFileSync(joinPath(SKILLS_DIR, 'hiring-mode.md'), 'utf8'),
};

// Only for a chat served with --socket on a server (see server/index.js).
const SERVER_MODE_SKILL = readFileSync(joinPath(SKILLS_DIR, 'server-mode.md'), 'utf8');

// What a colleague is told about running on a server: the fixed text, who
// she is talking to (`person`), and the deployment's own note (`context`,
// the contents of --context-file). Empty when the chat is not on a server.
export function buildServerNote({ server = false, person = '', context = '' } = {}) {
  if (!server) return '';
  const who = person
    ? `\n\nThe person you are talking to in this chat is ${person}. Messages from "the user" are from ${person}.`
    : '';
  const own = context.trim() ? `\n\n## About this server\n\n${context.trim()}` : '';
  return `\n\n${SERVER_MODE_SKILL.trim()}${who}${own}`;
}

// The system prompt of a colleague in the chat: her personnel file body, the
// constitution (unless Claude Code loads it by itself, see readConstitution), the
// worktree notes, the chat instructions for everyone, and the one only she gets.
export function buildSystemPrompt({ colleagueId, ownProfile, constitution = '', worktreeNote = '', offer = '', serverNote = '' }) {
  const own = CHAT_SKILL_FOR_COLLEAGUE[colleagueId];
  const law = constitution
    ? `\n\nThe constitution of this workforce follows. In case of doubt it overrides your personnel file and everything else.\n\n${constitution}`
    : '';
  return `${ownProfile}${law}${worktreeNote}${offer}\n\n${CHAT_UI_SKILL}${own ? `\n\n${own}` : ''}${serverNote}`;
}

// Selects by the colleague's own `adapter:` frontmatter field. Note:
// the installer's own tool list (src/tools.js) doesn't offer "Copilot"
// as a choice yet, so no profile.md this repo writes today will
// actually carry that value — this checks for it anyway so the
// adapter is ready the day that list grows, without this file needing
// to change again.
// `model`: the model chosen for this conversation in its settings (Claude
// only; undefined = the SDK's default). Same reason as `resume` for not
// forwarding it to CopilotAdapter: nothing there is wired to a model choice.
// `resume`: the Claude adapter's own saved SDK session id (see
// adapters/claude.js and store.js's adapter_sessions table) — Claude-only
// for now. Not forwarded to CopilotAdapter: its ACP session's own resume
// story hasn't been checked against this codebase, and passing an unused
// option silently would be a claim about behavior nobody verified.
// `cwd` is where she works; it differs from `targetDir` (where her profile
// is read from) when the conversation has its own git worktree of the
// workforce folder's repo. `worktrees` ([{ path, branch }]) are the
// conversation's worktrees of other repos: `cwd` stays as it is then
// (her project settings and agents are read from there) and the prompt
// names the worktree.
// `useWorktree`: set when the conversation can have a worktree (see
// useWorktree.js); it creates one and returns { ok, created, branch, path } or
// { ok: false, message }. Claude only; it becomes her `use_worktree` tool.
// `serverNote`: see buildServerNote; empty outside a server.
// `remoteLocked`: the conversation works on GitHub repositories and none are
// picked yet; writing and running tools are taken out of her session then.
export const REMOTE_LOCKED_TOOLS = ['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'Bash', 'Task', 'Agent'];
export function createAdapter(colleague, { targetDir, cwd = targetDir, resume, model, useWorktree, worktrees = [], remoteLocked = false, serverNote = '' }) {
  const ownProfile = readProfileBody(targetDir, colleague.id) ?? `You are ${colleague.name}.`;
  const constitution = readConstitution(targetDir, cwd);
  const ownNote = cwd === targetDir
    ? ''
    : `\n\nYour working directory is ${cwd}, a git worktree on its own branch for this conversation. ` +
      `Work only inside it and do not change files in ${targetDir}.`;
  const othersNote = worktrees.length
    ? `\n\nThis conversation has its own git worktrees of ${worktrees.length === 1 ? 'another repository' : 'other repositories'}, ` +
      `each on its own branch:\n${worktrees.map((w) => `- ${w.path} (branch ${w.branch})`).join('\n')}\n` +
      'Work on those repositories there, by absolute path or by cd into them; you may change files there freely. ' +
      'Do not change files in their original checkouts.' +
      (cwd === targetDir ? ` Your own working directory stays ${cwd}.` : '')
    : '';
  const lockedNote = remoteLocked
    ? '\n\nThis conversation works on GitHub repositories, and none are picked for it yet. Until the person picks them ' +
      '(conversation settings, Repositories), writing or editing files and running commands are switched off for you here; ' +
      'reading and talking work. If you are asked to change something, say that the repositories need to be picked first.'
    : '';
  const worktreeNote = ownNote + othersNote + lockedNote;
  // A scripted demo colleague instead of a model (recordings, trying it out):
  // only when HIRE_JUNO_DEMO_SCRIPT names a script, see adapters/scripted.js.
  if (process.env.HIRE_JUNO_DEMO_SCRIPT) {
    const scripted = new ScriptedAdapter(colleague, { scriptFile: process.env.HIRE_JUNO_DEMO_SCRIPT, cwd, worktrees });
    scripted.systemPrompt = buildSystemPrompt({ colleagueId: colleague.id, ownProfile, constitution, worktreeNote, offer: '', serverNote });
    return scripted;
  }
  const wantsCopilot = colleague.adapter.some((a) => a.toLowerCase().includes('copilot'));
  const offer = useWorktree && !wantsCopilot ? `\n\n${WORKTREE_OFFER}` : '';
  const systemPrompt = buildSystemPrompt({ colleagueId: colleague.id, ownProfile, constitution, worktreeNote, offer, serverNote });
  return wantsCopilot
    ? new CopilotAdapter(colleague, { cwd })
    : new ClaudeAdapter(colleague, {
        systemPrompt,
        cwd,
        resume,
        model,
        useWorktree,
        additionalDirectories: worktrees.map((w) => w.path),
        disallowedTools: remoteLocked ? REMOTE_LOCKED_TOOLS : [],
      });
}

// Only added when the `use_worktree` tool exists for the conversation.
export const WORKTREE_OFFER =
  'You have a `use_worktree` tool that moves this conversation into its own git worktree ' +
  'on a new branch. At the start of a larger task that changes files in a git repository, call it ' +
  'before you change anything; the person confirms it. Do not call it for small changes. If you work in ' +
  'a repository other than the one you started in, pass its top folder as `repoPath` (absolute path). ' +
  'After it ran, work in the worktree by its absolute path for the rest of this turn; for the repository ' +
  'you started in it is your working directory from the next turn on, for another one you keep working ' +
  'there by absolute path or cd.';
