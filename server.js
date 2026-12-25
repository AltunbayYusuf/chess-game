// Kleine lokale server zonder pakketten, alleen om het spel op je eigen computer te openen.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const PORT = Number(process.env.PORT) || 3000;
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', wav: 'audio/wav', png: 'image/png', webmanifest: 'application/manifest+json' };

createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  // Alleen de bestanden van het spel zelf, dus geen .git of andere mappen.
  const file = path === '/' ? 'index.html' : path.slice(1);
  if (!/^(index\.html|style\.css|sw\.js|manifest\.webmanifest|icons\/[\w-]+\.png|src\/[\w-]+\.js|sounds\/[\w-]+\.wav)$/.test(file)) {
    res.writeHead(404).end('Niet gevonden');
    return;
  }
  try {
    const body = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': TYPES[file.split('.').pop()], 'Cache-Control': 'no-store' }).end(body);
  } catch {
    res.writeHead(404).end('Niet gevonden');
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Schaakspel draait op http://localhost:${PORT}`));
