// Eén partij: de reeks posities en zetten. Kent de regels via engine.js, niet het scherm.
import { START_FEN, applyMove, canWin, gameStatus, legalMoves, moveId, opponent, parseFen, toSan } from './engine.js';

export class Game {
  constructor(moveIds = [], ending = null, fen = START_FEN) {
    this.fen = fen;
    this.positions = [parseFen(fen)];
    this.moves = [];
    this.ending = null; // einde buiten het bord om: { reason, color }
    for (const id of moveIds) if (!this.play(id)) break;
    this.ending = ending;
  }

  get position() { return this.positions.at(-1); }
  get status() {
    const status = gameStatus(this.positions);
    if (status.over || !this.ending) return status;
    const { reason, color } = this.ending;
    if (reason === 'agreed' || reason === 'open') return { ...status, over: true, reason, winner: null };
    // Op tijd win je alleen als je nog mat kunt zetten; bij opgeven altijd.
    const winner = reason !== 'timeout' || canWin(this.position.board, opponent(color)) ? opponent(color) : null;
    return { ...status, over: true, reason, winner };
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
      : move.castle ? null : this.position.board[move.to];
    this.moves.push({ ...move, id, captured, san: toSan(this.position, move) });
    this.positions.push(applyMove(this.position, move));
    return true;
  }

  timeOut(color) { this.#end('timeout', color); }
  resign(color) { this.#end('resign', color); }
  agreeDraw() { this.#end('agreed', null); }
  #end(reason, color) { if (!this.status.over) this.ending = { reason, color }; }

  undo() {
    if (!this.moves.length || this.ending) return false;
    this.moves.pop();
    this.positions.pop();
    return true;
  }
}
