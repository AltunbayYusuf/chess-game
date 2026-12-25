// Eén partij: de reeks posities en zetten. Kent de regels via engine.js, niet het scherm.
import { START_FEN, applyMove, canWin, gameStatus, legalMoves, moveId, opponent, parseFen, toSan } from './engine.js';

export class Game {
  constructor(moveIds = [], flagged = null, fen = START_FEN) {
    this.positions = [parseFen(fen)];
    this.moves = [];
    this.flagged = null; // kleur van wie de tijd op is
    for (const id of moveIds) if (!this.play(id)) break;
    this.flagged = flagged;
  }

  get position() { return this.positions.at(-1); }
  get status() {
    const status = gameStatus(this.positions);
    if (status.over || !this.flagged) return status;
    const rival = opponent(this.flagged);
    const winner = canWin(this.position.board, rival) ? rival : null;
    return { ...status, over: true, reason: 'timeout', winner };
  }

  get lastMove() { return this.moves.at(-1) ?? null; }

  movesFrom(square) {
    return this.status.over ? [] : legalMoves(this.position).filter((m) => m.from === square);
  }

  // id zoals 'e2e4' of 'e7e8q'. Geeft false terug als de zet niet mag.
  play(id) {
    if (this.status.over) return false;
    const move = legalMoves(this.position).find((m) => moveId(m) === id);
    if (!move) return false;
    const captured = move.enPassant
      ? (this.position.turn === 'w' ? 'p' : 'P')
      : this.position.board[move.to];
    this.moves.push({ ...move, id, captured, san: toSan(this.position, move) });
    this.positions.push(applyMove(this.position, move));
    return true;
  }

  timeOut(color) { this.flagged = color; }

  undo() {
    if (!this.moves.length) return false;
    this.moves.pop();
    this.positions.pop();
    return true;
  }
}
