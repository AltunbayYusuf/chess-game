import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stamped } from '../scripts/stamp.js';

test('index.html hoort bij de huidige bestanden (draai anders npm run stamp)', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /const VERSION = '[0-9a-f]{10}'/);
  assert.equal(html, stamped(html));
});
