// Tekent de partij en vertaalt klikken naar zetten. Alle regels zitten in engine.js.
import { ADVICE, YOURS, arrowsSvg } from './arrows.js';
import { LEVELS } from './bot.js';
import { Clock, formatTime } from './clock.js';
import { DAILY_PUZZLES } from './daily-puzzles.js';
import { applyMove, colorOf, gameStatus, inCheck, legalMoves, moveId, opponent, premoveTargets, squareIndex, squareName, toSan } from './engine.js';
import { Game } from './game.js';
import { gamesHtml, statsHtml, timeText } from './games-view.js';
import { loadGames, saveGame, syncGames } from './history.js';
import { pieceSvg } from './pieces.js';
import { dayName, dayNumber, loadAccountDays, loadAccountReached, loadDays, loadReached, mergeDays, saveDays, saveReached, streak } from './progress.js';
import { PUZZLES, THEMES } from './puzzles.js';
import { LABELS, accuracy, judge, winChance } from './review.js';
import { paintSky } from './sky.js';
import { loadSounds, playSound, soundFor } from './sound.js';
import { Thinker } from './thinker.js';

const STORAGE_KEY = 'chess-game';
const NAMES = { p: 'pion', n: 'paard', b: 'loper', r: 'toren', q: 'dame', k: 'koning' };
const SIDES = { w: 'Wit', b: 'Zwart' };
const VALUES = { q: 9, r: 5, b: 3, n: 3, p: 1 };
const MODES = [
  { minutes: 1, piece: 'p' },
  { minutes: 3, piece: 'n' },
  { minutes: 5, piece: 'b' },
  { minutes: 10, piece: 'r' },
  { minutes: 15, piece: 'q' },
  { minutes: 0, piece: 'k' },
];
const INCREMENTS = [0, 1, 2, 3, 5, 10]; // seconden erbij na elke eigen zet
const SETUP = { opponent: 'bot', level: 3, color: 'w', increment: 0 };
const OLD_LEVELS = { easy: 3, medium: 6, hard: 10 }; // van toen er drie niveaus waren
const BOT_PAUSE = 450; // de bot zet nooit sneller dan dit, dat speelt prettiger
const LOW_TIME = 20_000;
const PREMOVE_PAUSE = 120; // zo zie je eerst nog de zet van de bot
const REVIEW_TIME = 250; // rekentijd per stelling bij het nakijken
const DRAWS = {
  stalemate: 'Pat',
  material: 'Te weinig stukken om mat te zetten',
  fifty: 'Vijftig zetten zonder slag of pionzet',
  repetition: 'Drie keer dezelfde stelling',
  agreed: 'Jullie hebben remise afgesproken',
  timeout: 'De tijd is op, maar de tegenstander heeft alleen nog een koning',
};

const $ = (id) => document.getElementById(id);
const board = $('board');
const dialog = $('promotion');
const question = $('question');

const saved = load();
let game = new Game(saved.moves, saved.ending);
let gameId = saved.id; // hieronder komt de partij straks in de lijst
let minutes = saved.minutes; // 0 = vrij spel, zonder klok
let bot = saved.bot; // { color, level } of null bij twee spelers
let setup = saved.setup; // de keuzes in het menu, voor de volgende partij
let increment = saved.increment; // seconden erbij per zet
let clock = minutes ? new Clock(minutes, saved.remaining, increment * 1000) : null;
let flipped = saved.flipped;
let muted = saved.muted;
let selected = null;
let premove = null; // { from, to }: de zet die je klaarzet terwijl de bot denkt
let marks = []; // pijlen en cirkels die je zelf tekent
let markFrom = null;
let notice = ''; // antwoord op een remisevoorstel, tot de volgende zet
let drawAsked = -1; // bij hoeveel zetten je het laatst remise voorstelde
let puzzle = null; // de puzzel op het bord, of null bij een gewone partij
let review = null; // de partij die je nakijkt, of null
let parked = null; // de gewone partij, die bewaard blijft terwijl je puzzelt of nakijkt
let games = loadGames();
let days = loadDays(); // dagen waarop je de dagpuzzel oploste
let reached = loadReached(PUZZLES.length);
let pending = null; // zet die nog op een promotiekeuze wacht
let press = null; // ingedrukte muisknop of vinger, met het opgetilde stuk

// De velden blijven bestaan en krijgen alleen nieuwe inhoud, zodat slepen en focus
// niet afbreken als het bord opnieuw getekend wordt.
board.innerHTML = '<button type="button"></button>'.repeat(64);
const squares = [...board.children];
board.insertAdjacentHTML('beforeend', '<svg id="arrows" viewBox="0 0 8 8" aria-hidden="true"></svg>');
const atPlace = (i) => (flipped ? 63 - i : i); // plaats op het scherm <-> veld

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const level = (value) => OLD_LEVELS[value] ?? (LEVELS[value] ? Number(value) : SETUP.level);
    const setup = { ...SETUP, ...data?.setup };
    return {
      id: data?.id ?? newId(),
      moves: Array.isArray(data?.moves) ? data.moves : [],
      flipped: Boolean(data?.flipped),
      muted: Boolean(data?.muted),
      minutes: MODES.some((m) => m.minutes === data?.minutes) ? data.minutes : 0,
      remaining: data?.remaining ?? null,
      increment: INCREMENTS.includes(data?.increment) ? data.increment : 0,
      ending: data?.ending ?? (data?.flagged ? { reason: 'timeout', color: data.flagged } : null),
      bot: data?.bot ? { ...data.bot, level: level(data.bot.level) } : null,
      setup: { ...setup, level: level(setup.level) },
    };
  } catch {
    return { id: newId(), moves: [], flipped: false, muted: false, minutes: 0, remaining: null, increment: 0, ending: null, bot: null, setup: SETUP };
  }
}

const currentMatch = () => ({ game, gameId, flipped, minutes, increment, clock, bot });

function save() {
  const match = parked ?? currentMatch();
  const left = (side) => match.clock.left(side, Date.now());
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      id: match.gameId,
      moves: match.game.moves.map((m) => m.id),
      flipped: match.flipped,
      muted,
      minutes: match.minutes,
      remaining: match.clock && { w: left('w'), b: left('b') },
      increment: match.increment,
      ending: match.game.ending,
      bot: match.bot,
      setup,
    }));
  } catch { /* opslag geblokkeerd: spelen kan gewoon door */ }
}

// Een stuk dat je nu mag oppakken: van wie aan zet is. Denkt de bot na, dan mag je met je
// eigen stukken alvast een zet klaarzetten.
function isOwn(sq) {
  if (review || (puzzle && (puzzle.done || game.position.turn !== puzzle.side))) return false;
  const piece = game.position.board[sq];
  return Boolean(piece) && colorOf(piece) === (bot ? opponent(bot.color) : game.position.turn);
}

const targetsFrom = (sq) => {
  if (game.status.over) return [];
  return botTurn() ? premoveTargets(game.position, sq) : game.movesFrom(sq).map((m) => m.to);
};

const botTurn = () => Boolean(bot) && game.position.turn === bot.color;
const playerName = (side) => {
  if (puzzle) return side === puzzle.side ? 'Jij' : 'Tegenstander';
  const rival = review ? review.record.bot : bot;
  if (!rival) return SIDES[side];
  return side === rival.color ? `Bot (niveau ${Number(rival.level)})` : 'Jij';
};

// Wat er op het bord staat: de laatste stelling, of bij het nakijken de zet die je bekijkt.
const shown = () => (review
  ? { position: game.positions[review.index], lastMove: game.moves[review.index - 1] ?? null, status: game.status }
  : game);

function render() {
  const { position, lastMove, status } = shown();
  const targets = selected === null ? [] : targetsFrom(selected);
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
    if (puzzle?.marked.includes(sq)) classes.push('hint');
    if (premove && (sq === premove.from || sq === premove.to)) classes.push('premove');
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

  renderArrows();
  renderStatus(status, position.turn);
  if (review) renderReview();
  else renderMoves();
  renderPlayers();
  $('sound').textContent = muted ? 'Geluid aanzetten' : 'Geluid uitzetten';
  $('hint').hidden = !puzzle || puzzle.done;
  $('next').hidden = !puzzle?.done || Boolean(puzzle.day) || puzzle.level === PUZZLES.length - 1;
  const playing = !puzzle && !review;
  $('new').hidden = !playing;
  $('review').hidden = !playing || !status.over || !game.moves.length;
  $('draw').hidden = $('resign').hidden = !playing || status.over || !game.moves.length;
  $('draw').disabled = botTurn() || drawAsked === game.moves.length;
  $('previous').hidden = $('following').hidden = $('advantage').hidden = !review;
  if (!review) $('mistake').hidden = true;
  $('to-menu').textContent = review ? 'Naar je partijen' : puzzle && !puzzle.day ? 'Naar de levels' : 'Naar het menu';
  $('undo').hidden = !playing || Boolean(clock || game.ending); // met een klok geldt: gezet is gezet
  $('undo').disabled = game.moves.length <= (bot?.color === 'w' ? 1 : 0);
  if (!confirmTimer) $('new').textContent = newLabel();
}

function renderArrows() {
  const all = marks.map((mark) => ({ ...mark, color: YOURS }));
  const advice = review && adviceFor(review.index);
  if (advice) all.push({ from: squareIndex(advice.slice(0, 2)), to: squareIndex(advice.slice(2, 4)), color: ADVICE });
  $('arrows').innerHTML = arrowsSvg(all.map(({ from, to, color }) => ({ from: atPlace(from), to: atPlace(to), color })));
}

// Titel en uitleg van een afgelopen partij.
function outcome(status, rival) {
  if (!status.winner) return ['Remise', DRAWS[status.reason] + '.'];
  const loser = SIDES[opponent(status.winner)];
  let title = `${SIDES[status.winner]} wint`;
  if (rival) title = status.winner === rival.color ? 'De bot wint' : 'Jij wint!';
  const reasons = {
    checkmate: 'Schaakmat.',
    timeout: `De tijd van ${loser.toLowerCase()} is op.`,
    resign: rival ? 'Je hebt opgegeven.' : `${loser} geeft op.`,
  };
  return [title, reasons[status.reason]];
}

function renderStatus(status, turn) {
  if (review) {
    $('status').textContent = outcome(status, review.record.bot)[0];
    $('detail').textContent = reviewText(status);
    return;
  }
  if (puzzle) {
    const name = puzzle.day ? 'Puzzel van vandaag' : `Level ${puzzle.level}`;
    $('status').textContent = !puzzle.done ? name : puzzle.day ? 'Opgelost!' : `${name} gehaald!`;
    $('detail').textContent = puzzle.message;
    return;
  }
  let title = `${SIDES[turn]} is aan zet`;
  if (bot) title = botTurn() ? 'De bot denkt na' : 'Jij bent aan zet';
  let detail = status.check ? 'Schaak! De koning moet in veiligheid.' : botTurn() ? (premove ? 'Je zet staat klaar.' : 'Je kunt alvast een zet klaarzetten.') : 'Sleep een stuk, of klik erop om te zien waar het heen kan.';
  if (clock && !game.moves.length) detail = 'De klok start na de eerste zet van wit.';
  if (notice) detail = notice;
  if (status.over) [title, detail] = outcome(status, bot);
  $('status').textContent = title;
  $('detail').textContent = detail;
}

function renderMoves() {
  const rows = [];
  const sans = game.moves.map((m) => m.san);
  if (sans.length && game.positions[0].turn === 'b') sans.unshift('…'); // puzzel waarin zwart begint
  for (let i = 0; i < sans.length; i += 2) {
    rows.push(`<li><span>${i / 2 + 1}.</span><b>${sans[i]}</b><b>${sans[i + 1] ?? ''}</b></li>`);
  }
  const list = $('moves');
  list.innerHTML = rows.join('') || '<li class="empty">Nog geen zetten. Wit begint.</li>';
  list.scrollTop = list.scrollHeight;
}

// Boven en onder het bord: naam, geslagen stukken en klok. Draait mee met het bord.
function renderPlayers() {
  const taken = game.moves.slice(0, review?.index).map((m) => m.captured).filter(Boolean)
    .sort((a, b) => VALUES[b.toLowerCase()] - VALUES[a.toLowerCase()]);
  for (const [place, side] of [['top', flipped ? 'w' : 'b'], ['bottom', flipped ? 'b' : 'w']]) {
    const score = review?.done ? accuracy(lossesOf(side)) : null;
    $(place).innerHTML = `<strong>${playerName(side)}</strong>`
      + (score === null ? '' : `<em>${score}% nauwkeurig</em>`)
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
  cancelBot();
  game.timeOut(side);
  finishMatch();
  return true;
}

// Einde buiten het bord om: tijd op, opgegeven of remise afgesproken.
function finishMatch() {
  clock?.stop(Date.now());
  cancelBot();
  dropPiece();
  dialog.close();
  question.close();
  selected = null;
  premove = null;
  if (!muted) playSound('end');
  recordGame();
  save();
  render();
}

// Zet een afgelopen partij in de lijst. Neem je daarna zetten terug en speel je verder,
// dan vervangt de nieuwe afloop de oude.
function recordGame() {
  const { over, reason, winner } = game.status;
  if (!over || game.moves.length < 2) return;
  games = saveGame(games, {
    id: gameId, at: Date.now(), moves: game.moves.map((m) => m.id).join(' '),
    ending: game.ending, reason, winner, minutes, increment, bot,
  });
}

setInterval(() => {
  if (clock?.running && !checkTime()) renderClocks();
}, 100);

function play(id) {
  if (puzzle) {
    playPuzzle(id);
    return;
  }
  if (checkTime()) return;
  if (!game.play(id)) return;
  if (!muted) playSound(soundFor(game.lastMove, game.status));
  clock?.press(Date.now());
  runClock();
  notice = '';
  // Een stuk dat je al vasthebt terwijl de bot zet, houd je vast, tenzij het net geslagen is.
  const keep = !game.status.over && selected !== null && isOwn(selected) && !botTurn();
  if (!keep) selected = null;
  if (press?.lifted && press.from === selected) press.targets = targetsFrom(selected);
  else if (press?.lifted) dropPiece();
  if (game.status.over) {
    premove = null;
    question.close();
    recordGame();
  }
  save();
  render();
  askBot();
}

// Speelt de zet als die mag. Bij een promotie volgt eerst de keuze van het stuk.
function tryMove(from, to) {
  if (botTurn()) {
    if (!targetsFrom(from).includes(to)) return false;
    premove = { from, to };
    selected = null;
    render();
    return true;
  }
  const move = game.movesFrom(from).find((m) => m.to === to);
  if (!move) return false;
  const id = squareName(from) + squareName(to);
  if (move.promotion) askPromotion(id);
  else play(id);
  return true;
}

// Speelt de klaargezette zet als hij nog mag. Een pion die promoveert wordt een dame.
function playPremove() {
  if (!premove) return;
  const { from, to } = premove;
  premove = null;
  const move = game.movesFrom(from).find((m) => m.to === to);
  if (!move) return render();
  play(squareName(from) + squareName(to) + (move.promotion ? 'q' : ''));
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

// De rechtermuisknop tekent: slepen geeft een pijl, klikken een cirkel. Nog eens haalt hem weg.
board.addEventListener('contextmenu', (event) => event.preventDefault());

function drawMark(from, to) {
  const same = (mark) => mark.from === from && mark.to === to;
  marks = marks.some(same) ? marks.filter((mark) => !same(mark)) : [...marks, { from, to }];
  renderArrows();
}

board.addEventListener('pointerdown', (event) => {
  if (press || !event.isPrimary) return;
  const from = squareAt(event.clientX, event.clientY);
  if (from === null) return;
  if (event.button === 2) {
    markFrom = from;
    board.setPointerCapture(event.pointerId);
    if (premove) {
      premove = null;
      markFrom = null; // deze klik haalt alleen de klaargezette zet weg
      render();
    }
    return;
  }
  if (event.button !== 0) return;
  if (marks.length || premove) {
    marks = [];
    premove = null;
    render();
  }
  board.setPointerCapture(event.pointerId);
  press = { pointerId: event.pointerId, from, lifted: null };
  if (game.status.over || !isOwn(from)) return;

  press.wasSelected = selected === from;
  press.targets = targetsFrom(from);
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
  if (event.button === 2 && markFrom !== null) {
    const to = squareAt(event.clientX, event.clientY);
    if (to !== null) drawMark(markFrom, to);
    markFrom = null;
    return;
  }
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

const botThinker = new Thinker();
const reviewThinker = new Thinker();

const cancelBot = () => botThinker.cancel();

async function askBot() {
  if (!botTurn() || game.status.over || $('game').hidden) return;
  const asked = Date.now();
  // Met weinig tijd op de klok denkt de bot korter na.
  const time = clock ? clock.left(bot.color, asked) / 30 : Infinity;
  const match = game;
  const count = game.moves.length;
  const same = () => game === match && game.moves.length === count && !game.status.over && !$('game').hidden;
  const move = await botThinker.ask({ kind: 'move', moves: game.moves.map((m) => m.id), level: bot.level, time });
  setTimeout(() => {
    if (!same()) return;
    play(move);
    slidePiece(game.lastMove);
    if (premove) setTimeout(() => { if (game === match && game.moves.length === count + 1) playPremove(); }, PREMOVE_PAUSE);
  }, Math.max(0, Math.min(BOT_PAUSE, time) - (Date.now() - asked)));
}

function dropPiece() {
  press?.lifted?.remove();
  press = null;
}

board.addEventListener('pointercancel', (event) => {
  if (event.pointerId !== press?.pointerId) return;
  dropPiece();
  render();
});

// Laat het stuk op een veld aankomen vanaf een andere plek op het scherm.
function slideInto(sq, dx, dy, duration) {
  const button = squares[atPlace(sq)];
  const piece = button.querySelector('.piece');
  if (!piece || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  button.style.zIndex = 2;
  piece.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    { duration, easing: 'ease-out' },
  ).finished.catch(() => {}).then(() => { button.style.zIndex = ''; });
}

// Een ongeldige zet: het stuk glijdt terug naar zijn eigen veld.
function slideBack(sq, x, y) {
  const box = squares[atPlace(sq)].getBoundingClientRect();
  slideInto(sq, x - (box.left + box.width / 2), y - (box.top + box.height / 2), 160);
}

// Een foute zet in een puzzel: het stuk gaat terug naar waar het vandaan kwam.
function slideHome(move) {
  const from = squares[atPlace(move.from)].getBoundingClientRect();
  const to = squares[atPlace(move.to)].getBoundingClientRect();
  slideInto(move.from, to.left - from.left, to.top - from.top, 220);
}

// De zet van de bot of tegenstander: het stuk glijdt van het oude naar het nieuwe veld.
function slidePiece(move) {
  if (!move) return;
  const from = squares[atPlace(move.from)].getBoundingClientRect();
  const to = squares[atPlace(move.to)].getBoundingClientRect();
  slideInto(move.to, from.left - to.left, from.top - to.top, 200);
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

$('undo').addEventListener('click', () => {
  cancelBot();
  premove = null;
  notice = '';
  game.undo();
  while (botTurn() && game.moves.length) game.undo(); // ook jouw eigen zet terug
  selected = null;
  save();
  render();
  askBot();
});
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

function startGame(chosen, extra, rival) {
  cancelBot();
  game = new Game();
  gameId = newId();
  minutes = chosen;
  increment = minutes ? extra : 0;
  bot = rival;
  notice = '';
  drawAsked = -1;
  clock = minutes ? new Clock(minutes, null, increment * 1000) : null;
  flipped = bot?.color === 'w'; // je eigen stukken staan onderaan
  selected = null;
  save();
  show('game');
}

$('new').addEventListener('click', (event) => {
  if (confirmed(event.currentTarget, event.currentTarget)) startGame(minutes, increment, bot);
});
$('to-menu').addEventListener('click', () => show(review ? 'games' : puzzle && !puzzle.day ? 'puzzles' : 'menu'));

// Vraagt om een ja of nee. De bot en de klok lopen intussen gewoon door.
let onYes = null;
function confirmStep(title, yes, action) {
  $('question-title').textContent = title;
  $('yes').textContent = yes;
  onYes = action;
  question.showModal();
}
$('yes').addEventListener('click', () => {
  question.close();
  if (!checkTime() && !game.status.over) onYes();
});
$('no').addEventListener('click', () => question.close());

$('resign').addEventListener('click', () => {
  const loser = bot ? opponent(bot.color) : game.position.turn;
  confirmStep(bot ? 'Wil je opgeven?' : `Wil ${SIDES[loser].toLowerCase()} opgeven?`, 'Ja, opgeven', () => {
    game.resign(loser);
    finishMatch();
  });
});

$('draw').addEventListener('click', async () => {
  const agree = () => {
    game.agreeDraw();
    finishMatch();
  };
  if (!bot) {
    const asker = game.position.turn;
    confirmStep(`${SIDES[asker]} stelt remise voor. Neemt ${SIDES[opponent(asker)].toLowerCase()} dat aan?`, 'Ja, remise', agree);
    return;
  }
  drawAsked = game.moves.length;
  notice = 'De bot denkt na over je remisevoorstel.';
  render();
  if (await botThinker.ask({ kind: 'draw', moves: game.moves.map((m) => m.id) })) {
    if (!checkTime()) agree();
  } else {
    notice = 'De bot wil nog doorspelen.';
    render();
  }
});

// Het menu is een stukje schaakbord: elke speeltijd is een veld met een eigen stuk.
$('modes').innerHTML = MODES.map((m) => `<button type="button" id="mode-${m.minutes}" data-minutes="${m.minutes}">
  ${pieceSvg(m.piece.toUpperCase())}<strong></strong><small></small>
</button>`).join('');

// Hoe een speeltijd heet, gerekend over een partij van veertig zetten.
function modeName(chosen, extra) {
  if (!chosen) return 'Zonder klok';
  const seconds = chosen * 60 + extra * 40;
  return seconds < 180 ? 'Bullet' : seconds < 480 ? 'Blitz' : 'Rapid';
}

// Tegenstander, niveau en kleur. De keuze wordt onthouden.
const form = $('setup');
const choices = (name, values, text) => values.map((value) =>
  `<label><input type="radio" name="${name}" value="${value}"><span>${text(value)}</span></label>`).join('');
$('levels').innerHTML = choices('level', Object.keys(LEVELS), (level) => level);
$('increments').innerHTML = choices('increment', INCREMENTS, (extra) => (extra ? `${extra} s` : 'Geen'));

function chosenBot() {
  if (setup.opponent !== 'bot') return null;
  const mine = setup.color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : setup.color;
  return { color: mine === 'w' ? 'b' : 'w', level: setup.level };
}

function renderSetup() {
  for (const [name, value] of Object.entries(setup)) {
    const input = [...form.elements].find((e) => e.name === name && e.value === String(value));
    if (input) input.checked = true;
  }
  for (const element of form.querySelectorAll('.bot-only')) element.hidden = setup.opponent !== 'bot';
  $('level-name').textContent = LEVELS[setup.level].name;
  for (const button of $('modes').children) {
    const chosen = Number(button.dataset.minutes);
    button.querySelector('strong').textContent = !chosen ? 'Vrij spel' : setup.increment ? `${chosen} + ${setup.increment}` : `${chosen} min`;
    button.querySelector('small').textContent = modeName(chosen, setup.increment);
  }
}
form.addEventListener('change', () => {
  const chosen = Object.fromEntries(new FormData(form));
  setup = { ...setup, ...chosen, level: Number(chosen.level), increment: Number(chosen.increment) };
  save();
  renderSetup();
});
renderSetup();

$('modes').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && confirmed(button, button.querySelector('small'))) startGame(Number(button.dataset.minutes), setup.increment, chosenBot());
});
$('resume').addEventListener('click', () => show('game'));

// Puzzels: jij zoekt de zetten van de oplossing, de tegenstander antwoordt vanzelf.
const PUZZLE_PAUSE = 600;

const openPuzzle = (level) => startPuzzle(PUZZLES[level], { level });
function openDaily() {
  const day = dayName(new Date());
  startPuzzle(DAILY_PUZZLES[dayNumber(day) % DAILY_PUZZLES.length], { day });
}

function startPuzzle([, fen, line, rating, theme], kind) {
  parked ??= currentMatch();
  game = new Game([], null, fen);
  const side = game.position.turn === 'w' ? 'b' : 'w';
  puzzle = { ...kind, side, rating, theme, line: line.split(' '), hints: 0, marked: [], done: false, message: 'Kijk naar de zet van de tegenstander.' };
  bot = null;
  clock = null;
  minutes = 0;
  flipped = side === 'b';
  selected = null;
  show('game');
  puzzleReply(() => { puzzle.message = `Zoek de beste zet voor ${SIDES[side].toLowerCase()}.`; });
}

// Terug naar de gewone partij, na een puzzel of het nakijken.
function closeSide() {
  puzzle = null;
  review = null;
  reviewThinker.cancel();
  if (!parked) return;
  ({ game, gameId, bot, minutes, increment, clock, flipped } = parked);
  parked = null;
}

// Speelt de volgende zet van de tegenstander, tenzij je intussen iets anders opende.
function puzzleReply(after) {
  const current = puzzle;
  setTimeout(() => {
    if (puzzle !== current) return;
    after();
    commitPuzzleMove(puzzle.line[game.moves.length]);
    slidePiece(game.lastMove);
  }, PUZZLE_PAUSE);
}

function commitPuzzleMove(id) {
  game.play(id);
  selected = null;
  puzzle.marked = [];
  if (!muted) playSound(soundFor(game.lastMove, game.status));
  render();
}

function playPuzzle(id) {
  const move = legalMoves(game.position).find((m) => moveId(m) === id);
  const mates = gameStatus([applyMove(game.position, move)]).reason === 'checkmate';
  if (id !== puzzle.line[game.moves.length] && !mates) {
    selected = null;
    puzzle.message = 'Dat is niet de beste zet. Probeer het nog eens.';
    render();
    slideHome(move);
    return;
  }
  puzzle.hints = 0;
  puzzle.done = mates || game.moves.length === puzzle.line.length - 1;
  if (puzzle.done) {
    if (puzzle.day) {
      days = mergeDays(days, [puzzle.day]);
      saveDays(days);
      puzzle.message = `Moeilijkheid ${puzzle.rating}. ${streakText()} Morgen staat er een nieuwe.`;
      commitPuzzleMove(id);
      $('to-menu').focus({ preventScroll: true });
      return;
    }
    const last = puzzle.level === PUZZLES.length - 1;
    puzzle.message = last ? 'Je hebt alle puzzels opgelost. Knap gedaan!' : `Moeilijkheid ${puzzle.rating}. Je voortgang is bewaard.`;
    if (puzzle.level + 1 > reached) {
      reached = puzzle.level + 1;
      saveReached(reached);
    }
    commitPuzzleMove(id);
    $(last ? 'to-menu' : 'next').focus({ preventScroll: true });
    return;
  }
  puzzle.message = 'Goed! De tegenstander antwoordt.';
  commitPuzzleMove(id);
  puzzleReply(() => { puzzle.message = 'Goed! Zoek nu de volgende zet.'; });
}

// Elke klik verraadt iets meer: het idee, het stuk en dan het veld.
$('hint').addEventListener('click', () => {
  const answer = puzzle.line[game.moves.length];
  if (!answer || game.position.turn !== puzzle.side) return;
  puzzle.hints = Math.min(puzzle.hints + 1, 3);
  if (puzzle.hints === 1) puzzle.message = `Hint: ${THEMES[puzzle.theme]}.`;
  if (puzzle.hints === 2) puzzle.message = 'Hint: speel met het stuk op het gemarkeerde veld.';
  if (puzzle.hints === 3) puzzle.message = 'Hint: dit is de zet.';
  puzzle.marked = [answer.slice(0, 2), answer.slice(2, 4)].slice(0, puzzle.hints - 1).map(squareIndex);
  render();
});
$('next').addEventListener('click', () => openPuzzle(puzzle.level + 1));

function renderLevels() {
  const total = PUZZLES.length;
  $('progress').textContent = reached === total
    ? 'Alle levels gehaald!'
    : `${reached} van de ${total} gehaald. Je bent bij level ${reached}.`;
  $('levels-map').innerHTML = PUZZLES.map((_, level) => {
    const state = level < reached ? 'solved' : level === reached ? 'current' : 'locked';
    const label = { solved: 'gehaald', current: 'open', locked: 'nog op slot' }[state];
    return `<button type="button" class="${state}" data-level="${level}" aria-label="Level ${level}, ${label}"${state === 'locked' ? ' disabled' : ''}>`
      + `${level === total - 1 ? pieceSvg('K') : ''}${level}</button>`;
  }).join('');
}

const streakNow = () => streak(days, dayName(new Date()));
const streakText = () => (streakNow() === 1 ? 'Dit is dag 1 van je reeks.' : `Al ${streakNow()} dagen op rij!`);

// De drie knoppen onder de speeltijden, met hoe ver je bent.
function renderExtras() {
  const note = (id, text) => { $(id).querySelector('small').textContent = text; };
  note('to-puzzles', reached === PUZZLES.length ? 'Alles gehaald' : `Level ${reached}`);
  const count = streakNow();
  const solved = days.includes(dayName(new Date()));
  note('to-daily', solved ? `Opgelost, ${count} op rij` : count ? `${count} op rij` : 'Nieuw vandaag');
  note('to-games', games.length ? `${games.length} gespeeld` : 'Nog geen');
}

function renderGames() {
  $('stats').innerHTML = statsHtml(games);
  $('games-list').innerHTML = gamesHtml(games);
}
$('games-list').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) openReview(games[button.dataset.index]);
});
$('to-games').addEventListener('click', () => show('games'));
$('games-back').addEventListener('click', () => show('menu'));
$('to-daily').addEventListener('click', openDaily);

// Nakijken: de bot waardeert elke stelling, en zo zie je per zet hoe goed die was.
const reviews = new Map(); // al nagekeken partijen, zolang de pagina open is

function openReview(record) {
  parked ??= currentMatch();
  game = new Game(record.moves.split(' '), record.ending);
  const key = `${record.id} ${record.at}`;
  review = reviews.get(key) ?? { record, scores: [], verdicts: [], done: false };
  reviews.set(key, review);
  review.index = game.moves.length;
  bot = null;
  clock = null;
  minutes = 0;
  flipped = record.bot?.color === 'w';
  selected = null;
  marks = [];
  buildReviewMoves();
  show('game');
  if (!review.done) analyseGame(review);
}

async function analyseGame(current) {
  const moves = game.moves.map((m) => m.id);
  for (let i = current.scores.length; i <= moves.length; i++) {
    const score = await reviewThinker.ask({ kind: 'analyse', moves: moves.slice(0, i), time: REVIEW_TIME });
    if (review !== current) return;
    current.scores[i] = score;
    if (i) current.verdicts[i - 1] = judge(moves[i - 1], current.scores[i - 1], score);
    current.done = i === moves.length;
    render();
  }
}

const sideOf = (index) => (index % 2 ? 'b' : 'w'); // wie de zet met dit nummer deed
const lossesOf = (side) => review.verdicts.filter((_, i) => sideOf(i) === side).map((v) => v.loss);
const isMistake = (verdict) => ['mistake', 'blunder'].includes(verdict?.label);

// De betere zet, alleen als de gespeelde zet echt iets kostte.
function adviceFor(index) {
  const verdict = review.verdicts[index - 1];
  return verdict && LABELS[verdict.label].sign ? review.scores[index - 1].best : null;
}

function reviewText(status) {
  const { index, verdicts, scores, record } = review;
  const busy = review.done ? '' : ` De bot kijkt je partij na: ${scores.length} van ${game.moves.length + 1}.`;
  if (!index) return `Dit is het begin van de partij.${busy}`;
  const move = game.moves[index - 1];
  const end = index === game.moves.length ? `${outcome(status, record.bot)[1]} ` : '';
  const verdict = verdicts[index - 1];
  if (!verdict) return `${end}${busy}`.trim();
  const advice = adviceFor(index);
  const better = advice && legalMoves(game.positions[index - 1]).find((m) => moveId(m) === advice);
  return `${end}${move.san} is ${LABELS[verdict.label].text}.${better ? ` Beter was ${toSan(game.positions[index - 1], better)}.` : ''}${busy}`;
}

// De lijst wordt één keer opgebouwd en daarna alleen bijgewerkt, zodat klikken blijft
// werken terwijl het nakijken nog loopt.
function buildReviewMoves() {
  const button = (i) => (game.moves[i] ? `<button type="button" data-index="${i + 1}">${game.moves[i].san}<i></i></button>` : '');
  const rows = [];
  for (let i = 0; i < game.moves.length; i += 2) rows.push(`<li><span>${i / 2 + 1}.</span>${button(i)}${button(i + 1)}</li>`);
  $('moves').innerHTML = rows.join('');
}

function renderReview() {
  const { index, verdicts, scores } = review;
  $('moves').querySelectorAll('button').forEach((button, i) => {
    const label = verdicts[i]?.label ?? '';
    button.className = label;
    button.querySelector('i').textContent = LABELS[label]?.sign ?? '';
    button.toggleAttribute('aria-current', i + 1 === index);
  });
  $('previous').disabled = index === 0;
  $('following').disabled = index === game.moves.length;
  $('mistake').hidden = nextMistake() === null;

  const score = scores[index]?.score;
  const white = score === undefined ? null : score * (game.positions[index].turn === 'w' ? 1 : -1);
  const text = white === null ? '' : Math.abs(white) > 50_000 ? 'Mat' : `${white > 0 ? '+' : ''}${(white / 100).toFixed(1)}`;
  $('advantage').style.setProperty('--white', `${white === null ? 50 : winChance(white)}%`);
  $('advantage').querySelector('span').textContent = text;
  $('advantage').setAttribute('aria-label', text ? `Voordeel voor wit: ${text}` : 'Voordeel nog niet bekend');
}

function goTo(index) {
  review.index = Math.max(0, Math.min(game.moves.length, index));
  marks = [];
  render();
  const button = $('moves').querySelector('[aria-current]');
  if (button) $('moves').scrollTop = button.offsetTop - $('moves').clientHeight / 2;
  else $('moves').scrollTop = 0;
}

// Tegen de bot zoeken we alleen jouw eigen fouten. Na de laatste begint het weer vooraan.
function nextMistake() {
  const rival = review.record.bot;
  const found = review.verdicts.flatMap((v, i) => (isMistake(v) && (!rival || sideOf(i) !== rival.color) ? [i + 1] : []));
  return found.find((index) => index > review.index) ?? found[0] ?? null;
}

$('moves').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) goTo(Number(button.dataset.index));
});
$('previous').addEventListener('click', () => goTo(review.index - 1));
$('following').addEventListener('click', () => goTo(review.index + 1));
$('mistake').addEventListener('click', () => goTo(nextMistake()));
$('review').addEventListener('click', () => {
  const record = games.find((r) => r.id === gameId);
  if (record) openReview(record);
});
addEventListener('keydown', (event) => {
  if (!review || event.altKey || event.ctrlKey || event.metaKey) return;
  const target = { ArrowLeft: review.index - 1, ArrowRight: review.index + 1, Home: 0, End: Infinity }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  goTo(target);
});
$('levels-map').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) openPuzzle(Number(button.dataset.level));
});
$('to-puzzles').addEventListener('click', () => show('puzzles'));
$('puzzles-back').addEventListener('click', () => show('menu'));

loadAccountReached().then((stored) => {
  if (stored === null) return;
  const best = Math.min(Math.max(stored, reached), PUZZLES.length);
  if (best > stored || best > reached) {
    reached = best;
    saveReached(reached);
  }
  renderLevels();
  renderExtras();
});
loadAccountDays().then((stored) => {
  if (!stored) return;
  const merged = mergeDays(stored, days);
  if (merged.length > stored.length || merged.length > days.length) {
    days = merged;
    saveDays(days);
  }
  renderExtras();
});
syncGames(() => games).then((merged) => {
  if (!merged) return;
  games = merged;
  renderExtras();
  renderGames();
});

function show(view) {
  if (confirmTimer) {
    clearTimeout(confirmTimer);
    confirmReset();
  }
  document.body.dataset.view = view;
  $('menu').hidden = view !== 'menu';
  $('puzzles').hidden = view !== 'puzzles';
  $('games').hidden = view !== 'games';
  $('game').hidden = view !== 'game';
  if (view === 'game') {
    runClock();
    render();
    $('status').focus({ preventScroll: true });
    askBot();
  } else {
    cancelBot();
    dropPiece();
    question.close();
    closeSide();
    renderLevels();
    renderExtras();
    renderGames();
    selected = null;
    premove = null;
    marks = [];
    clock?.stop(Date.now());
    save();
    $('resume').hidden = !inProgress();
    $('resume').textContent = `Ga verder met je partij (${bot ? 'tegen de bot, ' : ''}${timeText(minutes, increment)})`;
  }
  scrollTo(0, 0);
  if (view === 'puzzles') document.querySelector('.current')?.scrollIntoView({ block: 'center' });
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
