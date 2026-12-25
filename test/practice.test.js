import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDGAMES } from '../src/endgames.js';
import { legalMoves, parseFen, toFen } from '../src/engine.js';
import { Game } from '../src/game.js';
import { MEDALS, earnedMedals } from '../src/medals.js';
import { mergeMistakes, mistakesFrom } from '../src/mistakes.js';
import { openingName } from '../src/opening-names.js';
import { OPENINGS } from '../src/openings.js';
import { readPgn, writePgn } from '../src/pgn.js';
import { longestStreak, mergePractice } from '../src/progress.js';
import { RACE_PUZZLES } from '../src/race-puzzles.js';
import { ratingHistory } from '../src/rating.js';

const won = (id, at, level = 3, extra = {}) => ({ id, at, moves: 'e2e4 e7e5', winner: 'w', reason: 'resign', bot: { color: 'b', level }, ...extra });

test('openingen: geldige zetten, en de naam wordt herkend', () => {
  for (const { id, line, side } of OPENINGS) {
    const game = new Game();
    for (const move of line.split(' ')) assert.ok(game.play(move), `${id}: ${move}`);
    assert.ok(openingName(game.positions.map(toFen)), id);
    assert.ok(['w', 'b'].includes(side));
  }
  assert.equal(new Set(OPENINGS.map((o) => o.id)).size, OPENINGS.length);
  assert.equal(openingName(new Game(['e2e4', 'c7c5']).positions.map(toFen)), 'Siciliaans');
  assert.equal(openingName(new Game().positions.map(toFen)), null);
});

test('racepuzzels: geldige zetten, van makkelijk naar moeilijk', () => {
  RACE_PUZZLES.forEach(([id, fen, line, rating], i) => {
    const game = new Game([], null, fen);
    for (const move of line.split(' ')) assert.ok(game.play(move), id);
    assert.ok(!i || rating >= RACE_PUZZLES[i - 1][3]);
  });
});

test('eindspelen zijn speelbaar', () => {
  for (const { id, fen } of ENDGAMES) {
    assert.ok(legalMoves(parseFen(fen)).length, id);
    assert.equal(new Game([], null, fen).status.over, false, id);
  }
});

test('rating stijgt na winst en telt alleen gewone partijen zonder terugnemen', () => {
  const games = [won('b', 2, 8), won('a', 1), won('c', 3, 3, { undone: true }), won('d', 4, 3, { variant: 'chess960' }), won('e', 5, 3, { bot: null })];
  const history = ratingHistory(games);
  assert.deepEqual(history.map((h) => h.id), ['a', 'b']);
  assert.ok(history[0].change > 0 && history[1].change > history[0].change);
  assert.equal(history[1].rating, 800 + history[0].change + history[1].change);
});

test('medailles volgen uit wat je gedaan hebt', () => {
  const empty = { games: [], days: [], reached: 0, practice: mergePractice(), mistakes: mergeMistakes() };
  assert.deepEqual(earnedMedals(empty), []);
  assert.deepEqual(earnedMedals({ ...empty, games: [won('a', 1, 5)] }), ['Eerste winst', 'Klimmer', 'Halverwege']);
  assert.equal(new Set(MEDALS.map((m) => m.name)).size, MEDALS.length);
  assert.equal(longestStreak(['2026-02-27', '2026-02-28', '2026-03-01', '2026-03-05']), 3);
});

test('een blunder uit je partij wordt een puzzel', () => {
  const game = new Game(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6', 'h5f7']);
  const verdicts = game.moves.map((_, i) => ({ label: i === 5 ? 'blunder' : 'good' }));
  const scores = game.positions.map(() => ({ score: 0, best: 'd8e7' }));
  const [item, ...rest] = mistakesFrom(won('a', 1, 3, { bot: { color: 'w', level: 3 } }), game, scores, verdicts);
  assert.equal(rest.length, 0);
  assert.equal(item.line, 'f1c4 d8e7');
  assert.equal(new Game(item.line.split(' '), null, item.fen).moves.length, 2);
  assert.equal(mergeMistakes({ items: [{ ...item, done: true }] }, { items: [item] }).items[0].done, true);
  assert.equal(mistakesFrom(won('a', 1), game, scores, verdicts).length, 0); // fout van de bot
});

const PGN = `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2025.03.01"]
[White "Anna"]
[Black "Bram"]
[Result "0-1"]
[TimeControl "180+2"]

1. e4 {[%clk 0:03:01]} 1... e5 {[%clk 0:02:59]} 2. Nf3! Nc6 (2... d6 3. d4 (3. Bc4)) 3. Bb5 $1 a6 4. Bxc6 dxc6 5. O-O Bg4 0-1

[Event "Kapot"]

1. e4 e4 1-0

[Event "Los"]
[White "Cas"]
[Black "anna"]

1. e4 d5 2. exd5 c6 3. dxc6 Nf6 4. cxb7 Nbd7 5. bxa8=Q *
`;

test('PGN van chess.com inlezen, met opmerkingen en varianten', () => {
  const { records, failed } = readPgn(PGN, 'Anna');
  assert.equal(failed, 1);
  assert.deepEqual(records.map((r) => [r.you, r.winner, r.reason]), [['w', 'b', 'imported'], ['b', null, 'open']]);
  assert.deepEqual([records[0].minutes, records[0].increment, records[0].moves.split(' ').length], [3, 2, 10]);
  assert.ok(records[1].moves.endsWith('b7a8q'));
  assert.equal(readPgn(PGN).records[0].id, records[0].id);
});

test('PGN schrijven en weer inlezen geeft dezelfde partij', () => {
  const fen = 'bqnb1rkr/pp3ppp/3ppn2/2p5/5P2/P2P4/NPP1P1PP/BQ1BNRKR w KQkq - 2 9';
  for (const record of [won('a', 1e12), won('b', 1e12, 3, { fen, variant: 'chess960', moves: 'f4f5 e6f5 f1f5' })]) {
    const [back] = readPgn(writePgn(record, { w: 'Jij', b: 'Bot "x"' })).records;
    assert.equal(back.moves, record.moves);
    assert.equal(back.winner, 'w');
    assert.equal(back.fen, record.fen);
  }
});
