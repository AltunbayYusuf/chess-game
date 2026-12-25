// Geluid van een schaakstuk op een houten tafel, met echte houtopnames (zie sounds/LICENSE.md).

const FILES = [1, 2, 3, 4, 5].map((n) => new URL(`../sounds/place-${n}.wav`, import.meta.url));

// Elk geluid is een reeks tikken: wanneer (seconden), hoe hard en op welke snelheid.
// Sneller klinkt hoger en lichter, trager klinkt lager en zwaarder.
const SOUNDS = {
  move: [{ delay: 0, volume: 0.8, rate: 1 }],
  capture: [{ delay: 0, volume: 0.45, rate: 1.35 }, { delay: 0.08, volume: 0.9, rate: 0.95 }],
  castle: [{ delay: 0, volume: 0.75, rate: 1 }, { delay: 0.16, volume: 0.7, rate: 1.06 }],
  // Schaak: het stuk komt neer, daarna twee hoge klopjes als waarschuwing.
  check: [{ delay: 0, volume: 0.8, rate: 1 }, { delay: 0.15, volume: 0.9, rate: 1.7 },
    { delay: 0.26, volume: 1, rate: 2.2 }],
  // Schaakmat: hetzelfde signaal, afgesloten met een zware slag.
  checkmate: [{ delay: 0, volume: 0.8, rate: 1 }, { delay: 0.15, volume: 0.9, rate: 1.7 },
    { delay: 0.26, volume: 1, rate: 2.2 }, { delay: 0.5, volume: 1.2, rate: 0.7 }],
  draw: [{ delay: 0, volume: 1, rate: 0.85 }],
};

let context = null;
let last = -1;
let loading = null;

// Vooraf laden, zodat ook de eerste zet meteen klinkt.
export function loadSounds() {
  loading ??= Promise.all(FILES.map(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Geluid niet gevonden: ${url}`);
    return new OfflineAudioContext(1, 1, 44100).decodeAudioData(await response.arrayBuffer());
  }));
  loading.catch(() => { loading = null; }); // volgende keer opnieuw proberen
  return loading;
}

export function soundFor(move, status) {
  if (status.over) return status.check ? 'checkmate' : 'draw';
  if (status.check) return 'check';
  if (move.captured) return 'capture';
  return move.castle ? 'castle' : 'move';
}

// Nooit twee keer dezelfde opname achter elkaar, anders klinkt het als een machine.
function nextIndex(count) {
  last = last < 0
    ? Math.floor(Math.random() * count)
    : (last + 1 + Math.floor(Math.random() * (count - 1))) % count;
  return last;
}

// Alleen aanroepen na een klik of toets: browsers blokkeren geluid dat vanzelf start.
export async function playSound(kind) {
  try {
    context ??= new AudioContext();
    const [buffers] = await Promise.all([loadSounds(), context.resume()]);
    for (const { delay, volume, rate } of SOUNDS[kind]) {
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffers[nextIndex(buffers.length)];
      source.playbackRate.value = rate * (0.98 + Math.random() * 0.04);
      gain.gain.value = volume;
      source.connect(gain).connect(context.destination);
      source.start(context.currentTime + delay);
    }
  } catch { /* geen geluid beschikbaar: het spel gaat gewoon door */ }
}
