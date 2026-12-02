import assert from 'node:assert/strict';
import { test } from 'node:test';

import { HIDE_ACTIVITY_KEY, applyHideActivity, readHideActivity, writeHideActivity } from '../chat/src/hide-activity.js';

const memory = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k), data };
};

test('the choice is kept and read back; anything else counts as off', () => {
  const storage = memory();
  assert.equal(readHideActivity(storage), false);
  assert.equal(writeHideActivity(true, storage), true);
  assert.equal(storage.data.get(HIDE_ACTIVITY_KEY), '1');
  assert.equal(readHideActivity(storage), true);
  assert.equal(writeHideActivity(false, storage), false);
  assert.equal(readHideActivity(storage), false);
  storage.setItem(HIDE_ACTIVITY_KEY, 'yes');
  assert.equal(readHideActivity(storage), false);
});

test('blocked storage does not break it', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
  assert.equal(readHideActivity(blocked), false);
  assert.equal(writeHideActivity(true, blocked), true);
});

test('the class on the root follows the choice', () => {
  const classes = new Set();
  const root = { classList: { toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)) } };
  applyHideActivity(true, root);
  assert.ok(classes.has('hide-activity'));
  applyHideActivity(false, root);
  assert.ok(!classes.has('hide-activity'));
});
