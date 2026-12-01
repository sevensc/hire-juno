import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createWakeListener, findWake } from '../chat/src/wake-word.js';

const team = [{ id: 'anton', name: 'Anton' }, { id: 'anto', name: 'Anto' }, { id: 'ines', name: 'Ines' }, { id: 'nora', name: 'Nora' }];

test('a greeting and a name start a request, the rest is the request', () => {
  const hit = findWake('Hey Anton, lege ein Ticket dafür an.', team);
  assert.equal(hit.colleague.id, 'anton');
  assert.equal(hit.request, 'lege ein Ticket dafür an.');
});

test('the name alone is not a wake word, nor is a name mentioned in passing', () => {
  assert.equal(findWake('Anton hat das gestern gebaut', team), null);
  assert.equal(findWake('Ich habe mit Ines gesprochen', team), null);
});

test('upper case, accents and the usual greetings do not matter', () => {
  assert.equal(findWake('okay INES mach das bitte', team).colleague.id, 'ines');
  assert.equal(findWake('Hallo, Nora!', team).colleague.id, 'nora');
});

test('an exact name beats a near one: Anto and Anton are two people', () => {
  assert.equal(findWake('Hey Anto schau mal', team).colleague.id, 'anto');
  assert.equal(findWake('Hey Anton schau mal', team).colleague.id, 'anton');
});

test('a name one letter off is understood only when it is unambiguous', () => {
  assert.equal(findWake('Hey Antonn schau mal', team).colleague.id, 'anton');
  assert.equal(findWake('Hey Anto schau mal', [{ id: 'anton', name: 'Anton' }]).colleague.id, 'anton');
  assert.equal(findWake('Hey Roma schau mal', team), null); // four letters: exact only
});

test('a full request in one line is a command at once', () => {
  const listener = createWakeListener({ colleagues: () => team });
  const command = listener.feed({ speaker: 'Jonas', text: 'Hey Anton, lege ein Ticket dafür an.' });
  assert.equal(command.colleague.id, 'anton');
  assert.equal(command.speaker, 'Jonas');
  assert.equal(command.request, 'lege ein Ticket dafür an.');
});

test('a greeting alone waits for the same speaker\'s next line', () => {
  let now = 1000;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Hey Anton.' }), null);
  assert.equal(listener.feed({ speaker: 'Jo', text: 'Das war gut.' }), null); // somebody else
  now += 5000;
  const command = listener.feed({ speaker: 'Jonas', text: 'Lege ein Ticket dafür an.' });
  assert.equal(command.colleague.id, 'anton');
  assert.equal(command.request, 'Lege ein Ticket dafür an.');
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Und weiter im Text.' }), null); // only one line
});

test('a greeting that is not followed up in time is forgotten', () => {
  let now = 0;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  listener.feed({ speaker: 'Jonas', text: 'Hey Ines' });
  now += 30000;
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Wie war dein Wochenende?' }), null);
});
