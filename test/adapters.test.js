import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { PACKAGE_ROOT } from '../src/scaffold.js';

// Rules the Claude Code adapters enforce through the frontmatter instead of
// only stating them. A missing `tools` line means "every tool", without any
// warning, so the exact lists are pinned here.

const AGENTS = join(PACKAGE_ROOT, '.claude/agents');

function toolsOf(file) {
  const [, frontmatter] = /^---\n([\s\S]*?)\n---\n/.exec(readFileSync(join(AGENTS, file), 'utf8'));
  const line = /^tools: (.+)$/m.exec(frontmatter);
  return line ? line[1].split(',').map((t) => t.trim()) : null;
}

const examiners = readdirSync(AGENTS).filter((f) => f.startsWith('examiner-'));

test('the standard panel of three examiners has its adapters', () => {
  assert.deepEqual(examiners.sort(), ['examiner-brand.md', 'examiner-expertise.md', 'examiner-security.md']);
});

for (const file of examiners) {
  test(`${file} can read and nothing else`, () => {
    assert.deepEqual(toolsOf(file), ['Read', 'Grep', 'Glob']);
  });
}

test('Juno can read, write and call the examiners, but has no shell and no way out', () => {
  assert.deepEqual(toolsOf('juno.md'), ['Read', 'Grep', 'Glob', 'Edit', 'Write', 'Agent']);
});

test('every adapter lists its tools', () => {
  for (const file of readdirSync(AGENTS)) assert.ok(toolsOf(file), `${file} has no tools line and would get every tool`);
});
