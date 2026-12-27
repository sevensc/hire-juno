import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

const chat = new URL('../chat/bin/chat.js', import.meta.url).pathname;
const run = (...args) => spawnSync(process.execPath, [chat, ...args], { encoding: 'utf8', timeout: 10000 });

test('--transcript-reader only applies to a socket server and needs a plain colleague id', () => {
  const alone = run('--transcript-reader', 'ana');
  assert.equal(alone.status, 1);
  assert.match(alone.stderr, /--transcript-reader needs a colleague id and only applies together with --socket/);

  const bad = run('--socket', '/tmp/hire-juno-test.sock', '--transcript-reader', '../x');
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /--transcript-reader needs a colleague id/);

  const empty = run('--transcript-reader');
  assert.equal(empty.status, 1);
  assert.match(empty.stderr, /--transcript-reader needs a value/);
});
