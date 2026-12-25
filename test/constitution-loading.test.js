import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

import { buildSystemPrompt } from '../chat/server/agentAdapter.js';
import { readConstitution } from '../chat/server/roster.js';
import { PACKAGE_ROOT } from '../src/scaffold.js';

// The constitution has to reach a colleague without her deciding to read it.

function workforce(files, fn) {
  const dir = mkdtempSync(join(tmpdir(), 'hire-juno-constitution-'));
  try {
    for (const [rel, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, rel)), { recursive: true });
      writeFileSync(join(dir, rel), text);
    }
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const LAW = '---\nworkforce: acme\n---\n\n# Constitution\n\nRule one.\n';

test('the Claude Code rule imports the constitution, relative to itself', () => {
  const file = join(PACKAGE_ROOT, '.claude/rules/constitution.md');
  const target = /^@(\S+)$/m.exec(readFileSync(file, 'utf8'))?.[1];
  assert.equal(join(dirname(file), target), join(PACKAGE_ROOT, 'CONSTITUTION.md'));
  assert.ok(existsSync(join(dirname(file), target)));
});

test('no adapter asks for the constitution to be read, the rule loads it', () => {
  const agents = join(PACKAGE_ROOT, '.claude/agents');
  for (const file of readdirSync(agents)) {
    assert.doesNotMatch(readFileSync(join(agents, file), 'utf8'), /read[^.]*constitution(\.md)?`? first|in this order: `CONSTITUTION/i, file);
  }
});

test('the chat adds the constitution for a workforce without the rule', () => {
  workforce({ 'CONSTITUTION.md': LAW, 'team/nora/profile.md': 'You are Nora.' }, (dir) => {
    assert.equal(readConstitution(dir), '# Constitution\n\nRule one.');
  });
  workforce({ 'verfassung.md': LAW, 'mitarbeiter/nora/akte.md': 'Du bist Nora.' }, (dir) => {
    assert.equal(readConstitution(dir), '# Constitution\n\nRule one.');
  });
});

test('the chat leaves it out where the rule in her working directory loads it', () => {
  const files = { 'CONSTITUTION.md': LAW, 'team/nora/profile.md': 'You are Nora.' };
  workforce({ ...files, '.claude/rules/constitution.md': '@../../CONSTITUTION.md' }, (dir) => {
    assert.equal(readConstitution(dir), '');
    workforce(files, (elsewhere) => assert.notEqual(readConstitution(dir, elsewhere), ''));
  });
});

test('no constitution, no broken prompt', () => {
  workforce({ 'team/nora/profile.md': 'You are Nora.' }, (dir) => assert.equal(readConstitution(dir), ''));
  assert.doesNotMatch(buildSystemPrompt({ colleagueId: 'nora', ownProfile: 'You are Nora.' }), /constitution of this workforce follows/);
});

test('in the prompt it follows the personnel file and says that it wins', () => {
  const prompt = buildSystemPrompt({ colleagueId: 'nora', ownProfile: 'You are Nora.', constitution: 'Rule one.' });
  assert.match(prompt, /^You are Nora\.\n\nThe constitution of this workforce follows\. In case of doubt it overrides/);
  assert.ok(prompt.indexOf('Rule one.') < prompt.indexOf('# Working through hire-juno'));
});
