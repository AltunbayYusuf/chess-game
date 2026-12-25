// Het scherm 'Oefenen', als HTML.
import { ENDGAMES } from './endgames.js';
import { OPENINGS } from './openings.js';

const card = (data, done, name, text) => `<button type="button" ${data} class="${done ? 'done' : ''}">
  <strong>${name}</strong>${done ? '<em>Gehaald</em>' : ''}<small>${text}</small></button>`;

export const openingsHtml = ({ openings }) => ['w', 'b'].map((side) => `<h3>${side === 'w' ? 'Met wit' : 'Met zwart'}</h3>
  <div class="cards">${OPENINGS.map((o, i) => (o.side === side ? card(`data-opening="${i}"`, openings.includes(o.id), o.name, o.idea) : '')).join('')}</div>`).join('');

export const endgamesHtml = ({ endgames }) => `<div class="cards">${ENDGAMES.map((e, i) =>
  card(`data-endgame="${i}"`, endgames.includes(e.id), e.name, e.goal === 'win' ? 'Win met wit' : 'Houd remise met zwart')).join('')}</div>`;
