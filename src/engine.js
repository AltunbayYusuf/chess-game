// Schaakregels, zonder iets van het scherm. Een positie wordt nooit aangepast:
// applyMove geeft altijd een nieuwe positie terug.
//
// Velden zijn 0..63: a8 = 0, h8 = 7, a1 = 56, h1 = 63.
// Stukken gebruiken FEN-letters: hoofdletter = wit, kleine letter = zwart.

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const DIAGONAL = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const STRAIGHT = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const ALL = [...DIAGONAL, ...STRAIGHT];
const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const SLIDES = { b: DIAGONAL, r: STRAIGHT, q: ALL };

// Zodra er iets van of naar deze velden gaat, vervalt het bijbehorende rokaderecht.
const CASTLING_LOST = { 0: 'q', 4: 'kq', 7: 'k', 56: 'Q', 60: 'KQ', 63: 'K' };

const row = (sq) => sq >> 3;
const col = (sq) => sq & 7;
const inside = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

export const colorOf = (piece) => (piece === piece.toUpperCase() ? 'w' : 'b');
export const opponent = (color) => (color === 'w' ? 'b' : 'w');
export const squareName = (sq) => 'abcdefgh'[col(sq)] + (8 - row(sq));
export const squareIndex = (name) => (8 - Number(name[1])) * 8 + 'abcdefgh'.indexOf(name[0]);
export const moveId = (m) => squareName(m.from) + squareName(m.to) + (m.promotion ?? '');

export function parseFen(fen) {
  const [placement, turn, castling, ep, half, full] = fen.split(' ');
  const board = [];
  for (const ch of placement.replaceAll('/', '')) {
    if (/\d/.test(ch)) board.push(...Array(Number(ch)).fill(null));
    else board.push(ch);
  }
  return {
    board,
    turn,
    castling: castling === '-' ? '' : castling,
    enPassant: ep === '-' ? null : squareIndex(ep),
    halfmoves: Number(half),
    fullmove: Number(full),
  };
}

export function toFen(pos) {
  const rows = [];
  for (let r = 0; r < 8; r++) {
    rows.push(pos.board.slice(r * 8, r * 8 + 8).map((p) => p ?? '1').join('')
      .replace(/1+/g, (ones) => ones.length));
  }
  const ep = pos.enPassant === null ? '-' : squareName(pos.enPassant);
  return [rows.join('/'), pos.turn, pos.castling || '-', ep, pos.halfmoves, pos.fullmove].join(' ');
}

export function isAttacked(board, sq, by) {
  const has = (r, c, types) => {
    const p = inside(r, c) && board[r * 8 + c];
    return Boolean(p) && colorOf(p) === by && types.includes(p.toLowerCase());
  };
  const r = row(sq);
  const c = col(sq);
  const pawnRow = r + (by === 'w' ? 1 : -1);
  if (has(pawnRow, c - 1, 'p') || has(pawnRow, c + 1, 'p')) return true;
  if (KNIGHT.some(([dr, dc]) => has(r + dr, c + dc, 'n'))) return true;
  if (ALL.some(([dr, dc]) => has(r + dr, c + dc, 'k'))) return true;
  const seen = (dirs, types) => dirs.some(([dr, dc]) => {
    let y = r + dr;
    let x = c + dc;
    while (inside(y, x) && !board[y * 8 + x]) { y += dr; x += dc; }
    return has(y, x, types);
  });
  return seen(DIAGONAL, 'bq') || seen(STRAIGHT, 'rq');
}

export function inCheck(pos, color = pos.turn) {
  const king = pos.board.indexOf(color === 'w' ? 'K' : 'k');
  return isAttacked(pos.board, king, opponent(color));
}

// Zetten volgens de loop van elk stuk; de eigen koning kan hierna nog schaak staan.
export function pseudoMoves(pos) {
  const { board, turn } = pos;
  const moves = [];
  const add = (from, to, extra) => moves.push({ from, to, ...extra });

  for (let from = 0; from < 64; from++) {
    const piece = board[from];
    if (!piece || colorOf(piece) !== turn) continue;
    const type = piece.toLowerCase();
    const r = row(from);
    const c = col(from);

    if (type === 'p') {
      const dir = turn === 'w' ? -1 : 1;
      const addPawn = (to, extra) => {
        if (row(to) === 0 || row(to) === 7) {
          for (const promotion of 'qrbn') add(from, to, { ...extra, promotion });
        } else add(from, to, extra);
      };
      const one = from + dir * 8;
      if (!board[one]) {
        addPawn(one);
        const two = one + dir * 8;
        if (r === (turn === 'w' ? 6 : 1) && !board[two]) add(from, two, { doubleStep: true });
      }
      for (const dc of [-1, 1]) {
        if (!inside(r + dir, c + dc)) continue;
        const to = one + dc;
        if (board[to] && colorOf(board[to]) !== turn) addPawn(to);
        else if (to === pos.enPassant) add(from, to, { enPassant: true });
      }
      continue;
    }

    const slides = SLIDES[type];
    for (const [dr, dc] of slides ?? (type === 'n' ? KNIGHT : ALL)) {
      let y = r + dr;
      let x = c + dc;
      while (inside(y, x)) {
        const to = y * 8 + x;
        if (!board[to]) add(from, to);
        else {
          if (colorOf(board[to]) !== turn) add(from, to);
          break;
        }
        if (!slides) break;
        y += dr;
        x += dc;
      }
    }

    if (type === 'k') {
      const safe = (sq) => !isAttacked(board, sq, opponent(turn));
      const [short, long] = turn === 'w' ? 'KQ' : 'kq';
      if (pos.castling.includes(short) && !board[from + 1] && !board[from + 2]
        && [from, from + 1, from + 2].every(safe)) add(from, from + 2, { castle: 'short' });
      if (pos.castling.includes(long) && !board[from - 1] && !board[from - 2] && !board[from - 3]
        && [from, from - 1, from - 2].every(safe)) add(from, from - 2, { castle: 'long' });
    }
  }
  return moves;
}

// Verwacht een zet uit legalMoves.
export function applyMove(pos, move) {
  const board = [...pos.board];
  const { from, to } = move;
  const piece = board[from];
  const white = pos.turn === 'w';
  const capture = Boolean(board[to]) || Boolean(move.enPassant);

  board[to] = move.promotion
    ? (white ? move.promotion.toUpperCase() : move.promotion)
    : piece;
  board[from] = null;
  if (move.enPassant) board[to + (white ? 8 : -8)] = null;
  if (move.castle) {
    const [rookFrom, rookTo] = move.castle === 'short' ? [to + 1, to - 1] : [to - 2, to + 1];
    board[rookTo] = board[rookFrom];
    board[rookFrom] = null;
  }

  const lost = (CASTLING_LOST[from] ?? '') + (CASTLING_LOST[to] ?? '');
  return {
    board,
    turn: opponent(pos.turn),
    castling: [...pos.castling].filter((right) => !lost.includes(right)).join(''),
    enPassant: move.doubleStep ? (from + to) / 2 : null,
    halfmoves: capture || piece.toLowerCase() === 'p' ? 0 : pos.halfmoves + 1,
    fullmove: pos.fullmove + (white ? 0 : 1),
  };
}

export function legalMoves(pos) {
  return pseudoMoves(pos).filter((m) => !inCheck(applyMove(pos, m), pos.turn));
}

// Velden waar een stuk volgende beurt misschien heen kan, voor een zet die je alvast klaarzet.
// Andere stukken tellen niet mee, want die kunnen nog weg zijn of juist komen te staan.
export function premoveTargets(pos, from) {
  const piece = pos.board[from];
  const type = piece.toLowerCase();
  const white = colorOf(piece) === 'w';
  const targets = [];
  for (let to = 0; to < 64; to++) {
    const dr = row(to) - row(from);
    const dc = col(to) - col(from);
    const [y, x] = [Math.abs(dr), Math.abs(dc)];
    if (!y && !x) continue;
    const straight = !y || !x;
    const diagonal = y === x;
    const steps = white ? -dr : dr;
    const [short, long] = white ? 'KQ' : 'kq';
    const fits = {
      p: (steps === 1 && x <= 1) || (steps === 2 && !x && row(from) === (white ? 6 : 1)),
      n: y * x === 2,
      b: diagonal,
      r: straight,
      q: straight || diagonal,
      k: (y <= 1 && x <= 1) || (!y && ((dc === 2 && pos.castling.includes(short)) || (dc === -2 && pos.castling.includes(long)))),
    };
    if (fits[type]) targets.push(to);
  }
  return targets;
}

// Sleutel om herhaling van een stelling te herkennen. En passant telt alleen mee
// als die slag echt gespeeld kan worden.
export function positionKey(pos) {
  const epPossible = pos.enPassant !== null && legalMoves(pos).some((m) => m.enPassant);
  return [pos.board.map((p) => p ?? '.').join(''), pos.turn, pos.castling,
    epPossible ? pos.enPassant : '-'].join(' ');
}

// Alleen gevallen waarin mat met geen enkele zettenreeks nog mogelijk is.
export function insufficientMaterial(board) {
  const rest = [];
  board.forEach((p, sq) => {
    if (p && p.toLowerCase() !== 'k') rest.push({ type: p.toLowerCase(), shade: (row(sq) + col(sq)) % 2 });
  });
  if (rest.length === 0) return true;
  if (rest.length === 1) return 'bn'.includes(rest[0].type);
  return rest.every((p) => p.type === 'b' && p.shade === rest[0].shade);
}

// Wie wint op tijd, moet nog wel mat kunnen zetten: een kale koning kan dat niet.
export const canWin = (board, color) =>
  board.some((p) => p && p.toLowerCase() !== 'k' && colorOf(p) === color);

// positions: alle posities van de partij, de huidige als laatste.
export function gameStatus(positions) {
  const pos = positions.at(-1);
  const check = inCheck(pos);
  if (legalMoves(pos).length === 0) {
    return check
      ? { over: true, reason: 'checkmate', winner: opponent(pos.turn), check }
      : { over: true, reason: 'stalemate', winner: null, check };
  }
  const draw = (reason) => ({ over: true, reason, winner: null, check });
  if (insufficientMaterial(pos.board)) return draw('material');
  if (pos.halfmoves >= 100) return draw('fifty');
  const key = positionKey(pos);
  if (positions.filter((p) => positionKey(p) === key).length >= 3) return draw('repetition');
  return { over: false, reason: null, winner: null, check };
}

// Standaardnotatie, bijvoorbeeld Nbd7, exd5, O-O of e8=Q#.
export function toSan(pos, move) {
  const type = pos.board[move.from].toUpperCase();
  const capture = pos.board[move.to] || move.enPassant ? 'x' : '';
  const target = squareName(move.to);
  let san;
  if (move.castle) san = move.castle === 'short' ? 'O-O' : 'O-O-O';
  else if (type === 'P') {
    san = (capture ? squareName(move.from)[0] + 'x' : '') + target
      + (move.promotion ? '=' + move.promotion.toUpperCase() : '');
  } else {
    const rivals = legalMoves(pos).filter((m) => m.to === move.to && m.from !== move.from
      && pos.board[m.from] === pos.board[move.from]);
    const [file, rank] = squareName(move.from);
    let hint = '';
    if (rivals.length) {
      if (!rivals.some((m) => col(m.from) === col(move.from))) hint = file;
      else if (!rivals.some((m) => row(m.from) === row(move.from))) hint = rank;
      else hint = file + rank;
    }
    san = type + hint + capture + target;
  }
  const next = applyMove(pos, move);
  if (!inCheck(next)) return san;
  return san + (legalMoves(next).length ? '+' : '#');
}
