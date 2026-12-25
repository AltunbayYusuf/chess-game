// Tekent de partij en vertaalt klikken naar zetten. Alle regels zitten in engine.js.
import { ADVICE, YOURS, arrowsSvg } from './arrows.js';
import { CHARACTERS, LEVELS } from './bot.js';
import { Clock, formatTime } from './clock.js';
import { DAILY_PUZZLES } from './daily-puzzles.js';
import { ENDGAMES } from './endgames.js';
import { START_FEN, applyMove, colorOf, gameStatus, inCheck, legalMoves, moveId, opponent, premoveTargets, squareIndex, squareName, toFen, toSan } from './engine.js';
import { Game } from './game.js';
import { botName, escapeHtml, gamesHtml, statsHtml, timeText } from './games-view.js';
import { loadGames, saveGame, saveGames, syncGames } from './history.js';
import { applyLook, boardsHtml, loadLook, piecesHtml, saveLook } from './look.js';
import { earnedMedals } from './medals.js';
import { mergeMistakes, mistakesFrom, recordKey, yourSide } from './mistakes.js';
import { OPENINGS } from './openings.js';
import { readPgn, writePgn } from './pgn.js';
import { endgamesHtml, openingsHtml } from './practice-view.js';
import { chartPoints, medalsHtml, ratingHtml } from './profile-view.js';
import { pieceSvg } from './pieces.js';
import { dayName, dayNumber, loadAccountDays, loadAccountReached, loadDays, loadReached, mergeDays, mergePractice, mistakesStore, practiceStore, saveDays, saveReached, streak } from './progress.js';
import { PUZZLES, THEMES } from './puzzles.js';
import { RACE_PUZZLES } from './race-puzzles.js';
import { ratingHistory } from './rating.js';
import { LABELS, accuracy, judge, winChance } from './review.js';
import { paintSky } from './sky.js';
import { loadSounds, playSound, soundFor } from './sound.js';
import { Thinker } from './thinker.js';
import { VARIANTS, startFen } from './variants.js';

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
const SETUP = { opponent: 'bot', level: 3, color: 'w', increment: 0, character: 'sam', variant: 'standard' };
const OLD_LEVELS = { easy: 3, medium: 6, hard: 10 }; // van toen er drie niveaus waren
const BOT_PAUSE = 450; // de bot zet nooit sneller dan dit, dat speelt prettiger
const LOW_TIME = 20_000;
const PREMOVE_PAUSE = 120; // zo zie je eerst nog de zet van de bot
const REVIEW_TIME = 250; // rekentijd per stelling bij het nakijken
const SCAN_TIME = 120; // korter, bij het zoeken naar fouten in al je partijen
const SCAN_GAMES = 20; // alleen je nieuwste partijen
const RACE_TIME = 180_000;
const RACE_MISSES = 3;
const DRAWS = {
  stalemate: 'Pat',
  material: 'Te weinig stukken om mat te zetten',
  fifty: 'Vijftig zetten zonder slag of pionzet',
  repetition: 'Drie keer dezelfde stelling',
  agreed: 'Jullie hebben remise afgesproken',
  open: 'Deze partij is niet uitgespeeld',
  timeout: 'De tijd is op, maar de tegenstander heeft alleen nog een koning',
};

const $ = (id) => document.getElementById(id);
const board = $('board');
const dialog = $('promotion');
const question = $('question');

const saved = load();
let game = new Game(saved.moves, saved.ending, saved.fen);
let gameId = saved.id; // hieronder komt de partij straks in de lijst
let variant = saved.variant;
let undone = saved.undone; // heb je een zet teruggenomen? Dan telt de partij niet voor je rating
let minutes = saved.minutes; // 0 = vrij spel, zonder klok
let bot = saved.bot; // { color, level, character } of null bij twee spelers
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
let drill = null; // het eindspel dat je oefent, of null
let race = null; // de lopende puzzelrace, of null
let parked = null; // de gewone partij, die bewaard blijft terwijl je puzzelt of nakijkt
let games = loadGames();
let practice = practiceStore.load();
let mistakes = mistakesStore.load();
let look = loadLook();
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
      fen: data?.fen ?? START_FEN,
      variant: VARIANTS[data?.variant] ? data.variant : 'standard',
      undone: Boolean(data?.undone),
      setup: { ...setup, level: level(setup.level), character: CHARACTERS[setup.character] ? setup.character : 'sam' },
    };
  } catch {
    return { id: newId(), moves: [], flipped: false, muted: false, minutes: 0, remaining: null, increment: 0, ending: null, bot: null, fen: START_FEN, variant: 'standard', undone: false, setup: SETUP };
  }
}

const currentMatch = () => ({ game, gameId, variant, undone, flipped, minutes, increment, clock, bot });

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
      fen: match.game.fen,
      variant: match.variant,
      undone: match.undone,
      setup,
    }));
  } catch { /* opslag geblokkeerd: spelen kan gewoon door */ }
}

// Een stuk dat je nu mag oppakken: van wie aan zet is. Denkt de bot na, dan mag je met je
// eigen stukken alvast een zet klaarzetten.
function isOwn(sq) {
  if (review || (puzzle && (puzzle.done || puzzle.waiting || game.position.turn !== puzzle.side))) return false;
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
  if (review?.record.names) return escapeHtml(review.record.names[side]);
  const rival = review ? review.record.bot : bot;
  if (!rival) return SIDES[side];
  return side === rival.color ? `Bot ${botName(rival)}` : 'Jij';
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
  $('hint').hidden = !puzzle || puzzle.done || puzzle.kind === 'race' || Boolean(puzzle.help);
  $('next').hidden = !nextStep();
  $('next').textContent = nextStep()?.text ?? '';
  const playing = !puzzle && !review && !drill;
  $('new').hidden = Boolean(puzzle || review);
  $('review').hidden = !playing || !status.over || !game.moves.length;
  $('draw').hidden = $('resign').hidden = !playing || status.over || !game.moves.length;
  $('draw').disabled = botTurn() || drawAsked === game.moves.length;
  $('previous').hidden = $('following').hidden = $('advantage').hidden = !review;
  if (!review) $('mistake').hidden = true;
  $('pgn').hidden = !review;
  $('to-menu').textContent = BACK[backView()];
  $('undo').hidden = !drill && (!playing || Boolean(clock || game.ending)); // met een klok geldt: gezet is gezet
  $('undo').disabled = game.moves.length <= (bot?.color === 'w' ? 1 : 0);
  if (!confirmTimer) $('new').textContent = newLabel();
}

function renderArrows() {
  const all = marks.map((mark) => ({ ...mark, color: YOURS }));
  const advice = review && adviceFor(review.index);
  const lesson = puzzle?.help && !puzzle.done && game.position.turn === puzzle.side && puzzle.line[game.moves.length];
  if (lesson) all.push({ from: squareIndex(lesson.slice(0, 2)), to: squareIndex(lesson.slice(2, 4)), color: ADVICE });
  if (advice) all.push({ from: squareIndex(advice.slice(0, 2)), to: squareIndex(advice.slice(2, 4)), color: ADVICE });
  $('arrows').innerHTML = arrowsSvg(all.map(({ from, to, color }) => ({ from: atPlace(from), to: atPlace(to), color })));
}

// Titel en uitleg van een afgelopen partij.
function outcome(status, rival) {
  if (!status.winner) return [status.reason === 'open' ? 'Niet uitgespeeld' : 'Remise', DRAWS[status.reason] + '.'];
  const loser = SIDES[opponent(status.winner)];
  let title = `${SIDES[status.winner]} wint`;
  if (rival) title = status.winner === rival.color ? 'De bot wint' : 'Jij wint!';
  const reasons = {
    checkmate: 'Schaakmat.',
    timeout: `De tijd van ${loser.toLowerCase()} is op.`,
    threeChecks: 'Drie keer schaak.',
    imported: 'De partij is gestopt vóór het mat.',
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
    $('status').textContent = puzzle.done ? puzzle.solved : puzzle.title;
    $('detail').textContent = puzzle.message;
    return;
  }
  let title = `${SIDES[turn]} is aan zet`;
  if (bot) title = botTurn() ? 'De bot denkt na' : 'Jij bent aan zet';
  let detail = status.check ? 'Schaak! De koning moet in veiligheid.' : botTurn() ? (premove ? 'Je zet staat klaar.' : 'Je kunt alvast een zet klaarzetten.') : 'Sleep een stuk, of klik erop om te zien waar het heen kan.';
  if (clock && !game.moves.length) detail = 'De klok start na de eerste zet van wit.';
  const { checks } = game.position;
  if (checks && !status.over) detail = `Schaak gegeven: ${playerName('w')} ${checks.w}, ${playerName('b')} ${checks.b}. Bij drie heb je gewonnen.`;
  if (!game.moves.length && variant === 'chess960' && !drill) detail = VARIANTS.chess960.rule;
  if (drill && !status.over) detail = `${drill.goal === 'win' ? 'Win dit eindspel.' : 'Houd dit remise.'} ${drill.tip}`;
  if (notice) detail = notice;
  if (status.over) {
    [title, detail] = outcome(status, bot);
    if (drill) detail += drillPassed(status) ? ' Eindspel gehaald!' : ` ${drill.goal === 'win' ? 'Je moest winnen' : 'Je moest remise houden'}. Probeer het nog eens.`;
    else if (ratingNote) detail += ` ${ratingNote}`;
  }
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
  renderOpening();
  const taken = game.moves.slice(0, review?.index).map((m) => m.captured).filter(Boolean)
    .sort((a, b) => VALUES[b.toLowerCase()] - VALUES[a.toLowerCase()]);
  for (const [place, side] of [['top', flipped ? 'w' : 'b'], ['bottom', flipped ? 'b' : 'w']]) {
    const score = review?.done ? accuracy(lossesOf(side)) : null;
    $(place).innerHTML = `<strong>${playerName(side)}</strong>`
      + (score === null ? '' : `<em>${score}% nauwkeurig</em>`)
      + `<span class="captured" aria-label="Geslagen stukken">${taken.filter((p) => colorOf(p) !== side).map(pieceSvg).join('')}</span>`
      + (clock ? `<time data-side="${side}"></time>` : race && place === 'bottom' ? '<time id="race-time"></time>' : '');
  }
  renderClocks();
  renderRaceTime();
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
  if (drill) {
    if (drillPassed(game.status)) savePractice({ endgames: [drill.id] });
    return;
  }
  games = saveGame(games, {
    id: gameId, at: Date.now(), moves: game.moves.map((m) => m.id).join(' '),
    ending: game.ending, reason, winner, minutes, increment, bot,
    ...(game.fen === START_FEN ? {} : { fen: game.fen }), ...(variant === 'standard' ? {} : { variant }), ...(undone ? { undone } : {}),
  });
  const last = ratingHistory(games).at(-1);
  ratingNote = last?.id === gameId ? `Je rating is nu ${last.rating} (${last.change >= 0 ? '+' : '−'}${Math.abs(last.change)}).` : '';
  celebrate();
}

setInterval(() => {
  if (clock?.running && !checkTime()) renderClocks();
  if (race && !race.over) {
    if (Date.now() >= race.ends) endRace();
    else renderRaceTime();
  }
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

// De partij op het bord, zoals de bot hem wil weten.
const position = () => ({ moves: game.moves.map((m) => m.id), fen: game.fen });
const cancelBot = () => botThinker.cancel();

async function askBot() {
  if (!botTurn() || game.status.over || $('game').hidden) return;
  const asked = Date.now();
  // Met weinig tijd op de klok denkt de bot korter na.
  const time = clock ? clock.left(bot.color, asked) / 30 : Infinity;
  const match = game;
  const count = game.moves.length;
  const same = () => game === match && game.moves.length === count && !game.status.over && !$('game').hidden;
  const move = await botThinker.ask({ kind: 'move', ...position(), level: bot.level, character: bot.character, time });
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
  undone = true;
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
  if (again || drill || !inProgress()) return true;
  const before = label.textContent;
  label.textContent = 'Zeker? Klik nog eens';
  confirmReset = () => { label.textContent = before; confirmTimer = null; };
  confirmReset.button = button;
  confirmTimer = setTimeout(confirmReset, 3000);
  return false;
}

function startGame(chosen, extra, rival, kind) {
  cancelBot();
  game = new Game([], null, startFen(kind));
  variant = kind;
  undone = false;
  ratingNote = '';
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
  if (confirmed(event.currentTarget, event.currentTarget)) (drill ? openEndgame(drill) : startGame(minutes, increment, bot, variant));
});

// Waar de gele knop naartoe gaat.
const BACK = { menu: 'Naar het menu', games: 'Naar je partijen', puzzles: 'Naar de levels', practice: 'Naar oefenen' };
const backView = () => {
  if (review) return 'games';
  if (drill) return 'practice';
  return puzzle ? { level: 'puzzles', day: 'menu' }[puzzle.kind] ?? 'practice' : 'menu';
};
$('to-menu').addEventListener('click', () => show(backView()));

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
  if (await botThinker.ask({ kind: 'draw', ...position() })) {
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
$('characters').innerHTML = choices('character', Object.keys(CHARACTERS), (id) => `${pieceSvg(CHARACTERS[id].piece)}${CHARACTERS[id].name}`);
$('variants').innerHTML = choices('variant', Object.keys(VARIANTS), (id) => VARIANTS[id].name);
$('increments').innerHTML = choices('increment', INCREMENTS, (extra) => (extra ? `${extra} s` : 'Geen'));

function chosenBot() {
  if (setup.opponent !== 'bot') return null;
  const mine = setup.color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : setup.color;
  return { color: mine === 'w' ? 'b' : 'w', level: setup.level, character: setup.character };
}

function renderSetup() {
  for (const [name, value] of Object.entries(setup)) {
    const input = [...form.elements].find((e) => e.name === name && e.value === String(value));
    if (input) input.checked = true;
  }
  for (const element of form.querySelectorAll('.bot-only')) element.hidden = setup.opponent !== 'bot';
  $('level-name').textContent = LEVELS[setup.level].name;
  $('style-name').textContent = CHARACTERS[setup.character].style;
  $('rule').textContent = VARIANTS[setup.variant].rule ?? '';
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
  if (button && confirmed(button, button.querySelector('small'))) startGame(Number(button.dataset.minutes), setup.increment, chosenBot(), setup.variant);
});
$('resume').addEventListener('click', () => show('game'));

// Puzzels: jij zoekt de zetten van de oplossing, de tegenstander antwoordt vanzelf.
const PUZZLE_PAUSE = 600;

const openPuzzle = (level) => startPuzzle(PUZZLES[level], { kind: 'level', level, title: `Level ${level}`, solved: `Level ${level} gehaald!` });
function openDaily() {
  const day = dayName(new Date());
  startPuzzle(DAILY_PUZZLES[dayNumber(day) % DAILY_PUZZLES.length], { kind: 'day', day, title: 'Puzzel van vandaag', solved: 'Opgelost!' });
}

function startPuzzle([, fen, line, rating, theme], about) {
  parked ??= currentMatch();
  drill = null;
  game = new Game([], null, fen);
  const side = about.side ?? opponent(game.position.turn);
  const first = game.position.turn === side; // meestal begint de tegenstander
  const goal = about.goal ?? `Zoek de beste zet voor ${SIDES[side].toLowerCase()}.`;
  const ids = line.split(' ');
  // Na jouw laatste zet is de puzzel klaar, ook als de tegenstander in de lijst nog antwoordt.
  const last = ids.length - ((ids.length % 2 === 1) === first ? 1 : 2);
  puzzle = { ...about, side, rating, theme, last, line: ids, hints: 0, marked: [], done: false, message: first ? goal : 'Kijk naar de zet van de tegenstander.' };
  bot = null;
  clock = null;
  minutes = 0;
  flipped = side === 'b';
  selected = null;
  show('game');
  if (!first) puzzleReply(() => { puzzle.message = goal; });
}

// Terug naar de gewone partij, na een puzzel of het nakijken.
function closeSide() {
  puzzle = null;
  review = null;
  drill = null;
  race = null;
  scanning = null;
  notice = '';
  reviewThinker.cancel();
  if (!parked) return;
  ({ game, gameId, variant, undone, bot, minutes, increment, clock, flipped } = parked);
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
  }, race ? PUZZLE_PAUSE / 2 : PUZZLE_PAUSE);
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
  const mates = puzzle.kind !== 'opening' && gameStatus([applyMove(game.position, move)]).reason === 'checkmate';
  if (id !== puzzle.line[game.moves.length] && !mates) {
    if (puzzle.kind === 'mistake') judgeAnswer(move);
    else rejectMove(move);
    return;
  }
  puzzle.hints = 0;
  puzzle.done = mates || game.moves.length >= puzzle.last;
  if (puzzle.done) {
    solvePuzzle();
    commitPuzzleMove(id);
    if (!race) $(nextStep() ? 'next' : 'to-menu').focus({ preventScroll: true });
    celebrate();
    return;
  }
  puzzle.message = 'Goed! De tegenstander antwoordt.';
  commitPuzzleMove(id);
  puzzleReply(() => { puzzle.message = 'Goed! Zoek nu de volgende zet.'; });
}

function rejectMove(move) {
  selected = null;
  if (race) {
    missRace();
    return;
  }
  puzzle.message = puzzle.kind === 'opening' ? 'Die zet hoort niet bij deze opening. Klik op Hint als je hem niet meer weet.' : 'Dat is niet de beste zet. Probeer het nog eens.';
  render();
  slideHome(move);
}

// Bij je eigen fouten kan meer dan één zet goed zijn. De bot beoordeelt wat jij speelt.
async function judgeAnswer(move) {
  const current = puzzle;
  const id = moveId(move);
  const moves = game.moves.map((m) => m.id);
  selected = null;
  puzzle.waiting = true;
  puzzle.message = `De bot bekijkt ${toSan(game.position, move)}.`;
  render();
  const after = await reviewThinker.ask({ kind: 'analyse', fen: game.fen, moves: [...moves, id], time: REVIEW_TIME * 2 });
  if (puzzle !== current) return;
  puzzle.waiting = false;
  if (judge(id, { score: puzzle.item.score, best: null }, after).label !== 'good') {
    rejectMove(move);
    return;
  }
  puzzle.line[game.moves.length] = id;
  playPuzzle(id);
}

// Wat er gebeurt als een puzzel opgelost is, per soort.
function solvePuzzle() {
  const solve = {
    level() {
      const last = puzzle.level === PUZZLES.length - 1;
      puzzle.message = last ? 'Je hebt alle puzzels opgelost. Knap gedaan!' : `Moeilijkheid ${puzzle.rating}. Je voortgang is bewaard.`;
      if (puzzle.level + 1 > reached) {
        reached = puzzle.level + 1;
        saveReached(reached);
      }
    },
    day() {
      days = mergeDays(days, [puzzle.day]);
      saveDays(days);
      puzzle.message = `Moeilijkheid ${puzzle.rating}. ${streakText()} Morgen staat er een nieuwe.`;
    },
    mistake() {
      saveMistakes({ items: [{ ...puzzle.item, done: true }] });
      puzzle.message = `In je partij speelde je ${puzzle.item.played}. Dit is beter.`;
    },
    opening() {
      if (puzzle.help) puzzle.message = 'Dit is de hele opening. Speel hem nu zonder hulp.';
      else {
        savePractice({ openings: [puzzle.opening.id] });
        puzzle.message = `Je kent nu het begin van deze opening. ${puzzle.opening.idea}`;
      }
    },
    race() {
      race.score++;
      const current = puzzle;
      setTimeout(() => { if (puzzle === current && !race.over) nextRacePuzzle(); }, 350);
    },
  };
  solve[puzzle.kind]();
}

// De knop na een opgeloste puzzel: { text, go }, of null als er niets volgt.
function nextStep() {
  if (!puzzle?.done) return null;
  if (puzzle.kind === 'level' && puzzle.level < PUZZLES.length - 1) return { text: 'Volgende level', go: () => openPuzzle(puzzle.level + 1) };
  if (puzzle.kind === 'opening' && puzzle.help) return { text: 'Nu zonder hulp', go: () => openOpening(puzzle.opening, false) };
  if (puzzle.kind === 'mistake' && openMistakes().length) return { text: 'Volgende fout', go: () => openMistake() };
  if (race?.over) return { text: 'Nog een race', go: startRace };
  return null;
}

// Oefenen
let scanning = null; // de zoektocht naar fouten die nu loopt
let ratingNote = '';

function savePractice(change) {
  practice = mergePractice(practice, change);
  practiceStore.save(practice);
  celebrate();
}
function saveMistakes(change) {
  mistakes = mergeMistakes(mistakes, change);
  mistakesStore.save(mistakes);
}
const openMistakes = () => mistakes.items.filter((item) => !item.done);

function openMistake() {
  const [item] = openMistakes();
  if (!item) return;
  startPuzzle(['', item.fen, item.line, null, null], {
    kind: 'mistake', item, side: item.side, title: 'Jouw fout', solved: 'Verbeterd!',
    goal: `Hier speelde je ${item.played}. Zoek een betere zet voor ${SIDES[item.side].toLowerCase()}.`,
  });
}

function openOpening(opening, help) {
  startPuzzle(['', START_FEN, opening.line, null, null], {
    kind: 'opening', opening, help, side: opening.side, title: opening.name, solved: help ? 'Goed bekeken!' : 'Geleerd!',
    goal: help ? `${opening.idea} Volg de groene pijl.` : 'Speel de opening uit je hoofd.',
  });
}

function openEndgame(endgame) {
  parked ??= currentMatch();
  cancelBot();
  puzzle = null;
  drill = endgame;
  game = new Game([], null, endgame.fen);
  bot = { color: opponent(endgame.side), level: 10, character: 'sam' };
  clock = null;
  minutes = 0;
  notice = '';
  flipped = endgame.side === 'b';
  selected = null;
  show('game');
}
const drillPassed = ({ over, winner }) => over && (winner === drill.side || (drill.goal === 'draw' && !winner));

// Puzzelrace: drie minuten, steeds moeilijker, en na drie fouten is het klaar.
function startRace() {
  race = { score: 0, misses: 0, step: 0, ends: Date.now() + RACE_TIME, over: false };
  nextRacePuzzle();
}
const raceTitle = () => `${race.score} opgelost`;
const raceText = () => `Nog ${RACE_MISSES - race.misses} ${RACE_MISSES - race.misses === 1 ? 'fout' : 'fouten'} over. Je record is ${practice.race}.`;

function nextRacePuzzle() {
  // Elke stap een groepje verder in de lijst, met daarbinnen loting.
  const group = 12;
  const start = Math.min(race.step * group, RACE_PUZZLES.length - group);
  race.step++;
  startPuzzle(RACE_PUZZLES[start + Math.floor(Math.random() * group)], { kind: 'race', title: raceTitle(), solved: raceTitle(), goal: raceText() });
}

function missRace() {
  race.misses++;
  if (race.misses >= RACE_MISSES) endRace();
  else nextRacePuzzle();
}

function endRace() {
  const record = race.score > practice.race;
  race.over = true;
  dropPiece();
  dialog.close();
  selected = null;
  puzzle.done = true;
  puzzle.solved = raceTitle();
  puzzle.message = `${race.misses >= RACE_MISSES ? 'Drie fouten, de race is klaar.' : 'De tijd is op.'} ${record ? 'Dat is een nieuw record!' : `Je record is ${practice.race}.`}`;
  if (record) savePractice({ race: race.score });
  if (!muted) playSound('end');
  render();
}

function renderRaceTime() {
  const element = $('race-time');
  if (!element) return;
  const left = race.over ? 0 : Math.max(0, race.ends - Date.now());
  element.textContent = formatTime(left);
  element.classList.toggle('running', !race.over);
  element.classList.toggle('low', left < LOW_TIME);
}

// Zoekt fouten in je nieuwste partijen, zolang het oefenscherm open is.
const unscanned = () => games.slice(0, SCAN_GAMES).filter((r) => yourSide(r) && !mistakes.scanned.includes(recordKey(r)));
async function scanGames() {
  const run = {};
  scanning = run;
  for (let record = unscanned()[0]; record; [record] = unscanned()) {
    const played = new Game(record.moves.split(' '), record.ending, record.fen);
    const moves = played.moves.map((m) => m.id);
    const scores = [];
    const verdicts = [];
    for (let i = 0; i <= moves.length; i++) {
      scores[i] = await reviewThinker.ask({ kind: 'analyse', fen: record.fen, moves: moves.slice(0, i), time: SCAN_TIME });
      if (scanning !== run) return;
      if (i) verdicts.push(judge(moves[i - 1], scores[i - 1], scores[i]));
    }
    saveMistakes({ scanned: [recordKey(record)], items: mistakesFrom(record, played, scores, verdicts) });
    renderMistakes();
  }
  scanning = null;
  renderMistakes();
}

function renderMistakes() {
  const open = openMistakes().length;
  const left = unscanned().length;
  const found = mistakes.items.length;
  let text = open ? `Er ${open === 1 ? 'staat 1 fout' : `staan ${open} fouten`} klaar om te verbeteren.` : found ? 'Je hebt al je fouten verbeterd.' : 'Speel een partij tegen de bot, dan komen je fouten hier terecht.';
  if (left && scanning) text += ` De bot kijkt nog ${left === 1 ? '1 partij' : `${left} partijen`} na.`;
  $('mistakes-text').textContent = text;
  $('start-mistakes').disabled = !open;
}

function renderPractice() {
  $('race-text').textContent = practice.race ? `Je record is ${practice.race} puzzels.` : 'Je hebt nog geen record.';
  $('openings').innerHTML = openingsHtml(practice);
  $('endgames').innerHTML = endgamesHtml(practice);
  renderMistakes();
}
$('to-practice').addEventListener('click', () => show('practice'));
$('practice-back').addEventListener('click', () => show('menu'));
$('start-race').addEventListener('click', startRace);
$('start-mistakes').addEventListener('click', () => { reviewThinker.cancel(); scanning = null; openMistake(); });
$('practice').addEventListener('click', (event) => {
  const { opening, endgame } = event.target.closest('button')?.dataset ?? {};
  if (opening) openOpening(OPENINGS[opening], true);
  if (endgame) openEndgame(ENDGAMES[endgame]);
});

// De naam van de opening onder de titel. De lijst is groot en wordt pas geladen als het nodig is.
let openingNames = null;
function renderOpening() {
  const element = $('opening');
  const count = review ? review.index : game.moves.length;
  const show = !puzzle && !drill && game.fen === START_FEN && count > 0;
  if (show && !openingNames) {
    import('./opening-names.js').then((module) => { openingNames = module; renderOpening(); }).catch(() => {});
  }
  const text = show && openingNames ? openingNames.openingName(game.positions.slice(0, count + 1).map(toFen)) : null;
  element.textContent = text ?? '';
  element.hidden = !text;
}

// Medailles
const medalState = () => ({ games, days, reached, practice, mistakes });
let medals = earnedMedals(medalState());
let toastTimer = null;
function celebrate() {
  const earned = earnedMedals(medalState());
  const fresh = earned.filter((name) => !medals.includes(name));
  medals = earned;
  if (!fresh.length) return;
  $('toast').textContent = `Medaille verdiend: ${fresh.join(', ')}`;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 5000);
}

function renderProfile() {
  medals = earnedMedals(medalState());
  $('rating').innerHTML = ratingHtml(ratingHistory(games));
  $('stats').innerHTML = statsHtml(games);
  $('medals').innerHTML = medalsHtml(medals);
  $('medals-title').textContent = `Medailles: ${medals.length} van ${$('medals').children.length}`;
}
$('to-profile').addEventListener('click', () => show('profile'));
$('profile-back').addEventListener('click', () => show('menu'));

// De grafiek volgt de muis of vinger en toont de dichtstbijzijnde partij.
$('rating').addEventListener('pointermove', (event) => {
  const svg = event.target.closest('#chart')?.querySelector('svg');
  if (!svg) return;
  const box = svg.getBoundingClientRect();
  const scale = svg.viewBox.baseVal.width / box.width;
  const x = (event.clientX - box.left) * scale;
  const { points } = chartPoints(ratingHistory(games));
  const point = points.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a));
  $('chart-cross').setAttribute('x1', point.x);
  $('chart-cross').setAttribute('x2', point.x);
  $('chart-cross').removeAttribute('hidden');
  $('chart-dot').setAttribute('cx', point.x);
  $('chart-dot').setAttribute('cy', point.y);
  const tip = $('chart-tip');
  const result = { win: 'gewonnen van', draw: 'remise tegen', loss: 'verloren van' }[point.result];
  tip.textContent = `${point.rating}: ${result} niveau ${Number(point.level)}`;
  tip.hidden = false;
  tip.style.left = `${Math.min(Math.max(point.x / scale, 90), box.width - 90)}px`;
});
$('rating').addEventListener('pointerleave', () => {
  if ($('chart')) $('rating').innerHTML = ratingHtml(ratingHistory(games));
});

// Uiterlijk
applyLook(look);
$('to-look').addEventListener('click', () => {
  $('boards').innerHTML = boardsHtml(look);
  $('piece-sets').innerHTML = piecesHtml(look);
  $('look').showModal();
});
$('look').addEventListener('change', (event) => {
  look = { ...look, [event.target.name]: event.target.value };
  saveLook(look);
});

// Partijen inlezen en meenemen
function openPgn(title, text, writing) {
  $('pgn-title').textContent = title;
  $('pgn-text').value = text;
  $('pgn-text').readOnly = !writing;
  $('pgn-name-row').hidden = $('pgn-read').hidden = $('pgn-file-row').hidden = !writing;
  $('pgn-copy').hidden = writing;
  $('pgn-message').textContent = '';
  $('pgn-dialog').showModal();
}
const recordNames = (record) => record.names ?? (record.bot
  ? { [record.bot.color]: `Bot ${botName(record.bot)}`, [opponent(record.bot.color)]: 'Jij' } : { w: 'Wit', b: 'Zwart' });
const pgnOf = (record) => writePgn(record, recordNames(record));

$('import').addEventListener('click', () => openPgn('Partijen inlezen', '', true));
$('export').addEventListener('click', () => openPgn('Al je partijen als PGN', games.map(pgnOf).join('\n'), false));
$('pgn').addEventListener('click', () => openPgn('Deze partij als PGN', pgnOf(review.record), false));
$('pgn-file').addEventListener('change', async (event) => {
  const [file] = event.target.files;
  if (file) $('pgn-text').value = await file.text();
  event.target.value = '';
});
$('pgn-read').addEventListener('click', () => {
  const { records, failed } = readPgn($('pgn-text').value, $('pgn-name').value);
  if (!records.length) {
    $('pgn-message').textContent = 'Hier staat geen partij in die ik kan lezen. Plak de hele PGN-tekst, met de zetten erbij.';
    return;
  }
  games = saveGames(games, records);
  renderGames();
  $('pgn-text').value = '';
  $('pgn-message').textContent = `${records.length === 1 ? '1 partij' : `${records.length} partijen`} ingelezen.${failed ? ` ${failed} kon ik niet lezen.` : ''}`
    + (records.some((r) => r.you) ? '' : ' Vul je gebruikersnaam in en lees ze nog eens in als je op je eigen fouten wilt oefenen.');
});
$('pgn-copy').addEventListener('click', async () => {
  $('pgn-text').select();
  let copied = false;
  try {
    await navigator.clipboard.writeText($('pgn-text').value);
    copied = true;
  } catch {
    copied = document.execCommand('copy');
  }
  $('pgn-message').textContent = copied ? 'Gekopieerd.' : 'De tekst is geselecteerd. Kopieer hem met Ctrl+C.';
});
for (const button of document.querySelectorAll('.close')) button.addEventListener('click', () => button.closest('dialog').close());

// Elke klik verraadt iets meer: het idee, het stuk en dan het veld.
$('hint').addEventListener('click', () => {
  const answer = puzzle.line[game.moves.length];
  if (!answer || game.position.turn !== puzzle.side) return;
  puzzle.hints = Math.min(puzzle.hints + 1, 3);
  if (puzzle.hints === 1 && !puzzle.theme) puzzle.hints = 2; // zonder thema meteen het stuk
  if (puzzle.hints === 1) puzzle.message = `Hint: ${THEMES[puzzle.theme]}.`;
  if (puzzle.hints === 2) puzzle.message = 'Hint: speel met het stuk op het gemarkeerde veld.';
  if (puzzle.hints === 3) puzzle.message = 'Hint: dit is de zet.';
  puzzle.marked = [answer.slice(0, 2), answer.slice(2, 4)].slice(0, puzzle.hints - 1).map(squareIndex);
  render();
});
$('next').addEventListener('click', () => nextStep()?.go());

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
  note('to-games', games.length ? `${games.length} bewaard` : 'Nog geen');
  const open = openMistakes().length;
  note('to-practice', open ? `${open} ${open === 1 ? 'fout' : 'fouten'} te verbeteren` : 'Race en openingen');
  const rating = ratingHistory(games).at(-1)?.rating;
  note('to-profile', rating ? `Rating ${rating}` : 'Rating en medailles');
}

function renderGames() {
  $('games-list').innerHTML = gamesHtml(games);
  $('export').disabled = !games.length;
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
  drill = null;
  game = new Game(record.moves.split(' '), record.ending, record.fen);
  const key = recordKey(record);
  review = reviews.get(key) ?? { record, scores: [], verdicts: [], done: false };
  reviews.set(key, review);
  review.index = game.moves.length;
  bot = null;
  clock = null;
  minutes = 0;
  flipped = yourSide(record) === 'b';
  selected = null;
  marks = [];
  buildReviewMoves();
  show('game');
  if (!review.done) analyseGame(review);
}

async function analyseGame(current) {
  const moves = game.moves.map((m) => m.id);
  for (let i = current.scores.length; i <= moves.length; i++) {
    const score = await reviewThinker.ask({ kind: 'analyse', fen: game.fen, moves: moves.slice(0, i), time: REVIEW_TIME });
    if (review !== current) return;
    current.scores[i] = score;
    if (i) current.verdicts[i - 1] = judge(moves[i - 1], current.scores[i - 1], score);
    current.done = i === moves.length;
    if (current.done) saveMistakes({ scanned: [recordKey(current.record)], items: mistakesFrom(current.record, game, current.scores, current.verdicts) });
    render();
  }
}

const sideOf = (index) => game.positions[index].turn; // wie de zet met dit nummer deed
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
  const you = yourSide(review.record);
  const found = review.verdicts.flatMap((v, i) => (isMistake(v) && (!you || sideOf(i) === you) ? [i + 1] : []));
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
  renderProfile();
});
for (const [store, current, update] of [
  [practiceStore, () => practice, (data) => { practice = data; }],
  [mistakesStore, () => mistakes, (data) => { mistakes = data; }],
]) {
  store.sync(current).then((data) => {
    if (!data) return;
    update(data);
    renderPractice();
    renderExtras();
    renderProfile();
  });
}

function show(view) {
  if (confirmTimer) {
    clearTimeout(confirmTimer);
    confirmReset();
  }
  document.body.dataset.view = view;
  $('menu').hidden = view !== 'menu';
  $('puzzles').hidden = view !== 'puzzles';
  for (const name of ['games', 'practice', 'profile']) $(name).hidden = view !== name;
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
    renderPractice();
    renderProfile();
    if (view === 'practice') scanGames();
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
