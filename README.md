# Schaakspel

Een schaakspel in de browser, stap voor stap uitgebreid. Geen pakketten, geen buildstap.

## Starten

Je hebt [Node.js](https://nodejs.org) 20 of nieuwer nodig.

```
npm start
```

Open daarna http://localhost:3000. De tests draai je met `npm test`.

## Wat het nu kan

- Tegen een bot met tien niveaus en vier karakters, of met twee spelers op één scherm
- Menu met 1, 3, 5, 10 of 15 minuten per persoon, of vrij spel zonder klok, met 0 tot 10 seconden extra per zet
- Partij nakijken: per zet een oordeel, een betere zet en je nauwkeurigheid
- Afgelopen partijen terugkijken, met resultaten per niveau
- Opgeven, remise voorstellen, een zet klaarzetten terwijl de bot denkt, en pijlen tekenen met de rechtermuisknop
- Chess960 en drie keer schaak
- Oefenen: puzzelrace, je eigen fouten, 18 openingen en 10 eindspelen
- Eigen rating met grafiek, en 17 medailles
- Vier borden en vier kleuren stukken
- Partijen inlezen en meenemen als PGN, bijvoorbeeld van chess.com
- Elke dag een dagpuzzel, met een teller voor dagen op rij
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
| `src/thinker.js` | Stelt vragen aan de bot en breekt ze af |
| `src/review.js` | Beoordeelt zetten bij het nakijken |
| `src/history.js` | Bewaart partijen en telt resultaten |
| `src/games-view.js` | De lijst met partijen en de statistieken |
| `src/arrows.js` | Pijlen en cirkels op het bord |
| `src/account.js` | Opslag in de browser en bij je Claude-account |
| `src/variants.js` | Beginstellingen voor Chess960 en drie keer schaak |
| `src/mistakes.js` | Maakt puzzels van je eigen fouten |
| `src/openings.js`, `src/opening-names.js` | Openingen om te oefenen, en hun namen (Lichess, CC0) |
| `src/endgames.js`, `src/race-puzzles.js` | Eindspelen en racepuzzels |
| `src/practice-view.js`, `src/profile-view.js` | De schermen Oefenen en Profiel |
| `src/rating.js`, `src/medals.js` | Rating en medailles, berekend uit je partijen |
| `src/pgn.js` | PGN lezen en schrijven |
| `src/look.js` | Kiezen van bord en stukken |
| `src/clock.js` | De schaakklok |
| `src/ui.js` | Menu, tekenen en klikken |
| `src/puzzles.js` | De puzzels, uit de open database van Lichess (CC0) |
| `src/daily-puzzles.js` | De dagpuzzels, uit dezelfde database |
| `src/progress.js` | Bewaart hoe ver je bent met de puzzels |
| `src/sky.js` | Schildert de rustige nachtlucht op de achtergrond |
| `src/pieces.js` | De tekeningen van de stukken |
| `src/sound.js` | Kiest en speelt het geluid |
| `sounds/` | Houtopnames van Kenney (CC0) |
| `test/` | Tests van de regels, de bot, de puzzels en het bewaren |
