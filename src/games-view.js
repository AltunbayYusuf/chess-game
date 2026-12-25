// De lijst met gespeelde partijen en de statistieken, als HTML.
import { CHARACTERS, LEVELS } from './bot.js';
import { countResults, resultFor } from './history.js';
import { VARIANTS } from './variants.js';

const RESULTS = { win: 'Gewonnen', draw: 'Remise', loss: 'Verloren' };
const date = new Intl.DateTimeFormat('nl', { day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' });

// '3 min', '3 min + 2 s per zet' of 'vrij spel'.
export const timeText = (minutes, increment) => (minutes
  ? `${minutes} min${increment ? ` + ${increment} s per zet` : ''}` : 'vrij spel');

// Namen uit een ingelezen PGN komen van buiten, dus die mogen nooit als HTML gelezen worden.
export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

export const botName = (bot) => `${CHARACTERS[bot.character]?.name ?? 'Sam'}, niveau ${Number(bot.level)}`;

export function statsHtml(games) {
  const { total, levels, online } = countResults(games);
  const cells = ({ win, draw, loss }) => `<td>${win}</td><td>${draw}</td><td>${loss}</td>`;
  const played = Object.keys(LEVELS).filter((level) => levels[level]);
  const friends = online.win + online.draw + online.loss;
  if (!played.length && !friends) return '<p>Speel tegen de bot, dan zie je hier per niveau hoe vaak je wint.</p>';
  return `<table><thead><tr><th scope="col">Tegen de bot</th><th scope="col">Gewonnen</th><th scope="col">Remise</th><th scope="col">Verloren</th></tr></thead>
    <tbody>${played.map((level) => `<tr><th scope="row">Niveau ${level}</th>${cells(levels[level])}</tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">Totaal</th>${cells(total)}</tr>${friends ? `<tr><th scope="row">Online</th>${cells(online)}</tr>` : ''}</tfoot></table>`;
}

export function gamesHtml(games) {
  if (!games.length) return '<li class="empty">Nog geen afgelopen partijen. Zodra je er een uitspeelt, kun je hem hier terugkijken.</li>';
  return games.map((record, i) => {
    const result = resultFor(record);
    const title = result ? RESULTS[result] : { w: 'Wit wint', b: 'Zwart wint' }[record.winner] ?? (record.reason === 'open' ? 'Open' : 'Remise');
    let rival = record.bot ? `Bot ${botName(record.bot)}` : 'Met z’n tweeën';
    if (record.names) rival = `${escapeHtml(record.names.w)} tegen ${escapeHtml(record.names.b)}`;
    const variant = record.variant && VARIANTS[record.variant] ? `${VARIANTS[record.variant].name}, ` : '';
    const turns = Math.ceil(record.moves.split(' ').length / 2);
    return `<li><button type="button" data-index="${i}" class="${result ?? 'plain'}">
      <strong>${title}</strong><span>${rival}</span>
      <small>${variant}${timeText(Number(record.minutes), Number(record.increment))}, ${turns} ${turns === 1 ? 'zet' : 'zetten'}</small>
      <small>${date.format(record.at)}</small></button></li>`;
  }).join('');
}
