# Schaakspel

Een schaakspel in de browser, stap voor stap uitgebreid. Geen pakketten, geen buildstap.

## Starten

Je hebt [Node.js](https://nodejs.org) 20 of nieuwer nodig.

```
npm start
```

Open daarna http://localhost:3000. De tests draai je met `npm test`.

## Wat het nu kan

- Tegen een bot met drie niveaus, of met twee spelers op één scherm
- Menu met 1, 3, 5, 10 of 15 minuten per persoon, of vrij spel zonder klok
- 101 puzzels, van level 0 tot 100 steeds moeilijker, met hints en bewaarde voortgang
- Schaakklok: start na de eerste zet van wit, staat stil in het menu, en wie geen tijd meer heeft verliest
- Zetten door te slepen, te klikken of met het toetsenbord
- Alle regels: rokade, en passant, promotie, schaak, mat en pat
- Automatisch remise bij driemaal dezelfde stelling, vijftig zetten zonder slag of pionzet, of te weinig materiaal
- Zettenlijst, geslagen stukken, terugnemen (alleen in vrij spel) en bord draaien
- Het geluid van een stuk op een houten tafel bij elke zet, dat je kunt uitzetten
- De partij blijft bewaard als je de pagina herlaadt

## Opbouw

| Bestand | Rol |
| --- | --- |
| `src/engine.js` | De schaakregels, zonder scherm |
| `src/game.js` | Eén partij: zetten, terugnemen, status |
| `src/bot.js` | De bot: vooruitrekenen en stellingen waarderen |
| `src/bot-worker.js` | Laat de bot naast de pagina rekenen |
| `src/clock.js` | De schaakklok |
| `src/ui.js` | Menu, tekenen en klikken |
| `src/puzzles.js` | De puzzels, uit de open database van Lichess (CC0) |
| `src/progress.js` | Bewaart hoe ver je bent met de puzzels |
| `src/sky.js` | Schildert de rustige nachtlucht op de achtergrond |
| `src/pieces.js` | De tekeningen van de stukken |
| `src/sound.js` | Kiest en speelt het geluid |
| `sounds/` | Houtopnames van Kenney (CC0) |
| `test/` | Tests van de regels en de geluidskeuze |
