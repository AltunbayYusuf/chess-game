// Eindspelen om te oefenen tegen de sterkste bot. goal is 'win' of 'draw', side is jouw kleur.
export const ENDGAMES = [
  { id: 'dame', name: 'Mat met de dame', goal: 'win', side: 'w', tip: 'Drijf de koning naar de rand en breng je eigen koning erbij. Pas op voor pat.', fen: '4k3/8/8/8/8/8/8/3QK3 w - - 0 1' },
  { id: 'twee-torens', name: 'Mat met twee torens', goal: 'win', side: 'w', tip: 'Neem met de torens om de beurt een rij af, als een trap.', fen: '4k3/8/8/8/8/8/8/R3K2R w - - 0 1' },
  { id: 'toren', name: 'Mat met één toren', goal: 'win', side: 'w', tip: 'Sluit de koning op met je toren en ga er met je eigen koning recht tegenover staan.', fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1' },
  { id: 'pion', name: 'Pion naar de overkant', goal: 'win', side: 'w', tip: 'Loop met je koning vóór je pion uit.', fen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1' },
  { id: 'oppositie', name: 'Pion tegenhouden', goal: 'draw', side: 'b', tip: 'Blijf recht tegenover de witte koning staan, met één veld ertussen.', fen: '8/4k3/8/4K3/4P3/8/8/8 w - - 0 1' },
  { id: 'twee-lopers', name: 'Mat met twee lopers', goal: 'win', side: 'w', tip: 'Zet de lopers naast elkaar en drijf de koning naar een hoek.', fen: '4k3/8/8/8/8/8/8/2B1KB2 w - - 0 1' },
  { id: 'philidor', name: 'Toren: remise houden', goal: 'draw', side: 'b', tip: 'De Philidor-stelling: houd je toren op de zesde rij tot de pion daar komt. Geef dan schaak van achteren.', fen: '4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1' },
  { id: 'lucena', name: 'Toren: de brug bouwen', goal: 'win', side: 'w', tip: 'De Lucena-stelling: jaag de koning weg met schaak en zet je toren op de vierde rij.', fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1' },
  { id: 'dame-pion', name: 'Dame tegen een verre pion', goal: 'win', side: 'w', tip: 'Dwing met schaak de koning vóór zijn pion. Elke keer wint dat een zet voor jouw koning.', fen: '8/1K6/8/8/8/8/3pk3/7Q w - - 0 1' },
  { id: 'loper-paard', name: 'Mat met loper en paard', goal: 'win', side: 'w', tip: 'Heel moeilijk. Mat kan alleen in een hoek met de kleur van je loper.', fen: '4k3/8/8/8/8/8/8/4KBN1 w - - 0 1' },
];
