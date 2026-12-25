import test from 'node:test';
import assert from 'node:assert/strict';
import { toEmail } from '../src/login.js';

test('gebruikersnaam: hoofdletters maken geen verschil en een e-mailadres blijft zoals het is', () => {
  assert.equal(toEmail('Schaak_Koning'), toEmail('schaak_koning'));
  assert.match(toEmail('anna'), /^anna@/);
  assert.equal(toEmail('Anna@example.com'), 'Anna@example.com');
});

test('gebruikersnaam: alleen 3 tot 20 letters, cijfers, - en _', () => {
  for (const name of ['', 'ab', 'a'.repeat(21), 'met spatie', '<b>x</b>', 'jos.a']) assert.equal(toEmail(name), null, name);
});
