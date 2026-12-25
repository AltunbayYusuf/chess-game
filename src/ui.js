// Tekent de partij en vertaalt klikken naar zetten. Alle regels zitten in engine.js.
import { ADVICE, YOURS, arrowsSvg } from './arrows.js';
import { CHARACTERS, LEVELS } from './bot.js';
import { Clock, formatTime } from './clock.js';
import { MAX_PLAYERS, pairState, schedule, standings } from './cup.js';
import { DAILY_PUZZLES } from './daily-puzzles.js';
import { ENDGAMES } from './endgames.js';
import { START_FEN, applyMove, colorOf, gameStatus, inCheck, legalMoves, moveId, opponent, premoveTargets, squareIndex, squareName, toFen, toSan } from './engine.js';
import { getFire, hasServer } from './firebase.js';
import { cupHtml, friendsHtml, groupHtml, groupPeopleHtml, groupsHtml, rankingHtml } from './friends-view.js';
import { Game } from './game.js';
import { groupTable, roomResult } from './group.js';
import { botName, escapeHtml, gamesHtml, statsHtml, timeText } from './games-view.js';
import { loadGames, saveGame, saveGames, syncGames } from './history.js';
import { getOwner, loadLocal, saveLocal, settled } from './account.js';
import { setUpApp } from './install.js';
import { LESSONS, goodMoves } from './lessons.js';
import { applyLook, boardsHtml, loadLook, piecesHtml, saveLook, shapesHtml, showsHtml } from './look.js';
import { animateKings, fallSide, startMateShow, stopMateShow } from './mate-show.js';
import { earnedMedals } from './medals.js';
import { explain } from './coach.js';
import { mergeMistakes, mistakesFrom, recordKey, yourSide } from './mistakes.js';
import { OPENINGS } from './openings.js';
import { readPgn, writePgn } from './pgn.js';
import { endgamesHtml, lessonsHtml, openingsHtml } from './practice-view.js';
import { chartPoints, medalsHtml, ratingHtml, weekHtml } from './profile-view.js';
import { pieceSvg } from './pieces.js';
import { dayName, dayNumber, loadAccountDays, loadAccountReached, loadDays, loadReached, mergeDays, mergePractice, mistakesStore, practiceStore, saveDays, saveReached, streak } from './progress.js';
import { PUZZLES, THEMES } from './puzzles.js';
import { RACE_PUZZLES } from './race-puzzles.js';
import { ratingHistory } from './rating.js';
import { PHRASES, readRoom, roomClock, roomMoves, validCode } from './room.js';
import { KINDS, accuracy, judge, kindOf, winChance } from './review.js';
import { createRiver } from './river.js';
import { paintSky } from './sky.js';
import { buzz, loadSounds, playSound, soundFor } from './sound.js';
import { Thinker } from './thinker.js';
import { VARIANTS, startFen } from './variants.js';
import { weekReport } from './week.js';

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
const SETUP = { opponent: 'bot', level: 3, color: 'w', increment: 0, character: 'sam', variant: 'standard', coach: 'off', rival: 'link' };
const COACH_TIME = 180; // rekentijd per stelling voor de coach
const OLD_LEVELS = { easy: 3, medium: 6, hard: 10 }; // van toen er drie niveaus waren
const BOT_PAUSE = 450; // de bot zet nooit sneller dan dit, dat speelt prettiger
const LOW_TIME = 20_000;
const PREMOVE_PAUSE = 120; // zo zie je eerst nog de zet van de bot
const REVIEW_TIME = 250; // rekentijd per stelling bij het nakijken
const SCAN_TIME = 120; // korter, bij het zoeken naar fouten in al je partijen
const SCAN_GAMES = 20; // alleen je nieuwste partijen
const RACE_TIME = 180_000;
const RACE_MISSES = 3;
const ONLINE_KEY = 'chess-online'; // { code, name } van je online partij
const CUP_KEY = 'chess-cup'; // { code } van je toernooi
const LATE = 1500; // zoveel vertraging mag de zet van je vriend hebben voordat zijn tijd op is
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
let toastTimer = null;
let leaving = false; // de pagina laadt opnieuw na in- of uitloggen
let premove = null; // { from, to }: de zet die je klaarzet terwijl de bot denkt
let marks = []; // pijlen en cirkels die je zelf tekent
let markFrom = null;
let notice = ''; // antwoord op een remisevoorstel, tot de volgende zet
let drawAsked = -1; // bij hoeveel zetten je het laatst remise voorstelde
let puzzle = null; // de puzzel op het bord, of null bij een gewone partij
let review = null; // de partij die je nakijkt, of null
let peek = null; // bij welke zet je tijdens het spelen terugkijkt, of null voor de stelling van nu
let online = null; // { room, state, you, ... } van een online partij, of null
let drill = null; // het eindspel dat je oefent, of null
let race = null; // de lopende puzzelrace, of null
let parked = null; // de gewone partij, die bewaard blijft terwijl je puzzelt of nakijkt
let games = loadGames();
let practice = practiceStore.load();
let mistakes = mistakesStore.load();
let look = loadLook();
applyLook(look);
let days = loadDays(); // dagen waarop je de dagpuzzel oploste
let reached = loadReached(PUZZLES.length);
const river = createRiver($('river'), { total: PUZZLES.length, onLand: () => { if (!muted) playSound('move'); } });
let visits = 0; // telt elke wissel van pagina, zodat een oude sprong geen level meer opent
let coach = null; // { before, trying }: de waardering van de stelling en de zet die de coach bekijkt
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
      // Tegen de bot is er geen klok, ook niet in een partij van toen dat nog wel zo was.
      minutes: !data?.bot && MODES.some((m) => m.minutes === data?.minutes) ? data.minutes : 0,
      remaining: data?.remaining ?? null,
      increment: INCREMENTS.includes(data?.increment) ? data.increment : 0,
      ending: data?.ending ?? (data?.flagged ? { reason: 'timeout', color: data.flagged } : null),
      bot: data?.bot ? { ...data.bot, level: level(data.bot.level) } : null,
      fen: data?.fen ?? START_FEN,
      variant: VARIANTS[data?.variant] ? data.variant : 'standard',
      undone: Boolean(data?.undone),
      setup: { ...setup, rival: setup.rival === 'random' ? 'random' : 'link', coach: setup.coach === 'on' ? 'on' : 'off', level: level(setup.level), character: CHARACTERS[setup.character] ? setup.character : 'sam' },
    };
  } catch {
    return { id: newId(), moves: [], flipped: false, muted: false, minutes: 0, remaining: null, increment: 0, ending: null, bot: null, fen: START_FEN, variant: 'standard', undone: false, setup: SETUP };
  }
}

const currentMatch = () => ({ game, gameId, variant, undone, flipped, minutes, increment, clock, bot, online });

function save() {
  if (leaving) return;
  let match = parked ?? currentMatch();
  // Een online partij staat op de server en niet in deze opslag.
  if (match.online) match = { game: new Game(), gameId: newId(), variant: 'standard', undone: false, flipped, minutes: 0, increment: 0, clock: null, bot: null };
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
  if (review || peeking() || coach?.trying || online?.watching || (online && !online.state.full) || (puzzle && (puzzle.done || puzzle.waiting || game.position.turn !== puzzle.side))) return false;
  const piece = game.position.board[sq];
  return Boolean(piece) && colorOf(piece) === (yourColor() ?? game.position.turn);
}

// Bij welke zet het bord staat: tijdens het spelen kun je terugbladeren zonder iets te veranderen.
const peeking = () => !review && peek !== null && peek < game.moves.length;
const shownIndex = () => (review ? review.index : peeking() ? peek : game.moves.length);

// Het bord krijgt een gouden rand zolang jij aan zet bent.
function yourMove() {
  if (review || game.status.over || online?.watching || (online && !online.state.full)) return false;
  if (puzzle) return !puzzle.done && !puzzle.waiting && !race?.over && game.position.turn === puzzle.side;
  return !rivalTurn();
}

const targetsFrom = (sq) => {
  if (game.status.over) return [];
  return rivalTurn() ? premoveTargets(game.position, sq) : game.movesFrom(sq).map((m) => m.to);
};

const botTurn = () => Boolean(bot) && game.position.turn === bot.color;
const yourColor = () => (bot ? opponent(bot.color) : online ? online.you : null); // null met z'n tweeën
const rivalTurn = () => Boolean(bot || online) && game.position.turn !== yourColor();
const rivalName = () => online.state.names[opponent(online.you)];
const playerName = (side) => {
  if (puzzle) return side === puzzle.side ? 'Jij' : 'Tegenstander';
  if (review?.record.names) return escapeHtml(review.record.names[side]);
  if (!review && online?.watching) return escapeHtml(online.state.names[side]);
  if (!review && online) return side === online.you ? 'Jij' : escapeHtml(rivalName());
  const rival = review ? review.record.bot : bot;
  if (!rival) return SIDES[side];
  return side === rival.color ? `Bot ${botName(rival)}` : 'Jij';
};

// Wat er op het bord staat: de laatste stelling, of bij het nakijken de zet die je bekijkt.
function shown() {
  if (review || peeking()) return { position: game.positions[shownIndex()], lastMove: game.moves[shownIndex() - 1] ?? null, status: game.status };
  if (coach?.trying) return { position: applyMove(game.position, coach.trying), lastMove: coach.trying, status: game.status };
  return game;
}

function render() {
  const { position, lastMove, status } = shown();
  const targets = selected === null ? [] : targetsFrom(selected);
  const checked = inCheck(position) ? position.board.indexOf(position.turn === 'w' ? 'K' : 'k') : -1;

  // Na schaakmat ligt de verliezende koning om; bij nakijken alleen bij de laatste zet.
  const mated = status.reason === 'checkmate' && !race && position === game.position ? checked : -1;
  const live = !review && !peeking();
  const kind = review && review.kinds[review.index - 1];
  board.classList.toggle('yours', yourMove());
  const champion = mated < 0 ? -1 : position.board.indexOf(position.turn === 'w' ? 'k' : 'K');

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
    if (sq === mated) classes.push('fallen');
    if (sq === champion) classes.push('champion');
    button.style.setProperty('--side', fallSide(i));
    if (live && puzzle?.marked.includes(sq)) classes.push('hint');
    if (kind && classes.includes('last')) classes.push('judged', kind);
    if (live && premove && (sq === premove.from || sq === premove.to)) classes.push('premove');
    if (!status.over && isOwn(sq)) classes.push('movable');
    if (press?.lifted && sq === press.from) classes.push('lifted');
    button.className = classes.join(' ');
    button.dataset.square = name;
    button.setAttribute('aria-label', name
      + (piece ? `, ${SIDES[colorOf(piece)].toLowerCase()} ${NAMES[piece.toLowerCase()]}` : '')
      + (target ? ', mogelijke zet' : ''));
    button.innerHTML = (i % 8 === 0 ? `<span class="rank">${name[1]}</span>` : '')
      + (i >= 56 ? `<span class="file">${name[0]}</span>` : '')
      + (piece ? pieceSvg(piece) : '')
      + (kind && sq === (lastMove.castle ? position.board.indexOf(position.turn === 'w' ? 'k' : 'K') : lastMove.to) ? badge(kind) : '');
  });

  if (mated >= 0) {
    const king = (sq) => squares[atPlace(sq)].querySelector('.piece');
    animateKings(king(mated), king(champion), fallSide(atPlace(mated)));
  }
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
  $('review').hidden = !playing || online?.watching || !status.over || !game.moves.length;
  $('draw').hidden = $('resign').hidden = !playing || status.over || !game.moves.length;
  const asked = online ? offerStands(drawAsked, opponent(online.you)) : drawAsked === game.moves.length;
  $('draw').disabled = (!online && botTurn()) || (asked && !(online && drawOffered()));
  $('draw').textContent = online && drawOffered() ? 'Remise aannemen' : online && asked ? 'Remise voorgesteld' : 'Remise voorstellen';
  $('draw').classList.toggle('offered', Boolean(online && drawOffered()));
  if ($('leave').open) renderLeave();
  $('invite').hidden = !online || online.waiting || online.state.full || Boolean(puzzle || review || drill);
  if (online && playing) $('new').hidden = !status.over || Boolean(online.watching || online.cup);
  if (online?.watching) $('draw').hidden = $('resign').hidden = true;
  const waiting = Boolean(online?.waiting && !online.state.full && playing);
  if (waiting) $('resign').hidden = false;
  $('resign').textContent = waiting ? 'Stop met wachten' : 'Opgeven';
  $('say').hidden = !online || !playing || online.watching || !online.state.full;
  if ($('say').hidden) showPhrases(false);
  $('advantage').hidden = !review;
  renderTravel();
  if (!review) $('mistake').hidden = true;
  $('pgn').hidden = !review;
  $('to-menu').textContent = BACK[backView()];
  $('undo').hidden = !drill && (!playing || Boolean(online || clock || game.ending)); // met een klok geldt: gezet is gezet
  $('undo').disabled = game.moves.length <= (bot?.color === 'w' ? 1 : 0);
  if (!confirmTimer) $('new').textContent = newLabel();
}

function renderArrows() {
  const all = marks.map((mark) => ({ ...mark, color: YOURS }));
  const advice = review && adviceFor(review.index);
  const lesson = !peeking() && puzzle?.help && !puzzle.done && game.position.turn === puzzle.side && puzzle.line[game.moves.length];
  if (lesson) all.push({ from: squareIndex(lesson.slice(0, 2)), to: squareIndex(lesson.slice(2, 4)), color: ADVICE });
  if (advice) all.push({ from: squareIndex(advice.slice(0, 2)), to: squareIndex(advice.slice(2, 4)), color: ADVICE });
  $('arrows').innerHTML = arrowsSvg(all.map(({ from, to, color }) => ({ from: atPlace(from), to: atPlace(to), color })));
}

// Titel en uitleg van een afgelopen partij. you is jouw kleur, of null.
function outcome(status, you, rival = 'De bot') {
  if (!status.winner) return [status.reason === 'open' ? 'Niet uitgespeeld' : 'Remise', DRAWS[status.reason] + '.'];
  const loser = SIDES[opponent(status.winner)];
  let title = `${SIDES[status.winner]} wint`;
  if (you) title = status.winner === you ? 'Jij wint!' : `${rival} wint`;
  const reasons = {
    checkmate: 'Schaakmat.',
    timeout: `De tijd van ${loser.toLowerCase()} is op.`,
    threeChecks: 'Drie keer schaak.',
    imported: 'De partij is gestopt vóór het mat.',
    resign: !you ? `${loser} geeft op.` : status.winner === you ? `${rival} geeft op.` : 'Je hebt opgegeven.',
  };
  return [title, reasons[status.reason]];
}

const reviewOutcome = (status) => {
  const { names, you, online: played, bot: rival } = review.record;
  if (played) return outcome(status, you, names[opponent(you)]);
  return outcome(status, rival ? opponent(rival.color) : null);
};

function renderStatus(status, turn) {
  if (review) {
    [$('status').textContent, $('detail').textContent] = reviewText(status);
    return;
  }
  if (peeking() && !status.over) {
    $('status').textContent = rivalTurn() ? 'Je kijkt terug' : 'Jij bent aan zet';
    $('detail').textContent = `Je kijkt naar ${peek ? `zet ${peek} van ${game.moves.length}` : 'het begin'}. Tik op het bord om verder te spelen.`;
    return;
  }
  if (puzzle) {
    $('status').textContent = puzzle.done ? puzzle.solved : puzzle.title;
    $('detail').textContent = puzzle.message;
    return;
  }
  let title = `${SIDES[turn]} is aan zet`;
  if (bot) title = botTurn() ? 'De bot denkt na' : 'Jij bent aan zet';
  if (online) title = rivalTurn() ? `${rivalName()} is aan zet` : 'Jij bent aan zet';
  let detail = status.check ? 'Schaak! De koning moet in veiligheid.' : rivalTurn() ? (premove ? 'Je zet staat klaar.' : 'Je kunt alvast een zet klaarzetten.') : 'Sleep een stuk, of klik erop om te zien waar het heen kan.';
  if (clock && !game.moves.length) detail = 'De klok start na de eerste zet van wit.';
  const { checks } = game.position;
  if (checks && !status.over) detail = `Schaak gegeven: ${playerName('w')} ${checks.w}, ${playerName('b')} ${checks.b}. Bij drie heb je gewonnen.`;
  if (!game.moves.length && variant === 'chess960' && !drill) detail = VARIANTS.chess960.rule;
  if (drill && !status.over) detail = `${drill.goal === 'win' ? 'Win dit eindspel.' : 'Houd dit remise.'} ${drill.tip}`;
  if (online?.watching) [title, detail] = [`${online.state.names[turn]} is aan zet`, 'Je kijkt mee met deze partij.'];
  if (online && !online.watching && !online.state.here[opponent(online.you)]) detail = `${rivalName()} is even weg.`;
  if (online && !online.watching && drawOffered()) detail = `${rivalName()} stelt remise voor.`;
  if (coach?.trying) [title, detail] = ['Even kijken', 'De coach bekijkt je zet.'];
  if (notice) detail = notice;
  if (online && !online.state.full) [title, detail] = online.waiting ?? ['Wacht op je vriend', 'Stuur deze link. Zodra je vriend hem opent, begint de partij.'];
  if (status.over) {
    [title, detail] = outcome(status, yourColor(), online && !online.watching ? rivalName() : 'De bot');
    if (online?.watching && status.winner) title = `${online.state.names[status.winner]} wint`;
    if (online?.state.rematch && !online.watching && !online.cup) detail += ` ${rivalName()} wil nog een keer.`;
    if (drill) detail += drillPassed(status) ? ' Eindspel gehaald!' : ` ${drill.goal === 'win' ? 'Je moest winnen' : 'Je moest remise houden'}. Probeer het nog eens.`;
    else if (ratingNote) detail += ` ${ratingNote}`;
  }
  $('status').textContent = title;
  $('detail').textContent = detail;
}

function renderMoves() {
  const cells = game.moves.map((m, i) => `<button type="button" data-index="${i + 1}"${peeking() && peek === i + 1 ? ' aria-current="true"' : ''}><b>${m.san}</b></button>`);
  if (cells.length && game.positions[0].turn === 'b') cells.unshift('<b>…</b>'); // puzzel waarin zwart begint
  const rows = [];
  for (let i = 0; i < cells.length; i += 2) rows.push(`<li><span>${i / 2 + 1}.</span>${cells[i]}${cells[i + 1] ?? ''}</li>`);
  $('moves').innerHTML = rows.join('') || '<li class="empty">Nog geen zetten. Wit begint.</li>';
  followMoves();
}

// Houdt de zet die je bekijkt in beeld in de lijst; anders de nieuwste.
function followMoves() {
  const list = $('moves');
  const button = list.querySelector('[aria-current]');
  if (button) list.scrollTop = button.offsetTop - list.clientHeight / 2;
  else list.scrollTop = review || peeking() ? 0 : list.scrollHeight;
}

// Boven en onder het bord: naam, geslagen stukken en klok. Draait mee met het bord.
function renderPlayers() {
  renderOpening();
  const taken = game.moves.slice(0, shownIndex()).map((m) => m.captured).filter(Boolean)
    .sort((a, b) => VALUES[b.toLowerCase()] - VALUES[a.toLowerCase()]);
  for (const [place, side] of [['top', flipped ? 'w' : 'b'], ['bottom', flipped ? 'b' : 'w']]) {
    const score = review?.done ? accuracy(lossesOf(side)) : null;
    $(place).innerHTML = `<strong>${playerName(side)}</strong>`
      + (score === null ? '' : `<em>${score}% nauwkeurig</em>`)
      + `<span class="captured" aria-label="Geslagen stukken">${taken.filter((p) => colorOf(p) !== side).map((piece) => pieceSvg(piece)).join('')}</span>`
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
  if (online) {
    syncClock();
    return;
  }
  if (game.moves.length && !game.status.over) clock.start(game.position.turn, Date.now());
  else clock.stop(Date.now());
}

// Geeft true als de tijd van wie aan zet is net op is; de partij is dan voorbij.
function checkTime() {
  const side = clock?.running;
  if (!side || clock.left(side, Date.now()) > 0) return false;
  if (online?.watching) return false; // dat beslissen de spelers zelf
  if (online && side !== online.you && clock.overtime(Date.now()) < LATE) return false;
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
  $('leave').close();
  selected = null;
  premove = null;
  if (!muted) playSound('end');
  if (online && !online.state.ending) online.room.end(game.ending).catch(() => {});
  recordGame();
  save();
  render();
}

// Zet een afgelopen partij in de lijst. Neem je daarna zetten terug en speel je verder,
// dan vervangt de nieuwe afloop de oude.
function recordGame() {
  const { over, reason, winner } = game.status;
  if (over && online && !online.watching) forgetOnline(); // ook na nul zetten: anders opent hij steeds opnieuw
  if (!over || game.moves.length < 2 || online?.watching) return;
  if (drill) {
    if (drillPassed(game.status)) savePractice({ endgames: [drill.id] });
    return;
  }
  games = saveGame(games, {
    id: gameId, at: Date.now(), moves: game.moves.map((m) => m.id).join(' '),
    ending: game.ending, reason, winner, minutes, increment, bot,
    ...(game.fen === START_FEN ? {} : { fen: game.fen }), ...(variant === 'standard' ? {} : { variant }), ...(undone ? { undone } : {}),
    ...(online ? { online: true, you: online.you, names: { ...online.state.names } } : {}),
  });
  const last = ratingHistory(games).at(-1);
  ratingNote = last?.id === gameId ? `Je rating is nu ${last.rating} (${last.change >= 0 ? '+' : '−'}${Math.abs(last.change)}).` : '';
  celebrate();
  offerReview();
}

// Na elke partij kun je hem meteen met de coach doorlopen. Eerst mag je het einde rustig zien.
let offered = null;
function offerReview() {
  const id = gameId;
  if (offered === id) return;
  offered = id;
  setTimeout(() => {
    if (gameId !== id || !game.status.over || review || puzzle || drill || $('game').hidden || document.querySelector('dialog[open]')) return;
    [$('finished-title').textContent, $('finished-text').textContent] = [$('status').textContent, $('detail').textContent];
    $('finished-again').hidden = $('new').hidden;
    $('finished').showModal();
  }, game.status.reason === 'checkmate' ? 2800 : 900);
}
$('finished-review').addEventListener('click', () => { $('finished').close(); $('review').click(); });
$('finished-again').addEventListener('click', () => { $('finished').close(); $('new').click(); });

setInterval(() => {
  if (clock?.running && !checkTime()) renderClocks();
  if (race && !race.over) {
    if (Date.now() >= race.ends) endRace();
    else renderRaceTime();
  }
}, 100);

function play(id, sure = false) {
  if (puzzle) {
    playPuzzle(id);
    return;
  }
  if (checkTime()) return;
  if (online && rivalTurn()) return;
  if (bot?.coach && !drill && !botTurn() && !sure) {
    askCoach(id);
    return;
  }
  if (!game.play(id)) return;
  if (online) {
    selected = null; // het bord kan meteen opnieuw getekend worden
    sendMove(id);
  }
  afterMove();
}

function soundMove() {
  playKind(soundFor(game.lastMove, game.status));
}
function playKind(kind) {
  if (!muted) playSound(kind);
  if (look.buzz) buzz(kind);
}

// De coach vergelijkt je zet met de beste. Kost hij veel, dan vraagt hij of je het zeker weet.
const coachThinker = new Thinker();
function prepareCoach() {
  coach = null;
  coachThinker.cancel();
  if (!bot?.coach || drill || puzzle || review || botTurn() || game.status.over || $('game').hidden) return;
  coach = { before: coachThinker.ask({ kind: 'analyse', ...position(), time: COACH_TIME }), trying: null };
}

async function askCoach(id) {
  if (!coach) prepareCoach();
  const current = coach;
  const move = legalMoves(game.position).find((m) => moveId(m) === id);
  if (!current || !move) return;
  current.trying = move;
  selected = null;
  render();
  // Is de stelling zelf nog niet klaar, dan wacht de coach daar eerst op.
  const before = await current.before;
  if (coach !== current) return;
  const after = await coachThinker.ask({ kind: 'analyse', fen: game.fen, moves: [...position().moves, id], time: COACH_TIME });
  if (coach !== current) return;
  const verdict = judge(id, before, after);
  if (verdict.label !== 'blunder') {
    coach = null;
    play(id, true);
    return;
  }
  const answer = after.best && legalMoves(applyMove(game.position, move)).find((m) => moveId(m) === after.best);
  const reply = answer ? ` Je tegenstander kan dan ${toSan(applyMove(game.position, move), answer)} spelen.` : '';
  confirmStep('Weet je het zeker?', 'Ja, toch spelen', () => {
    coach = null;
    play(id, true);
  }, `${toSan(game.position, move)} is een grote fout.${reply}`, 'Nee, andere zet');
}

// Na elke zet in een partij, van jou, de bot of je vriend.
function afterMove() {
  peek = null;
  soundMove();
  clock?.press(Date.now());
  runClock();
  notice = '';
  // Een stuk dat je al vasthebt terwijl de bot zet, houd je vast, tenzij het net geslagen is.
  const keep = !game.status.over && selected !== null && isOwn(selected) && !rivalTurn();
  if (!keep) selected = null;
  if (press?.lifted && press.from === selected) press.targets = targetsFrom(selected);
  else if (press?.lifted) dropPiece();
  if (game.status.over) {
    if (game.status.reason === 'checkmate') startMateShow(look.show);
    premove = null;
    question.close();
    recordGame();
  }
  save();
  render();
  askBot();
  prepareCoach();
}

// Speelt de zet als die mag. Bij een promotie volgt eerst de keuze van het stuk.
function tryMove(from, to) {
  if (rivalTurn()) {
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
  if (peeking()) {
    goTo(game.moves.length); // eerst terug naar de stelling van nu
    return;
  }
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

// Snel twee keer tikken mag op een gsm niet inzoomen. De zetten zelf lopen via de pointer-events.
board.addEventListener('touchend', (event) => { if (event.cancelable) event.preventDefault(); });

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
  peek = null;
  notice = '';
  game.undo();
  while (botTurn() && game.moves.length) game.undo(); // ook jouw eigen zet terug
  undone = true;
  stopMateShow();
  selected = null;
  save();
  render();
  askBot();
  prepareCoach();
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
function confirmed(button, label, always = false) {
  const again = confirmTimer && confirmReset.button === button;
  if (confirmTimer) {
    clearTimeout(confirmTimer);
    confirmReset();
  }
  if (again || (!always && (drill || !inProgress()))) return true;
  const before = label.textContent;
  label.textContent = 'Zeker? Klik nog eens';
  confirmReset = () => { label.textContent = before; confirmTimer = null; };
  confirmReset.button = button;
  confirmTimer = setTimeout(confirmReset, 3000);
  return false;
}

function startGame(chosen, extra, rival, kind) {
  cancelBot();
  leaveOnline();
  bot = rival;
  game = new Game([], null, startFen(kind));
  variant = kind;
  undone = Boolean(bot?.coach); // met hulp van de coach telt de partij niet voor je rating
  ratingNote = '';
  gameId = newId();
  minutes = chosen;
  increment = minutes ? extra : 0;
  notice = '';
  drawAsked = -1;
  clock = minutes ? new Clock(minutes, null, increment * 1000) : null;
  flipped = bot?.color === 'w'; // je eigen stukken staan onderaan
  selected = null;
  save();
  show('game');
}

$('new').addEventListener('click', (event) => {
  if (online && !drill) rematch();
  else if (confirmed(event.currentTarget, event.currentTarget)) (drill ? openEndgame(drill) : startGame(minutes, increment, bot, variant));
});

// Waar de gele knop naartoe gaat.
const BACK = { menu: 'Naar het menu', games: 'Naar je partijen', puzzles: 'Naar de levels', practice: 'Naar oefenen', friends: 'Naar vrienden', cup: 'Naar het toernooi', group: 'Naar de groep', game: 'Terug naar je partij' };
const backView = () => {
  if (review?.fromGame) return 'game';
  if (review) return review.record.group ? 'group' : 'games';
  if (drill) return 'practice';
  if (online?.watching) return online.cup ? 'cup' : online.group ? 'group' : 'friends';
  if (online?.cup) return 'cup';
  return puzzle ? { level: 'puzzles', day: 'menu' }[puzzle.kind] ?? 'practice' : 'menu';
};
// Uit een online partij kom je pas als die klaar is: eerst opgeven of remise.
const mustFinish = () => Boolean(online && !online.watching && online.state.full && !game.status.over && !review && !puzzle && !drill);
function renderLeave() {
  if (!mustFinish()) {
    $('leave').close();
    return;
  }
  const offered = drawOffered();
  $('leave-text').textContent = offered ? `${rivalName()} stelt remise voor. Neem je dat aan, dan is de partij klaar.`
    : $('draw').disabled ? `Je hebt remise voorgesteld. Neemt ${rivalName()} dat aan, dan is de partij klaar.`
      : 'Je kunt pas terug als de partij klaar is. Geef op, of stel remise voor.';
  $('leave-draw').textContent = $('draw').textContent;
  $('leave-draw').disabled = $('draw').disabled;
}
$('leave-draw').addEventListener('click', () => { if (mustFinish()) $('draw').click(); });
$('leave-resign').addEventListener('click', () => {
  $('leave').close();
  if (!mustFinish() || checkTime()) return;
  game.resign(online.you);
  finishMatch();
});

$('to-menu').addEventListener('click', () => {
  if (mustFinish()) {
    renderLeave();
    $('leave').showModal();
    return;
  }
  const view = backView();
  if (view === 'game') closeSide();
  if (view === 'cup') enterCup(online.cup);
  else show(view);
});

// Vraagt om een ja of nee. De bot en de klok lopen intussen gewoon door.
let onYes = null;
function confirmStep(title, yes, action, text = '', no = 'Nee, doorspelen') {
  $('question-title').textContent = title;
  $('question-text').textContent = text;
  $('no').textContent = no;
  $('yes').textContent = yes;
  onYes = action;
  question.showModal();
}
$('yes').addEventListener('click', () => {
  const action = onYes;
  if (!checkTime() && !game.status.over) action();
  question.close();
});
$('no').addEventListener('click', () => question.close());
// Ook met Escape gaat een zet waar de coach voor waarschuwde terug.
question.addEventListener('close', () => {
  if (!coach?.trying) return;
  coach.trying = null;
  render();
});

// Je wacht op iemand, maar wilt toch iets anders doen.
function stopWaiting(view) {
  forgetOnline();
  leaveOnline();
  game = new Game();
  clock = null;
  show(view);
}

$('resign').addEventListener('click', () => {
  if (online?.waiting && !online.state.full) {
    const { cup: code } = online;
    stopWaiting('menu');
    if (code) enterCup(code);
    return;
  }
  const loser = yourColor() ?? game.position.turn;
  confirmStep(yourColor() ? 'Wil je opgeven?' : `Wil ${SIDES[loser].toLowerCase()} opgeven?`, 'Ja, opgeven', () => {
    game.resign(loser);
    finishMatch();
  });
});

$('draw').addEventListener('click', async () => {
  const agree = () => {
    game.agreeDraw();
    finishMatch();
  };
  if (online) {
    if (drawOffered()) agree();
    else {
      drawAsked = game.moves.length;
      notice = 'Je hebt remise voorgesteld.';
      online.room.offerDraw(online.you, game.moves.length).catch(() => {});
      render();
    }
    return;
  }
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
// Bij de bot kies je een karakter in plaats van een tijd: hij zet toch meteen terug.
let tiles = null; // wat er nu op de velden staat: 'bot' of 'time'
function drawModes() {
  tiles = setup.opponent === 'bot' ? 'bot' : 'time';
  const tile = (attributes, piece, title = '', text = '') => `<button type="button" ${attributes}>${pieceSvg(piece)}<strong>${title}</strong><small>${text}</small></button>`;
  $('modes').innerHTML = tiles === 'bot'
    ? Object.entries(CHARACTERS).map(([id, { name, style, piece }]) => tile(`data-character="${id}"`, piece, name, style)).join('')
    : MODES.map((m) => tile(`id="mode-${m.minutes}" data-minutes="${m.minutes}"`, m.piece.toUpperCase())).join('');
  $('times-title').textContent = tiles === 'bot' ? 'Kies je tegenstander om te beginnen' : 'Kies je speeltijd om te beginnen';
}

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
$('variants').innerHTML = choices('variant', Object.keys(VARIANTS), (id) => VARIANTS[id].name);
$('increments').innerHTML = choices('increment', INCREMENTS, (extra) => (extra ? `${extra} s` : 'Geen'));

function chosenBot() {
  if (setup.opponent !== 'bot') return null;
  const mine = setup.color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : setup.color;
  return { color: mine === 'w' ? 'b' : 'w', level: setup.level, character: setup.character, ...(setup.coach === 'on' ? { coach: true } : {}) };
}

function renderSetup() {
  for (const [name, value] of Object.entries(setup)) {
    const input = [...form.elements].find((e) => e.name === name && e.value === String(value));
    if (input) input.checked = true;
  }
  for (const element of form.querySelectorAll('.bot-only')) element.hidden = setup.opponent !== 'bot';
  $('increment-row').hidden = setup.opponent === 'bot';
  $('color-row').hidden = setup.opponent === 'friend';
  $('name-row').hidden = $('rival-row').hidden = setup.opponent !== 'online';
  const anyone = setup.opponent === 'online' && setup.rival === 'random';
  $('variant-row').hidden = anyone;
  if (anyone) $('color-row').hidden = true;
  followQueue(anyone);
  $('level-name').textContent = LEVELS[setup.level].name;
  $('rule').textContent = anyone ? '' : VARIANTS[setup.variant].rule ?? '';
  if (tiles !== (setup.opponent === 'bot' ? 'bot' : 'time')) drawModes();
  if (tiles === 'bot') return;
  for (const button of $('modes').children) {
    const chosen = Number(button.dataset.minutes);
    button.querySelector('strong').textContent = !chosen ? 'Vrij spel' : setup.increment ? `${chosen} + ${setup.increment}` : `${chosen} min`;
    const someone = anyone && seekers.includes(`${chosen}-${chosen ? setup.increment : 0}`);
    button.querySelector('small').textContent = someone ? 'Er wacht iemand!' : modeName(chosen, setup.increment);
  }
}

// Wie zoekt er nu een tegenstander? Alleen volgen als je dat zelf ook wilt.
let seekers = [];
let queueStop = null;
function followQueue(wanted) {
  if (wanted === Boolean(queueStop) || !hasServer) return;
  if (!wanted) {
    queueStop.then((stop) => stop?.());
    queueStop = null;
    seekers = [];
    return;
  }
  queueStop = import('./online.js').then(({ watchQueue }) => watchQueue((pools) => {
    seekers = pools;
    renderSetup();
  })).catch(() => null);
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
  if (!button || !confirmed(button, button.querySelector('small'))) return;
  if (setup.opponent === 'bot') {
    setup = { ...setup, character: button.dataset.character };
    startGame(0, 0, chosenBot(), setup.variant);
  } else if (setup.opponent === 'online' && setup.rival === 'random') seekOnline(Number(button.dataset.minutes));
  else if (setup.opponent === 'online') hostOnline(Number(button.dataset.minutes));
  else startGame(Number(button.dataset.minutes), setup.increment, null, setup.variant);
});
$('resume').addEventListener('click', () => (!online && storedOnline()?.code ? resumeOnline() : show('game')));

// Online
$('online-choice').hidden = !hasServer;
if (!hasServer && setup.opponent === 'online') setup = { ...setup, opponent: 'bot' };
renderSetup();

function storedOnline() {
  const stored = hasServer ? loadLocal(ONLINE_KEY) : null;
  return stored && { code: validCode(stored.code) ? stored.code : null, name: typeof stored.name === 'string' ? stored.name : '', cup: validCode(stored.cup) ? stored.cup : null };
}
const yourName = () => $('online-name').value.trim().slice(0, 20) || 'Speler';
const rememberOnline = (code, cup = storedOnline()?.cup) => saveLocal(ONLINE_KEY, { code, name: yourName(), ...(code && cup ? { cup } : {}) });
const forgetOnline = () => rememberOnline(null);
// Zonder eerder gekozen naam: je voornaam bij Google, maar nooit je e-mailadres.
const firstName = () => (getOwner()?.name ?? '@').split(' ')[0];
$('online-name').value = storedOnline()?.name || (firstName().includes('@') ? '' : firstName().slice(0, 20));
$('online-name').addEventListener('change', () => rememberOnline(online?.room.code ?? storedOnline()?.code ?? null));

function toast(text) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 5000);
}

function leaveOnline() {
  if (!online) return;
  online.room.leave();
  online.stop?.();
  online = null;
}

const NOT_YET = 'Dit werkt pas als de nieuwste regels in Firebase staan. Dat doet de eigenaar van deze website.';
const isDenied = (error) => /permission.denied/i.test(`${error?.code} ${error?.message}`);

// Voert een stap met de server uit en vertelt het als dat niet lukt.
async function reach(step) {
  try {
    return await step(await import('./online.js'));
  } catch (error) {
    toast(isDenied(error) ? NOT_YET : 'Geen verbinding met de server. Probeer het zo nog eens.');
    return undefined;
  }
}

async function hostOnline(chosen) {
  const you = setup.color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : setup.color;
  const settings = { fen: startFen(setup.variant), variant: setup.variant, minutes: chosen, increment: chosen ? setup.increment : 0 };
  const room = await reach(({ createRoom }) => createRoom(settings, you, yourName()));
  if (room) openRoom(room);
}

async function seekOnline(chosen) {
  const settings = { fen: START_FEN, variant: 'standard', minutes: chosen, increment: chosen ? setup.increment : 0 };
  const found = await reach(({ findRival }) => findRival(settings, yourName()));
  if (!found) return;
  openRoom(found.room, found.stop ? { stop: found.stop, waiting: ['We zoeken een tegenstander', 'Zodra iemand dezelfde speeltijd kiest, begint de partij. Laat deze pagina open.'] } : {});
}

async function enterRoom(code, extra) {
  const room = await reach(({ joinRoom }) => joinRoom(code, yourName()));
  if (room) openRoom(room, extra);
  if (room === null) {
    forgetOnline();
    toast('Deze partij is al vol of bestaat niet meer.');
    show('menu');
  }
}

// Terug in de online partij die nog liep, bijvoorbeeld nadat je de app hebt gesloten.
function resumeOnline() {
  const { code, cup: from } = storedOnline();
  toast('Je online partij gaat open.');
  return enterRoom(code, from ? { cup: from } : {});
}

async function rematch() {
  const { room, state, you } = online;
  $('new').disabled = true;
  const next = await reach(({ joinRoom }) => (state.rematch
    ? joinRoom(state.rematch, yourName())
    : room.rematch({ fen: startFen(state.variant), variant: state.variant, minutes: state.minutes, increment: state.increment }, you, yourName())));
  $('new').disabled = false;
  if (next) openRoom(next);
}

// Opent de partij zodra de eerste stand binnen is, en volgt hem daarna.
// extra: { stop, waiting, cup, watching }
function openRoom(room, extra = {}) {
  closeSide();
  if (extra.watching) parked = currentMatch(); // je eigen partij blijft staan
  else leaveOnline();
  cancelBot();
  let first = true;
  room.listen(room.you, (state) => {
    if (first) {
      first = false;
      online = { room, state, you: extra.watching ? null : state.you, ...extra };
      game = new Game([], null, state.fen);
      gameId = `room-${room.code}`;
      ({ variant, minutes, increment } = state);
      undone = false;
      bot = null;
      notice = '';
      ratingNote = '';
      drawAsked = -1;
      selected = null;
      premove = null;
      clock = minutes ? new Clock(minutes, null, increment * 1000) : null;
      flipped = online.you === 'b';
      if (!extra.watching) rememberOnline(room.code, extra.cup ?? null);
      $('invite-link').value = `${location.origin}${location.pathname}?partij=${room.code}`;
      for (const move of state.moves.slice(0, -1)) game.play(move.id);
      show('game');
    } else if (online?.room !== room && parked?.online?.room !== room) return;
    const match = online?.room === room ? online : parked.online;
    hearPhrases(match.state, state, match.you);
    const newOffer = state.draw && state.draw.by !== match.you && match.you && state.draw.ply !== match.state.draw?.ply;
    match.state = state;
    if (state.full && match.stop) {
      match.stop();
      match.stop = null;
      if (parked) toast('Je tegenstander is er!');
    }
    if (online === match) applyRoom();
    if (newOffer && online === match && !game.status.over && drawOffered()) toast(`${rivalName()} stelt remise voor.`);
    if (state.full && match.you) clan?.record(room.code, state.ids[opponent(match.you)]);
    shareCard();
  });
}

// Berichtjes: vaste zinnen, dus niemand kan iets vervelends typen.
function hearPhrases(before, now, you) {
  for (const side of ['w', 'b']) {
    const said = now.say[side];
    if (side !== you && said && said.at !== before.say[side]?.at) toast(`${now.names[side]}: ${said.text}`);
  }
}
$('phrases').innerHTML = PHRASES.map((text, i) => `<button type="button" data-phrase="${i}">${text}</button>`).join('');
function showPhrases(open) {
  $('phrases').hidden = !open;
  $('say').setAttribute('aria-expanded', String(open));
}
$('say').addEventListener('click', () => showPhrases($('phrases').hidden));
$('phrases').addEventListener('click', (event) => {
  const { phrase } = event.target.dataset;
  if (phrase === undefined || !online) return;
  showPhrases(false);
  const text = PHRASES[phrase];
  online.room.say(Number(phrase)).then(() => toast(`Jij: ${text}`), (error) => toast(isDenied(error) ? NOT_YET : 'Je berichtje kwam niet aan.'));
});

async function watch(code, extra = {}) {
  const room = await reach(({ watchRoom }) => watchRoom(code));
  if (room) openRoom(room, { ...extra, watching: true });
}

// Brengt het bord bij met wat er op de server staat.
function applyRoom() {
  const { state, you } = online;
  if (game.status.over) {
    render();
    return;
  }
  const fresh = state.moves.slice(game.moves.length);
  for (const { id } of fresh) {
    if (!game.play(id)) {
      notice = `${rivalName()} stuurde een zet die niet mag. Deze partij kan niet verder.`;
      break;
    }
  }
  syncClock();
  if (fresh.length) {
    afterMove();
    slidePiece(game.lastMove);
    const count = game.moves.length;
    if (premove && !rivalTurn()) setTimeout(() => { if (online?.you === you && game.moves.length === count) playPremove(); }, PREMOVE_PAUSE);
  }
  if (state.ending && !game.status.over) {
    game.ending = state.ending;
    finishMatch();
    return;
  }
  render();
}

// De tijden komen van de server, zodat beide spelers dezelfde klok zien.
function syncClock() {
  if (!clock || !online.state.moves.length) return;
  const { moves } = online.state;
  const running = game.status.over ? null : moves.length % 2 ? 'b' : 'w';
  clock.sync(roomClock(online.state, moves), running, moves.at(-1).at - online.room.offset());
}

function sendMove(id) {
  const current = online;
  current.room.move(game.moves.length - 1, id).catch(() => {
    if (online !== current) return;
    // De server nam de zet niet aan, bijvoorbeeld omdat de partij net voorbij was.
    if (!game.status.over && game.lastMove?.id === id) game.undo();
    applyRoom();
  });
}

// Een remisevoorstel geldt tot de ander zelf een zet doet; dan speelt hij dus door.
// ply: na hoeveel zetten het voorstel kwam, side: wie erop mag antwoorden.
function offerStands(ply, side) {
  if (ply < 0) return false;
  const answers = (ply % 2 ? 'b' : 'w') === side ? ply : ply + 1;
  return game.moves.length <= answers;
}
const drawOffered = () => {
  const { draw } = online.state;
  return Boolean(draw) && draw.by !== online.you && offerStands(draw.ply, online.you);
};

async function copyLink(field, done) {
  field.select();
  try {
    await navigator.clipboard.writeText(field.value);
    toast(done);
  } catch {
    toast('De link is geselecteerd. Kopieer hem met Ctrl+C.');
  }
}
$('invite-copy').addEventListener('click', () => copyLink($('invite-link'), 'Link gekopieerd. Stuur hem naar je vriend.'));

// Wie op een uitnodiging klikt, vult alleen een naam in.
const invited = new URLSearchParams(location.search).get('partij');
if (invited) history.replaceState(null, '', location.pathname);
if (validCode(invited) && hasServer && invited !== storedOnline()?.code) {
  $('join-name').value = storedOnline()?.name ?? '';
  $('join').showModal();
}
$('join-form').addEventListener('submit', () => {
  $('online-name').value = $('join-name').value;
  enterRoom(invited);
});

// Puzzels: jij zoekt de zetten van de oplossing, de tegenstander antwoordt vanzelf.
const PUZZLE_PAUSE = 600;

const openPuzzle = (level) => startPuzzle(PUZZLES[level], { kind: 'level', level, title: `Level ${level}`, solved: `Level ${level} gehaald!` });
function openDaily() {
  const day = dayName(new Date());
  startPuzzle(DAILY_PUZZLES[dayNumber(day) % DAILY_PUZZLES.length], { kind: 'day', day, title: 'Puzzel van vandaag', solved: 'Opgelost!' });
}

function startPuzzle([, fen, line, rating, theme], about) {
  parked ??= currentMatch();
  online = null; // staat nu in parked en loopt daar door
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
  if (online?.watching) leaveOnline();
  ({ online, game, gameId, variant, undone, bot, minutes, increment, clock, flipped } = parked);
  parked = null;
  if (online) applyRoom();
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
  peek = null;
  selected = null;
  puzzle.marked = [];
  if (game.status.reason === 'checkmate' && !race) startMateShow(look.show);
  soundMove();
  render();
}

function playPuzzle(id) {
  const move = legalMoves(game.position).find((m) => moveId(m) === id);
  const mates = !['opening', 'lesson'].includes(puzzle.kind) && gameStatus([applyMove(game.position, move)]).reason === 'checkmate';
  if (!(puzzle.accept?.includes(id) ?? id === puzzle.line[game.moves.length]) && !mates) {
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
  if (puzzle.kind === 'lesson') puzzle.message = `Dat is niet de bedoeling. ${puzzle.goal}`;
  else puzzle.message = puzzle.kind === 'opening' ? 'Die zet hoort niet bij deze opening. Klik op Hint als je hem niet meer weet.' : 'Dat is niet de beste zet. Probeer het nog eens.';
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
    lesson() {
      puzzle.message = nextStep() ? 'Goed zo!' : 'Dat was de laatste opdracht van deze les.';
      if (!nextStep()) savePractice({ lessons: [puzzle.lesson.id] });
    },
    race() {
      race.score++;
      const current = puzzle;
      setTimeout(() => { if (puzzle === current && !race.over) nextRacePuzzle(); }, 350);
    },
  };
  solve[puzzle.kind]();
}

// Een nieuw level: eerst springt je pion naar de volgende boomstam, dan gaat het level open.
async function travelTo(level) {
  if (!river.waiting(reached)) return openPuzzle(level);
  const trip = show('puzzles');
  const visit = visits;
  await trip;
  setTimeout(() => { if (visit === visits) openPuzzle(level); }, 450);
}

// De knop na een opgeloste puzzel: { text, go }, of null als er niets volgt.
function nextStep() {
  if (!puzzle?.done) return null;
  if (puzzle.kind === 'level' && puzzle.level < PUZZLES.length - 1) return { text: 'Volgende level', go: () => travelTo(puzzle.level + 1) };
  if (puzzle.kind === 'opening' && puzzle.help) return { text: 'Nu zonder hulp', go: () => openOpening(puzzle.opening, false) };
  if (puzzle.kind === 'mistake' && openMistakes().length) return { text: 'Volgende fout', go: () => openMistake() };
  if (puzzle.kind === 'lesson' && puzzle.step < puzzle.lesson.steps.length - 1) return { text: 'Volgende opdracht', go: () => openLesson(puzzle.lesson, puzzle.step + 1) };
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

function openLesson(lesson, index = 0) {
  const { fen, text } = lesson.steps[index];
  const accept = goodMoves(lesson.steps[index]);
  startPuzzle(['', fen, accept[0], null, null], {
    kind: 'lesson', lesson, step: index, accept, side: 'w', goal: text, solved: 'Goed!',
    title: lesson.steps.length > 1 ? `${lesson.name}, ${index + 1} van ${lesson.steps.length}` : lesson.name,
  });
}

function openEndgame(endgame) {
  parked ??= currentMatch();
  online = null; // staat nu in parked en loopt daar door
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
  $('lessons').innerHTML = lessonsHtml(practice);
  $('openings').innerHTML = openingsHtml(practice);
  $('endgames').innerHTML = endgamesHtml(practice);
  renderMistakes();
}
$('to-practice').addEventListener('click', () => show('practice'));
$('practice-back').addEventListener('click', () => show('menu'));
$('start-race').addEventListener('click', startRace);
$('start-mistakes').addEventListener('click', () => { reviewThinker.cancel(); scanning = null; openMistake(); });
$('practice').addEventListener('click', (event) => {
  const { lesson, opening, endgame } = event.target.closest('button')?.dataset ?? {};
  if (lesson) openLesson(LESSONS[lesson]);
  if (opening) openOpening(OPENINGS[opening], true);
  if (endgame) openEndgame(ENDGAMES[endgame]);
});

// De naam van de opening onder de titel. De lijst is groot en wordt pas geladen als het nodig is.
let openingNames = null;
function renderOpening() {
  const element = $('opening');
  const count = shownIndex();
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
function celebrate() {
  const earned = earnedMedals(medalState());
  const fresh = earned.filter((name) => !medals.includes(name));
  medals = earned;
  if (!fresh.length) return;
  toast(`Medaille verdiend: ${fresh.join(', ')}`);
}

function renderProfile() {
  medals = earnedMedals(medalState());
  $('rating').innerHTML = ratingHtml(ratingHistory(games));
  $('week').innerHTML = weekHtml(weekReport({ games, days, mistakes }, Date.now()));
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

// Vrienden
let circle = null; // de verbinding uit friends.js
let people = { friends: [], asks: [], challenges: [] };
let friendsNote = '';
let lastCard = '';
let declined = new Set(); // uitdagingen die je al wegklikte
let ranking = 'rating';

function startFriends() {
  $('to-friends').hidden = !hasServer;
  $('open-cup').hidden = !storedCup();
  renderFriends();
  if (!hasServer || !getOwner()) return;
  import('./friends.js').then(({ openFriends }) => openFriends(getOwner()?.name ?? '', (now) => {
    people = now;
    renderFriends();
    renderGroup();
    renderChallenge();
  })).then((opened) => {
    circle = opened;
    if (opened) startGroups(opened.name);
    friendsNote = opened ? '' : 'Kies eerst een gebruikersnaam. Daarmee kunnen je vrienden je vinden.';
    shareCard();
    renderFriends();
  }).catch((error) => {
    friendsNote = isDenied(error) ? NOT_YET : 'Geen verbinding met de server. Herlaad de pagina om het opnieuw te proberen.';
    renderFriends();
  });
}

const playingOnline = () => {
  const match = online && !online.watching ? online : parked?.online;
  return match?.state.full && !match.state.ending && !(match === online && game.status.over) && !(match === parked?.online && parked.game.status.over) ? match : null;
};
const yourCard = () => ({ rating: Math.max(0, Math.round(ratingHistory(games).at(-1)?.rating ?? 0)), puzzles: reached, room: playingOnline()?.room.code ?? null });
// Houdt je kaartje bij: je vrienden zien je rating, je puzzels en of je speelt.
function shareCard() {
  if (!circle) return;
  const card = yourCard();
  if (JSON.stringify(card) === lastCard) return;
  lastCard = JSON.stringify(card);
  circle.share(card).catch(() => { lastCard = ''; });
}

function renderFriends() {
  const { friends, asks, challenges } = people;
  const here = friends.filter((f) => f.online).length;
  const news = asks.length + challenges.length + clans.invites.length;
  $('to-friends').querySelector('small').textContent = news ? `${news} ${news === 1 ? 'nieuw bericht' : 'nieuwe berichten'}` : here ? `${here} online` : 'Speel samen';
  if ($('friends').hidden) return;
  const owner = getOwner();
  $('friends-note').textContent = !owner ? groupLink ? 'Log in of maak een account met een gebruikersnaam. Daarna kun je meedoen met de groep.' : 'Log in om vrienden toe te voegen. Dan zie je wie online is en daag je ze met één klik uit.' : friendsNote || (circle ? `Je vrienden vinden je als ${circle.name}.` : 'Je vrienden worden geladen.');
  $('friends-login').hidden = Boolean(owner) && !friendsNote.startsWith('Kies eerst');
  $('friends-login').textContent = owner ? 'Kies een gebruikersnaam' : 'Inloggen';
  $('friends-body').hidden = !circle;
  $('open-cup').hidden = !storedCup();
  if (!circle) return;
  // Niet hertekenen zonder verschil, anders raakt een knop zijn focus kwijt.
  const list = friendsHtml(people);
  if ($('friends-list').dataset.shown !== list) $('friends-list').innerHTML = $('friends-list').dataset.shown = list;
  $('groups-list').innerHTML = groupsHtml(clans);
  $('ranking').innerHTML = rankingHtml([{ ...yourCard(), name: circle.name, you: true }, ...friends.filter((f) => f.mutual)], ranking);
}

function renderChallenge() {
  const open = people.challenges.find((c) => !declined.has(c.code));
  const free = !playingOnline() && $('friends').hidden; // daar staat hij al in de lijst
  $('challenge').hidden = !open || !free;
  if (!open || !free) return;
  $('challenge').dataset.id = open.id;
  const name = people.friends.find((f) => f.id === open.id)?.name ?? 'Een vriend';
  $('challenge-text').textContent = `${name} daagt je uit: ${timeText(open.minutes, open.increment)}`;
}
async function answerChallenge(id, yes) {
  const challenge = people.challenges.find((c) => c.id === id);
  if (!challenge) return;
  declined.add(challenge.code);
  renderChallenge();
  if (yes) await enterRoom(challenge.code);
  circle.answered(id).catch(() => {});
}
$('challenge-yes').addEventListener('click', () => answerChallenge($('challenge').dataset.id, true));
$('challenge-no').addEventListener('click', () => answerChallenge($('challenge').dataset.id, false));

// Vraagt welke speeltijd het wordt en doet er iets mee.
let onTime = null;
$('time-choices').innerHTML = MODES.map(({ minutes: chosen }) => `<button type="button" data-minutes="${chosen}">${chosen ? `${chosen} min` : 'Vrij spel'}</button>`).join('');
function chooseTime(title, action) {
  $('time-title').textContent = title;
  onTime = action;
  $('time').showModal();
}
$('time-choices').addEventListener('click', (event) => {
  const { minutes: chosen } = event.target.dataset;
  if (chosen === undefined) return;
  $('time').close();
  onTime(Number(chosen));
});

// Groepen
let clan = null; // de verbinding uit groups.js
let clans = { groups: [], invites: [] };
let groupCode = null; // de groep die je bekijkt
const MAX_GROUPS = 10;
let groupResults = { results: [], playing: [] };
let askedAlong = new Set();

function startGroups(name) {
  import('./groups.js').then(({ openGroups }) => openGroups(name, (now) => {
    clans = now;
    renderFriends();
    renderGroup();
  })).then(async (opened) => {
    clan = opened;
    if (groupLink) await joinByLink(groupLink);
  }).catch(groupTrouble);
}
const groupTrouble = (error) => toast(isDenied(error) ? NOT_YET : 'Geen verbinding met de server. Probeer het zo nog eens.');

async function joinByLink(code) {
  if (clans.groups.some((g) => g.code === code)) {
    openGroup(code);
    return;
  }
  const title = await clan.peek(code);
  if (!title) {
    toast('Deze groep bestaat niet meer.');
    return;
  }
  $('group-question').textContent = `Wil je meedoen met ${title}?`;
  $('group-join').showModal();
}
function openGroup(code) {
  groupCode = code;
  groupResults = { results: [], playing: [] };
  askedAlong = new Set();
  $('group-note').textContent = '';
  $('group-link').value = `${location.origin}${location.pathname}?groep=${code}`;
  show('group');
}

async function renderGroup() {
  if ($('group').hidden || !clan) return;
  const group = clans.groups.find((g) => g.code === groupCode);
  if (!group) return;
  const draw = () => {
    const { friends } = people;
    $('group-name').textContent = group.name;
    $('group-body').innerHTML = groupHtml({
      members: group.members, uid: clan.uid, table: groupTable(group.members, groupResults.results), ...groupResults,
      online: friends.filter((f) => f.online && !f.room).map((f) => f.id),
    });
    $('group-people').innerHTML = groupPeopleHtml({ members: group.members, uid: clan.uid, owner: group.owner, friends, invited: askedAlong });
  };
  draw();
  try {
    const results = await clan.results(group.games);
    if (groupCode !== group.code || $('group').hidden) return;
    groupResults = results;
    draw();
  } catch (error) {
    groupTrouble(error);
  }
}

// Kijkt een partij uit de groep na, ook als je er zelf niet in speelde.
async function replay(room) {
  const data = await clan.game(room);
  const result = roomResult(data);
  if (!result) return;
  const { state, moves } = { state: readRoom(data, clan.uid), moves: roomMoves(data) };
  const { members } = clans.groups.find((g) => g.code === groupCode);
  openReview({
    id: `room-${room}`, at: moves.at(-1).at, moves: moves.map((m) => m.id).join(' '), ending: state.ending,
    reason: result.reason, winner: result.winner, minutes: state.minutes, increment: state.increment, bot: null,
    ...(state.fen === START_FEN ? {} : { fen: state.fen }), ...(state.variant === 'standard' ? {} : { variant: state.variant }),
    online: true, you: state.you, names: { w: members[data.w] ?? state.names.w, b: members[data.b] ?? state.names.b }, group: true,
  });
}

$('new-group').addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = $('group-title').value.trim();
  if (!title || !clan) return;
  if (clans.groups.length >= MAX_GROUPS) {
    toast('Je zit al in 10 groepen. Verlaat er eerst een.');
    return;
  }
  try {
    const code = await clan.create(title);
    $('group-title').value = '';
    openGroup(code);
  } catch (error) {
    groupTrouble(error);
  }
});
$('groups-list').addEventListener('click', async ({ target }) => {
  const { act, id } = target.dataset;
  try {
    if (act === 'open') openGroup(id);
    if (act === 'refuse') await clan.refuse(id);
    if (act === 'join') {
      await clan.join(id);
      openGroup(id);
    }
  } catch (error) {
    groupTrouble(error);
  }
});
$('group').addEventListener('click', async ({ target }) => {
  const { act, id } = target.dataset;
  try {
    if (act === 'challenge') {
      const { name } = people.friends.find((f) => f.id === id);
      chooseTime(`Hoe lang wil je tegen ${name} spelen?`, (chosen) => challengeFriend(id, name, chosen));
    }
    if (act === 'replay') await replay(id);
    if (act === 'watch') await watch(id, { group: true });
    if (act === 'invite') {
      await clan.invite(groupCode, id);
      askedAlong.add(id);
      renderGroup();
    }
    if (act === 'expel' && confirmed(target, target, true)) await clan.expel(groupCode, id);
  } catch (error) {
    groupTrouble(error);
  }
});
$('group-quit').addEventListener('click', async ({ target }) => {
  if (!confirmed(target, target, true)) return;
  try {
    await clan.quit(groupCode);
    show('friends');
  } catch (error) {
    groupTrouble(error);
  }
});
$('group-back').addEventListener('click', () => show('friends'));
$('group-copy').addEventListener('click', () => copyLink($('group-link'), 'Link gekopieerd. Stuur hem naar je vrienden.'));

// Wie een link naar een groep opent, logt zo nodig eerst in; daarna komt de vraag alsnog.
const GROUP_LINK_KEY = 'chess-group-link';
const groupParam = new URLSearchParams(location.search).get('groep');
if (groupParam) history.replaceState(null, '', location.pathname);
if (validCode(groupParam)) saveLocal(GROUP_LINK_KEY, groupParam);
let groupLink = hasServer && validCode(loadLocal(GROUP_LINK_KEY)) ? loadLocal(GROUP_LINK_KEY) : null;
$('group-join').addEventListener('close', () => {
  groupLink = null;
  saveLocal(GROUP_LINK_KEY, null);
});
$('group-yes').addEventListener('click', async () => {
  const code = groupLink;
  $('group-join').close();
  try {
    await clan.join(code);
    openGroup(code);
  } catch (error) {
    groupTrouble(error);
  }
});

async function challengeFriend(id, name, chosen) {
  const settings = { fen: START_FEN, variant: 'standard', minutes: chosen, increment: 0 };
  const room = await reach(({ createRoom }) => createRoom(settings, Math.random() < 0.5 ? 'w' : 'b', circle.name));
  if (!room) return;
  let ready = false;
  const gone = () => {
    if (!ready || online?.room !== room || online.state.full) return;
    // Aannemen haalt de uitdaging ook weg; wacht dus even of de vriend binnenkomt.
    setTimeout(() => {
      if (online?.room !== room || online.state.full) return;
      stopWaiting('friends');
      toast(`${name} kan nu niet spelen.`);
    }, 1500);
  };
  try {
    const stop = await circle.challenge(id, { code: room.code, minutes: chosen, increment: 0 }, gone);
    ready = true;
    openRoom(room, { stop, waiting: [`Wacht op ${name}`, `${name} ziet je uitdaging nu op het scherm.`] });
  } catch (error) {
    toast(isDenied(error) ? `${name} kan nu geen uitdaging krijgen.` : 'Geen verbinding met de server. Probeer het zo nog eens.');
  }
}

$('friends-list').addEventListener('click', async (event) => {
  const { act, id } = event.target.dataset;
  const name = people.friends.find((f) => f.id === id)?.name;
  try {
    if (act === 'accept') await answerChallenge(id, true);
    if (act === 'decline') await answerChallenge(id, false);
    if (act === 'befriend') await circle.add(people.asks.find((a) => a.id === id).name);
    if (act === 'refuse') await circle.refuse(id);
    if (act === 'watch') await watch(id);
    if (act === 'challenge') chooseTime(`Hoe lang wil je tegen ${name} spelen?`, (chosen) => challengeFriend(id, name, chosen));
    if (act === 'unfriend' && confirmed(event.target, event.target, true)) await circle.unfriend(id);
  } catch (error) {
    friendMessage(error);
  }
});
const friendMessage = async (error) => { $('friend-message').textContent = (await import('./login.js')).loginMessage(error); };
$('add-friend').addEventListener('submit', async (event) => {
  event.preventDefault();
  $('friend-message').textContent = '';
  const wanted = $('friend-name').value.trim();
  try {
    const mutual = await circle.add(wanted);
    $('friend-message').textContent = mutual ? `${wanted} en jij zijn nu vrienden.` : `${wanted} krijgt je verzoek te zien.`;
    $('friend-name').value = '';
  } catch (error) {
    friendMessage(error);
  }
});
$('ranking-by').addEventListener('change', (event) => {
  ranking = event.target.value;
  renderFriends();
});
$('friends-login').addEventListener('click', () => $('to-account').click());
$('to-friends').addEventListener('click', () => show('friends'));
$('friends-back').addEventListener('click', () => show('menu'));

// Toernooi
let cup = null; // { link, data } van het toernooi dat open is
const storedCup = () => {
  const code = hasServer ? loadLocal(CUP_KEY)?.code : null;
  return validCode(code) ? code : null;
};
const playerNameOnline = () => circle?.name ?? yourName();

function leaveCup() {
  cup?.link?.leave();
  cup = null;
}
async function enterCup(code) {
  leaveCup();
  const current = { link: null, data: null };
  cup = current;
  saveLocal(CUP_KEY, { code });
  $('cup-link').value = `${location.origin}${location.pathname}?toernooi=${code}`;
  $('cup-note').textContent = 'Het toernooi wordt geladen.';
  $('cup-body').innerHTML = '';
  $('cup-name').value = $('online-name').value;
  $('cup-invite').hidden = $('cup-name-row').hidden = $('cup-start').hidden = $('cup-quit').hidden = true;
  if ($('cup').hidden) show('cup');
  const link = await reach(({ openCup }) => openCup(code, (data) => {
    if (cup !== current) return;
    current.data = data;
    if (!data) saveLocal(CUP_KEY, null);
    renderCup();
  }));
  if (cup !== current) {
    link?.leave();
    return;
  }
  current.link = link ?? null;
  if (!link) show('friends');
  else renderCup();
}

function renderCup() {
  const data = cup?.data;
  if (!cup?.link) return;
  if (!data) {
    $('cup-note').textContent = 'Dit toernooi bestaat niet meer.';
    return;
  }
  const { cup: info, uid, rooms } = data;
  const count = Object.keys(info.players).length;
  const joined = Boolean(info.players[uid]);
  const owner = info.owner === uid;
  const rounds = info.started ? schedule(Object.keys(info.players)) : [];
  const states = Object.fromEntries(rounds.flat().map((pair) => [pair.key, pairState(pair, rooms[pair.key])]));
  const time = timeText(info.minutes, info.increment);
  $('cup-note').textContent = info.started ? `Iedereen speelt één keer tegen iedereen, ${time}.`
    : !joined ? (count < MAX_PLAYERS ? `Doe je mee? Jullie spelen ${time}.` : 'Dit toernooi zit vol.')
      : owner ? `Jullie spelen ${time}. Stuur de link en start zodra iedereen er is.` : `Jullie spelen ${time}. Wacht tot de organisator start.`;
  $('cup-invite').hidden = Boolean(info.started);
  $('cup-name-row').hidden = Boolean(info.started || circle) || (!joined && count >= MAX_PLAYERS);
  $('cup-start').hidden = Boolean(info.started) || (joined && !owner) || (!joined && count >= MAX_PLAYERS);
  $('cup-start').textContent = joined ? 'Start het toernooi' : 'Doe mee';
  $('cup-start').disabled = joined && count < 3;
  $('cup-quit').hidden = Boolean(info.started) || !joined || owner;
  $('cup-body').innerHTML = cupHtml({ cup: info, uid, rounds, states, table: standings(info.players, rounds, states) });
}

$('new-cup').addEventListener('click', () => chooseTime('Hoe lang duurt elke partij?', async (chosen) => {
  const code = await reach(({ createCup }) => createCup({ minutes: chosen, increment: 0 }, playerNameOnline()));
  if (code) enterCup(code);
}));
$('open-cup').addEventListener('click', () => enterCup(storedCup()));
$('cup-back').addEventListener('click', () => show('friends'));
$('cup-start').addEventListener('click', () => {
  const { link, data } = cup;
  reach(() => (data.cup.players[data.uid] ? link.start() : link.join(playerNameOnline())));
});
$('cup-name').addEventListener('change', () => {
  $('online-name').value = $('cup-name').value;
  rememberOnline(online?.room.code ?? storedOnline()?.code ?? null);
  const { link, data } = cup;
  if (data?.cup.players[data.uid]) reach(() => link.join(yourName()));
});
$('cup-quit').addEventListener('click', () => reach(() => cup.link.quit()));
$('cup-copy').addEventListener('click', () => copyLink($('cup-link'), 'Link gekopieerd. Stuur hem naar je vrienden.'));
$('cup-body').addEventListener('click', async (event) => {
  const { act, id } = event.target.dataset;
  if (!act) return;
  const { link, data: { cup: info, uid } } = cup;
  if (act === 'watch-cup') {
    watch(info.games[id], { cup: link.code });
    return;
  }
  event.target.disabled = true;
  const pair = schedule(Object.keys(info.players)).flat().find((p) => p.key === id);
  const other = info.players[pair.w === uid ? pair.b : pair.w];
  const settings = { fen: START_FEN, variant: 'standard', minutes: info.minutes, increment: info.increment };
  const room = await reach(() => link.play(pair, settings, info.players[uid]));
  if (room) openRoom(room, { cup: link.code, waiting: [`Wacht op ${other}`, `${other} ziet in het toernooi dat je klaarzit.`] });
  else renderCup();
});

const cupCode = new URLSearchParams(location.search).get('toernooi');
if (cupCode) history.replaceState(null, '', location.pathname);

setUpApp($('install'), $('install-help'));

// Uiterlijk
$('to-look').addEventListener('click', () => {
  $('boards').innerHTML = boardsHtml(look);
  $('piece-sets').innerHTML = piecesHtml(look);
  $('shapes').innerHTML = shapesHtml(look);
  $('shows').innerHTML = showsHtml(look, medals.length);
  $('buzz').checked = look.buzz;
  $('look').showModal();
});
$('look').addEventListener('change', (event) => {
  const { name, type, checked, value } = event.target;
  look = { ...look, [name]: type === 'checkbox' ? checked : value };
  saveLook(look);
  if (name === 'show') startMateShow(look.show); // meteen laten zien
  if (name === 'buzz' && look.buzz) buzz('move');
  if (name === 'shape') {
    drawModes();
    renderSetup();
    renderLevels();
    renderPractice();
    $('boards').innerHTML = boardsHtml(look);
    $('piece-sets').innerHTML = piecesHtml(look);
  }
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
    : `${reached} van de ${total} gehaald`;
  river.render(reached);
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

function openReview(record, fromGame = false) {
  parked ??= currentMatch();
  online = null; // staat nu in parked en loopt daar door
  drill = null;
  game = new Game(record.moves.split(' '), record.ending, record.fen);
  const key = recordKey(record);
  review = reviews.get(key) ?? { record, scores: [], verdicts: [], kinds: [], done: false };
  reviews.set(key, review);
  review.index = 0;
  review.fromGame = fromGame;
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
  let known = 0; // de zetten tot hier staan in de lijst met openingen
  if (game.fen === START_FEN) {
    openingNames ??= await import('./opening-names.js').catch(() => null);
    if (review !== current) return;
    if (openingNames) known = openingNames.bookMoves(game.positions.map(toFen));
  }
  for (let i = current.scores.length; i <= moves.length; i++) {
    const score = await reviewThinker.ask({ kind: 'analyse', fen: game.fen, moves: moves.slice(0, i), time: REVIEW_TIME });
    if (review !== current) return;
    current.scores[i] = score;
    if (i) {
      const verdict = current.verdicts[i - 1] = judge(moves[i - 1], current.scores[i - 1], score);
      current.kinds[i - 1] = kindOf({
        verdict, previous: current.verdicts[i - 2], before: current.scores[i - 1], after: score,
        pos: game.positions[i - 1], move: game.moves[i - 1], known: i <= known,
      });
    }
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
  return KINDS[review.kinds[index - 1]]?.bad ? review.scores[index - 1].best : null;
}

const badge = (kind) => `<span class="badge ${kind}">${kind === 'book'
  ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5.5C8 4 5 4 3 4.6v10.6c2-.6 5-.6 7 .9 2-1.5 5-1.5 7-.9V4.6C15 4 12 4 10 5.5zm0 0v10.6"/></svg>' : KINDS[kind].sign}</span>`;

// Wat de coach zegt: [titel, uitleg].
function reviewText(status) {
  const { index, scores, kinds } = review;
  const total = game.moves.length;
  const [title, reason] = reviewOutcome(status);
  if (!index) {
    if (!review.done) return [title, `Ik kijk je partij na: ${scores.length} van ${total + 1}. Je kunt alvast beginnen.`];
    return [title, `${reason} Ik heb alle ${total} zetten bekeken. Druk op Speel af, dan loop ik er met je doorheen.`];
  }
  const move = game.moves[index - 1];
  const kind = kinds[index - 1];
  if (!kind) return [move.san, 'Over deze zet denk ik nog na.'];
  const you = yourSide(review.record);
  const side = sideOf(index - 1);
  const name = (color) => ({ w: review.record.names?.w, b: review.record.names?.b }[color] ?? (review.record.bot?.color === color ? botName(review.record.bot) : SIDES[color]));
  const text = explain({
    kind, move, pos: game.positions[index - 1], next: game.positions[index], before: scores[index - 1], after: scores[index],
    who: side === you ? null : name(side), rival: opponent(side) === you ? 'Jij' : name(opponent(side)),
    opening: openingNames?.openingName(game.positions.slice(0, index + 1).map(toFen)),
  });
  return [`${move.san}: ${KINDS[kind].name.toLowerCase()}`, `${text}${index === total ? ` ${reason}` : ''}`];
}

// Hoe vaak elk oordeel voorkwam, voor jou en je tegenstander.
function renderTally() {
  const { index, kinds, done } = review;
  $('tally').hidden = index > 0 || !kinds.length;
  $('moves').hidden = !$('tally').hidden;
  if ($('tally').hidden) return;
  const sides = flipped ? ['b', 'w'] : ['w', 'b'];
  const count = (kind, side) => kinds.filter((k, i) => k === kind && sideOf(i) === side).length;
  const score = (side) => (done ? accuracy(lossesOf(side)) : null);
  $('tally').innerHTML = `<thead><tr><td></td>${sides.map((side) => `<th scope="col">${playerName(side)}</th>`).join('')}</tr></thead><tbody>${
    Object.entries(KINDS).map(([kind, { name }]) => `<tr><th scope="row">${badge(kind)}${name}</th>${sides.map((side) => `<td>${count(kind, side)}</td>`).join('')}</tr>`).join('')
  }</tbody><tfoot><tr><th scope="row">Nauwkeurig</th>${sides.map((side) => `<td>${score(side) === null ? '…' : `${score(side)}%`}</td>`).join('')}</tr></tfoot>`;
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
  const { index, kinds, scores } = review;
  renderTally();
  $('moves').querySelectorAll('button').forEach((button, i) => {
    const kind = kinds[i] ?? '';
    if (button.className !== kind) button.querySelector('i').innerHTML = kind && badge(kind);
    button.className = kind;
    button.toggleAttribute('aria-current', i + 1 === index);
  });
  $('mistake').hidden = nextMistake() === null;

  const score = scores[index]?.score;
  const white = score === undefined ? null : score * (game.positions[index].turn === 'w' ? 1 : -1);
  const text = white === null ? '' : Math.abs(white) > 50_000 ? 'Mat' : `${white > 0 ? '+' : ''}${(white / 100).toFixed(1)}`;
  $('advantage').style.setProperty('--white', `${white === null ? 50 : winChance(white)}%`);
  $('advantage').querySelector('span').textContent = text;
  $('advantage').setAttribute('aria-label', text ? `Voordeel voor wit: ${text}` : 'Voordeel nog niet bekend');
}

// De balk met de grote pijlen: bij het nakijken en ook tijdens het spelen.
function renderTravel() {
  const index = shownIndex();
  const total = game.moves.length;
  $('travel').hidden = Boolean(race) || (!review && !total);
  if (!review) $('tally').hidden = !($('moves').hidden = false);
  $('guide').hidden = $('walk').hidden = !review;
  $('now').hidden = Boolean(review);
  $('now').disabled = !peeking();
  $('now').textContent = peeking() ? 'Naar nu' : 'Nu';
  $('previous').disabled = index === 0;
  $('following').disabled = index === total;
  $('walk').textContent = walking ? 'Pauze' : index === total ? 'Opnieuw' : 'Speel af';
  $('game').classList.toggle('reviewing', Boolean(review));
  if (review && !$('guide').innerHTML) $('guide').innerHTML = pieceSvg('N');
}

// Naar een zet van de partij op het bord; tijdens het spelen alleen om te kijken.
function goTo(index, byCoach = false) {
  if (race || coach?.trying) return;
  if (!byCoach) stopWalk();
  const before = shownIndex();
  const next = Math.max(0, Math.min(game.moves.length, index));
  if (review) review.index = next;
  else peek = next === game.moves.length ? null : next;
  dropPiece();
  selected = null;
  // Vooruit klinkt elke zet zoals toen hij gespeeld werd; terug is het gewoon een stuk dat je neerzet.
  if (next > before) playKind(soundFor(game.moves[next - 1], gameStatus(game.positions.slice(0, next + 1))));
  else if (next < before) playKind('move');
  marks = [];
  render();
  followMoves();
}

// De coach speelt de partij zelf af en geeft je bij elke zet tijd om te lezen.
let walking = null;
function stopWalk() {
  clearTimeout(walking);
  walking = null;
}
function walk() {
  walking = null;
  if (!review || review.index === game.moves.length) return render();
  // Nog niet nagekeken? Dan wacht de coach daar even op.
  if (!review.kinds[review.index]) {
    walking = setTimeout(walk, 300);
    return;
  }
  walking = setTimeout(walk, 0); // zo staat er meteen Pauze op de knop
  goTo(review.index + 1, true);
  clearTimeout(walking);
  walking = setTimeout(walk, Math.min(7000, 1300 + $('detail').textContent.length * 45));
}
$('walk').addEventListener('click', () => {
  if (walking) {
    stopWalk();
    render();
    return;
  }
  if (review.index === game.moves.length) review.index = 0;
  walk();
  render();
});
$('now').addEventListener('click', () => goTo(game.moves.length));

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
$('previous').addEventListener('click', () => goTo(shownIndex() - 1));
$('following').addEventListener('click', () => goTo(shownIndex() + 1));
$('mistake').addEventListener('click', () => goTo(nextMistake()));
$('review').addEventListener('click', () => {
  const record = games.find((r) => r.id === gameId);
  if (record) openReview(record, true);
});
addEventListener('keydown', (event) => {
  if ($('game').hidden || !game.moves.length || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target.closest?.('input, dialog')) return;
  const target = { ArrowLeft: shownIndex() - 1, ArrowRight: shownIndex() + 1, Home: 0, End: Infinity }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  goTo(target);
});
$('levels-map').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) openPuzzle(Number(button.dataset.level));
});
$('to-puzzles').addEventListener('click', () => show('puzzles'));
$('to-pawn').addEventListener('click', () => river.toPawn());
// Op een gsm staat linksboven altijd een terugknop. Hij doet hetzelfde als de knop onderaan de pagina.
$('back').addEventListener('click', () => {
  const { view } = document.body.dataset;
  $(view === 'game' ? 'to-menu' : `${view}-back`).click();
});
$('puzzles-back').addEventListener('click', () => show('menu'));

// Voegt samen wat er in deze browser en bij je account staat. Geeft false als er iets niet lukte.
async function syncAccount() {
  const steps = [
    loadAccountReached().then((stored) => {
      if (stored === null) return false;
      const best = Math.min(Math.max(stored, reached), PUZZLES.length);
      if (best > stored || best > reached) {
        reached = best;
        saveReached(reached);
      }
      return true;
    }),
    loadAccountDays().then((stored) => {
      if (!stored) return false;
      const merged = mergeDays(stored, days);
      if (merged.length > stored.length || merged.length > days.length) {
        days = merged;
        saveDays(days);
      }
      return true;
    }),
    syncGames(() => games).then((merged) => {
      if (merged) games = merged;
      return Boolean(merged);
    }),
    practiceStore.sync(() => practice).then((data) => {
      if (data) practice = data;
      return Boolean(data);
    }),
    mistakesStore.sync(() => mistakes).then((data) => {
      if (data) mistakes = data;
      return Boolean(data);
    }),
  ];
  const redraw = (done) => {
    if (done) {
      renderLevels();
      renderExtras();
      renderGames();
      renderPractice();
      renderProfile();
    }
    return done;
  };
  return (await Promise.all(steps.map((step) => step.then(redraw)))).every(Boolean);
}
syncAccount().then(renderAccount);

// Inloggen
function renderAccount() {
  const owner = getOwner();
  $('to-account').hidden = !hasServer;
  $('to-account').textContent = owner ? `Ingelogd als ${owner.name}` : 'Inloggen';
  $('account-title').textContent = owner ? owner.name : 'Inloggen';
  $('login').hidden = Boolean(owner);
  $('logged-in').hidden = !owner;
  $('rename').hidden = Boolean(owner?.fixed);
  $('username').value = owner && !/[@ ]/.test(owner.name) ? owner.name : '';
}
const accountNote = (text) => { $('account-message').textContent = text; };

$('to-account').addEventListener('click', () => {
  renderAccount();
  const playing = Boolean(online && !game.status.over) || Boolean(storedOnline()?.code);
  accountNote(playing && !getOwner() ? 'Let op: je lopende online partij kun je na het inloggen niet verder spelen.' : '');
  $('logout').textContent = 'Uitloggen';
  $('remove-account').textContent = 'Account verwijderen';
  $('account').showModal();
  // Alvast laden: het venster van Google mag alleen meteen na een klik open.
  getFire().catch(() => accountNote('Geen verbinding met de server. Probeer het zo nog eens.'));
});

// Voert een stap uit met het account. Geeft die true, dan begint het spel opnieuw met de juiste voortgang.
async function accountStep(step) {
  const buttons = $('account').querySelectorAll('button:not(.close)');
  for (const button of buttons) button.disabled = true;
  accountNote('Even geduld');
  try {
    if (await step(await import('./login.js'))) {
      reload();
      return;
    }
  } catch (error) {
    accountNote((await import('./login.js')).loginMessage(error));
    $('account').scrollTop = 0;
  }
  for (const button of buttons) button.disabled = false;
}

// De voortgang is al bewaard; leaving voorkomt dat die van de vorige speler terugkomt.
function reload() {
  leaving = true;
  location.reload();
}
// Ook in andere tabbladen als je daar in- of uitlogt.
addEventListener('storage', (event) => { if (event.key === 'chess-owner') reload(); });

const credentials = () => [$('email').value.trim(), $('password').value];
$('google').addEventListener('click', () => accountStep(async ({ loginWithGoogle }) => {
  await loginWithGoogle();
  return true;
}));
$('email-form').addEventListener('submit', (event) => {
  event.preventDefault();
  accountStep(async ({ logInWith }) => {
    await logInWith(...credentials());
    return true;
  });
});
$('email-create').addEventListener('click', () => {
  if (!$('email-form').reportValidity()) return;
  accountStep(async ({ createAccount }) => {
    await createAccount(...credentials());
    return true;
  });
});
$('rename').addEventListener('submit', (event) => {
  event.preventDefault();
  accountStep(async ({ chooseName }) => {
    await chooseName($('username').value.trim(), $('name-password').value);
    // Zo heet je voortaan ook bij online partijen.
    saveLocal(ONLINE_KEY, { ...storedOnline(), name: getOwner().name });
    return true;
  });
});
$('forgot').addEventListener('click', () => accountStep(async ({ resetPassword }) => {
  const [email] = credentials();
  if (!email.includes('@')) {
    accountNote(email ? 'Een account met alleen een gebruikersnaam heeft geen e-mailadres. Dan kan het wachtwoord niet hersteld worden.' : 'Vul eerst je e-mailadres in.');
    return;
  }
  await resetPassword(email);
  accountNote('Bestaat dit account, dan krijg je een mail met een link voor een nieuw wachtwoord. Kijk ook bij je spam.');
}));

const LOGOUT_ANYWAY = 'Toch uitloggen';
$('logout').addEventListener('click', () => accountStep(async ({ logOut }) => {
  const saved = $('logout').textContent === LOGOUT_ANYWAY || await Promise.race([
    syncAccount().then((complete) => settled().then((arrived) => complete && arrived)),
    new Promise((resolve) => { setTimeout(resolve, 8000, false); }),
  ]);
  if (saved) {
    await Promise.race([circle?.hide().catch(() => {}), new Promise((resolve) => { setTimeout(resolve, 3000); })]);
    await logOut();
    return true;
  }
  $('logout').textContent = LOGOUT_ANYWAY;
  accountNote('Niet alles is bij je account bewaard. Log je toch uit, dan ben je je laatste voortgang kwijt.');
  return false;
}));

const REMOVE_SURE = 'Ja, wis mijn account en alle voortgang';
$('remove-account').addEventListener('click', () => {
  if ($('remove-account').textContent !== REMOVE_SURE) {
    $('remove-account').textContent = REMOVE_SURE;
    accountNote('Weet je het zeker? Dit kun je niet terugdraaien.');
    return;
  }
  accountStep(async ({ removeAccount }) => {
    const removed = await removeAccount();
    if (!removed) accountNote('Log voor de zekerheid eerst uit en weer in, en verwijder daarna je account.');
    return removed;
  });
});

function show(view) {
  stopMateShow();
  if (confirmTimer) {
    clearTimeout(confirmTimer);
    confirmReset();
  }
  document.body.dataset.view = view;
  visits++;
  peek = null;
  stopWalk();
  $('finished').close();
  $('leave').close();
  $('menu').hidden = view !== 'menu';
  $('puzzles').hidden = view !== 'puzzles';
  for (const name of ['friends', 'group', 'cup', 'games', 'practice', 'profile']) $(name).hidden = view !== name;
  $('game').hidden = view !== 'game';
  $('back').hidden = view === 'menu' || view === 'puzzles'; // de puzzels hebben hun eigen balk
  if (view === 'game') {
    runClock();
    render();
    $('status').focus({ preventScroll: true });
    askBot();
    prepareCoach();
  } else {
    cancelBot();
    coach = null;
    coachThinker.cancel();
    dropPiece();
    question.close();
    closeSide();
    renderLevels();
    renderExtras();
    renderGames();
    renderPractice();
    renderProfile();
    if (view === 'practice') scanGames();
    if (view === 'friends') renderFriends();
    if (view === 'group') renderGroup();
    if (view !== 'cup') leaveCup();
    renderChallenge();
    shareCard();
    selected = null;
    premove = null;
    marks = [];
    if (!online) clock?.stop(Date.now());
    save();
    const waiting = !online && Boolean(storedOnline()?.code);
    $('resume').hidden = !inProgress() && !waiting && !(online && !game.status.over);
    $('resume').textContent = online || waiting ? 'Ga verder met je online partij' : `Ga verder met je partij (${bot ? 'tegen de bot' : timeText(minutes, increment)})`;
  }
  scrollTo(0, 0);
  if (view === 'puzzles') return river.visit();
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
startFriends();
// Een online partij die nog loopt gaat meteen weer open, tenzij je net op een andere uitnodiging klikte.
if (storedOnline()?.code && !$('join').open) resumeOnline();
else if (validCode(cupCode) && hasServer) enterCup(cupCode);
if (validCode(groupParam) && hasServer && !circle && !storedOnline()?.code) show('friends');
paint();
if (!muted) loadSounds().catch(() => {});
