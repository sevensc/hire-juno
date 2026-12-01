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

test('a request that breaks off collects everything until "<name> Ende"', () => {
  let now = 0;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  const first = listener.feed({ speaker: 'Jonas', text: 'Hey Anton, lege ein Ticket an: Ich möchte dafür sorgen, dass' });
  assert.equal(first.kind, 'listening');
  assert.equal(listener.active().colleague.id, 'anton');
  now += 20000;
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'wir bis Freitag die Anmeldung testen.' }), null);
  now += 60000;
  assert.equal(listener.feed({ speaker: 'Jo', text: 'Und der Link muss auch noch gehen.' }), null);
  now += 40000;
  const done = listener.feed({ speaker: 'Jonas', text: 'Anton Ende.' });
  assert.equal(done.kind, 'ask');
  assert.equal(done.speaker, 'Jonas');
  assert.equal(done.colleague.id, 'anton');
  assert.equal(done.request, [
    'lege ein Ticket an: Ich möchte dafür sorgen, dass',
    'wir bis Freitag die Anmeldung testen.',
    'Jo: Und der Link muss auch noch gehen.',
  ].join('\n'));
  assert.equal(listener.active(), null);
});

test('the closing words may stand after the last words of the same line, or the other way round', () => {
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Jonas', text: 'Hey Anton, Diktat: schreib auf, dass wir' });
  const done = listener.feed({ speaker: 'Jonas', text: 'das Netz prüfen müssen. Ende Anton.' });
  assert.equal(done.request, 'schreib auf, dass wir\ndas Netz prüfen müssen');
});

test('"<name> abbrechen" drops what was collected', () => {
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Jonas', text: 'Hey Anton, Diktat: schreib auf, dass wir' });
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Anton, abbrechen.' }).kind, 'cancelled');
  assert.equal(listener.active(), null);
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Anton Ende.' }), null);
});

test('a collecting phase that is never closed ends after five minutes', () => {
  let now = 0;
  const listener = createWakeListener({ colleagues: () => team, now: () => now });
  listener.feed({ speaker: 'Jonas', text: 'Hey Anton, Diktat: schreib auf, dass wir' });
  now += 6 * 60 * 1000;
  assert.equal(listener.active(), null);
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Anton Ende.' }), null);
});

test('another colleague\'s name does not close the phase, a spoken "Ende" without the name neither', () => {
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Jonas', text: 'Hey Anton, Diktat: schreib auf, dass wir' });
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Ines Ende.' }), null);
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Am Ende des Tages' }), null);
  assert.equal(listener.active().colleague.id, 'anton');
});

test('a greeting alone followed by an unfinished sentence opens the collecting phase', () => {
  const listener = createWakeListener({ colleagues: () => team });
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Hey Anton.' }), null);
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Schreib bitte auf, dass' }).kind, 'listening');
});

test('a request without a full stop is sent when the speaker pauses', () => {
  for (const text of ['Hey Anton, lege ein Ticket an', 'Hey Anton lege bitte ein Ticket dafür an', 'Hey Anton, wie ist der Stand']) {
    const listener = createWakeListener({ colleagues: () => team });
    assert.equal(listener.feed({ speaker: 'Jonas', text }).kind, 'ask', text);
  }
});

test('a request that is plainly unfinished, or starts with "Diktat", collects', () => {
  for (const text of ['Hey Anton, schreib auf, dass', 'Hey Anton, mach drei Punkte:', 'Hey Anton, wir brauchen und', 'Hey Anton, Diktat', 'Hey Anton, Diktat. Wir brauchen drei Punkte']) {
    const listener = createWakeListener({ colleagues: () => team });
    assert.equal(listener.feed({ speaker: 'Jonas', text }).kind, 'listening', text);
  }
  const listener = createWakeListener({ colleagues: () => team });
  listener.feed({ speaker: 'Jonas', text: 'Hey Anton, Diktat. Wir brauchen drei Punkte' });
  assert.equal(listener.feed({ speaker: 'Jonas', text: 'Anton Ende' }).request, 'Wir brauchen drei Punkte');
});

test('common misspellings of a greeting and a name still count', () => {
  assert.equal(findWake('Hey Antonio, lege ein Ticket an', team).colleague.id, 'anton');
  assert.equal(findWake('Heyanton lege ein Ticket an', team).colleague.id, 'anton');
  assert.equal(findWake('Hej Anton, lege ein Ticket an', team).colleague.id, 'anton');
  assert.equal(findWake('Heyanton lege ein Ticket an', team).request, 'lege ein Ticket an');
  assert.equal(findWake('Hey Antonio, was gibt es', [{ id: 'anton', name: 'Anton' }, { id: 'Antonius', name: 'Antonius' }]), null);
});
