// Medailles volgen uit wat je al gedaan hebt, dus er hoeft niets extra's bewaard te worden.
import { resultFor } from './history.js';
import { LESSONS } from './lessons.js';
import { longestStreak } from './progress.js';

const wins = ({ games }) => games.filter((r) => r.bot && resultFor(r) === 'win');
const beat = (level) => (state) => wins(state).some((r) => r.bot.level >= level);
const level = (number) => ({ reached }) => reached > number;

export const MEDALS = [
  { name: 'Eerste winst', goal: 'Win een partij tegen de bot', test: beat(1) },
  { name: 'Klimmer', goal: 'Win van niveau 3 of hoger', test: beat(3) },
  { name: 'Halverwege', goal: 'Win van niveau 5 of hoger', test: beat(5) },
  { name: 'Botbreker', goal: 'Win van niveau 8 of hoger', test: beat(8) },
  { name: 'Meesterlijk', goal: 'Win van niveau 10', test: beat(10) },
  { name: 'Snel klaar', goal: 'Zet de bot mat in 20 zetten of minder', test: (s) => wins(s).some((r) => r.reason === 'checkmate' && r.moves.split(' ').length <= 40) },
  { name: 'Alle karakters', goal: 'Win van Sam, Vera, Bas en Rik', test: (s) => new Set(wins(s).map((r) => r.bot.character ?? 'sam')).size >= 4 },
  { name: 'Avonturier', goal: 'Win een partij Chess960 of drie keer schaak', test: (s) => wins(s).some((r) => r.variant) },
  { name: 'Vaste speler', goal: 'Speel 25 partijen', test: ({ games }) => games.filter((r) => !r.names || r.online).length >= 25 },
  { name: 'Puzzelaar', goal: 'Haal puzzellevel 10', test: level(10) },
  { name: 'Puzzelkenner', goal: 'Haal puzzellevel 50', test: level(50) },
  { name: 'Puzzelmeester', goal: 'Haal puzzellevel 100', test: level(100) },
  { name: 'Een week lang', goal: 'Los 7 dagen op rij de dagpuzzel op', test: ({ days }) => longestStreak(days) >= 7 },
  { name: 'Geslaagd', goal: 'Haal alle lessen voor beginners', test: ({ practice }) => practice.lessons.length >= LESSONS.length },
  { name: 'Racer', goal: 'Los 15 puzzels op in één race', test: ({ practice }) => practice.race >= 15 },
  { name: 'Geleerd van fouten', goal: 'Verbeter 10 van je eigen fouten', test: ({ mistakes }) => mistakes.items.filter((m) => m.done).length >= 10 },
  { name: 'Openingskenner', goal: 'Leer 5 openingen uit je hoofd', test: ({ practice }) => practice.openings.length >= 5 },
  { name: 'Afmaker', goal: 'Haal 5 eindspelen', test: ({ practice }) => practice.endgames.length >= 5 },
];

export const earnedMedals = (state) => MEDALS.filter((medal) => medal.test(state)).map((medal) => medal.name);
