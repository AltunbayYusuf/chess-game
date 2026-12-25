// Je profiel als HTML: rating met grafiek en medailles.
import { MEDALS } from './medals.js';

const WIDTH = 640;
const HEIGHT = 200;
const PAD = { top: 16, right: 52, bottom: 14, left: 44 };

// Ronde getallen voor de hulplijnen, hooguit vier.
function ticks(low, high) {
  const step = [25, 50, 100, 200, 500, 1000].find((size) => (high - low) / size <= 3.5) ?? 2000;
  const first = Math.ceil(low / step) * step;
  return Array.from({ length: Math.floor((high - first) / step) + 1 }, (_, i) => first + i * step);
}

// Plaats van elk punt in de grafiek; ui.js gebruikt dit ook om de muis te volgen.
export function chartPoints(history) {
  const values = history.map((h) => h.rating);
  const low = Math.min(...values) - 20;
  const high = Math.max(...values) + 20;
  const inner = WIDTH - PAD.left - PAD.right;
  const y = (rating) => PAD.top + (1 - (rating - low) / (high - low)) * (HEIGHT - PAD.top - PAD.bottom);
  return {
    points: history.map((h, i) => ({ ...h, x: PAD.left + (inner * i) / Math.max(1, history.length - 1), y: y(h.rating) })),
    lines: ticks(low, high).map((value) => ({ value, y: y(value) })),
  };
}

export function ratingHtml(history) {
  if (!history.length) return '<p>Speel een gewone partij tegen de bot, dan krijg je hier een rating.</p>';
  const last = history.at(-1);
  const best = Math.max(...history.map((h) => h.rating));
  const head = `<p class="rating"><strong>${last.rating}</strong><span>${last.change >= 0 ? '+' : '−'}${Math.abs(last.change)} na je laatste partij. Hoogste ooit: ${best}.</span></p>`;
  if (history.length < 2) return `${head}<p>Na je volgende partij zie je hier een grafiek.</p>`;
  const { points, lines } = chartPoints(history);
  const end = points.at(-1);
  return `${head}<div id="chart"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="Je rating per partij, van ${history[0].rating} naar ${last.rating}">
    ${lines.map(({ value, y }) => `<line class="grid" x1="${PAD.left}" x2="${WIDTH - PAD.right}" y1="${y}" y2="${y}"/><text x="${PAD.left - 8}" y="${y + 4}" text-anchor="end">${value}</text>`).join('')}
    <path d="M${points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}"/>
    <line id="chart-cross" y1="${PAD.top}" y2="${HEIGHT - PAD.bottom}" hidden/>
    <circle id="chart-dot" cx="${end.x}" cy="${end.y}" r="5"/>
    <text class="end" x="${end.x + 10}" y="${end.y + 5}">${last.rating}</text>
  </svg><div id="chart-tip" hidden></div></div>
  <p class="note">Je rating geldt alleen in dit spel en is niet te vergelijken met chess.com. Alleen gewone partijen tegen de bot tellen mee, als je geen zet terugneemt.</p>`;
}

export const medalsHtml = (earned) => MEDALS.map(({ name, goal }) => {
  const done = earned.includes(name);
  return `<li class="${done ? 'done' : ''}"><strong>${name}</strong><small>${goal}</small>${done ? '<em>Verdiend</em>' : ''}</li>`;
}).join('');

export function weekHtml({ played, win, draw, loss, change, solved, mistakes, fixed, piece, phase }) {
  if (!played && !solved) return '<p>Deze week heb je nog niet gespeeld. Speel een partij, dan zie je hier hoe het gaat.</p>';
  const lines = [];
  if (played) lines.push(`Je speelde <b>${played} ${played === 1 ? 'partij' : 'partijen'}</b>: ${win} gewonnen, ${draw} remise en ${loss} verloren.`);
  if (change) lines.push(`Je rating ging <b>${Math.abs(change)} punten ${change > 0 ? 'omhoog' : 'omlaag'}</b>.`);
  lines.push(solved === 7 ? 'Je loste <b>elke dag</b> de dagpuzzel op.' : `Je loste <b>${solved} van de 7</b> dagpuzzels op.`);
  if (mistakes) lines.push(`De bot vond <b>${mistakes} ${mistakes === 1 ? 'fout' : 'fouten'}</b> in je partijen. Je verbeterde er ${fixed}.`);
  if (piece || phase) lines.push(`Je maakt de meeste fouten ${[phase, piece && `met ${piece}`].filter(Boolean).join(' en ')}.`);
  else if (played && !mistakes) lines.push('Open Oefenen, dan zoekt de bot de fouten in je partijen.');
  return `<ul>${lines.map((line) => `<li>${line}</li>`).join('')}</ul>`;
}
