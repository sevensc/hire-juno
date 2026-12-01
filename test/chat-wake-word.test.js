import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createWakeListener, findWake } from '../chat/src/wake-word.js';

const team = [{ id: 'kiran', name: 'Kiran' }, { id: 'kira', name: 'Kira' }, { id: 'ben', name: 'Ben' }, { id: 'ana', name: 'Ana' }];

test('a greeting and a name start a request, the rest is the request', () => {
  const hit = findWake('Hey Kiran, lege ein Ticket dafür an.', team);
  assert.equal(hit.colleague.id, 'kiran');
  assert.equal(hit.request, 'lege ein Ticket dafür an.');
});

test('the name alone is not a wake word, nor is a name mentioned in passing', () => {
  assert.equal(findWake('Kiran hat das gestern gebaut', team), null);
  assert.equal(findWake('Ich habe mit Ben gesprochen', team), null);
});

test('upper case, accents and the usual greetings do not matter', () => {
  assert.equal(findWake('okay BEN mach das bitte', team).colleague.id, 'ben');
  assert.equal(findWake('Hallo, Ana!', team).colleague.id, 'ana');
});

test('an exact name beats a near one: Kira and Kiran are two people', () => {
  assert.equal(findWake('Hey Kira schau mal', team).colleague.id, 'kira');
  assert.equal(findWake('Hey Kiran schau mal', team).colleague.id, 'kiran');
});

test('a name one letter off is understood only when it is unambiguous', () => {
  assert.equal(findWake('Hey Kirann schau mal', team).colleague.id, 'kiran');
  assert.equal(findWake('Hey Kira schau mal', [{ id: 'kiran', name: 'Kiran' }]).colleague.id, 'kiran');
  assert.equal(findWake('Hey Roma schau mal', team), null); // four letters: exact only
});

test('a full request in one line is a command at once', () => {
  const listener = createWakeListener({ colleagues: () => team });
  const command = listener.feed({ speaker: 'Kim', text: 'Hey Kiran, lege ein Ticket dafür an.' });
  assert.equal(command.colleague.id, 'kiran');
  assert.equal(command.speaker, 'Kim');
  assert.equal(command.request, 'lege ein Ticket dafür an.');
});

test('a greeting alone waits for the same speaker\'s next line', () => {
  let now = 1000;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Hey Kiran.' }), null);
  assert.equal(listener.feed({ speaker: 'Jo', text: 'Das war gut.' }), null); // somebody else
  now += 5000;
  const command = listener.feed({ speaker: 'Kim', text: 'Lege ein Ticket dafür an.' });
  assert.equal(command.colleague.id, 'kiran');
  assert.equal(command.request, 'Lege ein Ticket dafür an.');
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Und weiter im Text.' }), null); // only one line
});

test('a greeting that is not followed up in time is forgotten', () => {
  let now = 0;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  listener.feed({ speaker: 'Kim', text: 'Hey Ben' });
  now += 30000;
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Wie war dein Wochenende?' }), null);
});
