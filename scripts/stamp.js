// Zet in index.html welke versie van de bestanden erbij hoort. Draai `npm run stamp` na elke
// wijziging in src/, sounds/ of style.css; `npm test` waarschuwt als je het vergeet.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);

export function stamped(html) {
  const files = readdirSync(new URL('src/', root)).filter((name) => name.endsWith('.js')).sort();
  const hash = createHash('sha256').update(readFileSync(new URL('style.css', root)));
  for (const name of files) hash.update(name).update(readFileSync(new URL(`src/${name}`, root)));
  for (const name of readdirSync(new URL('sounds/', root)).filter((file) => file.endsWith('.wav')).sort()) hash.update(name).update(readFileSync(new URL(`sounds/${name}`, root)));
  const line = `const VERSION = '${hash.digest('hex').slice(0, 10)}', FILES = '${files.map((name) => name.slice(0, -3)).join(' ')}';`;
  return html.replace(/const VERSION = .*/, () => line);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const page = new URL('index.html', root);
  writeFileSync(page, stamped(readFileSync(page, 'utf8')));
}
