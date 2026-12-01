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

test('a request that breaks off collects everything until "<name> Ende"', () => {
  let now = 0;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  const first = listener.feed({ speaker: 'Kim', text: 'Hey Kiran, lege ein Ticket an: Ich möchte dafür sorgen, dass' });
  assert.equal(first.kind, 'listening');
  assert.equal(listener.active().colleague.id, 'kiran');
  now += 20000;
  assert.equal(listener.feed({ speaker: 'Kim', text: 'wir bis Freitag die Anmeldung testen.' }), null);
  now += 60000;
  assert.equal(listener.feed({ speaker: 'Jo', text: 'Und der Link muss auch noch gehen.' }), null);
  now += 40000;
  const done = listener.feed({ speaker: 'Kim', text: 'Kiran Ende.' });
  assert.equal(done.kind, 'ask');
  assert.equal(done.speaker, 'Kim');
  assert.equal(done.colleague.id, 'kiran');
  assert.equal(done.request, [
    'lege ein Ticket an: Ich möchte dafür sorgen, dass',
    'wir bis Freitag die Anmeldung testen.',
    'Jo: Und der Link muss auch noch gehen.',
  ].join('\n'));
  assert.equal(listener.active(), null);
});

test('the closing words may stand after the last words of the same line, or the other way round', () => {
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Kim', text: 'Hey Kiran, Diktat: schreib auf, dass wir' });
  const done = listener.feed({ speaker: 'Kim', text: 'das Netz prüfen müssen. Ende Kiran.' });
  assert.equal(done.request, 'schreib auf, dass wir\ndas Netz prüfen müssen');
});

test('"<name> abbrechen" drops what was collected', () => {
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Kim', text: 'Hey Kiran, Diktat: schreib auf, dass wir' });
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Kiran, abbrechen.' }).kind, 'cancelled');
  assert.equal(listener.active(), null);
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Kiran Ende.' }), null);
});

test('a collecting phase that is never closed ends after five minutes', () => {
  let now = 0;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  listener.feed({ speaker: 'Kim', text: 'Hey Kiran, Diktat: schreib auf, dass wir' });
  now += 6 * 60 * 1000;
  assert.equal(listener.active(), null);
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Kiran Ende.' }), null);
});

test('another colleague\'s name does not close the phase, a spoken "Ende" without the name neither', () => {
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Kim', text: 'Hey Kiran, Diktat: schreib auf, dass wir' });
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Ben Ende.' }), null);
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Am Ende des Tages' }), null);
  assert.equal(listener.active().colleague.id, 'kiran');
});

test('a greeting alone followed by an unfinished sentence opens the collecting phase', () => {
  const listener = createWakeListener({ colleagues: () => team });
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Hey Kiran.' }), null);
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Schreib bitte auf, dass' }).kind, 'listening');
});

test('a request without a full stop is sent when the speaker pauses', () => {
  for (const text of ['Hey Kiran, lege ein Ticket an', 'Hey Kiran lege bitte ein Ticket dafür an', 'Hey Kiran, wie ist der Stand']) {
    const listener = createWakeListener({ colleagues: () => team });
    assert.equal(listener.feed({ speaker: 'Kim', text }).kind, 'ask', text);
  }
});

test('a request that is plainly unfinished, or starts with "Diktat", collects', () => {
  for (const text of ['Hey Kiran, schreib auf, dass', 'Hey Kiran, mach drei Punkte:', 'Hey Kiran, wir brauchen und', 'Hey Kiran, Diktat', 'Hey Kiran, Diktat. Wir brauchen drei Punkte']) {
    const listener = createWakeListener({ colleagues: () => team });
    assert.equal(listener.feed({ speaker: 'Kim', text }).kind, 'listening', text);
  }
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Kim', text: 'Hey Kiran, Diktat. Wir brauchen drei Punkte' });
  assert.equal(listener.feed({ speaker: 'Kim', text: 'Kiran Ende' }).request, 'Wir brauchen drei Punkte');
});

test('common misspellings of a greeting and a name still count', () => {
  assert.equal(findWake('Hey Kairand, lege ein Ticket an', team).colleague.id, 'kiran');
  assert.equal(findWake('Heykiran lege ein Ticket an', team).colleague.id, 'kiran');
  assert.equal(findWake('Hej Kiran, lege ein Ticket an', team).colleague.id, 'kiran');
  assert.equal(findWake('Heykiran lege ein Ticket an', team).request, 'lege ein Ticket an');
  assert.equal(findWake('Hey Kairand, was gibt es', [{ id: 'kiran', name: 'Kiran' }, { id: 'mailin', name: 'Kairin' }]), null);
});
