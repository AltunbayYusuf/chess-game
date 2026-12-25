// Tekent de partij en vertaalt klikken naar zetten. Alle regels zitten in engine.js.
import { colorOf, inCheck, squareIndex, squareName } from './engine.js';
import { Clock, formatTime } from './clock.js';
import { Game } from './game.js';
import { pieceSvg } from './pieces.js';
import { paintSky } from './sky.js';
import { loadSounds, playSound, soundFor } from './sound.js';

const STORAGE_KEY = 'chess-game';
const NAMES = { p: 'pion', n: 'paard', b: 'loper', r: 'toren', q: 'dame', k: 'koning' };
const SIDES = { w: 'Wit', b: 'Zwart' };
const VALUES = { q: 9, r: 5, b: 3, n: 3, p: 1 };
const MODES = [
  { minutes: 1, name: 'Bullet' },
  { minutes: 3, name: 'Blitz' },
  { minutes: 5, name: 'Blitz' },
  { minutes: 10, name: 'Rapid' },
  { minutes: 15, name: 'Rapid' },
  { minutes: 0, name: 'Vrij spel' },
];
const LOW_TIME = 20_000;
const DRAWS = {
  stalemate: 'Pat',
  material: 'Te weinig stukken om mat te zetten',
  fifty: 'Vijftig zetten zonder slag of pionzet',
  repetition: 'Drie keer dezelfde stelling',
  timeout: 'De tijd is op, maar de tegenstander heeft alleen nog een koning',
};

const $ = (id) => document.getElementById(id);
const board = $('board');
const dialog = $('promotion');

const saved = load();
let game = new Game(saved.moves, saved.flagged);
let minutes = saved.minutes; // 0 = vrij spel, zonder klok
let clock = minutes ? new Clock(minutes, saved.remaining) : null;
let flipped = saved.flipped;
let muted = saved.muted;
let selected = null;
let pending = null; // zet die nog op een promotiekeuze wacht
let press = null; // ingedrukte muisknop of vinger, met het opgetilde stuk

// De velden blijven bestaan en krijgen alleen nieuwe inhoud, zodat slepen en focus
// niet afbreken als het bord opnieuw getekend wordt.
board.innerHTML = '<button type="button"></button>'.repeat(64);
const squares = [...board.children];
const atPlace = (i) => (flipped ? 63 - i : i); // plaats op het scherm <-> veld

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      moves: Array.isArray(data?.moves) ? data.moves : [],
      flipped: Boolean(data?.flipped),
      muted: Boolean(data?.muted),
      minutes: MODES.some((m) => m.minutes === data?.minutes) ? data.minutes : 0,
      remaining: data?.remaining ?? null,
      flagged: data?.flagged ?? null,
    };
  } catch {
    return { moves: [], flipped: false, muted: false, minutes: 0, remaining: null, flagged: null };
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      moves: game.moves.map((m) => m.id),
      flipped,
      muted,
      minutes,
      remaining: clock && { w: clock.left('w', Date.now()), b: clock.left('b', Date.now()) },
      flagged: game.flagged,
    }));
  } catch { /* opslag geblokkeerd: spelen kan gewoon door */ }
}

function isOwn(sq) {
  const piece = game.position.board[sq];
  return Boolean(piece) && colorOf(piece) === game.position.turn;
}

function render() {
  const { position, lastMove, status } = game;
  const targets = selected === null ? [] : game.movesFrom(selected).map((m) => m.to);
  const checked = inCheck(position) ? position.board.indexOf(position.turn === 'w' ? 'K' : 'k') : -1;

  squares.forEach((button, i) => {
    const sq = atPlace(i);
    const piece = position.board[sq];
    const name = squareName(sq);
    const target = targets.includes(sq);
    const classes = ['square', ((sq >> 3) + sq) % 2 ? 'dark' : 'light'];
    if (lastMove && (sq === lastMove.from || sq === lastMove.to)) classes.push('last');
    if (sq === selected) classes.push('selected');
    if (target) classes.push(piece ? 'capture' : 'target');
    if (sq === checked) classes.push('check');
    if (!status.over && isOwn(sq)) classes.push('movable');
    if (press?.lifted && sq === press.from) classes.push('lifted');
    button.className = classes.join(' ');
    button.dataset.square = name;
    button.setAttribute('aria-label', name
      + (piece ? `, ${SIDES[colorOf(piece)].toLowerCase()} ${NAMES[piece.toLowerCase()]}` : '')
      + (target ? ', mogelijke zet' : ''));
    button.innerHTML = (i % 8 === 0 ? `<span class="rank">${name[1]}</span>` : '')
      + (i >= 56 ? `<span class="file">${name[0]}</span>` : '')
      + (piece ? pieceSvg(piece) : '');
  });

  renderStatus(status, position.turn);
  renderMoves();
  renderPlayers();
  $('sound').textContent = muted ? 'Geluid aanzetten' : 'Geluid uitzetten';
  $('undo').hidden = Boolean(clock); // met een klok geldt: gezet is gezet
  $('undo').disabled = game.moves.length === 0;
  if (!confirmTimer) $('new').textContent = newLabel();
}

function renderStatus(status, turn) {
  let title = `${SIDES[turn]} is aan zet`;
  let detail = status.check ? 'Schaak! De koning moet in veiligheid.' : 'Sleep een stuk, of klik erop om te zien waar het heen kan.';
  if (clock && !game.moves.length) detail = 'De klok start na de eerste zet van wit.';
  if (status.winner) {
    title = `${SIDES[status.winner]} wint`;
    detail = status.reason === 'timeout' ? `De tijd van ${SIDES[game.flagged].toLowerCase()} is op.` : 'Schaakmat.';
  } else if (status.over) {
    title = 'Remise';
    detail = DRAWS[status.reason] + '.';
  }
  $('status').textContent = title;
  $('detail').textContent = detail;
}

function renderMoves() {
  const rows = [];
  for (let i = 0; i < game.moves.length; i += 2) {
    rows.push(`<li><span>${i / 2 + 1}.</span><b>${game.moves[i].san}</b><b>${game.moves[i + 1]?.san ?? ''}</b></li>`);
  }
  const list = $('moves');
  list.innerHTML = rows.join('') || '<li class="empty">Nog geen zetten. Wit begint.</li>';
  list.scrollTop = list.scrollHeight;
}

// Boven en onder het bord: naam, geslagen stukken en klok. Draait mee met het bord.
function renderPlayers() {
  const taken = game.moves.map((m) => m.captured).filter(Boolean)
    .sort((a, b) => VALUES[b.toLowerCase()] - VALUES[a.toLowerCase()]);
  for (const [place, side] of [['top', flipped ? 'w' : 'b'], ['bottom', flipped ? 'b' : 'w']]) {
    $(place).innerHTML = `<strong>${SIDES[side]}</strong>`
      + `<span class="captured" aria-label="Geslagen stukken">${taken.filter((p) => colorOf(p) !== side).map(pieceSvg).join('')}</span>`
      + (clock ? `<time data-side="${side}"></time>` : '');
  }
  renderClocks();
}

function renderClocks() {
  if (!clock) return;
  for (const element of document.querySelectorAll('time')) {
    const { side } = element.dataset;
    const left = clock.left(side, Date.now());
    element.textContent = formatTime(left);
    element.classList.toggle('running', clock.running === side);
    element.classList.toggle('low', left < LOW_TIME);
  }
}

// De klok loopt pas na de eerste zet en staat stil in het menu.
function runClock() {
  if (!clock) return;
  if (game.moves.length && !game.status.over) clock.start(game.position.turn, Date.now());
  else clock.stop(Date.now());
}

// Geeft true als de tijd van wie aan zet is net op is; de partij is dan voorbij.
function checkTime() {
  const side = clock?.running;
  if (!side || clock.left(side, Date.now()) > 0) return false;
  clock.stop(Date.now());
  game.timeOut(side);
  dropPiece();
  dialog.close();
  selected = null;
  if (!muted) playSound('end');
  save();
  render();
  return true;
}

setInterval(() => {
  if (clock?.running && !checkTime()) renderClocks();
}, 100);

function play(id) {
  if (checkTime()) return;
  if (game.play(id) && !muted) playSound(soundFor(game.lastMove, game.status));
  runClock();
  selected = null;
  save();
  render();
}

// Speelt de zet als die mag. Bij een promotie volgt eerst de keuze van het stuk.
function tryMove(from, to) {
  const move = game.movesFrom(from).find((m) => m.to === to);
  if (!move) return false;
  const id = squareName(from) + squareName(to);
  if (move.promotion) askPromotion(id);
  else play(id);
  return true;
}

function chooseSquare(sq) {
  if (selected !== null && tryMove(selected, sq)) return;
  selected = sq !== selected && !game.status.over && isOwn(sq) ? sq : null;
  render();
}

// Muis en aanraking lopen via de pointer-events hieronder. Een klik met detail 0
// komt van het toetsenbord of een schermlezer.
board.addEventListener('click', (event) => {
  const button = event.target.closest('.square');
  if (button && event.detail === 0) chooseSquare(squareIndex(button.dataset.square));
});

function squareAt(x, y) {
  const box = board.getBoundingClientRect();
  const c = Math.floor(((x - box.left) / box.width) * 8);
  const r = Math.floor(((y - box.top) / box.height) * 8);
  return c >= 0 && c < 8 && r >= 0 && r < 8 ? atPlace(r * 8 + c) : null;
}

function moveLifted(x, y) {
  press.lifted.style.transform = `translate(${x}px, ${y}px)`;
  const over = squareAt(x, y);
  squares.forEach((button, i) => {
    const sq = atPlace(i);
    button.classList.toggle('over', sq === over && press.targets.includes(sq));
  });
}

board.addEventListener('pointerdown', (event) => {
  if (press || !event.isPrimary || event.button !== 0) return;
  const from = squareAt(event.clientX, event.clientY);
  if (from === null) return;
  board.setPointerCapture(event.pointerId);
  press = { pointerId: event.pointerId, from, lifted: null };
  if (game.status.over || !isOwn(from)) return;

  press.wasSelected = selected === from;
  press.targets = game.movesFrom(from).map((m) => m.to);
  press.lifted = document.createElement('div');
  press.lifted.className = `lifted-piece ${event.pointerType === 'touch' ? 'touch' : ''}`;
  press.lifted.style.setProperty('--size', `${board.clientWidth / 8}px`);
  press.lifted.innerHTML = pieceSvg(game.position.board[from]);
  document.body.append(press.lifted);
  selected = from;
  render();
  moveLifted(event.clientX, event.clientY);
});

board.addEventListener('pointermove', (event) => {
  if (press?.lifted && event.pointerId === press.pointerId) moveLifted(event.clientX, event.clientY);
});

board.addEventListener('pointerup', (event) => {
  if (event.pointerId !== press?.pointerId) return;
  const { from, lifted, wasSelected } = press;
  const to = squareAt(event.clientX, event.clientY);
  press = null;
  if (!lifted) {
    if (to === from) chooseSquare(to);
    return;
  }
  lifted.remove();
  if (to === from) {
    if (wasSelected) selected = null; // tweede klik op hetzelfde stuk
    render();
  } else if (to === null || !tryMove(from, to)) {
    render();
    slideBack(from, event.clientX, event.clientY);
  } else if (pending) render();
});

function dropPiece() {
  press?.lifted?.remove();
  press = null;
}

board.addEventListener('pointercancel', (event) => {
  if (event.pointerId !== press?.pointerId) return;
  dropPiece();
  render();
});

// Een ongeldige zet: het stuk glijdt terug naar zijn eigen veld.
function slideBack(sq, x, y) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const button = squares[atPlace(sq)];
  const box = button.getBoundingClientRect();
  const dx = x - (box.left + box.width / 2);
  const dy = y - (box.top + box.height / 2);
  button.style.zIndex = 2;
  button.querySelector('.piece').animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    { duration: 160, easing: 'ease-out' },
  ).finished.catch(() => {}).then(() => { button.style.zIndex = ''; });
}

function askPromotion(id) {
  pending = id;
  const white = game.position.turn === 'w';
  $('choices').innerHTML = [...'qrbn'].map((type) =>
    `<button type="button" data-type="${type}" aria-label="${NAMES[type]}">${pieceSvg(white ? type.toUpperCase() : type)}</button>`).join('');
  dialog.showModal();
}

$('choices').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const id = pending + button.dataset.type;
  dialog.close();
  play(id);
});

dialog.addEventListener('close', () => { pending = null; });

$('undo').addEventListener('click', () => { game.undo(); selected = null; save(); render(); });
$('flip').addEventListener('click', () => { flipped = !flipped; save(); render(); });

$('sound').addEventListener('click', () => {
  muted = !muted;
  if (!muted) playSound('move');
  save();
  render();
});

// Een lopende partij vraagt een tweede klik, zodat je hem niet per ongeluk kwijt bent.
const inProgress = () => game.moves.length > 0 && !game.status.over;
const newLabel = () => (game.status.over ? 'Nog een keer' : 'Opnieuw beginnen');
let confirmTimer = null;
let confirmReset = null;
function confirmed(button, label) {
  const again = confirmTimer && confirmReset.button === button;
  if (confirmTimer) {
    clearTimeout(confirmTimer);
    confirmReset();
  }
  if (again || !inProgress()) return true;
  const before = label.textContent;
  label.textContent = 'Zeker? Klik nog eens';
  confirmReset = () => { label.textContent = before; confirmTimer = null; };
  confirmReset.button = button;
  confirmTimer = setTimeout(confirmReset, 3000);
  return false;
}

function startGame(chosen) {
  game = new Game();
  minutes = chosen;
  clock = minutes ? new Clock(minutes) : null;
  selected = null;
  save();
  show('game');
}

$('new').addEventListener('click', (event) => {
  if (confirmed(event.currentTarget, event.currentTarget)) startGame(minutes);
});
$('to-menu').addEventListener('click', () => show('menu'));

// Het menu: elke speeltijd is een ster, vrij spel is de maan.
const modeText = (m) => (m.minutes ? `${m.minutes} ${m.minutes === 1 ? 'minuut' : 'minuten'} per persoon` : 'Zonder klok');
const RINGS = [[31, 'gold'], [36, 'pale'], [41, 'gold'], [46, 'blue']];
$('modes').innerHTML = MODES.map((m) => `<button type="button" id="mode-${m.minutes}" data-minutes="${m.minutes}">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <g class="rings">${RINGS.map(([r, tint], i) => `<circle class="${tint}" cx="50" cy="50" r="${r}" stroke-dasharray="${9 + i * 2} ${4 + i}"/>`).join('')}</g>
    <circle class="core" cx="50" cy="50" r="27"/>
    ${m.minutes ? `<text x="50" y="60">${m.minutes}</text>` : '<path class="moon" d="M57 32a19 19 0 1 0 0 36 21 21 0 0 1 0-36z"/>'}
  </svg>
  <strong>${m.name}</strong><small>${modeText(m)}</small>
</button>`).join('');

$('modes').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && confirmed(button, button.querySelector('small'))) startGame(Number(button.dataset.minutes));
});
$('resume').addEventListener('click', () => show('game'));

function show(view) {
  if (confirmTimer) {
    clearTimeout(confirmTimer);
    confirmReset();
  }
  document.body.dataset.view = view;
  $('menu').hidden = view !== 'menu';
  $('game').hidden = view !== 'game';
  if (view === 'game') {
    runClock();
    render();
    $('status').focus({ preventScroll: true });
  } else {
    dropPiece();
    selected = null;
    clock?.stop(Date.now());
    save();
    $('resume').hidden = !inProgress();
    $('resume').textContent = `Ga verder met je partij (${modeText({ minutes }).toLowerCase()})`;
  }
  scrollTo(0, 0);
}

addEventListener('pagehide', save);

// Opnieuw schilderen als het venster echt van formaat verandert, niet bij elke
// adresbalk die op een telefoon in- of uitschuift.
const sky = $('sky');
let painted = [0, 0];
let paintTimer = null;
function paint() {
  const size = [sky.clientWidth, sky.clientHeight];
  if (size[0] === painted[0] && Math.abs(size[1] - painted[1]) < 120) return;
  painted = size;
  paintSky(sky);
}
addEventListener('resize', () => { clearTimeout(paintTimer); paintTimer = setTimeout(paint, 200); });

show('menu');
paint();
if (!muted) loadSounds().catch(() => {});
