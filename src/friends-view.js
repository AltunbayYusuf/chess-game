// Het scherm Samen spelen: vrienden, ranglijst en toernooi, als HTML. Namen komen van anderen.
import { escapeHtml, timeText } from './games-view.js';

const button = (act, id, text, kind = '') => `<button type="button" data-act="${act}" data-id="${escapeHtml(id)}"${kind && ` class="${kind}"`}>${text}</button>`;

export function friendsHtml({ friends, asks, challenges }) {
  const invites = challenges.map((c) => {
    const name = escapeHtml(friends.find((f) => f.id === c.id)?.name ?? 'Een vriend');
    return `<li class="new"><strong>${name}</strong><span>daagt je uit: ${timeText(c.minutes, c.increment)}</span>${button('accept', c.id, 'Speel', 'gold')}${button('decline', c.id, 'Nu niet')}</li>`;
  });
  const requests = asks.map((a) => `<li class="new"><strong>${escapeHtml(a.name)}</strong><span>wil vrienden worden</span>${button('befriend', a.id, 'Ja, leuk', 'gold')}${button('refuse', a.id, 'Nee')}</li>`);
  const rank = (f) => (f.online ? 0 : f.mutual ? 1 : 2);
  const rows = [...friends].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)).map((f) => {
    const state = !f.mutual ? 'heeft nog niet geantwoord' : f.online ? (f.room ? 'speelt een partij' : 'is online') : 'is niet online';
    return `<li class="${f.online ? 'online' : ''}"><strong>${escapeHtml(f.name)}</strong><span>${state}</span>`
      + (f.online && f.room ? button('watch', f.room, 'Kijk mee', 'gold') : f.online ? button('challenge', f.id, 'Daag uit', 'gold') : '')
      + `${button('unfriend', f.id, 'Verwijder')}</li>`;
  });
  return [...invites, ...requests, ...rows].join('') || '<li class="empty">Je hebt nog geen vrienden. Vul hierboven de gebruikersnaam van een vriend in.</li>';
}

export function rankingHtml(rows, by) {
  const value = (row) => row[by] || 0;
  const sorted = [...rows].sort((a, b) => value(b) - value(a) || a.name.localeCompare(b.name));
  return `<ol>${sorted.map((row, i) => `<li${row.you ? ' class="you"' : ''}><b>${i && value(row) === value(sorted[i - 1]) ? '' : i + 1}</b><strong>${escapeHtml(row.name)}</strong><span>${value(row) || 'Nog geen'}</span></li>`).join('')}</ol>`;
}

const points = (value) => (value === 0.5 ? '½' : `${Math.floor(value)}${value % 1 ? '½' : ''}`);

// cup: { started, owner, players }, uid: jouw id, rounds en states uit cup.js.
export function cupHtml({ cup, uid, rounds, states, table }) {
  const names = cup.players;
  const count = Object.keys(names).length;
  if (!cup.started) {
    return `<h2>${count === 1 ? '1 speler' : `${count} spelers`}</h2><ul class="rows">${Object.values(names).map((name) => `<li><strong>${escapeHtml(name)}</strong></li>`).join('')}</ul>`;
  }
  const mark = (state, side) => (state.stage !== 'over' ? '' : state.winner === side ? '1' : state.winner ? '0' : '½');
  const row = (pair) => {
    const state = states[pair.key] ?? { stage: 'open' };
    const mine = pair.w === uid || pair.b === uid;
    const other = pair.w === uid ? pair.b : pair.w;
    let action = '';
    if (state.stage === 'over') action = '';
    else if (mine) action = button('play', pair.key, state.stage === 'playing' ? 'Verder spelen' : 'Speel', 'gold');
    else if (state.stage === 'playing') action = button('watch-cup', pair.key, 'Kijk mee');
    const text = { open: 'Nog te spelen', waiting: state.by === uid ? 'Jij wacht' : mine ? `${escapeHtml(names[other])} wacht op jou` : 'Bijna begonnen', playing: 'Bezig', over: `${mark(state, 'w')} – ${mark(state, 'b')}` }[state.stage];
    return `<li${mine ? ' class="you"' : ''}><strong>${escapeHtml(names[pair.w])} – ${escapeHtml(names[pair.b])}</strong><span>${text}</span>${action}</li>`;
  };
  const total = rounds.flat().length;
  const done = rounds.flat().filter((pair) => states[pair.key]?.stage === 'over').length;
  const best = table.filter((r) => r.points === table[0].points && r.wins === table[0].wins);
  const winner = done === total ? `<p class="winner">${best.length === 1 ? `${escapeHtml(best[0].name)} wint het toernooi!` : `Gedeelde winst voor ${best.map((r) => escapeHtml(r.name)).join(' en ')}!`}</p>` : '';
  return `${winner}<h2>Stand</h2><div class="ranking"><ol>${table.map((r, i) => `<li${r.id === uid ? ' class="you"' : ''}><b>${i + 1}</b><strong>${escapeHtml(r.name)}</strong><span>${points(r.points)} uit ${r.played}</span></li>`).join('')}</ol></div>
    ${rounds.map((games, i) => `<h2>Ronde ${i + 1}</h2><ul class="rows">${games.map(row).join('')}</ul>`).join('')}`;
}
