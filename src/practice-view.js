// Het scherm 'Oefenen', als HTML.
import { ENDGAMES } from './endgames.js';
import { LESSONS } from './lessons.js';
import { OPENINGS } from './openings.js';
import { pieceSvg } from './pieces.js';

const card = (data, done, name, text) => `<button type="button" ${data} class="${done ? 'done' : ''}">
  <strong>${name}</strong>${done ? '<em>Gehaald</em>' : ''}<small>${text}</small></button>`;

export const lessonsHtml = ({ lessons }) => `<div class="cards lessons">${LESSONS.map((l, i) =>
  card(`data-lesson="${i}"`, lessons.includes(l.id), `${pieceSvg(l.piece)}${l.name}`, `${l.steps.length} ${l.steps.length === 1 ? 'opdracht' : 'opdrachten'}`)).join('')}</div>`;

export const openingsHtml = ({ openings }) => ['w', 'b'].map((side) => `<h3>${side === 'w' ? 'Met wit' : 'Met zwart'}</h3>
  <div class="cards">${OPENINGS.map((o, i) => (o.side === side ? card(`data-opening="${i}"`, openings.includes(o.id), o.name, o.idea) : '')).join('')}</div>`).join('');

export const endgamesHtml = ({ endgames }) => `<div class="cards">${ENDGAMES.map((e, i) =>
  card(`data-endgame="${i}"`, endgames.includes(e.id), e.name, e.goal === 'win' ? 'Win met wit' : 'Houd remise met zwart')).join('')}</div>`;
