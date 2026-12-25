// De borden en kleuren van de stukken waaruit je kunt kiezen. De kleuren zelf staan in style.css.
import { loadLocal, saveLocal } from './account.js';
import { pieceSvg } from './pieces.js';

const KEY = 'chess-look';
export const BOARDS = { blue: 'Blauw', wood: 'Hout', green: 'Groen', night: 'Nacht' };
export const PIECES = { classic: 'Wit en marine', ivory: 'Ivoor en noten', gold: 'Goud en marine', contrast: 'Wit en zwart' };

export function loadLook() {
  const stored = loadLocal(KEY);
  return { board: BOARDS[stored?.board] ? stored.board : 'blue', pieces: PIECES[stored?.pieces] ? stored.pieces : 'classic' };
}

export function applyLook(look) {
  document.body.dataset.board = look.board;
  document.body.dataset.pieces = look.pieces;
}

export function saveLook(look) {
  saveLocal(KEY, look);
  applyLook(look);
}

// Elk voorbeeld is een echt stukje bord, met dezelfde kleuren als in het spel.
const option = (name, value, label, attributes, chosen) => `<label><input type="radio" name="${name}" value="${value}"${chosen ? ' checked' : ''}>
  <span class="sample" ${attributes}><i class="light">${pieceSvg('K')}</i><i class="dark">${pieceSvg('n')}</i></span><b>${label}</b></label>`;

export const boardsHtml = (look) => Object.entries(BOARDS)
  .map(([id, label]) => option('board', id, label, `data-board="${id}"`, id === look.board)).join('');
export const piecesHtml = (look) => Object.entries(PIECES)
  .map(([id, label]) => option('pieces', id, label, `data-pieces="${id}"`, id === look.pieces)).join('');
