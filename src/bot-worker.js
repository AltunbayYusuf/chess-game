// Laat de bot nadenken naast de pagina, zodat het bord en de klok niet haperen.
import { chooseMove } from './bot.js';
import { Game } from './game.js';

self.onmessage = ({ data: { id, moves, level, time } }) => {
  self.postMessage({ id, move: chooseMove(new Game(moves).positions, level, { time }) });
};
