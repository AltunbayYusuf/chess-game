// Het uiterlijk dat je kunt kiezen. De kleuren van borden en stukken staan in style.css.
import { loadLocal, saveLocal } from './account.js';
import { SHOWS } from './mate-show.js';
import { SHAPES, pieceSvg, useShapes } from './pieces.js';

const KEY = 'chess-look';
export const BOARDS = { blue: 'Blauw', wood: 'Hout', green: 'Groen', night: 'Nacht' };
export const PIECES = { classic: 'Wit en marine', ivory: 'Ivoor en noten', gold: 'Goud en marine', contrast: 'Wit en zwart' };

export function loadLook() {
  const stored = loadLocal(KEY);
  const pick = (list, name, standard) => (Object.hasOwn(list, stored?.[name] ?? '') ? stored[name] : standard);
  return {
    board: pick(BOARDS, 'board', 'blue'), pieces: pick(PIECES, 'pieces', 'classic'), shape: pick(SHAPES, 'shape', 'classic'),
    show: pick(SHOWS, 'show', 'pieces'), buzz: stored?.buzz !== false,
  };
}

export function applyLook(look) {
  document.body.dataset.board = look.board;
  document.body.dataset.pieces = look.pieces;
  useShapes(look.shape);
}

export function saveLook(look) {
  saveLocal(KEY, look);
  applyLook(look);
}

// Elk voorbeeld is een echt stukje bord, met dezelfde kleuren als in het spel.
const option = (name, value, label, attributes, chosen, shape) => `<label><input type="radio" name="${name}" value="${value}"${chosen ? ' checked' : ''}>
  <span class="sample" ${attributes}><i class="light">${pieceSvg('K', shape)}</i><i class="dark">${pieceSvg('n', shape)}</i></span><b>${label}</b></label>`;

export const boardsHtml = (look) => Object.entries(BOARDS)
  .map(([id, label]) => option('board', id, label, `data-board="${id}"`, id === look.board)).join('');
export const piecesHtml = (look) => Object.entries(PIECES)
  .map(([id, label]) => option('pieces', id, label, `data-pieces="${id}"`, id === look.pieces)).join('');
export const shapesHtml = (look) => Object.entries(SHAPES)
  .map(([id, label]) => option('shape', id, label, '', id === look.shape, id)).join('');

// Winst-animaties verdien je met medailles.
export const showsHtml = (look, medals) => Object.entries(SHOWS).map(([id, { name, medals: needed }]) => {
  const short = needed - medals;
  return `<label><input type="radio" name="show" value="${id}"${id === look.show ? ' checked' : ''}${short > 0 ? ' disabled' : ''}>
    <span>${name}${short > 0 ? ` <small>Nog ${short} ${short === 1 ? 'medaille' : 'medailles'}</small>` : ''}</span></label>`;
}).join('');
