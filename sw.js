// Bewaart het spel op het toestel, zodat het ook zonder internet opent.
// Met internet komt de pagina altijd eerst van de website, dus je krijgt meteen de nieuwste versie.
const CACHE = 'schaakspel';
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
const SOUNDS = ['place-1', 'place-2', 'place-3', 'place-4', 'place-5', 'check', 'capture'];
const WORKER = ['bot-worker', 'bot', 'engine', 'game']; // de bot laadt zijn bestanden zonder versie
const PAGE = new URL('./', self.location).href;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(fetch(PAGE, { cache: 'no-cache' }).then(keepGame));
});
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

// Bewaart de pagina pas als alle bestanden van die versie binnen zijn, zodat ze altijd bij elkaar horen.
async function keepGame(response) {
  if (!response.ok) return;
  const html = await response.clone().text();
  const version = html.match(/VERSION = '(\w+)'/)?.[1];
  const files = html.match(/FILES = '([\w -]+)'/)?.[1].split(' ');
  if (!version || !files) return;
  const cache = await caches.open(CACHE);
  const wanted = [
    ...files.map((name) => `src/${name}.js?v=${version}`), `style.css?v=${version}`,
    ...SOUNDS.map((name) => `sounds/${name}.wav?v=${version}`),
  ].map((path) => new URL(path, PAGE).href);
  if (!await cache.match(wanted.at(-1))) {
    const fresh = [...WORKER.map((name) => new URL(`src/${name}.js`, PAGE).href), new URL('icons/icon-192.png', PAGE).href, new URL('manifest.webmanifest', PAGE).href];
    await cache.addAll([...fresh.map((url) => new Request(url, { cache: 'no-cache' })), ...wanted]);
    for (const { url } of await cache.keys()) {
      if (url.includes('?v=') && !url.endsWith(`?v=${version}`)) await cache.delete(url);
    }
  }
  await cache.put(PAGE, response);
}

async function openPage(event) {
  try {
    // Anders geeft de browser tot 10 minuten lang nog de vorige versie.
    const response = await fetch(event.request.url, { cache: 'no-cache' });
    event.waitUntil(keepGame(response.clone()).catch(() => {}));
    return response;
  } catch (error) {
    const kept = await caches.match(PAGE);
    if (kept) return kept;
    throw error;
  }
}

async function openFile(request, keep) {
  const kept = await caches.match(request);
  if (kept) return kept;
  const response = await fetch(request);
  if (keep && (response.ok || response.type === 'opaque')) (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

const newest = (request) => fetch(request, { cache: 'no-cache' }).catch(async (error) => {
  const kept = await caches.match(request);
  if (kept) return kept;
  throw error;
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (FONTS.includes(url.origin)) event.respondWith(openFile(request, true));
  else if (!request.url.startsWith(PAGE)) return; // Firebase regelt zijn eigen verkeer
  else if (request.mode === 'navigate') event.respondWith(openPage(event));
  else if (url.search.startsWith('?v=')) event.respondWith(openFile(request, false));
  else event.respondWith(newest(request));
});
