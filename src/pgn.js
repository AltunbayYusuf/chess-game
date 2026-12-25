// Partijen lezen en schrijven als PGN, het formaat van onder andere chess.com en Lichess.
import { START_FEN, legalMoves, moveId } from './engine.js';
import { Game } from './game.js';

const LIMIT = 100; // partijen per keer
const SAN = /^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])(?:=?([QRBN]))?$/;
const VARIANTS = { chess960: 'Chess960', threeCheck: 'Three-check' };

function findMove(game, text) {
  const san = text.replace(/[+#!?]+$/, '');
  const moves = legalMoves(game.position);
  if (/^[O0]-[O0](-[O0])?$/.test(san)) return moves.find((m) => m.castle === (san.length > 3 ? 'long' : 'short'));
  const parts = san.match(SAN);
  if (!parts) return null;
  const [, piece = 'P', file, rank, target, promotion] = parts;
  const found = moves.filter((m) => {
    const id = moveId(m);
    return game.position.board[m.from].toUpperCase() === piece && !m.castle && id.slice(2, 4) === target
      && (!file || id[0] === file) && (!rank || id[1] === rank) && (m.promotion ?? '') === (promotion ?? '').toLowerCase();
  });
  return found.length === 1 ? found[0] : null;
}

// Haalt opmerkingen, varianten en zetnummers weg.
function moveTokens(text) {
  let clean = text.replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
  for (let before = ''; before !== clean;) {
    before = clean;
    clean = clean.replace(/\([^()]*\)/g, ' ');
  }
  return clean.replace(/\$\d+/g, ' ').replace(/\d+\.+/g, ' ').split(/\s+/).filter(Boolean);
}

// Zelfde partij, zelfde nummer: twee keer inlezen geeft geen dubbele.
function hash(text) {
  let value = 0;
  for (const ch of text) value = (Math.imul(value, 31) + ch.charCodeAt(0)) >>> 0;
  return value.toString(36);
}

function readGame(text, you, now) {
  const tags = Object.fromEntries([...text.matchAll(/^\s*\[(\w+)\s+"([^"]*)"\]/gm)].map(([, key, value]) => [key, value]));
  const variant = tags.Variant?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? '';
  const known = { '': null, standard: null, chess: null, fromposition: null, chess960: 'chess960', fischerandom: 'chess960' };
  if (!(variant in known)) return null;
  const game = new Game([], null, tags.FEN ?? START_FEN);
  let result = tags.Result;
  for (const token of moveTokens(text.replace(/^\s*\[.*\]\s*$/gm, ''))) {
    if (/^(1-0|0-1|1\/2-1\/2|\*)$/.test(token)) { result = token; break; }
    const move = findMove(game, token);
    if (!move || !game.play(moveId(move))) return null;
  }
  if (game.moves.length < 2) return null;
  const loser = { '1-0': 'b', '0-1': 'w' }[result] ?? null;
  const ending = game.status.over ? null : { reason: loser ? 'imported' : result === '1/2-1/2' ? 'agreed' : 'open', color: loser };
  game.ending = ending;
  const { reason, winner } = game.status;
  const moves = game.moves.map((m) => m.id).join(' ');
  const names = { w: (tags.White ?? 'Wit').slice(0, 40), b: (tags.Black ?? 'Zwart').slice(0, 40) };
  const day = Date.parse(`${(tags.UTCDate ?? tags.Date ?? '').replaceAll('.', '-')}T${/^\d\d:\d\d:\d\d$/.test(tags.UTCTime) ? tags.UTCTime : '12:00:00'}Z`);
  const [seconds, extra] = (tags.TimeControl ?? '').split('+').map(Number);
  return {
    id: `pgn-${hash(`${names.w}|${names.b}|${tags.Date}|${moves}`)}`, at: Number.isFinite(day) ? Math.min(day, now) : now,
    moves, ending, reason, winner, minutes: seconds >= 60 ? Math.round(seconds / 60) : 0, increment: extra || 0,
    bot: null, names, you,
    ...(tags.FEN && tags.FEN !== START_FEN ? { fen: tags.FEN } : {}), ...(known[variant] ? { variant: known[variant] } : {}),
  };
}

// name is je gebruikersnaam; daarmee weten we welke kleur jij had.
export function readPgn(text, name = '', now = Date.now()) {
  const parts = text.replace(/\r/g, '').split(/\n(?=\s*\[Event\s)/).filter((part) => part.trim()).slice(0, LIMIT);
  const wanted = name.trim().toLowerCase();
  const records = [];
  let failed = 0;
  for (const part of parts) {
    let record = null;
    try { record = readGame(part, null, now); } catch { /* geen geldige partij */ }
    if (!record) { failed++; continue; }
    if (wanted) record.you = ['w', 'b'].find((side) => record.names[side].toLowerCase() === wanted) ?? null;
    records.push(record);
  }
  return { records, failed };
}

export function writePgn(record, names) {
  const game = new Game(record.moves.split(' '), record.ending, record.fen);
  const result = record.winner ? (record.winner === 'w' ? '1-0' : '0-1') : record.reason === 'open' ? '*' : '1/2-1/2';
  const clean = (text) => text.replace(/["\\\n]/g, '');
  const tags = [
    ['Event', 'Schaakspel'], ['Site', '?'], ['Date', new Date(record.at).toISOString().slice(0, 10).replaceAll('-', '.')], ['Round', '-'],
    ['White', clean(names.w)], ['Black', clean(names.b)], ['Result', result],
    ['TimeControl', record.minutes ? `${record.minutes * 60}${record.increment ? `+${record.increment}` : ''}` : '-'],
    ...(record.variant ? [['Variant', VARIANTS[record.variant]]] : []),
    ...(record.fen ? [['SetUp', '1'], ['FEN', record.fen.split(' ').slice(0, 6).join(' ')]] : []),
  ];
  const black = game.positions[0].turn === 'b';
  const moves = game.moves.map(({ san }, i) => {
    const ply = i + (black ? 1 : 0);
    return `${ply % 2 ? (i ? '' : '1... ') : `${ply / 2 + 1}. `}${san}`;
  });
  return `${tags.map(([key, value]) => `[${key} "${value}"]`).join('\n')}\n\n${[...moves, result].join(' ').replace(/(.{1,78})(\s|$)/g, '$1\n')}`;
}
