# Schaakspel

Een schaakspel in de browser, stap voor stap uitgebreid. Geen pakketten, geen buildstap.

## Starten

Je hebt [Node.js](https://nodejs.org) 20 of nieuwer nodig.

```
npm start
```

Open daarna http://localhost:3000. De tests draai je met `npm test`.

## Wat het nu kan

- Twee spelers op één scherm
- Zetten door te slepen, te klikken of met het toetsenbord
- Alle regels: rokade, en passant, promotie, schaak, mat en pat
- Automatisch remise bij driemaal dezelfde stelling, vijftig zetten zonder slag of pionzet, of te weinig materiaal
- Zettenlijst, geslagen stukken, terugnemen en bord draaien
- Het geluid van een stuk op een houten tafel bij elke zet, dat je kunt uitzetten
- De partij blijft bewaard als je de pagina herlaadt

## Opbouw

| Bestand | Rol |
| --- | --- |
| `src/engine.js` | De schaakregels, zonder scherm |
| `src/game.js` | Eén partij: zetten, terugnemen, status |
| `src/ui.js` | Tekenen en klikken |
| `src/pieces.js` | De tekeningen van de stukken |
| `src/sound.js` | Kiest en speelt het geluid |
| `sounds/` | Houtopnames van Kenney (CC0) |
| `test/` | Tests van de regels en de geluidskeuze |
