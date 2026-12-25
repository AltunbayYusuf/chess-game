// Het scherm Samen spelen: vrienden, ranglijst en toernooi, als HTML. Namen komen van anderen.
import { escapeHtml, timeText } from './games-view.js';

const button = (act, id, text, kind = '') => `<button type="button" data-act="${act}" data-id="${escapeHtml(id)}"${kind && ` class="${kind}"`}>${text}</button>`;

export function friendsHtml({ friends, asks, challenges }) {
  const invites = challenges.map((c) => {
    const name = escapeHtml(friends.find((f) => f.id === c.id)?.name ?? 'Een vriend');
    return `<li class="new"><strong>${name}</strong><span>daagt je uit: ${timeText(c.minutes, c.increment)}</span>${button('accept', c.id, 'Speel', 'gold')}${button('decline', c.id, 'Nu niet', 'no')}</li>`;
  });
  const requests = asks.map((a) => `<li class="new"><strong>${escapeHtml(a.name)}</strong><span>wil vrienden worden</span>${button('befriend', a.id, 'Ja, leuk', 'gold')}${button('refuse', a.id, 'Nee', 'no')}</li>`);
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

export function groupsHtml({ groups, invites }) {
  return [
    ...invites.map((g) => `<li class="new"><strong>${escapeHtml(g.name)}</strong><span>nodigt je uit</span>${button('join', g.code, 'Doe mee', 'gold')}${button('refuse', g.code, 'Nee', 'no')}</li>`),
    ...groups.map((g) => {
      const count = Object.keys(g.members).length;
      return `<li><strong>${escapeHtml(g.name)}</strong><span>${count === 1 ? 'alleen jij' : `${count} leden`}</span>${button('open', g.code, 'Bekijk', 'gold')}</li>`;
    }),
  ].join('');
}

const REASONS = { checkmate: 'schaakmat', resign: 'opgegeven', timeout: 'tijd op', threeChecks: 'drie keer schaak' };
const day = new Intl.DateTimeFormat('nl', { day: 'numeric', month: 'short' });

// table komt uit group.js; results zijn de partijen, oudste eerst; online zijn je vrienden die er nu zijn.
export function groupHtml({ members, uid, table: { rows, duels }, results, playing, online }) {
  const name = (id) => escapeHtml(members[id] ?? 'Oud-lid');
  const ranking = rows.map((r, i) => `<li${r.id === uid ? ' class="you"' : ''}><b>${r.played ? i + 1 : ''}</b>
    <span class="who"><strong>${name(r.id)}</strong><small>${r.played ? `${r.win} gewonnen, ${r.draw} remise, ${r.loss} verloren` : 'Nog niet gespeeld'}</small></span>
    <span>${r.played ? r.rating : ''}</span>${online.includes(r.id) ? button('challenge', r.id, 'Daag uit', 'gold') : ''}</li>`).join('');
  const busy = playing.map((p) => `<li><strong>${name(p.w)} tegen ${name(p.b)}</strong><span>nu bezig</span>${p.w === uid || p.b === uid ? '' : button('watch', p.room, 'Kijk mee', 'gold')}</li>`).join('');
  if (!results.length) {
    return `<h2>Ranglijst</h2><div class="ranking"><ol>${ranking}</ol></div>${busy && `<h2>Partijen</h2><ul class="rows">${busy}</ul>`}
      <p class="hint">Speel online tegen iemand uit de groep. Elke partij telt vanzelf mee.</p>`;
  }
  const cell = (a, b) => {
    if (a === b) return '<td class="self"></td>';
    const duel = duels[a]?.[b];
    if (!duel) return '<td>-</td>';
    const score = (won) => `${won + Math.floor(duel.draw / 2) || (duel.draw % 2 ? '' : 0)}${duel.draw % 2 ? '½' : ''}`;
    return `<td class="${duel.win > duel.loss ? 'ahead' : duel.win < duel.loss ? 'behind' : ''}">${score(duel.win)}–${score(duel.loss)}</td>`;
  };
  const duelTable = `<div class="wide"><table><thead><tr><td></td>${rows.map((r) => `<th scope="col">${name(r.id)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((a) => `<tr><th scope="row">${name(a.id)}</th>${rows.map((b) => cell(a.id, b.id)).join('')}</tr>`).join('')}</tbody></table></div>`;
  const games = [...results].reverse().slice(0, 30).map((r) => {
    const [winner, loser] = r.winner === 'b' ? [r.b, r.w] : [r.w, r.b];
    const text = r.winner ? `${name(winner)} won van ${name(loser)}` : `${name(r.w)} en ${name(r.b)}: remise`;
    return `<li><strong>${text}</strong><span>${[REASONS[r.reason], day.format(r.at)].filter(Boolean).join(', ')}</span>${button('replay', r.room, 'Kijk terug')}</li>`;
  }).join('');
  return `<h2>Ranglijst</h2><div class="ranking"><ol>${ranking}</ol></div>
    <h2>Onderling</h2><p>Lees per rij: zoveel punten haalde deze speler tegen de speler boven de kolom.</p>${duelTable}
    <h2>Partijen</h2><ul class="rows">${busy}${games}</ul>`;
}

// Wie je nog kunt uitnodigen en, voor de maker van de groep, wie je kunt weghalen.
export function groupPeopleHtml({ members, uid, owner, friends, invited }) {
  const others = friends.filter((f) => f.mutual && !members[f.id]);
  const invite = others.map((f) => `<li><strong>${escapeHtml(f.name)}</strong><span></span>${invited.has(f.id) ? '<span>is uitgenodigd</span>' : button('invite', f.id, 'Nodig uit', 'gold')}</li>`);
  const remove = owner === uid ? Object.entries(members).filter(([id]) => id !== uid).map(([id, name]) => `<li><strong>${escapeHtml(name)}</strong><span>zit in de groep</span>${button('expel', id, 'Haal weg')}</li>`) : [];
  return [...invite, ...remove].join('');
}
