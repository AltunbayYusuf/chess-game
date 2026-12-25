// Tekent de partij en vertaalt klikken naar zetten. Alle regels zitten in engine.js.
import { colorOf, inCheck, squareIndex, squareName } from './engine.js';
import { Game } from './game.js';
import { pieceSvg } from './pieces.js';
import { loadSounds, playSound, soundFor } from './sound.js';

const STORAGE_KEY = 'chess-game';
const NAMES = { p: 'pion', n: 'paard', b: 'loper', r: 'toren', q: 'dame', k: 'koning' };
const SIDES = { w: 'Wit', b: 'Zwart' };
const VALUES = { q: 9, r: 5, b: 3, n: 3, p: 1 };
const DRAWS = {
  stalemate: 'Pat',
  material: 'Te weinig stukken om mat te zetten',
  fifty: 'Vijftig zetten zonder slag of pionzet',
  repetition: 'Drie keer dezelfde stelling',
};

const $ = (id) => document.getElementById(id);
const board = $('board');
const dialog = $('promotion');

const saved = load();
let game = new Game(saved.moves);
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
    return { moves: Array.isArray(data?.moves) ? data.moves : [], flipped: Boolean(data?.flipped), muted: Boolean(data?.muted) };
  } catch {
    return { moves: [], flipped: false, muted: false };
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ moves: game.moves.map((m) => m.id), flipped, muted }));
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
  renderCaptured();
  $('sound').textContent = muted ? 'Geluid aanzetten' : 'Geluid uitzetten';
  $('undo').disabled = game.moves.length === 0;
}

function renderStatus(status, turn) {
  let title = `${SIDES[turn]} is aan zet`;
  let detail = status.check ? 'Schaak! De koning moet in veiligheid.' : 'Sleep een stuk, of klik erop om te zien waar het heen kan.';
  if (status.reason === 'checkmate') {
    title = `${SIDES[status.winner]} wint`;
    detail = 'Schaakmat.';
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

function renderCaptured() {
  const taken = game.moves.map((m) => m.captured).filter(Boolean)
    .sort((a, b) => VALUES[b.toLowerCase()] - VALUES[a.toLowerCase()]);
  for (const side of ['w', 'b']) {
    $(`captured-${side}`).innerHTML = taken.filter((p) => colorOf(p) !== side).map(pieceSvg).join('')
      || '<span>niets</span>';
  }
}

function play(id) {
  if (game.play(id) && !muted) playSound(soundFor(game.lastMove, game.status));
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

board.addEventListener('pointercancel', (event) => {
  if (event.pointerId !== press?.pointerId) return;
  press.lifted?.remove();
  press = null;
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
const newButton = $('new');
let confirmTimer = null;
function resetNewButton() {
  clearTimeout(confirmTimer);
  confirmTimer = null;
  newButton.textContent = 'Nieuwe partij';
}
newButton.addEventListener('click', () => {
  if (game.moves.length && !game.status.over && !confirmTimer) {
    newButton.textContent = 'Zeker? Klik nog eens';
    confirmTimer = setTimeout(resetNewButton, 3000);
    return;
  }
  resetNewButton();
  game = new Game();
  selected = null;
  save();
  render();
});

render();
if (!muted) loadSounds().catch(() => {});
