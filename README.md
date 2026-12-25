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
- Partijreview na elke partij: een coach loopt door de zetten en zegt wat een boekzet, beste zet, briljante zet, gemiste kans, fout of blunder is
- Tijdens het spelen terugbladeren met grote pijlen, zonder de partij te veranderen
- Afgelopen partijen terugkijken, met resultaten per niveau
- Opgeven, remise voorstellen, een zet klaarzetten terwijl de bot denkt, en pijlen tekenen met de rechtermuisknop
- Chess960 en drie keer schaak
- Online tegen een vriend via een link, als je een eigen Firebase-project koppelt (zie hieronder)
- Vrienden: toevoegen op gebruikersnaam, zien wie online is, uitdagen, meekijken en een ranglijst
- Groepen met een eigen rating, onderlinge uitslagen en de partijen om terug te kijken
- Een willekeurige tegenstander zoeken, vaste berichtjes sturen en een toernooi met 3 tot 8 spelers
- Oefenen: puzzelrace, je eigen fouten, 18 openingen en 10 eindspelen
- Lessen voor beginners en een weekoverzicht
- Een coach die in een partij tegen de bot waarschuwt voor een grote fout
- Op een gsm te installeren als app, die ook zonder internet werkt en trilt bij een zet
- Eigen rating met grafiek, en 18 medailles
- Vier borden, drie vormen en vier kleuren stukken, en winst-animaties die je met medailles verdient
- Partijen inlezen en meenemen als PGN, bijvoorbeeld van chess.com
- Elke dag een dagpuzzel, met een teller voor dagen op rij
- 101 puzzels, van level 0 tot 100 steeds moeilijker, met hints en bewaarde voortgang
- Schaakklok: start na de eerste zet van wit, staat stil in het menu, en wie geen tijd meer heeft verliest
- Zetten door te slepen, te klikken of met het toetsenbord
- Alle regels: rokade, en passant, promotie, schaak, mat en pat
- Automatisch remise bij driemaal dezelfde stelling, vijftig zetten zonder slag of pionzet, of te weinig materiaal
- Bij schaakmat valt de koning om, juicht de winnaar en vallen er kleine schaakstukken
- Zettenlijst, geslagen stukken, terugnemen (alleen in vrij spel) en bord draaien
- Het geluid van een stuk op een houten tafel bij elke zet, dat je kunt uitzetten
- De partij blijft bewaard als je de pagina herlaadt

## Inloggen en online spelen aanzetten

1. Maak een project op https://console.firebase.google.com, met een Realtime Database. Zet bij Authentication drie manieren van aanmelden aan: anoniem, Google en e-mail met wachtwoord. Die laatste is ook nodig voor een account met alleen een gebruikersnaam.
2. Plak de inhoud van `database.rules.json` bij de regels van de database.
3. Zet de gegevens van je web-app in `src/firebase-config.js`.
4. Voeg het adres van je website toe bij Authentication > Settings > Authorized domains. Zonder dat werkt inloggen met Google niet.

De regels zorgen dat iedereen alleen bij de eigen voortgang kan, dat alleen de twee spelers in hun partij kunnen zetten, en dat een gespeelde zet vaststaat.

## Opbouw

| Bestand | Rol |
| --- | --- |
| `src/engine.js` | De schaakregels, zonder scherm |
| `src/game.js` | Eén partij: zetten, terugnemen, status |
| `src/bot.js` | De bot: vooruitrekenen en stellingen waarderen |
| `src/bot-worker.js` | Laat de bot naast de pagina rekenen |
| `src/thinker.js` | Stelt vragen aan de bot en breekt ze af |
| `src/review.js` | Beoordeelt zetten bij het nakijken |
| `src/coach.js` | Vertelt bij het nakijken waarom een zet goed of slecht is |
| `src/history.js` | Bewaart partijen en telt resultaten |
| `src/lessons.js` | De lessen voor beginners |
| `src/week.js` | Rekent het weekoverzicht uit |
| `src/install.js`, `sw.js` | Het spel als app, ook zonder internet |
| `src/friends.js`, `src/friends-view.js` | Vrienden en uitdagingen, en het scherm daarvoor |
| `src/group.js`, `src/groups.js` | Rating en uitslagen in een groep, en de groepen zelf |
| `src/cup.js` | Rondes en stand van een toernooi |
| `src/games-view.js` | De lijst met partijen en de statistieken |
| `src/arrows.js` | Pijlen en cirkels op het bord |
| `src/account.js` | Opslag in de browser en bij je account |
| `src/firebase.js`, `src/login.js` | Verbinding met Firebase en inloggen |
| `src/variants.js` | Beginstellingen voor Chess960 en drie keer schaak |
| `src/mistakes.js` | Maakt puzzels van je eigen fouten |
| `src/openings.js`, `src/opening-names.js` | Openingen om te oefenen, en hun namen (Lichess, CC0) |
| `src/endgames.js`, `src/race-puzzles.js` | Eindspelen en racepuzzels |
| `src/practice-view.js`, `src/profile-view.js` | De schermen Oefenen en Profiel |
| `src/rating.js`, `src/medals.js` | Rating en medailles, berekend uit je partijen |
| `src/pgn.js` | PGN lezen en schrijven |
| `src/look.js` | Kiezen van bord en stukken |
| `src/online.js`, `src/room.js` | Online partijen via Firebase |
| `src/firebase-config.js`, `database.rules.json` | Koppeling met je Firebase-project, en wie wat mag |
| `src/mate-show.js` | De animatie bij schaakmat |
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
