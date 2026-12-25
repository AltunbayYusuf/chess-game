// Geluid van een schaakstuk op een houten tafel, met echte houtopnames (zie sounds/LICENSE.md).

const PLACE_COUNT = 5;
// Eerst de vijf opnames van een neergezet stuk, dan het schaakgeluid en de klik bij slaan.
const FILES = ['place-1', 'place-2', 'place-3', 'place-4', 'place-5', 'check', 'capture']
  // Met dezelfde versie als dit bestand, zodat een nieuw geluid meteen te horen is.
  .map((name) => new URL(`../sounds/${name}.wav${new URL(import.meta.url).search}`, import.meta.url));

// Elk geluid is een reeks tikken: wanneer (seconden), hoe hard en op welke snelheid.
// Sneller klinkt hoger en lichter, trager klinkt lager en zwaarder.
const SOUNDS = {
  move: [{ delay: 0, volume: 0.8, rate: 1 }],
  // Slaan: een klik van hout op hout, daarna komt jouw stuk neer.
  capture: [{ delay: 0, volume: 1.1, rate: 1, file: PLACE_COUNT + 1 }, { delay: 0.12, volume: 0.85, rate: 0.97 }],
  castle: [{ delay: 0, volume: 0.75, rate: 1 }, { delay: 0.16, volume: 0.7, rate: 1.06 }],
  // Eigen opname: het stuk komt neer, gevolgd door een klop op een houten plank.
  check: [{ delay: 0, volume: 1.3, rate: 1, file: PLACE_COUNT }],
  captureCheck: [{ delay: 0, volume: 1.1, rate: 1, file: PLACE_COUNT + 1 }, { delay: 0.12, volume: 1.3, rate: 1, file: PLACE_COUNT }],
  end: [{ delay: 0, volume: 1, rate: 0.85 }],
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
  if (status.reason === 'timeout') return 'end';
  if (status.check) return move.captured ? 'captureCheck' : 'check'; // ook bij schaakmat
  if (status.over) return 'end';
  if (move.captured) return 'capture';
  return move.castle ? 'castle' : 'move';
}

// Nooit twee keer dezelfde opname achter elkaar, anders klinkt het als een machine.
function nextPlace(count = PLACE_COUNT) {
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
    for (const { delay, volume, rate, file } of SOUNDS[kind]) {
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffers[file ?? nextPlace()];
      source.playbackRate.value = file === undefined ? rate * (0.98 + Math.random() * 0.04) : rate;
      gain.gain.value = volume;
      source.connect(gain).connect(context.destination);
      source.start(context.currentTime + delay);
    }
  } catch { /* geen geluid beschikbaar: het spel gaat gewoon door */ }
}

// Trillen op een gsm die dat kan (Android; een iPhone laat dit niet toe).
const BUZZES = { move: 12, castle: [12, 60, 12], capture: [18, 40, 12], check: [30, 50, 30], captureCheck: [18, 40, 40], end: 60 };
export function buzz(kind) {
  navigator.vibrate?.(BUZZES[kind]);
}
