// Lessen voor beginners. Elke opdracht is één zet; welke zetten goed zijn, zegt engine.js.
import { applyMove, gameStatus, inCheck, legalMoves, moveId, parseFen, squareName } from './engine.js';

const step = (fen, text, task, extra = {}) => ({ fen: `${fen} 0 1`, text, task, ...extra });

export const LESSONS = [
  { id: 'pion', name: 'De pion', piece: 'P', steps: [
    step('4k3/8/8/8/8/8/4P3/4K3 w - -', 'Een pion loopt één veld recht vooruit. Zet de pion op e3.', 'square', { target: 'e3' }),
    step('4k3/8/8/8/8/8/4P3/4K3 w - -', 'Vanaf zijn beginveld mag hij ook twee velden. Zet de pion op e4.', 'square', { target: 'e4' }),
    step('4k3/8/8/3p4/4P3/8/8/4K3 w - -', 'Slaan doet een pion schuin vooruit. Sla de zwarte pion.', 'capture'),
  ] },
  { id: 'toren', name: 'De toren', piece: 'R', steps: [
    step('4k3/8/8/8/8/8/8/R3K3 w - -', 'Een toren gaat recht, zo ver als hij wil. Zet hem op a7.', 'square', { target: 'a7' }),
    step('4k3/8/8/R5p1/8/8/8/4K3 w - -', 'Hij slaat ook recht. Sla de pion.', 'capture'),
  ] },
  { id: 'loper', name: 'De loper', piece: 'B', steps: [
    step('4k3/p7/8/8/8/8/8/2B1K3 w - -', 'Een loper gaat schuin en blijft altijd op dezelfde kleur. Zet hem op h6.', 'square', { target: 'h6' }),
    step('4k3/1p5p/8/8/8/8/6B1/4K3 w - -', 'Sla de pion aan de andere kant van het bord.', 'capture'),
  ] },
  { id: 'paard', name: 'Het paard', piece: 'N', steps: [
    step('4k3/p7/8/8/8/8/8/1N2K3 w - -', 'Een paard gaat twee velden recht en één opzij, als een L. Zet het op c3.', 'square', { target: 'c3' }),
    step('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', 'Alleen het paard springt over andere stukken heen. Zet het paard van g1 op f3.', 'square', { target: 'f3', piece: 'N' }),
    step('4k3/p7/5p2/8/4N3/8/8/4K3 w - -', 'Sla de pion met je paard.', 'capture'),
  ] },
  { id: 'dame', name: 'De dame', piece: 'Q', steps: [
    step('4k3/8/8/8/8/8/8/3QK3 w - -', 'De dame gaat recht én schuin. Ze is je sterkste stuk. Zet haar op h5.', 'square', { target: 'h5' }),
    step('4k3/8/8/8/1p5Q/8/8/4K3 w - -', 'Sla de pion met je dame.', 'capture'),
  ] },
  { id: 'koning', name: 'De koning', piece: 'K', steps: [
    step('4k3/p7/8/8/8/8/8/4K3 w - -', 'De koning gaat één veld, in elke richting. Zet hem op e2.', 'square', { target: 'e2' }),
    step('3rk3/8/8/8/8/8/8/4K3 w - -', 'Hij mag nooit naar een veld waar hij geslagen kan worden. De toren bewaakt de hele d-lijn. Zoek een veilig veld.', 'any'),
    step('4k3/p7/8/8/8/8/3p4/4K3 w - -', 'Een stuk zonder bescherming mag hij slaan. Sla de pion.', 'capture'),
  ] },
  { id: 'schaak', name: 'Schaak geven', piece: 'R', steps: [
    step('4k3/8/8/8/8/8/8/R3K3 w - -', 'Schaak is een aanval op de koning. Geef schaak met je toren.', 'check'),
    step('4k3/p7/8/8/4N3/8/8/4K3 w - -', 'Geef nu schaak met je paard.', 'check'),
  ] },
  { id: 'uit-schaak', name: 'Uit schaak gaan', piece: 'K', steps: [
    step('4r1k1/8/8/8/8/8/8/4K3 w - -', 'Je staat schaak. Manier 1: loop weg met je koning.', 'any'),
    step('4r1k1/8/8/8/8/8/3P1P2/3QKB2 w - -', 'Manier 2: zet een stuk tussen de toren en je koning.', 'any'),
    step('4r1k1/7p/8/8/B7/8/8/4K3 w - -', 'Manier 3: sla het stuk dat schaak geeft.', 'capture'),
  ] },
  { id: 'mat', name: 'Schaakmat', piece: 'Q', steps: [
    step('4k3/R7/8/8/8/8/8/1R2K3 w - -', 'Schaakmat is schaak waar de koning niet meer uit kan. Zet mat met je twee torens.', 'mate'),
    step('6k1/5ppp/8/8/8/8/8/R3K3 w - -', 'De koning zit vast achter zijn eigen pionnen. Zet mat.', 'mate'),
    step('7k/8/5K2/8/8/8/8/6Q1 w - -', 'Zet mat met je dame. Je koning helpt mee.', 'mate'),
  ] },
  { id: 'pat', name: 'Pas op voor pat', piece: 'K', steps: [
    step('7k/8/6K1/8/8/8/8/5Q2 w - -', 'Kan je tegenstander niets meer, maar staat hij niet schaak? Dat is pat: remise. Zet hier mat, geen pat.', 'mate'),
  ] },
  { id: 'rokade', name: 'De rokade', piece: 'K', steps: [
    step('4k3/8/8/8/8/8/5PPP/4K2R w K -', 'Bij de rokade zetten je koning en toren samen één zet. Zet je koning twee velden naar rechts, op g1.', 'castle'),
    step('4k3/8/8/8/8/8/PPP5/R3K3 w Q -', 'Het kan ook naar de andere kant. Zet je koning op c1.', 'castle'),
  ] },
  { id: 'bijzonder', name: 'Bijzondere pionzetten', piece: 'P', steps: [
    step('8/P3k2p/8/8/8/8/8/4K3 w - -', 'Haalt een pion de overkant, dan wordt hij een ander stuk. Promoveer je pion.', 'promotion'),
    step('4k3/8/8/3pP3/8/8/8/4K3 w - d6', 'Zwart zette net twee velden, tot naast jouw pion. Dan mag je hem schuin achterlangs slaan: en passant. Zet je pion op d6.', 'square', { target: 'd6' }),
  ] },
];

// Alle zetten die bij een opdracht goed zijn.
export function goodMoves({ fen, task, target, piece }) {
  const position = parseFen(fen);
  const tests = {
    any: () => true,
    square: (move) => squareName(move.to) === target,
    capture: (move) => !move.castle && Boolean(position.board[move.to] || move.enPassant),
    castle: (move) => Boolean(move.castle),
    promotion: (move) => Boolean(move.promotion),
    check: (move) => inCheck(applyMove(position, move)),
    mate: (move) => gameStatus([applyMove(position, move)]).reason === 'checkmate',
  };
  return legalMoves(position)
    .filter((move) => tests[task](move) && (!piece || position.board[move.from] === piece))
    .map(moveId);
}
