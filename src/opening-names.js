// Namen van openingen per stelling, uit de vrije lijst van Lichess
// (CC0, https://github.com/lichess-org/chess-openings), met Nederlandse namen waar dat kan.
const NAMES = ["Amar-opening",
"Amar-opening: Paris-gambiet",
"Amar-opening: Paris-gambiet, Gent-gambiet",
"Amsterdam-aanval",
"Anderssen's-opening",
"Anderssen's-opening: Polish-gambiet",
"Barnes-opening",
"Barnes-opening: Fool's Mate",
"Barnes-opening: Gedult-gambiet",
"Barnes-opening: Hammerschlag",
"Clemenz-opening",
"Clemenz-opening: Spike Lee-gambiet",
"Creepy Crawly Formation: Klassieke verdediging",
"Formation: Hippopotamus-aanval",
"Formation: Shy-aanval",
"Global-opening",
"Grob-opening",
"Grob-opening: Alessi-gambiet",
"Grob-opening: Double Grob",
"Grob-opening: Double Grob, Coca-Cola-gambiet",
"Grob-opening: Grob-gambiet",
"Grob-opening: Grob-gambiet geweigerd",
"Grob-opening: Grob-gambiet, Basman-gambiet",
"Grob-opening: Grob-gambiet, Fritz-gambiet",
"Grob-opening: Grob-gambiet, Fritz-gambiet, Romford-tegengambiet",
"Grob-opening: Grob-gambiet, Keres-gambiet",
"Grob-opening: Grob-gambiet, Richter-Grob-gambiet",
"Grob-opening: Keene-verdediging",
"Grob-opening: Keene-verdediging, hoofdvariant",
"Grob-opening: London-verdediging",
"Grob-opening: Romford-tegengambiet",
"Grob-opening: Spike-aanval",
"Grob-opening: Spike, Hurst-aanval",
"Grob-opening: Zilbermints-gambiet",
"Grob-opening: Zilbermints-gambiet, Schiller-verdediging",
"Grob-opening: Zilbermints-gambiet, Zilbermints-Hartlaub-gambiet",
"Hongaars",
"Hongaars: Asten-gambiet",
"Hongaars: Burk-gambiet",
"Hongaars: Bücker-gambiet",
"Hongaars: Catalan Formation",
"Hongaars: Dutch-verdediging",
"Hongaars: Indian-verdediging",
"Hongaars: Myers-verdediging",
"Hongaars: Pachman-gambiet",
"Hongaars: Paris-gambiet",
"Hongaars: Reversed Alekhine",
"Hongaars: Reversed Brooklyn-verdediging, Brooklyn Benko-gambiet",
"Hongaars: Reversed Modern-verdediging",
"Hongaars: Reversed Norwegian-verdediging",
"Hongaars: Sicilian Invitation",
"Hongaars: Slav Formation",
"Hongaars: Symmetrical-variant",
"Hongaars: Van Kuijk-gambiet",
"Hongaars: Winterberg-gambiet",
"Kádas-opening",
"Kádas-opening: Beginner's Trap",
"Kádas-opening: Koola-Koola-variant",
"Kádas-opening: Kádas-gambiet",
"Kádas-opening: Myers-variant",
"Kádas-opening: Schneider-gambiet",
"Kádas-opening: Steinbok-gambiet",
"Lasker Simul Special",
"Mieses-opening",
"Mieses-opening: Myers Spike-aanval",
"Mieses-opening: Reversed Rat",
"Mieses-opening: Venezolana-variant",
"Polish-opening",
"Polish-opening, with d5",
"Polish-opening: Baltic-verdediging",
"Polish-opening: Birmingham-gambiet",
"Polish-opening: Bugayev opmarsvariant",
"Polish-opening: Bugayev-aanval",
"Polish-opening: Czech-verdediging",
"Polish-opening: Dutch-verdediging",
"Polish-opening: German-verdediging",
"Polish-opening: Grigorian-variant",
"Polish-opening: Karniewski-variant",
"Polish-opening: King's Indian-variant",
"Polish-opening: King's Indian-variant, Schiffler-aanval",
"Polish-opening: King's Indian-variant, Sokolsky-aanval",
"Polish-opening: Myers-variant",
"Polish-opening: Outflank-variant",
"Polish-opening: Outflank-variant, Schuehler-gambiet",
"Polish-opening: Queen's Indian-variant",
"Polish-opening: Queenside-verdediging",
"Polish-opening: Rooks Swap-variant",
"Polish-opening: Schiffler-Sokolsky-variant",
"Polish-opening: Schuehler-gambiet",
"Polish-opening: Symmetrical-variant",
"Polish-opening: Tartakower-gambiet",
"Polish-opening: Wolferts-gambiet",
"Saragossa-opening",
"Sodium-aanval",
"Sodium-aanval: Celadon-variant",
"Sodium-aanval: Chenoboskion-variant",
"Sodium-aanval: Durkin-gambiet",
"Valencia-opening",
"Van Geet-opening",
"Van Geet-opening: Battambang-variant",
"Van Geet-opening: Billockus-Johansen-gambiet",
"Van Geet-opening: Damhaug-gambiet",
"Van Geet-opening: Dougherty-gambiet",
"Van Geet-opening: Dunst-Perrenet-gambiet",
"Van Geet-opening: Düsseldorf-gambiet",
"Van Geet-opening: Gladbacher-gambiet",
"Van Geet-opening: Hector-gambiet",
"Van Geet-opening: Hergert-gambiet",
"Van Geet-opening: Hulsemann-gambiet",
"Van Geet-opening: Jendrossek-gambiet",
"Van Geet-opening: Kluever-gambiet",
"Van Geet-opening: Laroche-gambiet",
"Van Geet-opening: Liebig-gambiet",
"Van Geet-opening: Melleby-gambiet",
"Van Geet-opening: Myers-aanval",
"Van Geet-opening: Napoleon-aanval",
"Van Geet-opening: Novosibirsk-variant",
"Aangenomen koningsgambiet: Mason-Keres-gambiet",
"Van Geet-opening: Pfeiffer-gambiet",
"Van Geet-opening: Pfeiffer-gambiet, Sleipnir-tegengambiet",
"Van Geet-opening: Reversed Nimzowitsch",
"Van Geet-opening: Reversed Scandinavian",
"Van Geet-opening: Sicilian Two Knights",
"Van Geet-opening: Sleipnir-gambiet",
"Van Geet-opening: Twyble-aanval",
"Van Geet-opening: Tübingen-gambiet",
"Van Geet-opening: Venezolana-variant",
"Van Geet-opening: Warsteiner-gambiet",
"Van't Kruijs-opening",
"Van't Kruijs-opening: Bouncing Bishop-variant",
"Van't Kruijs-opening: Keoni-Hiva-gambiet, Akahi-variant",
"Van't Kruijs-opening: Keoni-Hiva-gambiet, Alua-variant",
"Van't Kruijs-opening: Keoni-Hiva-gambiet, Ekolu-variant",
"Ware-opening",
"Ware-opening: Cologne-gambiet",
"Ware-opening: Crab-variant",
"Ware-opening: Meadow Hay Trap",
"Ware-opening: Symmetric-variant",
"Ware-opening: Ware-gambiet",
"Ware-opening: Wing-gambiet",
"Nimzo-Larsen-aanval",
"Nimzo-Larsen-aanval: klassieke variant",
"Nimzo-Larsen-aanval: Dutch-variant",
"Nimzo-Larsen-aanval: English-variant",
"Nimzo-Larsen-aanval: Graz-aanval",
"Nimzo-Larsen-aanval: Indian-variant",
"Nimzo-Larsen-aanval: Modern-variant",
"Nimzo-Larsen-aanval: Pachman-gambiet",
"Nimzo-Larsen-aanval: Polish-variant",
"Nimzo-Larsen-aanval: Ringelbach-gambiet",
"Nimzo-Larsen-aanval: Spike-variant",
"Nimzo-Larsen-aanval: Symmetrical-variant",
"Bird-opening",
"Bird-opening: Batavo-Polish-aanval",
"Bird-opening: Double Duck Formation",
"Bird-opening: From's-gambiet",
"Bird-opening: From's-gambiet, Bahr-gambiet",
"Bird-opening: From's-gambiet, Langheld-gambiet",
"Bird-opening: From's-gambiet, Lasker-variant",
"Bird-opening: From's-gambiet, Lipke-variant",
"Bird-opening: Hobbs-gambiet",
"Bird-opening: Hobbs-Zilbermints-gambiet",
"Bird-opening: Horsefly-verdediging",
"Bird-opening: Lasker-gambiet",
"Bird-opening: Mujannah",
"Bird-opening: Myers-verdediging",
"Bird-opening: Platz-gambiet",
"Bird-opening: Schlechter-gambiet",
"Bird-opening: Siegener-gambiet",
"Bird-opening: Swiss-gambiet",
"Bird-opening: Wagner-Zwitersch-gambiet",
"Bird-opening: Dutch-variant",
"Bird-opening: Dutch-variant, Dudweiler-gambiet",
"Bird-opening: Lasker-variant",
"Bird-opening: Sturm-gambiet",
"Bird-opening: Thomas-gambiet",
"Bird-opening: Williams-gambiet",
"Bird-opening: Williams-Zilbermints-gambiet",
"Colle-systeem: Rhamphorhynchus-variant",
"Modern-verdediging: Semi-Averbakh-variant, Polish-variant",
"Modern-verdediging: Semi-Averbakh-variant, Pterodactyl-variant",
"Modern-verdediging: Semi-Averbakh-variant, Pterodactyl-variant aangenomen",
"Zukertort-verdediging: Kingside-variant",
"Zukertort-verdediging: Sicilian Knight-variant",
"Zukertort-opening",
"Zukertort-opening: Arctic-verdediging",
"Zukertort-opening: Arctic-verdediging, Drunken Knight-variant",
"Zukertort-opening: Basman-verdediging",
"Zukertort-opening: Black Mustang-verdediging",
"Zukertort-opening: Drunken Cavalry-variant",
"Zukertort-opening: Dutch-variant",
"Zukertort-opening: Herrstrom-gambiet",
"Zukertort-opening: Kingside Fianchetto",
"Zukertort-opening: Lisitsyn-gambiet",
"Zukertort-opening: Lisitsyn-gambiet Deferred",
"Zukertort-opening: Pirc Invitation",
"Zukertort-opening: Polish-verdediging",
"Zukertort-opening: Queen's-gambiet Invitation",
"Zukertort-opening: Queenside Fianchetto-variant",
"Zukertort-opening: Ross-gambiet",
"Zukertort-opening: Shabalov-gambiet",
"Zukertort-opening: Sicilian Invitation",
"Zukertort-opening: Slav Invitation",
"Zukertort-opening: Speelsmet-gambiet",
"Zukertort-opening: St. George-verdediging",
"Zukertort-opening: The Walrus",
"Zukertort-opening: Vos-gambiet",
"Zukertort-opening: Wade-verdediging",
"Zukertort-opening: Ware-verdediging",
"Koningsindische aanval",
"Koningsindische aanval: Smyslov-variant",
"Koningsindische aanval: Spassky-variant",
"Koningsindische aanval: Symmetrical-verdediging",
"Koningsindische aanval: Wahls-verdediging",
"Polish-opening: Zukertort-systeem",
"Zukertort-opening: Double Fianchetto-aanval",
"Zukertort-opening: Lemberger-gambiet",
"Zukertort-opening: Myers Polish-aanval",
"Zukertort-opening: Nimzo-Larsen-variant",
"Zukertort-opening: Quiet-systeem",
"Nimzo-Larsen-aanval: Norfolk-gambiet",
"Zukertort-opening: Ampel-variant",
"Zukertort-opening: Old Indian-aanval",
"Zukertort-opening: Pachman-gambiet",
"Zukertort-opening: Regina-Nu-gambiet",
"Zukertort-opening: Reversed Mexican-verdediging",
"Zukertort-opening: Santasiere's Folly",
"Zukertort-opening: Tennison-gambiet",
"Zukertort-opening: Tennison-gambiet, Brigg's Trap",
"Zukertort-opening: The Potato",
"Hongaars: Wiedenhagen-Beta-gambiet",
"King's Indian-aanval, with Bf5",
"King's Indian-aanval, with e6",
"Koningsindische aanval: Double Fianchetto",
"Koningsindische aanval: Keres-variant",
"Koningsindische aanval: Omega-Delta-gambiet",
"Koningsindische aanval: Pachman-systeem",
"Koningsindische aanval: Sicilian-variant",
"Koningsindische aanval: Yugoslav-variant",
"Koningsindische aanval: French-variant",
"Zukertort-opening: Reversed Grünfeld",
"Réti-opening",
"Réti-opening: opmarsvariant",
"Réti-opening: opmarsvariant, Michel-gambiet",
"Réti-opening: opmarsvariant, Navara-gambiet",
"Réti-opening: Penguin-variant",
"Réti-opening: Reversed Blumenfeld-gambiet",
"Réti-opening: Réti aangenomen",
"Réti-opening: Réti-gambiet, Keres-variant",
"Réti-opening: Zilbermints-gambiet",
"Engels",
"Engels: Achilles-Omega-gambiet",
"Engels: Adorjan-verdediging",
"Engels: Anglo-Dutch-verdediging",
"Engels: Anglo-Dutch-verdediging, Hickmann-gambiet",
"Engels: Anglo-Dutch-variant, Chabanon-gambiet",
"Engels: Anglo-Dutch-variant, Ferenc-gambiet",
"Engels: Anglo-Lithuanian-variant",
"Engels: Anglo-Scandinavian-verdediging",
"Engels: Anglo-Scandinavian-verdediging, Löhn-gambiet",
"Engels: Anglo-Scandinavian-verdediging, Malvinas-variant",
"Engels: Anglo-Scandinavian-verdediging, Schulz-gambiet",
"Engels: Great Snake-variant",
"Engels: Jaenisch-gambiet",
"Engels: Myers-verdediging",
"Engels: Myers-gambiet",
"Engels: Porcupine-variant",
"Engels: Wade-gambiet",
"Engels: Zilbermints-gambiet",
"Engels: Caro-Kann Defensive-systeem",
"Réti-opening: Anglo-Slav-variant, Gurevich-systeem",
"Réti-opening: Anglo-Slav-variant, with g3",
"Réti-opening: Anglo-Slav-variant",
"Réti-opening: Anglo-Slav-variant, Bled-variant",
"Réti-opening: Anglo-Slav-variant, Bogoljubow-variant",
"Réti-opening: Anglo-Slav-variant, Capablanca-variant",
"Réti-opening: Anglo-Slav-variant, London Defensive-systeem",
"Réti-opening: Anglo-Slav-variant, New York-systeem",
"Réti-opening: Anglo-Slav-variant, Torre-systeem",
"Réti-opening: Anglo-Slav-variant, with dxc4",
"Engels: Agincourt-verdediging",
"Engels: Agincourt-verdediging, Bogoljubow-verdediging",
"Engels: Agincourt-verdediging, Catalan-verdediging",
"Engels: Agincourt-verdediging, Catalan-verdediging aangenomen",
"Engels: Agincourt-verdediging, Catalan-verdediging, Semi-Slav-verdediging",
"Engels: Agincourt-verdediging, Kurajica-verdediging",
"Engels: Agincourt-verdediging, Tarrasch-verdediging",
"Engels: Agincourt-verdediging, Wimpy-systeem",
"Engels: Neo-Catalan",
"Engels: Neo-Catalan geweigerd",
"Engels: Romanishin-gambiet",
"Engels: Agincourt-verdediging, Keres-verdediging",
"Engels: Agincourt-verdediging, Neo-Catalan geweigerd",
"Engels: Agincourt-verdediging, Neo-Catalan geweigerd, Early b3",
"Réti-opening: Anglo-Slav-variant, Bogoljubow-variant, Stonewall-variant",
"Engels: Anglo-Indian-verdediging",
"Engels: Anglo-Indian-verdediging, Anti-Anti-Grünfeld",
"Engels: Anglo-Indian-verdediging, Grünfeld Formation",
"Engels: Anglo-Indian-verdediging, King's Indian Formation",
"Engels: Anglo-Indian-verdediging, King's Indian Formation, Double Fianchetto",
"Engels: Anglo-Indian-verdediging, King's Knight-variant",
"Engels: Anglo-Indian-verdediging, Old Indian Formation",
"Engels: Anglo-Indian-verdediging, Queen's Indian Formation",
"Engels: Anglo-Indian-verdediging, Romanishin-variant",
"Engels: Anglo-Indian-verdediging, Scandinavian-verdediging",
"Engels: Anglo-Indian-verdediging, Scandinavian-verdediging, ruilvariant",
"Engels: Anglo-Indian-verdediging, Slav Formation",
"English Orangutan",
"Engels: Anglo-Grünfeld-verdediging",
"Engels: Anglo-Grünfeld-verdediging, Korchnoi-variant",
"Engels: Anglo-Indian-verdediging, Anglo-Grünfeld-variant",
"Engels: Anglo-Indian-verdediging, Queen's Knight-variant",
"Engels: Anglo-Indian-verdediging, Hedgehog-systeem",
"Engels: Anglo-Indian-verdediging, Nimzo-English",
"Engels: Anglo-Indian-verdediging, Queen's Indian-variant",
"Engels: Anglo-Indian-verdediging, Zvjaginsev-Krasenkow-aanval",
"Engels: Mikenas-Carls-variant",
"Engels: Anglo-Indian-verdediging, Flohr-Mikenas-Carls-variant, Nei-gambiet",
"Engels: Mikenas-Carls, Sicilian",
"Engels: Drill-variant",
"Engels: King's English-variant",
"Engels: King's English-variant, Kahiko-Hula-gambiet",
"Engels: King's English-variant, Nimzowitsch-variant",
"Engels: King's English-variant, Nimzowitsch-Flohr-variant",
"Engels: King's English-variant, Keres-verdediging",
"Engels: King's English-variant, Kramnik-Shirov Counterattack",
"Engels: King's English-variant, Reversed Sicilian",
"Engels: King's English-variant, Smyslov-verdediging",
"Engels: King's English-variant, Troger-verdediging",
"Engels: Carls-Bremen-systeem",
"Engels: King's English-variant, Adhiban-gambiet",
"Engels: King's English-variant, Bellon-gambiet",
"Engels: King's English-variant, Two Knights-variant",
"Engels: King's English-variant, Two Knights-variant, Reversed Dragon",
"Engels: King's English-variant, Two Knights-variant, Smyslov-systeem",
"Engels: King's English, Erbenheimer-gambiet",
"Engels: King's English, Mazedonisch",
"Engels: King's English-variant, Two Knights-variant, Keres-variant",
"Engels: King's English-variant, Two Knights-variant, Fianchetto-variant",
"Engels: gesloten, Taimanov-variant",
"Engels: King's English-variant, Bremen-Hort-variant",
"Engels: King's English-variant, gesloten-systeem",
"Engels: King's English-variant, Hungarian-aanval",
"Engels: King's English-variant, Reversed gesloten Sicilian",
"Engels: King's English-variant, Taimanov-variant",
"Engels: King's English-variant, Botvinnik-systeem",
"Engels: King's English-variant, gesloten-systeem, Full Symmetry",
"Engels: King's English-variant, Three Knights-systeem",
"Engels: Four Knights-systeem, Nimzowitsch-variant",
"Engels: King's English-variant, Four Knights-variant",
"Engels: King's English-variant, Four Knights-variant, Bradley Beach-variant",
"Engels: King's English-variant, Four Knights-variant, Flexible-variant",
"Engels: King's English-variant, Four Knights-variant, Korchnoi-variant",
"Engels: King's English-variant, Four Knights-variant, Quiet-variant",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, Delayed .. Nc6",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, with .. d6",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, with .. d6, Be7",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, with .. d6, a6",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, with .. d6, h6",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, with Bc5",
"Engels: King's English-variant, Four Knights-variant, Fianchetto-variant, with Nb6",
"Engels: Symmetrical-variant",
"Engels: Symmetrical-variant, Hedgehog-verdediging",
"Engels: Symmetrical-variant, Napolitano-gambiet",
"Engels: Wing-gambiet",
"Engels: Symmetrical-variant, Anti-Benoni-variant",
"Engels: Symmetrical-variant, Anti-Benoni-variant, Kasparov-Vaganian-gambiet",
"Engels: Symmetrical-variant, Anti-Benoni-variant, Spielmann-verdediging",
"Engels: Symmetrical-variant, Anti-Benoni-variant, Geller-variant",
"Engels: Symmetrical-variant, Fianchetto-variant",
"Engels: Symmetrical-variant, Normal-variant",
"Engels: Symmetrical-variant, Rubinstein-variant",
"Engels: Symmetrical-variant, Three Knights-variant",
"Engels: Symmetrical-variant, Four Knights-variant",
"Engels: Symmetrical-variant, Four Knights-variant, Keres-Parma-systeem",
"Engels: Symmetrical-variant, Two Knights-variant",
"Engels: Symmetrical-variant, Botvinnik-systeem",
"Engels: Symmetrical-variant, Botvinnik-systeem Reversed, with e3",
"Engels: Symmetrical-variant, Two Knights, Fianchetto-variant",
"Engels: Symmetrical-variant, Ultra-Symmetrical-variant",
"Engels: Symmetrical-variant, Botvinnik-systeem Reversed, with Nf3",
"Engels: Symmetrical-variant, Three Knights, Fianchetto-variant",
"Engels: Symmetrical-variant, Double Fianchetto",
"Engels: Symmetrical-variant, Duchamp-variant",
"Engels: Symmetrical-variant, Full Symmetry-variant",
"Engels: Symmetrical-variant, Mecking-variant",
"Australian-verdediging",
"Benoni: Franco-Sicilian Hybrid",
"Borg-verdediging: Borg-gambiet",
"Colle-systeem: Pterodactyl-variant",
"Colle-systeem: Siroccopteryx-variant",
"English-verdediging",
"English-verdediging: Eastbourne-gambiet",
"English-verdediging: Hartlaub-gambiet aangenomen",
"English-verdediging: Hartlaub-gambiet geweigerd",
"English-verdediging: Perrin-variant",
"English-verdediging: Poli-gambiet",
"Englund-gambiet",
"Englund-gambiet geweigerd",
"Englund-gambiet geweigerd: Diemer Counterattack",
"Englund-gambiet geweigerd: Reversed Alekhine",
"Englund-gambiet geweigerd: Reversed Brooklyn",
"Englund-gambiet geweigerd: Reversed French",
"Englund-gambiet geweigerd: Reversed Krebs",
"Englund-gambiet geweigerd: Reversed Mokele Mbembe",
"Englund-gambiet: Felbecker-gambiet",
"Englund-gambiet: Hartlaub-Charlick-gambiet",
"Englund-gambiet: hoofdvariant",
"Englund-gambiet: Mosquito-gambiet",
"Englund-gambiet: Soller-gambiet",
"Englund-gambiet: Soller-gambiet Deferred",
"Englund-gambiet: Stockholm-variant",
"Englund-gambiet: Zilbermints-gambiet",
"Horwitz-verdediging",
"Horwitz-verdediging: Zilbermints-gambiet",
"Kangaroo-verdediging",
"Kangaroo-verdediging: Keres-verdediging, Transpositional-variant",
"Mikenas-verdediging",
"Mikenas-verdediging: Cannstatter-variant",
"Mikenas-verdediging: Lithuanian-variant",
"Mikenas-verdediging: Pozarek-gambiet",
"Modern-verdediging: Beefeater-variant",
"Modern-verdediging: Lizard-verdediging, Pirc-Diemer-gambiet",
"Montevideo-verdediging",
"Polish-verdediging",
"Polish-verdediging: Spassky-gambiet aangenomen",
"Pterodactyl-verdediging: Central, Benoni Beefeater Pterodactyl",
"Pterodactyl-verdediging: Central, Benoni Pterodactyl",
"Pterodactyl-verdediging: Fianchetto, Queen Benoni Pterodactyl",
"Pterodactyl-verdediging: Fianchetto, Queen Pteranodon",
"Pterodactyl-verdediging: Fianchetto, Queen Pterodactyl",
"Pterodactyl-verdediging: Queen Pterodactyl, Quiet-variant",
"Damepion",
"Damepion: Anglo-Slav-opening",
"Damepion: Modern-verdediging",
"Slav Indian: Kudischewitsch-gambiet",
"Zaire-verdediging",
"Modern-verdediging",
"Modern-verdediging: Neo-Modern-verdediging",
"Oud-Indisch",
"Damepion: Rossolimo-variant",
"Rat-verdediging: English Rat",
"Rat-verdediging: English Rat, Lisbon-gambiet",
"Rat-verdediging: English Rat, Pounds-gambiet",
"Robatsch-verdediging: Rossolimo-variant",
"Wade-verdediging",
"Zukertort-opening: Wade-verdediging, Chigorin Plan",
"Modern-verdediging: Averbakh-systeem",
"Modern-verdediging: Averbakh-variant, Pseudo-Sämisch",
"Modern-verdediging: Kotov-variant",
"Modern-verdediging: Randspringer-variant",
"Pterodactyl-verdediging",
"Pterodactyl-verdediging: Central, Bogolubovia",
"Benoni: Benoni-gambiet aangenomen",
"Benoni: Benoni-gambiet, Schlenker-verdediging",
"Benoni: Benoni-Indian-verdediging",
"Benoni: Benoni-Indian-verdediging, Kingside Move Order",
"Benoni: Benoni-Staunton-gambiet",
"Benoni: Cormorant-gambiet",
"Benoni: French Benoni",
"Benoni: Hawk-variant",
"Benoni: Old Benoni",
"Benoni: Old Benoni, Mujannah Formation",
"Benoni: Old Benoni, Schmid-variant",
"Benoni: Snail-variant",
"Benoni: Woozle",
"Benoni: Zilbermints-Benoni-gambiet",
"Benoni: Zilbermints-Benoni-gambiet, Tamarkin-tegengambiet",
"Indisch: Pseudo-Benko",
"Damepion: Liedmann-gambiet",
"Benoni: Semi-Benoni",
"Amazon-aanval: Siberian-aanval",
"Basque-opening",
"Canard-opening",
"Indisch",
"Indisch: Accelerated London-systeem",
"Indisch: Gedult-aanval",
"Indisch: Gibbins-Weidenhagen-gambiet",
"Indisch: Gibbins-Weidenhagen-gambiet aangenomen",
"Indisch: Gibbins-Weidenhagen-gambiet, Maltese Falcon",
"Indisch: Gibbins-Weidenhagen-gambiet, Oshima-verdediging",
"Indisch: Gibbins-Weidenhagen-gambiet, Stummer-gambiet",
"Indisch: Lazard-gambiet",
"Indisch: Maddigan-gambiet",
"Indisch: Omega-gambiet",
"Indisch: Omega-gambiet, Arafat-gambiet",
"Indisch: Paleface-aanval, Blackmar-Diemer-gambiet Deferred",
"Indisch: Pawn Push-variant",
"Indisch: Reversed Chigorin-verdediging",
"Indisch: Tartakower-aanval",
"Paleface-aanval",
"Damepion: Chigorin-variant",
"Damepion: Veresov, Richter-aanval",
"Trompowsky-aanval",
"Trompowsky-aanval: Borg-variant",
"Trompowsky-aanval: Klassieke verdediging",
"Trompowsky-aanval: Klassieke verdediging, Big Center-variant",
"Trompowsky-aanval: Edge-variant",
"Trompowsky-aanval: Edge-variant, Hergert-gambiet",
"Trompowsky-aanval: Poisoned Pawn-variant",
"Trompowsky-aanval: Raptor-variant",
"Trompowsky-aanval: Raptor-variant, Hergert-gambiet",
"Döry-verdediging",
"Indisch: Czech-Indian",
"Indisch: Knights-variant",
"Indisch: Knights-variant, Alburt-Miles-variant",
"Indisch: London-systeem",
"Indisch: Polish-variant",
"Indisch: Spielmann-Indian",
"Indisch: Wade-Tartakower-verdediging",
"Damepion: Torre-aanval, Breyer-variant",
"Damepion: Veresov-aanval, Klassieke verdediging",
"Torre-aanval: Klassieke verdediging",
"Torre-aanval: Klassieke verdediging, Nimzowitsch-variant",
"Torre-aanval: Klassieke verdediging, Petrosian-gambiet",
"Torre-aanval: Wagner-gambiet",
"Yusupov-Rubinstein-systeem",
"Indisch: Schnepper-gambiet",
"Marienbad-systeem",
"Marienbad-systeem: Berg-variant",
"Pseudo Queen's Indian-verdediging",
"East Indian-verdediging",
"Indisch: Colle-systeem, King's Indian-variant",
"Londen-systeem",
"London-systeem, with Bd3",
"London-systeem, with Be2",
"Damepion: Barry-aanval",
"Damepion: Barry-aanval, Grünfeld-variant",
"Damepion: Barry-aanval, Tarzan-aanval",
"Damepion: Torre-aanval, Grünfeld-variant, hoofdvariant",
"Torre-aanval: Fianchetto-verdediging",
"Torre-aanval: Fianchetto-verdediging, Euwe-variant",
"Indisch: Przepiorka-variant",
"Indisch: Medusa-gambiet",
"Indisch: Normal-variant",
"Indisch: Pyrenees-gambiet",
"Mexican-verdediging",
"Mexican-verdediging: Horsefly-gambiet",
"Queen's Indian Accelerated",
"Slav Indian",
"Indisch: Budapest-gambiet",
"Indisch: Budapest-gambiet aangenomen",
"Indisch: Budapest-gambiet aangenomen, Fajarowicz-verdediging",
"Indisch: Budapest-gambiet aangenomen, Fajarowicz-verdediging, Bonsdorf-variant",
"Indisch: Budapest-gambiet aangenomen, Fajarowicz-verdediging, Steiner-variant",
"Indisch: Budapest-gambiet aangenomen, hoofdvariant",
"Indisch: Budapest-gambiet aangenomen, hoofdvariant, Adler-variant",
"Indisch: Budapest-gambiet aangenomen, hoofdvariant, Alekhine-variant",
"Indisch: Budapest-gambiet aangenomen, hoofdvariant, Alekhine-variant, Abonyi-variant",
"Indisch: Budapest-gambiet aangenomen, hoofdvariant, Alekhine-variant, Tartakower-verdediging",
"Indisch: Budapest-gambiet aangenomen, hoofdvariant, Rubinstein-variant",
"Oud-Indisch: Aged Gibbon-gambiet",
"Oud-Indisch: Czech-variant, with Nc3",
"Oud-Indisch: Czech-variant, with Nf3",
"Oud-Indisch: Janowski-variant",
"Oud-Indisch: Janowski-variant, Fianchetto-variant",
"Oud-Indisch: Janowski-variant, Grinberg-gambiet",
"Oud-Indisch: Janowski-variant, hoofdvariant",
"Oud-Indisch: Duz-Khotimirsky-variant",
"Oud-Indisch: Tartakower-Indian",
"Oud-Indisch: Two Knights-variant",
"Oud-Indisch: Ukrainian-variant",
"Oud-Indisch: Normal-variant",
"Benoni",
"Benoni: Czech Benoni-verdediging",
"Benoni: Hromádka-systeem",
"Benoni: King's Indian-systeem",
"Benoni: Weenink-variant",
"Vulture-verdediging",
"Benko-gambiet",
"Benko-gambiet aangenomen",
"Benko-gambiet aangenomen: Dlugy-variant",
"Benko-gambiet aangenomen: Modern-variant",
"Benko-gambiet aangenomen: Pawn Return-variant",
"Benko-gambiet geweigerd: Bishop-aanval",
"Benko-gambiet geweigerd: Hjørring-tegengambiet",
"Benko-gambiet geweigerd: hoofdvariant",
"Benko-gambiet geweigerd: Pseudo-Sämisch",
"Benko-gambiet geweigerd: Quiet-variant",
"Benko-gambiet geweigerd: Sosonko-variant",
"Benko-gambiet: Mutkin-tegengambiet",
"Benko-gambiet: Zaitsev-systeem",
"Benko-gambiet: Zaitsev-variant, Nescafe Frappe-aanval",
"Benko-gambiet aangenomen: Central Storming-variant",
"Benko-gambiet aangenomen: Fully aangenomen-variant",
"Benko-gambiet aangenomen: Yugoslav",
"Benoni: Modern-variant",
"Benoni: Modern-variant, Snake-variant",
"Benoni: Fianchetto-variant",
"Benoni: Knight's Tour-variant",
"Benoni: Uhlmann-variant",
"Benoni: King's Pawn-variant",
"Benoni: King's Pawn-variant, with Bg5",
"Benoni: Pawn Storm-variant",
"Benoni: klassieke variant",
"Hollands",
"Hollands: Alapin-variant",
"Hollands: Barcza-variant",
"Hollands: Hevendehl-gambiet",
"Hollands: Hopton-aanval",
"Hollands: Janzen-Korchnoi-gambiet",
"Hollands: Kingfisher-gambiet",
"Hollands: Korchnoi-aanval",
"Hollands: Krejcik-gambiet",
"Hollands: Krejcik-gambiet, Tate-gambiet",
"Hollands: Manhattan-gambiet, Anti-klassieke variant",
"Hollands: Manhattan-gambiet, Anti-Leningrad",
"Hollands: Manhattan-gambiet, Anti-Modern",
"Hollands: Manhattan-gambiet, Anti-Stonewall",
"Hollands: Omega-Isis-gambiet",
"Hollands: Raphael-variant",
"Hollands: Senechaud-gambiet",
"Hollands: Spielmann-gambiet",
"Damepion: Veresov-aanval, Dutch-systeem",
"Hollands: Blackburne-variant",
"Hollands: Fianchetto-aanval",
"Hollands: Leningrad-variant, Carlsbad-variant",
"Hollands: Leningrad, Basman-systeem",
"Hollands: Semi-Leningrad-variant",
"Hollands: Blackmar's Second-gambiet",
"Hollands: Staunton-gambiet",
"Hollands: Staunton-gambiet aangenomen",
"Hollands: Staunton-gambiet, American-aanval",
"Hollands: Staunton-gambiet, Tartakower-variant",
"Rat-verdediging: Balogh-verdediging",
"Hollands: Staunton-gambiet, Alekhine-variant",
"Hollands: Staunton-gambiet, Chigorin-variant",
"Hollands: Staunton-gambiet, Lasker-variant",
"Hollands: Staunton-gambiet, Nimzowitsch-variant",
"Hollands: Bellon-gambiet",
"Hollands: Bladel-variant",
"Hollands: klassieke variant",
"Hollands: Krause-variant",
"Hollands: Normal-variant",
"Hollands: Rubinstein-variant",
"Hollands: Queen's Knight-variant",
"Hollands: Fianchetto-variant",
"Hollands: Hort-Antoshin-systeem",
"Hollands: Leningrad-variant",
"Hollands: Leningrad-variant, Warsaw-variant",
"Hollands: Leningrad-variant, Matulovic-variant",
"Hollands: Nimzo-Dutch-variant",
"Hollands: Nimzo-Dutch-variant, Alekhine-variant",
"Hollands: Stonewall-variant, Modern-variant",
"Hollands: klassieke variant, Blackburne-aanval",
"Hollands: Alekhine-variant",
"Hollands: Stonewall-variant",
"Hollands: Stonewall-variant, Botvinnik-variant",
"Hollands: klassieke variant, Buenos Aires-variant",
"Hollands: klassieke variant, Huisl-variant",
"Hollands: klassieke variant, Ilyin-Zhenevsky-variant",
"Barnes-verdediging",
"Borg-verdediging",
"Borg-verdediging: Troon-gambiet",
"Borg-verdediging: Zilbermints-gambiet",
"Carr-verdediging",
"Carr-verdediging: Zilbermints-gambiet",
"Duras-gambiet",
"Fried Fox-verdediging",
"Goldsmith-verdediging",
"Goldsmith-verdediging: Picklepuss-verdediging",
"Hippopotamus-verdediging",
"Koningspion",
"Lemming-verdediging",
"Lion-verdediging: Lion's Jaw",
"Nimzowitsch-verdediging",
"Nimzowitsch-verdediging: Breyer-variant",
"Nimzowitsch-verdediging: Colorado-tegengambiet",
"Nimzowitsch-verdediging: Colorado-tegengambiet aangenomen",
"Nimzowitsch-verdediging: geweigerd-variant",
"Nimzowitsch-verdediging: El Columpio-verdediging",
"Nimzowitsch-verdediging: El Columpio-verdediging, El Columpio-gambiet",
"Nimzowitsch-verdediging: El Columpio-verdediging, ruilvariant",
"Nimzowitsch-verdediging: El Columpio-verdediging, Pin-variant",
"Nimzowitsch-verdediging: Franco-Nimzowitsch-variant",
"Nimzowitsch-verdediging: French Connection",
"Nimzowitsch-verdediging: Hornung-gambiet",
"Nimzowitsch-verdediging: Kennedy-variant",
"Nimzowitsch-verdediging: Kennedy-variant, Bielefelder-gambiet",
"Nimzowitsch-verdediging: Kennedy-variant, Hammer-gambiet",
"Nimzowitsch-verdediging: Kennedy-variant, Herford-gambiet",
"Nimzowitsch-verdediging: Kennedy-variant, Keres-aanval",
"Nimzowitsch-verdediging: Kennedy-variant, Linksspringer-variant",
"Nimzowitsch-verdediging: Kennedy-variant, hoofdvariant",
"Nimzowitsch-verdediging: Kennedy-variant, Paulsen-aanval",
"Nimzowitsch-verdediging: Kennedy-variant, Riemann-verdediging",
"Nimzowitsch-verdediging: Kennedy-variant, de Smet-gambiet",
"Nimzowitsch-verdediging: Mikenas-variant",
"Nimzowitsch-verdediging: Neo-Mongoloid-verdediging",
"Nimzowitsch-verdediging: Pirc Connection",
"Nimzowitsch-verdediging: Pseudo-Spanish-variant",
"Nimzowitsch-verdediging: Scandinavian-variant",
"Nimzowitsch-verdediging: Scandinavian-variant, Aachen-gambiet",
"Nimzowitsch-verdediging: Scandinavian-variant, opmarsvariant",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant, Brandics-gambiet",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant, Erben-gambiet",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant, Heinola-Deppe-gambiet",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant, Nimzowitsch-gambiet",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant, Richter-gambiet",
"Nimzowitsch-verdediging: Scandinavian-variant, Bogoljubow-variant, Vehre-variant",
"Nimzowitsch-verdediging: Scandinavian-variant, ruilvariant",
"Nimzowitsch-verdediging: Scandinavian-variant, ruilvariant, Marshall-gambiet",
"Nimzowitsch-verdediging: Wheeler-gambiet",
"Nimzowitsch-verdediging: Williams-variant",
"Nimzowitsch-verdediging: Woodchuck-variant",
"Owen-verdediging",
"Owen-verdediging: Guatemala-verdediging",
"Owen-verdediging: Hekili-Loa-gambiet",
"Owen-verdediging: Matovinsky-gambiet",
"Owen-verdediging: Naselwaus-gambiet",
"Owen-verdediging: Smith-gambiet",
"Owen-verdediging: Unicorn-variant",
"Owen-verdediging: Wind-gambiet",
"Pirc-verdediging",
"Pirc-verdediging: Roscher-gambiet",
"Rat-verdediging: Antal-verdediging",
"Rat-verdediging: Fuller-gambiet",
"Rat-verdediging: Harmonist",
"Rat-verdediging: Petruccioli-aanval",
"Rat-verdediging: Spike-aanval",
"St. George-verdediging",
"St. George-verdediging: Polish-variant",
"St. George-verdediging: San Jorge-variant",
"St. George-verdediging: Zilbermints-gambiet",
"Van Geet-opening: Berlin-gambiet",
"Ware-verdediging",
"Ware-verdediging: Snagglepuss-verdediging",
"Scandinavisch",
"Scandinavisch: Anderssen Counterattack",
"Scandinavisch: Anderssen Counterattack, Collijn-variant",
"Scandinavisch: Anderssen Counterattack, Goteborg-systeem",
"Scandinavisch: Anderssen Counterattack, Orthodox-aanval",
"Scandinavisch: Blackburne-gambiet",
"Scandinavisch: Blackburne-Kloosterboer-gambiet",
"Scandinavisch: Boehnke-gambiet",
"Scandinavisch: Bronstein-variant",
"Scandinavisch: klassieke variant",
"Scandinavisch: Grünfeld-variant",
"Scandinavisch: Gubinsky-Melts-verdediging",
"Scandinavisch: Icelandic-Palme-gambiet",
"Scandinavisch: Kiel-variant",
"Scandinavisch: Kloosterboer-gambiet",
"Scandinavisch: Kádas-gambiet",
"Scandinavisch: Lasker-variant",
"Scandinavisch: hoofdvariant",
"Scandinavisch: hoofdvariant, Leonhardt-gambiet",
"Scandinavisch: hoofdvariant, Mieses-variant",
"Scandinavisch: Marshall-variant",
"Scandinavisch: Mieses-Kotrč-variant",
"Scandinavisch: Modern-variant",
"Scandinavisch: Modern-variant, Gipslis-variant",
"Scandinavisch: Modern-variant, Wing-gambiet",
"Scandinavisch: Panov Transfer",
"Scandinavisch: Portuguese-gambiet",
"Scandinavisch: Portuguese-gambiet, Banker-variant",
"Scandinavisch: Portuguese-gambiet, klassieke variant",
"Scandinavisch: Portuguese-gambiet, Correspondence Refutation",
"Scandinavisch: Portuguese-gambiet, Elbow-variant",
"Scandinavisch: Portuguese-gambiet, Jadoul-variant",
"Scandinavisch: Portuguese-gambiet, Lusophobe-variant",
"Scandinavisch: Portuguese-gambiet, Melbourne Shuffle-variant",
"Scandinavisch: Portuguese-gambiet, Wuss-variant",
"Scandinavisch: Richter-variant",
"Scandinavisch: Schiller-Pytel-variant",
"Scandinavisch: Schiller-Pytel-variant, Modern-variant",
"Scandinavisch: Valencian-variant",
"Scandinavisch: Valencian-variant, Ilundain-variant",
"Scandinavisch: Valencian-variant, hoofdvariant",
"Scandinavisch: Zilbermints-gambiet",
"Van Geet-opening: Grünfeld-verdediging",
"Alekhine-verdediging",
"Alekhine-verdediging: Brooklyn-variant",
"Alekhine-verdediging: Brooklyn-variant, Everglades-variant",
"Alekhine-verdediging: Buckley-aanval",
"Alekhine-verdediging: Hunt-variant, Lasker Simul-gambiet",
"Alekhine-verdediging: Hunt-variant, Matsukevich-gambiet",
"Alekhine-verdediging: Kmoch-variant",
"Alekhine-verdediging: Krejcik-variant",
"Alekhine-verdediging: Krejcik-variant, Krejcik-gambiet",
"Alekhine-verdediging: Maróczy-variant",
"Alekhine-verdediging: Mokele Mbembe",
"Alekhine-verdediging: Mokele Mbembe, Modern-variant",
"Alekhine-verdediging: Mokele Mbembe, Vavra-verdediging",
"Alekhine-verdediging: Normal-variant",
"Alekhine-verdediging: Scandinavian-variant",
"Alekhine-verdediging: Scandinavian-variant, Geschev-gambiet",
"Alekhine-verdediging: Scandinavian-variant, Myers-gambiet",
"Alekhine-verdediging: Spielmann-gambiet",
"Alekhine-verdediging: Steiner-variant",
"Alekhine-verdediging: Sämisch-aanval",
"Alekhine-verdediging: The Squirrel",
"Alekhine-verdediging: Two Pawns-aanval",
"Alekhine-verdediging: Two Pawns-aanval, Lasker-variant",
"Alekhine-verdediging: Two Pawns-aanval, Mikenas-variant",
"Alekhine-verdediging: Two Pawns-aanval, Tate-variant",
"Alekhine-verdediging: Welling-variant",
"Alekhine-verdediging: Balogh-variant",
"Alekhine-verdediging: ruilvariant",
"Alekhine-verdediging: Four Pawns-aanval",
"Alekhine-verdediging: Four Pawns-aanval, Cambridge-gambiet",
"Alekhine-verdediging: Four Pawns-aanval, Fianchetto-variant",
"Alekhine-verdediging: Four Pawns-aanval, hoofdvariant",
"Alekhine-verdediging: Four Pawns-aanval, Trifunovic-variant",
"Alekhine-verdediging: Hunt-variant",
"Alekhine-verdediging: Modern-variant, Alekhine-gambiet",
"Alekhine-verdediging: O'Sullivan-gambiet",
"Alekhine-verdediging: Modern-variant",
"Alekhine-verdediging: Modern-variant, Alburt-variant",
"Alekhine-verdediging: Modern-variant, Keres-variant",
"Alekhine-verdediging: Modern-variant, Larsen-variant",
"Alekhine-verdediging: Modern-variant, Larsen-Haakert-variant",
"Alekhine-verdediging: Modern-variant, Schmid-variant",
"Alekhine-verdediging: Modern-variant, Alekhine-variant",
"Alekhine-verdediging: Modern-variant, Flohr-variant",
"Alekhine-verdediging: Modern-variant, hoofdvariant",
"Alekhine-verdediging: Modern-variant, Panov-variant",
"Alekhine-verdediging: Modern-variant, Vitolins-aanval",
"Modern-verdediging: Anti-Modern",
"Modern-verdediging: Bishop-aanval",
"Modern-verdediging: Bishop-aanval, Bücker-gambiet",
"Modern-verdediging: Bishop-aanval, Monkey's Bum",
"Modern-verdediging: Dunworthy-variant",
"Modern-verdediging: Fianchetto-gambiet",
"Modern-verdediging: Gurgenidze-verdediging",
"Modern-verdediging: Lizard-verdediging, Mittenberger-gambiet",
"Modern-verdediging: Masur-gambiet",
"Modern-verdediging: Modern Pterodactyl",
"Modern-verdediging: Mongredien-verdediging, with Nc3",
"Modern-verdediging: Mongredien-verdediging, with Nf3",
"Modern-verdediging: Norwegian-verdediging",
"Modern-verdediging: Norwegian-verdediging, Norwegian-gambiet",
"Modern-verdediging: Pseudo-Austrian-aanval",
"Modern-verdediging: Semi-Averbakh-variant, Pterodactyl-variant geweigerd",
"Modern-verdediging: Standard-verdediging",
"Modern-verdediging: Standard-variant",
"Modern-verdediging: Three Pawns-aanval",
"Modern-verdediging: Two Knights-variant",
"Modern-verdediging: Two Knights-variant, Suttles-variant",
"Modern-verdediging: Two Knights-variant, Suttles-variant, Tal-gambiet",
"Modern-verdediging: Westermann-gambiet",
"Modern-verdediging: Wind-gambiet",
"Pterodactyl-verdediging: Austrian, Austriadactylus Western",
"Pterodactyl-verdediging: Austrian, Grand Prix Pterodactyl",
"Pterodactyl-verdediging: Austrian, Pteranodon",
"Pterodactyl-verdediging: Central, Anhanguera",
"Pterodactyl-verdediging: Central, Benoni Quetzalcoatlus",
"Pterodactyl-verdediging: Central, Quetzalcoatlus-gambiet",
"Pterodactyl-verdediging: Eastern, Anhanguera",
"Pterodactyl-verdediging: Eastern, Benoni",
"Pterodactyl-verdediging: Eastern, Benoni Pteranodon",
"Pterodactyl-verdediging: Eastern, Benoni Pterodactyl",
"Pterodactyl-verdediging: Eastern, Pteranodon",
"Pterodactyl-verdediging: Eastern, Rhamphorhynchus",
"Pterodactyl-verdediging: Fianchetto, King Pterodactyl",
"Pterodactyl-verdediging: Fianchetto, Rhamphorhynchus",
"Pterodactyl-verdediging: Sicilian, Quetzalcoatlus",
"Pterodactyl-verdediging: Sicilian, Siroccopteryx",
"Pterodactyl-verdediging: Western, Anhanguera",
"Pterodactyl-verdediging: Western, Siroccopteryx",
"Rat-verdediging: Accelerated Gurgenidze",
"Czech-verdediging",
"Koningspion: Maróczy-verdediging",
"Lion-verdediging",
"Lion-verdediging: Anti-Philidor",
"Lion-verdediging: Anti-Philidor, Lion's Cave",
"Lion-verdediging: Anti-Philidor, Lion's Cave, Lion Claw-gambiet",
"Lion-verdediging: Bayonet-aanval",
"Modern-verdediging: Geller's-systeem",
"Pirc-verdediging: 150-aanval",
"Pirc-verdediging: 150-aanval, Inner Doll-verdediging",
"Pirc-verdediging: 150-aanval, Sveshnikov-Jansa-aanval",
"Pirc-verdediging: Bayonet-aanval",
"Pirc-verdediging: Byrne-variant",
"Pirc-verdediging: Chinese-variant",
"Pirc-verdediging: Kholmov-systeem",
"Pirc-verdediging: Sveshnikov-systeem",
"Pirc-verdediging: klassieke variant",
"Pirc-verdediging: klassieke variant, Quiet-systeem",
"Pirc-verdediging: klassieke variant, Quiet-systeem, Chigorin-variant",
"Pirc-verdediging: klassieke variant, Quiet-systeem, Czech-verdediging",
"Pirc-verdediging: klassieke variant, Quiet-systeem, Parma-verdediging",
"Pirc-verdediging: klassieke variant, Schlechter-variant",
"Pirc-verdediging: Austrian-aanval",
"Pirc-verdediging: Austrian-aanval, Dragon Formation",
"Pirc-verdediging: Austrian-aanval, Kurajica-variant",
"Pirc-verdediging: Austrian-aanval, Ljubojevic-variant",
"Pirc-verdediging: Austrian-aanval, Unzicker-aanval",
"Pirc-verdediging: Austrian-aanval, Unzicker-aanval, Bronstein-variant",
"Pirc-verdediging: Austrian-aanval, Weiss-variant",
"Caro-Kann",
"Caro-Kann: Accelerated Panov-aanval",
"Caro-Kann: Accelerated Panov-aanval, Modern-variant",
"Caro-Kann: Accelerated Panov-aanval, open-variant",
"Caro-Kann: Accelerated Panov-aanval, Pseudo-Scandinavian",
"Caro-Kann: Accelerated Panov-aanval, Van Weersel-aanval",
"Caro-Kann: Apocalypse-aanval",
"Caro-Kann: Breyer-variant",
"Caro-Kann: Dinic-gambiet",
"Caro-Kann: Endgame Offer",
"Caro-Kann: Endgame-variant",
"Caro-Kann: Euwe-aanval",
"Caro-Kann: Goldman-variant",
"Caro-Kann: Hector-gambiet",
"Caro-Kann: Hillbilly-aanval",
"Caro-Kann: Hillbilly-aanval, Schaeffer-gambiet",
"Caro-Kann: Labahn-aanval",
"Caro-Kann: Labahn-aanval, Double-gambiet",
"Caro-Kann: Labahn-aanval, Polish-variant",
"Caro-Kann: Scorpion-Horus-gambiet",
"Caro-Kann: Spike-variant",
"Caro-Kann: Spike-variant, Scorpion-Grob-gambiet",
"Caro-Kann: St. Patrick's-aanval",
"Caro-Kann: Toikkanen-gambiet",
"Caro-Kann: Two Knights-aanval",
"Caro-Kann: Two Knights-aanval, Mindeno-variant",
"Caro-Kann: Two Knights-aanval, Mindeno-variant, ruilvariant",
"Caro-Kann: Two Knights-aanval, Mindeno-variant, Retreat-variant",
"Caro-Kann: opmarsvariant",
"Caro-Kann: opmarsvariant, Bayonet-aanval",
"Caro-Kann: opmarsvariant, Botvinnik-Carls-verdediging",
"Caro-Kann: opmarsvariant, Bronstein-variant",
"Caro-Kann: opmarsvariant, Prins-aanval",
"Caro-Kann: opmarsvariant, Short-variant",
"Caro-Kann: opmarsvariant, Tal-variant",
"Caro-Kann: opmarsvariant, Van der Wiel-aanval",
"Caro-Kann: opmarsvariant, Van der Wiel-aanval, Dreyev-verdediging",
"Caro-Kann: Advance, Short-variant",
"Caro-Kann: De Bruycker-verdediging",
"Caro-Kann: Edinburgh-variant",
"Caro-Kann: Maróczy-variant",
"Caro-Kann: Maróczy-variant, Maróczy-gambiet",
"Caro-Kann: Masi-variant",
"Caro-Kann: Massachusetts-verdediging",
"Caro-Kann: Mieses-aanval, Landau-gambiet",
"Caro-Kann: Mieses-gambiet",
"Caro-Kann: Modern-variant",
"Caro-Kann: Ulysses-gambiet",
"Caro-Kann: ruilvariant",
"Caro-Kann: ruilvariant, Bulla-aanval",
"Caro-Kann: ruilvariant, Rubinstein-variant",
"Caro-Kann: Panov-aanval",
"Caro-Kann: Panov-aanval, Gunderam-aanval",
"Caro-Kann: Panov-aanval, Modern-verdediging",
"Caro-Kann: Panov-aanval, Modern-verdediging, Carlsbad-variant",
"Caro-Kann: Panov-aanval, Modern-verdediging, Czerniak-variant",
"Caro-Kann: Panov-aanval, Modern-verdediging, Mieses-variant",
"Caro-Kann: Panov-aanval, Modern-verdediging, Reifir-Spielmann-variant",
"Caro-Kann: Panov-Botvinnik, Herzog-verdediging",
"Caro-Kann: Panov-aanval, Fianchetto-verdediging",
"Caro-Kann: Panov-aanval, Fianchetto-verdediging, Fianchetto-gambiet",
"Caro-Kann: Panov-aanval, hoofdvariant",
"Caro-Kann: Alekhine-gambiet",
"Caro-Kann: Alien-gambiet",
"Caro-Kann: Campomanes-aanval",
"Caro-Kann: Forgacs-variant",
"Caro-Kann: Gurgenidze Counterattack",
"Caro-Kann: Gurgenidze-systeem",
"Caro-Kann: hoofdvariant",
"Caro-Kann: Rasa-Studier-gambiet",
"Caro-Kann: Tartakower-variant",
"Caro-Kann: von Hennig-gambiet",
"Caro-Kann: Bronstein-Larsen-variant",
"Caro-Kann: Finnish-variant",
"Caro-Kann: Karpov-variant",
"Caro-Kann: Karpov-variant, Modern-variant",
"Caro-Kann: Karpov-variant, Modern-variant, Ivanchuk-verdediging",
"Caro-Kann: Karpov-variant, Modern-variant, Kasparov-aanval",
"Caro-Kann: Karpov-variant, Smyslov-variant",
"Caro-Kann: Karpov-variant, Tiviakov-Fischer-aanval",
"Caro-Kann: klassieke variant",
"Caro-Kann: klassieke variant, Flohr-variant",
"Caro-Kann: klassieke variant, hoofdvariant",
"Caro-Kann: klassieke variant, Maróczy-aanval",
"Caro-Kann: Martian-gambiet",
"Siciliaans",
"Siciliaans: Amazon-aanval",
"Siciliaans: Big Clamp Formation",
"Siciliaans: Bowdler-aanval",
"Siciliaans: Brick-variant",
"Siciliaans: Czerniak-aanval",
"Siciliaans: Czerniak-aanval, Queen Fianchetto-variant",
"Siciliaans: Euwe-aanval, Prins-gambiet",
"Siciliaans: Gloria-variant",
"Siciliaans: Grob-variant",
"Siciliaans: Keres-variant",
"Siciliaans: King David's-opening",
"Siciliaans: Kronberger-variant",
"Siciliaans: Kronberger-variant, Nemeth-gambiet",
"Siciliaans: Lasker-Dunne-aanval",
"Siciliaans: Mengarini-variant",
"Siciliaans: Myers-aanval, with a4",
"Siciliaans: Myers-aanval, with h4",
"Siciliaans: Staunton-Cochrane-variant",
"Siciliaans: Wing-gambiet",
"Siciliaans: Wing-gambiet, Abrahams-variant",
"Siciliaans: Wing-gambiet, Carlsbad-variant",
"Siciliaans: Wing-gambiet, Marienbad-variant",
"Siciliaans: Wing-gambiet, Marshall-variant",
"Siciliaans: Wing-gambiet, Nanu-gambiet",
"Siciliaans: Wing-gambiet, Romanian-verdediging",
"Siciliaans: Wing-gambiet, Santasiere-variant",
"Bird-opening: Dutch-variant, Batavo-gambiet",
"Siciliaans: Coles Sicilian-gambiet",
"Siciliaans: Halasz-gambiet",
"Siciliaans: McDonnell-aanval",
"Siciliaans: McDonnell-aanval, Tal-gambiet",
"Siciliaans: McDonnell-aanval, Toilet-variant",
"Siciliaans: Morphy-gambiet",
"Siciliaans: Morphy-gambiet, Andreaschek-gambiet",
"Siciliaans: Smith-Morra-gambiet",
"Siciliaans: Smith-Morra-gambiet aangenomen",
"Siciliaans: Smith-Morra-gambiet aangenomen, Chicago-verdediging",
"Siciliaans: Smith-Morra-gambiet aangenomen, Classical Formation",
"Siciliaans: Smith-Morra-gambiet aangenomen, Danish-variant",
"Siciliaans: Smith-Morra-gambiet aangenomen, Fianchetto-verdediging",
"Siciliaans: Smith-Morra-gambiet aangenomen, Kan Formation",
"Siciliaans: Smith-Morra-gambiet aangenomen, Morphy-verdediging",
"Siciliaans: Smith-Morra-gambiet aangenomen, Paulsen Formation",
"Siciliaans: Smith-Morra-gambiet aangenomen, Pin-verdediging",
"Siciliaans: Smith-Morra-gambiet aangenomen, Scheveningen Formation",
"Siciliaans: Smith-Morra-gambiet aangenomen, Siberian-variant",
"Siciliaans: Smith-Morra-gambiet aangenomen, Taimanov Formation",
"Siciliaans: Smith-Morra-gambiet geweigerd, Alapin Formation",
"Siciliaans: Smith-Morra-gambiet geweigerd, Center Formation",
"Siciliaans: Smith-Morra-gambiet geweigerd, Dubois-variant",
"Siciliaans: Smith-Morra-gambiet geweigerd, Push-variant",
"Siciliaans: Smith-Morra-gambiet geweigerd, Scandinavian Formation",
"Siciliaans: Smith-Morra-gambiet geweigerd, Wing Formation",
"Siciliaans: Alapin-variant",
"Siciliaans: Alapin-variant, Anti-Alapin-gambiet",
"Siciliaans: Alapin-variant, Barmen-verdediging",
"Siciliaans: Alapin-variant, Barmen-verdediging, Central Exchange",
"Siciliaans: Alapin-variant, Barmen-verdediging, Modern-variant",
"Siciliaans: Alapin-variant, Smith-Morra geweigerd",
"Siciliaans: Alapin-variant, Stoltz-aanval",
"Siciliaans: Delayed Alapin-variant",
"Siciliaans: Heidenfeld-variant",
"Siciliaans: gesloten",
"Siciliaans: gesloten, Carlsen-variant",
"Siciliaans: gesloten, Chameleon-variant",
"Siciliaans: gesloten, Grob-aanval",
"Siciliaans: gesloten, Korchnoi-verdediging",
"Siciliaans: gesloten, Portland-aanval",
"Siciliaans: gesloten, Traditional",
"Siciliaans: Grand Prix-aanval",
"Siciliaans: Grand Prix-aanval, Schofman-variant",
"Siciliaans: gesloten, Fianchetto-variant",
"Siciliaans: gesloten, Smyslov-variant",
"Siciliaans: gesloten, Botvinnik-verdediging, Edge-variant",
"Siciliaans: gesloten, Botvinnik-verdediging, with Nge2",
"Siciliaans: gesloten, Botvinnik-verdediging, with f4",
"Modern-verdediging: Pterodactyl-variant",
"Pterodactyl-verdediging: Sicilian, Anhanguera",
"Pterodactyl-verdediging: Sicilian, Benoni-gambiet",
"Pterodactyl-verdediging: Sicilian, Pteranodon",
"Pterodactyl-verdediging: Sicilian, Rhamphorhynchus",
"Pterodactyl-verdediging: Sicilian, Unpin",
"Pterodactyl-verdediging: Western, Pterodactyl",
"Pterodactyl-verdediging: Western, Rhamphorhynchus",
"Siciliaans: Acton Extension",
"Siciliaans: Brussels-gambiet",
"Siciliaans: Bücker-variant",
"Siciliaans: Double-Dutch-gambiet",
"Siciliaans: Frederico-variant",
"Siciliaans: Hyperaccelerated Dragon",
"Siciliaans: Hyperaccelerated Pterodactyl",
"Siciliaans: Hyperaccelerated Pterodactyl, ruilvariant",
"Siciliaans: Jalalabad-variant",
"Siciliaans: Katalimov-variant",
"Siciliaans: Mongoose-variant",
"Siciliaans: Polish-gambiet",
"Siciliaans: Quinteros-variant",
"Siciliaans: O'Kelly-variant",
"Siciliaans: O'Kelly-variant, Aronin-systeem",
"Siciliaans: O'Kelly-variant, Kieseritzky-systeem",
"Siciliaans: O'Kelly-variant, Maróczy Bind",
"Siciliaans: O'Kelly-variant, Maróczy Bind, Paulsen-variant",
"Siciliaans: O'Kelly-variant, Maróczy Bind, Robatsch-variant",
"Siciliaans: O'Kelly-variant, Normal-systeem",
"Siciliaans: O'Kelly-variant, Normal-systeem, Cortlever-gambiet",
"Siciliaans: O'Kelly-variant, Normal-systeem, Smith-Morra-variant",
"Siciliaans: O'Kelly-variant, Normal-systeem, Taimanov-variant",
"Siciliaans: O'Kelly-variant, Normal-systeem, Zagorovsky-variant",
"Siciliaans: O'Kelly-variant, Quiet-systeem",
"Siciliaans: O'Kelly-variant, Réti-systeem",
"Siciliaans: O'Kelly-variant, Venice-systeem",
"Siciliaans: O'Kelly-variant, Venice-systeem, Barcza-variant",
"Siciliaans: O'Kelly-variant, Venice-systeem,-gambiet-variant",
"Siciliaans: O'Kelly-variant, Venice-systeem, Ljubojevic-variant",
"Siciliaans: O'Kelly-variant, Venice-systeem, Steiner-variant",
"Siciliaans: O'Kelly-variant, Wing-gambiet",
"Siciliaans: O'Kelly-variant, Yerevan-systeem",
"Siciliaans: Nimzowitsch-variant",
"Siciliaans: Nimzowitsch-variant, opmarsvariant",
"Siciliaans: Nimzowitsch-variant, gesloten-variant",
"Siciliaans: Nimzowitsch-variant, ruilvariant",
"Siciliaans: Nimzowitsch-variant, hoofdvariant",
"Siciliaans: gesloten, Anti-Sveshnikov-variant",
"Siciliaans: gesloten, Anti-Sveshnikov-variant, Kharlov-Kramnik-variant",
"Siciliaans: gesloten, Anti-Sveshnikov-variant, with Nf6",
"Siciliaans: gesloten, Anti-Sveshnikov-variant, with d6",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, Brooklyn Retreat-verdediging",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, San Francisco-gambiet",
"Siciliaans: Old Sicilian",
"Siciliaans: Portsmouth-gambiet",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, Fianchetto-variant",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, Fianchetto-variant, Gufeld-gambiet",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, Fianchetto-variant, Lutikov-gambiet",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, Fianchetto-variant, Totsky-aanval",
"Siciliaans: Nyezhmetdinov-Rossolimo-aanval, Gurgenidze-variant",
"Siciliaans: Accelerated Dragon",
"Siciliaans: Flohr-variant",
"Siciliaans: Franco-Sicilian-variant",
"Siciliaans: Godiva-variant",
"Siciliaans: Kalashnikov-variant",
"Siciliaans: Löwenthal-variant",
"Siciliaans: Nimzo-American-variant",
"Siciliaans: O'Kelly-variant, Maróczy Bind, Geller-variant",
"Siciliaans: open",
"Siciliaans: Lasker-Pelikan-variant",
"Siciliaans: Lasker-Pelikan-variant, ruilvariant",
"Siciliaans: Lasker-Pelikan-variant, Retreat-variant",
"Siciliaans: Lasker-Pelikan-variant, Schlechter-variant",
"Siciliaans: Accelerated Dragon, ruilvariant",
"Siciliaans: Accelerated Dragon, Modern-variant",
"Siciliaans: Accelerated Dragon, Modern Bc4-variant",
"Siciliaans: Dragon-variant, Modern Bc4-variant",
"Siciliaans: Accelerated Dragon, Maróczy Bind",
"Siciliaans: Accelerated Dragon, Maróczy Bind, Gurgenidze-variant",
"Siciliaans: Accelerated Dragon, Simagin-variant",
"Siciliaans: Accelerated Dragon, Maróczy Bind, Breyer-variant",
"Siciliaans: Alapin-variant, Sherzer-variant",
"Siciliaans: Delayed Alapin-variant, with e6",
"Siciliaans: Drazic-variant",
"Siciliaans: French-variant",
"Siciliaans: French-variant, Normal",
"Siciliaans: French-variant, open",
"Siciliaans: French-variant, Westerinen-aanval",
"Siciliaans: Gaw-Paw-variant",
"Siciliaans: Kan-variant, Wing-aanval, Fianchetto-variant",
"Siciliaans: Kramnik-variant",
"Siciliaans: Kveinis-variant",
"Siciliaans: Marshall Counterattack",
"Siciliaans: Paulsen-Basman-verdediging",
"Siciliaans: Pin-variant",
"Siciliaans: Pin-variant, Jaffe-variant",
"Siciliaans: Pin-variant, Koch-variant",
"Siciliaans: Smith-Morra-gambiet Deferred",
"Siciliaans: Wing-gambiet Deferred",
"Siciliaans: Kan-variant",
"Siciliaans: Kan-variant, Maróczy Bind, Bronstein-variant",
"Siciliaans: Kan-variant, Maróczy Bind, Hedgehog-variant",
"Siciliaans: Kan-variant, Maróczy Bind, Réti-variant",
"Siciliaans: Kan-variant, Gipslis-variant",
"Siciliaans: Kan-variant, Modern-variant",
"Siciliaans: Kan-variant, Polugaevsky-variant",
"Siciliaans: Kan-variant, Swiss Cheese-variant",
"Siciliaans: Kan-variant, Knight-variant",
"Siciliaans: Kan-variant, Wing-aanval",
"Siciliaans: Kan-variant, Wing-aanval, Spraggett-aanval",
"Siciliaans: Taimanov-variant",
"Siciliaans: Taimanov-variant, Szén-variant",
"Siciliaans: Four Knights-variant",
"Siciliaans: Four Knights-variant, American-aanval",
"Siciliaans: Four Knights-variant, Cobra-variant",
"Siciliaans: Four Knights-variant, ruilvariant",
"Siciliaans: Four Knights-variant, Sveshnikov Transfer",
"Siciliaans: Taimanov-variant, Bastrikov-variant",
"Siciliaans: Taimanov-variant, Bastrikov-variant, English-aanval",
"Siciliaans: Delayed Alapin-variant, Basman-Palatnik-gambiet",
"Siciliaans: Delayed Alapin-variant, with d6",
"Siciliaans: Kopec-systeem",
"Siciliaans: Kotov-gambiet",
"Siciliaans: Modern Variations",
"Siciliaans: Modern Variations, Anti-Qxd4 Move Order",
"Siciliaans: Modern Variations, Anti-Qxd4 Move Order aangenomen",
"Siciliaans: Modern Variations, Tartakower",
"Siciliaans: Wing-gambiet, Deferred-variant",
"Siciliaans: Moscow-variant",
"Siciliaans: Moscow-variant, Dorfman-gambiet",
"Siciliaans: Moscow-variant, Haag-gambiet",
"Siciliaans: Moscow-variant, hoofdvariant",
"Siciliaans: Moscow-variant, Sokolsky-variant",
"Siciliaans: Chekhover-variant",
"Siciliaans: Chekhover-variant, Zaitsev-verdediging",
"Siciliaans: Dragon-variant, Accelerated Dragon",
"Siciliaans: Modern Variations, Ginsberg-gambiet",
"Siciliaans: Modern Variations, hoofdvariant",
"Siciliaans: Prins-variant",
"Siciliaans: Prins-variant, Venice-aanval",
"Siciliaans: klassieke variant",
"Siciliaans: klassieke variant, Fianchetto-variant",
"Siciliaans: Kupreichik-variant",
"Siciliaans: Spielmann-variant",
"Siciliaans: Venice-aanval",
"Siciliaans: klassieke variant, Anti-Sozin-variant",
"Siciliaans: klassieke variant, Sozin-aanval",
"Siciliaans: Boleslavsky-variant",
"Siciliaans: Boleslavsky-variant, Louma-variant",
"Siciliaans: klassieke variant, Dragon Transfer",
"Siciliaans: Richter-Rauzer-variant",
"Siciliaans: Richter-Rauzer-variant, Dragon-variant",
"Siciliaans: Richter-Rauzer-variant, Modern-variant",
"Siciliaans: Richter-Rauzer-variant, ruilvariant",
"Siciliaans: Richter-Rauzer-variant, Podebrady-variant",
"Siciliaans: Richter-Rauzer-variant, Vitolins-variant",
"Siciliaans: Richter-Rauzer-variant, klassieke variant",
"Siciliaans: Richter-Rauzer-variant, Ivanov-variant",
"Siciliaans: Richter-Rauzer-variant, Traditional-variant",
"Siciliaans: Richter-Rauzer-variant, Neo-Modern-variant, Early Deviations",
"Siciliaans: Dragon-variant",
"Siciliaans: Dragon-variant, klassieke variant",
"Siciliaans: Dragon-variant, Fianchetto-variant",
"Siciliaans: Dragon-variant, Levenfish-variant",
"Siciliaans: Dragon-variant, Levenfish-variant, hoofdvariant",
"Siciliaans: Dragon-variant, Yugoslav-aanval, Belezky-variant",
"Siciliaans: Dragon-variant, Yugoslav-aanval, Early Deviations",
"Siciliaans: Dragon-variant, Yugoslav-aanval, Hungarian Dragon",
"Siciliaans: Dragon-variant, Yugoslav-aanval",
"Siciliaans: Scheveningen-variant",
"Siciliaans: Scheveningen-variant, English-aanval, with Qd2",
"Siciliaans: Scheveningen-variant, Fianchetto-variant",
"Siciliaans: Scheveningen-variant, Vitolins-variant",
"Siciliaans: Scheveningen-variant, Keres-aanval",
"Siciliaans: Scheveningen-variant, Matanovic-aanval",
"Siciliaans: Scheveningen-variant, klassieke variant",
"Siciliaans: Scheveningen-variant, Modern-variant",
"Siciliaans: Najdorf-variant, Scheveningen-variant",
"Siciliaans: Sozin-aanval",
"Siciliaans: Sozin-aanval, Flank-variant",
"Siciliaans: Sozin-aanval, Leonhardt-variant",
"Siciliaans: Sozin-aanval, hoofdvariant",
"Siciliaans: Najdorf-variant",
"Siciliaans: Najdorf-variant, Adams-aanval",
"Siciliaans: Najdorf-variant, Dekker-gambiet",
"Siciliaans: Najdorf-variant, English-aanval",
"Siciliaans: Najdorf-variant, English-aanval, Anti-English",
"Siciliaans: Najdorf-variant, Lipnitsky-aanval",
"Siciliaans: Najdorf-variant, Petronić-aanval",
"Siciliaans: Najdorf-variant, Yates-variant",
"Siciliaans: Scheveningen-variant, Delayed Keres-aanval",
"Siciliaans: Scheveningen-variant, English-aanval, with f3",
"Siciliaans: Najdorf-variant, Zagreb-variant",
"Siciliaans: Najdorf-variant, Opocensky-variant",
"Siciliaans: Najdorf-variant, Amsterdam-variant",
"Siciliaans: Najdorf-variant, Neo-Klassieke verdediging",
"Siciliaans: Najdorf-variant, Polugaevsky-variant",
"Siciliaans: Najdorf-variant, Poisoned Pawn-variant",
"Frans",
"Frans: Alapin-gambiet",
"Frans: Baeuerle-gambiet",
"Frans: Banzai-Leong-gambiet",
"Frans: Banzai-Leong-gambiet, Pinova-gambiet",
"Frans: Bird Invitation",
"Frans: Carlson-gambiet",
"Frans: Chigorin-variant",
"Frans: Diemer-Duhm-gambiet",
"Frans: Diemer-Duhm-gambiet aangenomen",
"Frans: Franco-Hiva-gambiet",
"Frans: Franco-Hiva-gambiet aangenomen",
"Frans: Franco-Sicilian-verdediging",
"Frans: Hoffmann-gambiet",
"Frans: Horwitz-aanval",
"Frans: Horwitz-aanval, Papa-Ticulat-gambiet",
"Frans: King's Indian-aanval",
"Frans: King's Indian-aanval, Franco-Hiva-gambiet",
"Frans: Knight-variant",
"Frans: Knight-variant, Franco-Hiva-gambiet",
"Frans: La Bourdonnais-variant",
"Frans: La Bourdonnais-variant, Reuter-gambiet",
"Frans: Mediterranean-verdediging",
"Frans: Morphy-gambiet",
"Frans: Normal-variant",
"Frans: Orthoschnapp-gambiet",
"Frans: Pelikan-variant",
"Frans: Perseus-gambiet",
"Frans: Queen's Knight",
"Frans: Reversed Philidor Formation",
"Frans: Réti-Spielmann-aanval",
"Frans: Schlechter-variant",
"Frans: St. George-verdediging",
"Frans: St. George-verdediging, Sanky-George-gambiet",
"Frans: St. George-verdediging, St. George-gambiet",
"Frans: St. George-verdediging, Three Pawn-aanval",
"Frans: St. George-verdediging, Traditional-variant",
"Frans: Steiner-variant",
"Frans: Steinitz-aanval",
"Frans: Two Knights-variant",
"Frans: Wing-gambiet",
"Rat-verdediging: Small Center-verdediging",
"Frans: ruilvariant",
"Frans: ruilvariant, Bogoljubow-variant",
"Frans: ruilvariant, Monte Carlo-variant",
"Frans: ruilvariant, Svenonius-variant",
"Frans: opmarsvariant",
"Frans: opmarsvariant, Euwe-variant",
"Frans: opmarsvariant, Extended Bishop Swap",
"Frans: opmarsvariant, Frenkel-gambiet",
"Frans: opmarsvariant, Kupreichik-variant",
"Frans: opmarsvariant, Lputian-variant",
"Frans: opmarsvariant, hoofdvariant",
"Frans: opmarsvariant, Milner-Barry-gambiet",
"Frans: opmarsvariant, Milner-Barry-gambiet, Hector-variant",
"Frans: opmarsvariant, Nimzowitsch-aanval",
"Frans: opmarsvariant, Nimzowitsch-gambiet",
"Frans: opmarsvariant, Nimzowitsch-systeem",
"Frans: opmarsvariant, Paulsen-aanval",
"Frans: opmarsvariant, Ruisdonk-gambiet",
"Frans: opmarsvariant, Steinitz-variant",
"Frans: opmarsvariant, Wade-variant",
"Frans: Tarrasch-variant",
"Frans: Tarrasch-variant, Guimard-verdediging",
"Frans: Tarrasch-variant, Guimard-verdediging, Thunderbunny-variant",
"Frans: Tarrasch-variant, Haberditz-variant",
"Frans: Tarrasch-variant, Modern-systeem",
"Frans: Tarrasch-variant, Morozevich-variant",
"Frans: Tarrasch-variant, Guimard-verdediging, hoofdvariant",
"Frans: Tarrasch-variant, Botvinnik-variant",
"Frans: Tarrasch-variant, gesloten-variant",
"Frans: Tarrasch-variant, Pawn Center-variant",
"Frans: Tarrasch-variant, Chistyakov-verdediging",
"Frans: Tarrasch-variant, Eliskases-variant",
"Frans: Tarrasch-variant, open-systeem",
"Frans: Tarrasch-variant, open-systeem, Euwe-Keres-variant",
"Frans: Tarrasch-variant, open-systeem, Shaposhnikov-gambiet",
"Frans: Tarrasch-variant, open-systeem, Süchting-variant",
"Frans: Tarrasch-variant, open-systeem, opmarsvariant",
"Frans: Tarrasch-variant, open-systeem, hoofdvariant",
"Frans: Hecht-Reefschläger-variant",
"Frans: Marshall-gambiet",
"Frans: Paulsen-variant",
"Frans: Rubinstein-variant",
"Frans: Rubinstein-variant, Blackburne-verdediging",
"Frans: Rubinstein-variant, Capablanca-variant",
"Frans: Rubinstein-variant, Ellis-gambiet",
"Frans: Rubinstein-variant, Fort Knox-variant",
"Frans: Rubinstein-variant, Kasparov-aanval",
"Frans: Rubinstein-variant, Maric-variant",
"Frans: klassieke variant",
"Frans: klassieke variant, Delayed ruilvariant",
"Frans: klassieke variant, Shirov-Anand-variant",
"Frans: klassieke variant, Steinitz-variant",
"Frans: klassieke variant, Swiss-variant",
"Frans: Henneberger-variant",
"Frans: Steinitz-variant",
"Frans: Steinitz-variant, Boleslavsky-variant",
"Frans: Steinitz-variant, Bradford-aanval-variant",
"Frans: Steinitz-variant, Gledhill-aanval",
"Frans: Classical, 4. Bg5",
"Frans: McCutcheon-variant",
"Frans: McCutcheon-variant, opmarsvariant",
"Frans: McCutcheon-variant, Bernstein-variant",
"Frans: McCutcheon-variant, Bogoljubow-variant",
"Frans: McCutcheon-variant, Chigorin-variant",
"Frans: McCutcheon-variant, Dr. Olland-variant",
"Frans: McCutcheon-variant, ruilvariant",
"Frans: McCutcheon-variant, Janowski-variant",
"Frans: McCutcheon-variant, Lasker-variant",
"Frans: McCutcheon-variant, Tartakower-variant",
"Frans: Alekhine-Chatard-aanval",
"Frans: Alekhine-Chatard-aanval, Albin-Chatard-gambiet",
"Frans: Alekhine-Chatard-aanval, Breyer-variant",
"Frans: Alekhine-Chatard-aanval, Maróczy-variant",
"Frans: Alekhine-Chatard-aanval, Spielmann-variant",
"Frans: Alekhine-Chatard-aanval, Teichmann-variant",
"Frans: klassieke variant, Burn-variant",
"Frans: klassieke variant, Burn-variant, hoofdvariant",
"Frans: klassieke variant, Burn-variant, Morozevich-variant",
"Frans: klassieke variant, Frankfurt-variant",
"Frans: klassieke variant, Normal-variant",
"Frans: klassieke variant, Richter-aanval",
"Frans: klassieke variant, Tartakower-variant",
"Frans: klassieke variant, Vistaneckis-variant",
"Frans: klassieke variant, Alapin-variant",
"Frans: klassieke variant, Pollock-variant",
"Frans: klassieke variant, Rubinstein-variant",
"Frans: klassieke variant, Tarrasch-variant",
"Frans: McCutcheon-variant, Wolf-gambiet",
"Frans: Winawer-variant",
"Frans: Winawer-variant, Alekhine-gambiet aangenomen",
"Frans: Winawer-variant, Alekhine-gambiet, Kan-variant",
"Frans: Winawer-variant, Alekhine-Maróczy-gambiet",
"Frans: Winawer-variant, Delayed ruilvariant",
"Frans: Winawer-variant, ruilvariant, Canal-aanval",
"Frans: Winawer-variant, Fingerslip-variant",
"Frans: Winawer-variant, Fingerslip-variant, Kunin Double-gambiet",
"Frans: Winawer-variant, Fingerslip-variant, hoofdvariant",
"Frans: Winawer-variant, Fingerslip-variant, Schwarz's-variant",
"Frans: Winawer-variant, Kondratiyev-variant",
"Frans: Winawer-variant, Winckelmann-Reimer-gambiet",
"Frans: Winawer-variant, opmarsvariant",
"Frans: Winawer-variant, Petrosian-variant",
"Frans: Winawer-variant, opmarsvariant, Moscow-variant",
"Frans: Winawer-variant, Bogoljubow-variant",
"Frans: Winawer-variant, Bogoljubow-variant, Icelandic-verdediging",
"Frans: Winawer-variant, Maróczy-Wallis-variant",
"Frans: Winawer-variant, Retreat-variant",
"Frans: Winawer-variant, Retreat-variant, Armenian-variant",
"Frans: Winawer-variant, opmarsvariant, with Bd3",
"Frans: Winawer-variant, opmarsvariant, with h4",
"Frans: Winawer-variant, klassieke variant",
"Frans: Winawer-variant, Eingorn-variant",
"Frans: Winawer-variant, Poisoned Pawn-variant",
"Frans: Winawer-variant, Portisch-Hook-variant",
"Frans: Winawer-variant, Warsaw-variant",
"Frans: Winawer-variant, opmarsvariant, Smyslov-variant",
"Frans: Winawer-variant, Positional-variant",
"Barnes-opening: Walkerling",
"Bongcloud-aanval",
"Center-opening",
"Engels: The Whale",
"Koningspion: Alapin-opening",
"Koningspion: Bavarian-gambiet",
"Koningspion: Beyer-gambiet",
"Koningspion: Clam-variant, King's-gambiet Reversed",
"Koningspion: Clam-variant, Radisch-gambiet",
"Koningspion: King's Head-opening",
"Koningspion: Leonardis-variant",
"Koningspion: MacLeod-aanval",
"Koningspion: MacLeod-aanval, Lasa-gambiet",
"Koningspion: MacLeod-aanval, Norwalde-gambiet",
"Koningspion: Mengarini's-opening",
"Koningspion: Napoleon-aanval",
"Koningspion: Philidor-gambiet",
"Koningspion: Tortoise-opening",
"Koningspion: Wayward Queen-aanval",
"Koningspion: Wayward Queen-aanval, Kiddie-tegengambiet",
"Koningspion: Wayward Queen-aanval, Mellon-gambiet",
"Koningspion: Weber-gambiet",
"King's Pawn-opening",
"King's Pawn-opening: Speers",
"King's Pawn-opening: Van Hooydoon-gambiet",
"Portugees",
"Portugees: Miguel-gambiet",
"Portugees: Portuguese-gambiet",
"Center-opening aangenomen",
"Center-opening: Halasz-McDonnell-gambiet",
"Center-opening: Halasz-McDonnell-gambiet, Crocodile-variant",
"Center-opening: Kieseritzky-variant",
"Center-opening: Lanc-Arnold-gambiet",
"Center-opening: Lanc-Arnold-gambiet, Schippler-gambiet",
"Center-opening: Ross-gambiet",
"Center-opening: von der Lasa-gambiet",
"Deens gambiet",
"Danish-gambiet aangenomen",
"Danish-gambiet aangenomen: Chigorin-verdediging",
"Danish-gambiet aangenomen: Klassieke verdediging",
"Danish-gambiet aangenomen: Copenhagen-verdediging",
"Danish-gambiet aangenomen: Schlechter-verdediging",
"Danish-gambiet aangenomen: Svenonius-verdediging",
"Danish-gambiet geweigerd: Sörensen-verdediging",
"Center-opening: Berger-variant",
"Center-opening: Charousek-variant",
"Center-opening: Hall-variant",
"Center-opening: Normal-variant",
"Center-opening: Paulsen-aanval-variant",
"Center-opening: l'Hermet-variant",
"Loperopening",
"Loperopening: Anderssen-gambiet",
"Loperopening: Boi-variant",
"Loperopening: Calabrese-tegengambiet",
"Loperopening: Calabrese-tegengambiet, Jaenisch-variant",
"Loperopening: Khan-gambiet",
"Loperopening: Lewis-tegengambiet",
"Loperopening: Lewis-tegengambiet, Walker-variant",
"Loperopening: Lewis-gambiet",
"Loperopening: Lopez-gambiet",
"Loperopening: Lopez-variant",
"Loperopening: Lopez-variant, Lopez-gambiet",
"Loperopening: McDonnell-gambiet",
"Loperopening: McDonnell-gambiet, La Bourdonnais-Denker-gambiet",
"Loperopening: McDonnell-gambiet, McDonnell Double-gambiet",
"Loperopening: Philidor Counterattack",
"Loperopening: Philidor-variant",
"Loperopening: Pratt-variant",
"Loperopening: Stein-gambiet",
"Loperopening: Thorold-gambiet",
"Loperopening: del Rio-variant",
"Loperopening: Berlin-verdediging",
"Loperopening: Berlin-verdediging, Greco-gambiet",
"Loperopening: Kitchener Folly",
"Loperopening: Krejcik-gambiet",
"Loperopening: Pachman-gambiet",
"Loperopening: Paulsen-verdediging",
"Loperopening: Ponziani-gambiet",
"Loperopening: Urusov-gambiet, Panov-variant",
"Loperopening: Vienna Hybrid",
"Loperopening: Warsaw-gambiet",
"Vienna-gambiet, with Max Lange-verdediging",
"Vienna-gambiet, with Max Lange-verdediging: Cunningham-verdediging",
"Vienna-gambiet, with Max Lange-verdediging: Hamppe-Allgaier-gambiet",
"Vienna-gambiet, with Max Lange-verdediging: Hamppe-Allgaier-gambiet, Alapin-variant",
"Vienna-gambiet, with Max Lange-verdediging: Hamppe-Muzio-gambiet",
"Vienna-gambiet, with Max Lange-verdediging: Knight-variant",
"Vienna-gambiet, with Max Lange-verdediging: Pierce-gambiet",
"Vienna-gambiet, with Max Lange-verdediging: Quelle-gambiet",
"Vienna-gambiet, with Max Lange-verdediging: Steinitz-gambiet",
"Vienna-gambiet, with Max Lange-verdediging: Steinitz-gambiet, Fraser-Minckwitz-verdediging",
"Vienna-gambiet, with Max Lange-verdediging: Steinitz-gambiet, hoofdvariant",
"Vienna-gambiet, with Max Lange-verdediging: Steinitz-gambiet, Paulsen-verdediging",
"Vienna-gambiet, with Max Lange-verdediging: Steinitz-gambiet, Sörensen-verdediging",
"Vienna-gambiet, with Max Lange-verdediging: Steinitz-gambiet, Zukertort-verdediging",
"Weens",
"Weens: Anderssen-verdediging",
"Weens: Fyfe-gambiet",
"Weens: Giraffe-aanval",
"Weens: Hamppe-Meitner-variant",
"Weens: Hamppe-Muzio-gambiet",
"Weens: Max Lange-verdediging",
"Weens: Omaha-gambiet",
"Weens: Paulsen-variant",
"Weens: Paulsen-variant, Mariotti-gambiet",
"Weens: Philidor-tegengambiet",
"Weens: Stanley-variant, Meitner-Mieses-gambiet",
"Weens: Zhuravlev-tegengambiet",
"Loperopening: Horwitz-gambiet",
"Loperopening: Vienna Hybrid, Spielmann-aanval",
"Weens: Falkbeer-variant",
"Weens: Mengarini-variant",
"Weens: Mieses-variant",
"Weens: Mieses-variant, Erben-gambiet",
"Weens: Paulsen-variant, Pollock-gambiet",
"Weens: Stanley-variant",
"Weens: Stanley-variant, Eifel-gambiet",
"Weens: Stanley-variant, Reversed Spanish",
"Loperopening: Boden-Kieseritzky-gambiet",
"Loperopening: Boden-Kieseritzky-gambiet, Lichtenhein-verdediging",
"Weens: Adams'-gambiet",
"Weens: Frankenstein-Dracula-variant",
"Weens: Stanley-variant, Alekhine-variant",
"Weens: Stanley-variant, Monster geweigerd",
"Loperopening: Vienna Hybrid, Hromádka-variant",
"Weens: Stanley-variant, Bronstein-gambiet",
"Weens: Stanley-variant, Three Knights-variant",
"Weens: Heyde-variant",
"Weens: Vienna-gambiet",
"Weens: Vienna-gambiet, Bardeleben-variant",
"Weens: Vienna-gambiet, Breyer-variant",
"Weens: Vienna-gambiet, Kaufmann-variant",
"Weens: Vienna-gambiet, hoofdvariant",
"Weens: Vienna-gambiet, Modern-variant",
"Weens: Vienna-gambiet, Paulsen-aanval",
"Weens: Vienna-gambiet, Steinitz-variant",
"Koningsgambiet",
"Geweigerd koningsgambiet: klassieke variant",
"Geweigerd koningsgambiet: klassieke variant, Euwe-aanval",
"Geweigerd koningsgambiet: klassieke variant, Rotlewi-tegengambiet",
"Geweigerd koningsgambiet: klassieke variant, Rubinstein-tegengambiet",
"Geweigerd koningsgambiet: klassieke variant, Walthoffen-aanval",
"Geweigerd koningsgambiet: Classical, Hanham-variant",
"Geweigerd koningsgambiet: Classical, Réti-variant",
"Geweigerd koningsgambiet: Classical, Soldatenkov-variant",
"Geweigerd koningsgambiet: Hobbs-Zilbermints-gambiet",
"Geweigerd koningsgambiet: Keene-verdediging",
"Geweigerd koningsgambiet: Keene's-verdediging",
"Geweigerd koningsgambiet: Mafia-verdediging",
"Geweigerd koningsgambiet: Miles-verdediging",
"Geweigerd koningsgambiet: Norwalde-variant",
"Geweigerd koningsgambiet: Norwalde-variant, Bücker-gambiet",
"Geweigerd koningsgambiet: Norwalde-variant, Schubert-variant",
"Geweigerd koningsgambiet: Panteldakis-tegengambiet",
"Geweigerd koningsgambiet: Panteldakis-tegengambiet, Greco-variant",
"Geweigerd koningsgambiet: Panteldakis-tegengambiet, Pawn Sacrifice-variant",
"Geweigerd koningsgambiet: Panteldakis-tegengambiet, Schiller's-verdediging",
"Geweigerd koningsgambiet: Panteldakis-tegengambiet, Shirazi-variant",
"Geweigerd koningsgambiet: Panteldakis-tegengambiet, Symmetrical-variant",
"Geweigerd koningsgambiet: Petrov's-verdediging",
"Geweigerd koningsgambiet: Queen's Knight-verdediging",
"Geweigerd koningsgambiet: Senechaud-tegengambiet",
"Geweigerd koningsgambiet: Soller-Zilbermints-gambiet",
"Geweigerd koningsgambiet: Zilbermints Double-tegengambiet",
"Geweigerd koningsgambiet: Zilbermints Double-gambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet aangenomen",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Anderssen-aanval",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Blackburne-aanval",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Charousek-gambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Charousek-gambiet, Morphy-verdediging",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Hinrichsen-gambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Miles-gambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Milner-Barry-variant",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Modern Transfer",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Nimzowitsch-Marshall-tegengambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Pickler-gambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Rubinstein-variant",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Staunton-variant",
"Van Geet-opening: Grünfeld-verdediging, Steiner-gambiet",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Charousek-gambiet aangenomen",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Charousek-gambiet, Keres-variant",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Charousek-gambiet, hoofdvariant",
"Geweigerd koningsgambiet: Falkbeer-tegengambiet, Charousek-gambiet, Old-variant",
"Aangenomen koningsgambiet",
"Aangenomen koningsgambiet: Basman-gambiet",
"Aangenomen koningsgambiet: Bishop's-gambiet",
"Aangenomen koningsgambiet: Bishop's-gambiet, Anderssen-verdediging",
"Aangenomen koningsgambiet: Bishop's-gambiet, Anderssen-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Bledow-tegengambiet",
"Aangenomen koningsgambiet: Bishop's-gambiet, Bledow-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Boden-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Bogoljubow-verdediging",
"Aangenomen koningsgambiet: Bishop's-gambiet, Bogoljubow-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Boren-Svenonius-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Bryan-tegengambiet",
"Aangenomen koningsgambiet: Bishop's-gambiet, Chigorin's-aanval",
"Aangenomen koningsgambiet: Bishop's-gambiet, Klassieke verdediging",
"Aangenomen koningsgambiet: Bishop's-gambiet, Klassieke verdediging, Cozio-aanval",
"Aangenomen koningsgambiet: Bishop's-gambiet, Cozio-verdediging",
"Aangenomen koningsgambiet: Bishop's-gambiet, Cozio-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, First Jaenisch-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Fraser-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Gianutio-gambiet",
"Aangenomen koningsgambiet: Bishop's-gambiet, Greco-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Grimm-aanval",
"Aangenomen koningsgambiet: Bishop's-gambiet, Kieseritzky-gambiet",
"Aangenomen koningsgambiet: Bishop's-gambiet, Lopez-verdediging",
"Aangenomen koningsgambiet: Bishop's-gambiet, Lopez-variant",
"Aangenomen koningsgambiet: Bishop's-gambiet, Maurian-verdediging",
"Aangenomen koningsgambiet: Bishop's-gambiet, McDonnell-aanval",
"Aangenomen koningsgambiet: Bishop's-gambiet, Paulsen-aanval",
"Aangenomen koningsgambiet: Bishop's-gambiet, Steinitz-verdediging",
"Aangenomen koningsgambiet: Breyer-gambiet",
"Aangenomen koningsgambiet: Carrera-gambiet",
"Aangenomen koningsgambiet: Dodo-variant",
"Aangenomen koningsgambiet: Eisenberg-variant",
"Aangenomen koningsgambiet: Gaga-gambiet",
"Aangenomen koningsgambiet: Lopez-Gianutio-tegengambiet, Hein-variant",
"Aangenomen koningsgambiet: Orsini-gambiet",
"Aangenomen koningsgambiet: Paris-gambiet",
"Aangenomen koningsgambiet: Schurig-gambiet, with Bb5",
"Aangenomen koningsgambiet: Schurig-gambiet, with Bd3",
"Aangenomen koningsgambiet: Stamma-gambiet",
"Aangenomen koningsgambiet: Tartakower-gambiet",
"Aangenomen koningsgambiet: Tartakower-gambiet, Weiss-verdediging",
"Aangenomen koningsgambiet: Tumbleweed",
"Aangenomen koningsgambiet: Villemson-gambiet",
"Aangenomen koningsgambiet: Becker-verdediging",
"Aangenomen koningsgambiet: Bonsch-Osmolovsky-variant",
"Aangenomen koningsgambiet: Fischer-verdediging",
"Aangenomen koningsgambiet: Fischer-verdediging, Schulder-gambiet",
"Aangenomen koningsgambiet: Fischer-verdediging, Spanish-variant",
"Aangenomen koningsgambiet: Gianutio-tegengambiet",
"Aangenomen koningsgambiet: Greco-gambiet",
"Aangenomen koningsgambiet: King's Knight's-gambiet",
"Aangenomen koningsgambiet: MacLeod-verdediging",
"Aangenomen koningsgambiet: Schallopp-verdediging",
"Aangenomen koningsgambiet: Schallopp-verdediging, Tashkent-aanval",
"Aangenomen koningsgambiet: Wagenbach-verdediging",
"Aangenomen koningsgambiet: Cunningham-verdediging",
"Aangenomen koningsgambiet: Cunningham-verdediging, Bertin-gambiet",
"Aangenomen koningsgambiet: Cunningham-verdediging, McCormick-verdediging",
"Aangenomen koningsgambiet: Abbazia-verdediging",
"Aangenomen koningsgambiet: Abbazia-verdediging, hoofdvariant",
"Aangenomen koningsgambiet: Modern-verdediging",
"Aangenomen koningsgambiet: Australian-gambiet",
"Aangenomen koningsgambiet: Blachly-gambiet",
"Aangenomen koningsgambiet: Double Muzio-gambiet, Bello-gambiet",
"Aangenomen koningsgambiet: Ghulam-Kassim-gambiet",
"Aangenomen koningsgambiet: Kotov-gambiet",
"Aangenomen koningsgambiet: Lolli-gambiet",
"Aangenomen koningsgambiet: McDonnell-gambiet",
"Aangenomen koningsgambiet: Middleton-tegengambiet",
"Aangenomen koningsgambiet: Muzio-gambiet aangenomen, From's-verdediging",
"Aangenomen koningsgambiet: Muzio-gambiet, Brentano-verdediging",
"Aangenomen koningsgambiet: Muzio-gambiet, Holloway-verdediging",
"Aangenomen koningsgambiet: Muzio-gambiet, Kling and Horwitz Counterattack",
"Aangenomen koningsgambiet: Muzio-gambiet, Sarratt-verdediging",
"Aangenomen koningsgambiet: Muzio-gambiet, Wild Muzio-gambiet",
"Aangenomen koningsgambiet: Quaade-gambiet",
"Aangenomen koningsgambiet: Rosentreter-gambiet",
"Aangenomen koningsgambiet: Rosentreter-gambiet, Bird-gambiet",
"Aangenomen koningsgambiet: Rosentreter-gambiet, Sörensen-gambiet",
"Aangenomen koningsgambiet: Rosentreter-gambiet, Testa-variant",
"Aangenomen koningsgambiet: Salvio-gambiet",
"Aangenomen koningsgambiet: Salvio-gambiet, Anderssen Counterattack",
"Aangenomen koningsgambiet: Salvio-gambiet, Cochrane-gambiet",
"Aangenomen koningsgambiet: Salvio-gambiet, Santa Maria-verdediging",
"Aangenomen koningsgambiet: Salvio-gambiet, Silberschmidt-verdediging",
"Aangenomen koningsgambiet: Salvio-gambiet, Viennese-variant",
"Aangenomen koningsgambiet: Silberschmidt-gambiet",
"Aangenomen koningsgambiet: Sörensen-gambiet",
"Aangenomen koningsgambiet: Hanstein-gambiet",
"Aangenomen koningsgambiet: Mayet-gambiet",
"Aangenomen koningsgambiet: Philidor-gambiet",
"Aangenomen koningsgambiet: Philidor-gambiet, Schultz-variant",
"Aangenomen koningsgambiet: Traditional-variant",
"Aangenomen koningsgambiet: Allgaier-gambiet",
"Aangenomen koningsgambiet: Allgaier-gambiet, Thorold-aanval",
"Aangenomen koningsgambiet: Allgaier-gambiet, Urusov-aanval",
"Aangenomen koningsgambiet: Allgaier, Blackburne-gambiet",
"Aangenomen koningsgambiet: Allgaier, Schlechter-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Anderssen-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Berlin-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Berlin-verdediging, Rubinstein-variant",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Berlin-verdediging, de Riviere-variant",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Brentano-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Cotter-gambiet",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Kolisch-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Long Whip",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Neumann-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Paulsen-verdediging",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Paulsen-verdediging Deferred",
"Aangenomen koningsgambiet: Kieseritzky-gambiet, Rosenthal-verdediging",
"Aangenomen koningsgambiet: Kieseritzky, Polerio-verdediging",
"Aangenomen koningsgambiet: Kieseritzky, Salvio-verdediging, Cozio-variant",
"Elephant-gambiet",
"Elephant-gambiet: Maróczy-gambiet",
"Elephant-gambiet: Paulsen-tegengambiet",
"Elephant-gambiet: Wasp-variant",
"Gunderam-verdediging",
"Koningspaardopening",
"Koningspion: Busch-Gass-gambiet",
"Koningspion: Busch-Gass-gambiet, Chiodini-gambiet",
"Koningspion: Damiano-verdediging",
"Koningspion: Damiano-verdediging, Damiano-gambiet",
"Koningspion: Damiano-verdediging, Damiano-gambiet, Chigorin-gambiet",
"Koningspion: Gunderam-verdediging, Gunderam-gambiet",
"Koningspion: Gunderam-gambiet",
"Koningspion: La Bourdonnais-gambiet",
"Koningspion: McConnell-verdediging",
"Latvian-gambiet",
"Latvian-gambiet aangenomen",
"Latvian-gambiet aangenomen: Bilguer-variant",
"Latvian-gambiet aangenomen: Bronstein-aanval",
"Latvian-gambiet aangenomen: Bronstein-gambiet",
"Latvian-gambiet aangenomen: Foltys-variant",
"Latvian-gambiet aangenomen: Foltys-Leonhardt-variant",
"Latvian-gambiet aangenomen: Leonhardt-variant",
"Latvian-gambiet aangenomen: hoofdvariant",
"Latvian-gambiet aangenomen: Nimzowitsch-aanval",
"Latvian-gambiet: Behting-variant",
"Latvian-gambiet: Corkscrew-tegengambiet",
"Latvian-gambiet: Corkscrew-gambiet",
"Latvian-gambiet: Diepstraten-tegengambiet",
"Latvian-gambiet: Fraser-verdediging",
"Latvian-gambiet: Greco-variant",
"Latvian-gambiet: Lobster-gambiet",
"Latvian-gambiet: Mason-tegengambiet",
"Latvian-gambiet: Mayet-aanval",
"Latvian-gambiet: Mayet-aanval, Morgado-verdediging",
"Latvian-gambiet: Mayet-aanval, Poisoned Pawn-variant",
"Latvian-gambiet: Mayet-aanval, Polerio-Svedenborg-variant",
"Latvian-gambiet: Mayet-aanval, Strautins-gambiet",
"Latvian-gambiet: Mlotkowski-variant",
"Latvian-gambiet: Senechaud-gambiet",
"Philidor-verdediging",
"Philidor-verdediging: Albin-Blackburne-gambiet",
"Philidor-verdediging: Bird-gambiet",
"Philidor-verdediging: Boden-variant",
"Philidor-verdediging: ruilvariant",
"Philidor-verdediging: Hanham-variant",
"Philidor-verdediging: Hanham-variant, Delmar-variant",
"Philidor-verdediging: Hanham-variant, Krause-variant",
"Philidor-verdediging: Hanham-variant, Schlechter-variant",
"Philidor-verdediging: Hanham-variant, Sharp-variant",
"Philidor-verdediging: Hanham-variant, Steiner-variant",
"Philidor-verdediging: Hanham, Kmoch-variant",
"Philidor-verdediging: Larsen-variant",
"Philidor-verdediging: Lion-variant",
"Philidor-verdediging: Lion-variant, Bishop Sacrifice",
"Philidor-verdediging: Lion-variant, Delayed Bishop Sacrifice",
"Philidor-verdediging: Lion-variant, Lion's Claw, with Bc4 and h6",
"Philidor-verdediging: Lion-variant, Lion's Claw, with Be2 and c6",
"Philidor-verdediging: Lion-variant, Shirov-gambiet",
"Philidor-verdediging: Lopez-tegengambiet",
"Philidor-verdediging: Lopez-tegengambiet, Jaenisch-variant",
"Philidor-verdediging: Morphy-gambiet",
"Philidor-verdediging: Nimzowitsch-variant",
"Philidor-verdediging: Nimzowitsch-variant, Klein-variant",
"Philidor-verdediging: Nimzowitsch-variant, Rellstab-variant",
"Philidor-verdediging: Nimzowitsch-variant, Sokolsky-variant",
"Philidor-verdediging: Nimzowitsch, Larobok-variant",
"Philidor-verdediging: Nimzowitsch, Locock-variant",
"Philidor-verdediging: Paulsen-aanval",
"Philidor-verdediging: Philidor-tegengambiet",
"Philidor-verdediging: Philidor-tegengambiet, Berger-variant",
"Philidor-verdediging: Philidor-tegengambiet, Zukertort-variant",
"Philidor-verdediging: Philidor-tegengambiet, del Rio-aanval",
"Philidor-verdediging: Philidor-gambiet",
"Philidor-verdediging: Steinitz-variant",
"Petrov's-verdediging",
"Petrov's-verdediging: Klassieke aanval",
"Petrov's-verdediging: Klassieke aanval, gesloten-variant",
"Petrov's-verdediging: Klassieke aanval, Marshall-variant",
"Petrov's-verdediging: Klassieke aanval, Mason-variant",
"Petrov's-verdediging: Klassieke aanval, Mason-Showalter-variant",
"Petrov's-verdediging: Cochrane-gambiet",
"Petrov's-verdediging: Cochrane-gambiet, Bishop Check-variant",
"Petrov's-verdediging: Cochrane-gambiet, Center-variant",
"Petrov's-verdediging: Cozio-aanval",
"Petrov's-verdediging: Damiano-variant",
"Petrov's-verdediging: Damiano-variant, Kholmov-gambiet",
"Petrov's-verdediging: French-aanval",
"Petrov's-verdediging: Italian-variant",
"Petrov's-verdediging: Karklins-Martinovsky-variant",
"Petrov's-verdediging: Kaufmann-aanval",
"Petrov's-verdediging: Millennium-aanval",
"Petrov's-verdediging: Moody-gambiet",
"Petrov's-verdediging: Nimzowitsch-aanval",
"Petrov's-verdediging: Paulsen-aanval",
"Petrov's-verdediging: Stafford-gambiet",
"Petrov's-verdediging: Stafford-gambiet aangenomen",
"Petrov's-verdediging: Three Knights-opening",
"Loperopening: Urusov-gambiet",
"Loperopening: Urusov-gambiet, Keidansky-gambiet",
"Petrov's-verdediging: Modern-aanval",
"Petrov's-verdediging: Modern-aanval, Bardeleben-variant",
"Petrov's-verdediging: Modern-aanval, Center-aanval",
"Petrov's-verdediging: Modern-aanval, Center-variant",
"Petrov's-verdediging: Modern-aanval, Murrey-variant",
"Petrov's-verdediging: Modern-aanval, Steinitz-variant",
"Petrov's-verdediging: Modern-aanval, Symmetrical-variant",
"Petrov's-verdediging: Modern-aanval, Tal-gambiet",
"Petrov's-verdediging: Modern-aanval, Trifunovic-variant",
"Dresden-opening: The Goblin",
"Irish-gambiet",
"Koningspaardopening: Konstantinopolsky",
"Koningspaardopening: Normal-variant",
"Koningspion: Dresden-opening",
"Koningspion: Pachman Wing-gambiet",
"Koningspion: Schulze-Müller-gambiet",
"Koningspion: Tayler-opening",
"Koningspion: Tayler-opening, Basman-gambiet",
"Koningspion: Tayler-opening, Inverted Hanham",
"Latvian-gambiet: Clam-gambiet",
"Ponziani-opening",
"Ponziani-opening: Caro-gambiet",
"Ponziani-opening: Jaenisch Counterattack",
"Ponziani-opening: Leonhardt-variant",
"Ponziani-opening: Neumann-gambiet",
"Ponziani-opening: Ponziani-tegengambiet",
"Ponziani-opening: Ponziani-tegengambiet, Schmidt-aanval",
"Ponziani-opening: Romanishin-variant",
"Ponziani-opening: Réti-variant",
"Ponziani-opening: Spanish-variant",
"Ponziani-opening: Spanish-variant, Harrwitz-aanval, Nikitin-gambiet",
"Ponziani-opening: Steinitz-variant",
"Ponziani-opening: Vukovic-gambiet",
"Schots",
"Schots: Benima-verdediging",
"Schots: Cochrane-variant",
"Schots: Göring-gambiet",
"Schots: Göring-gambiet, Bardeleben-variant",
"Schots: Göring-gambiet, Double Pawn Sacrifice",
"Schots: Göring-gambiet, hoofdvariant",
"Schots: Haxo-gambiet",
"Schots: Lolli-variant",
"Schots: Napoleon-gambiet",
"Schots: Relfsson-gambiet",
"Schots: Scotch-gambiet",
"Schots: Scotch-gambiet, opmarsvariant",
"Schots: Scotch-gambiet, Cochrane-Anderssen-variant",
"Schots: Scotch-gambiet, Dubois Réti-verdediging",
"Schots: Scotch-gambiet, Göring-gambiet geweigerd",
"Schots: Scotch-gambiet, Kingside-variant",
"Schots: Scotch-gambiet, London-verdediging",
"Schots: Scotch-gambiet, Sarratt-variant",
"Schots: Vitzthum-aanval",
"Schots: Alekhine-gambiet",
"Schots: Blumenfeld-aanval",
"Schots: Braune-variant",
"Schots: klassieke variant",
"Schots: klassieke variant, Blackburne-aanval",
"Schots: klassieke variant, Intermezzo-variant",
"Schots: klassieke variant, Millennium-variant",
"Schots: Fraser-variant",
"Schots: Ghulam-Kassim-variant",
"Schots: Horwitz-aanval",
"Schots: Malaniuk-variant",
"Schots: Meitner-variant",
"Schots: Mieses-variant",
"Schots: Modern-verdediging",
"Schots: Paulsen-aanval",
"Schots: Paulsen-variant",
"Schots: Paulsen, Gunsberg-verdediging",
"Schots: Potter-variant",
"Schots: Romanishin-variant",
"Schots: Schmidt-variant",
"Schots: Steinitz-variant",
"Schots: Tartakower-variant",
"Driepaardenspel",
"Driepaardenspel: Schlechter-variant",
"Driepaardenspel: Steinitz-verdediging",
"Driepaardenspel: Steinitz-Rosenthal-variant",
"Driepaardenspel: Winawer-verdediging",
"Vierpaardenspel",
"Vierpaardenspel: Glek-systeem",
"Vierpaardenspel: Gunsberg-variant",
"Vierpaardenspel: Gunsberg-variant, Provincial-opening",
"Vierpaardenspel: Halloween-gambiet",
"Vierpaardenspel: Italian-variant",
"Vierpaardenspel: Italian-variant, Noa-gambiet",
"Vierpaardenspel: Naroditsky-variant",
"Vierpaardenspel: Scotch-variant",
"Vierpaardenspel: Scotch-variant aangenomen",
"Vierpaardenspel: Scotch-variant, Belgrade-gambiet",
"Vierpaardenspel: Scotch-variant, Belgrade-gambiet, Modern-verdediging",
"Vierpaardenspel: Scotch-variant, Krause-gambiet",
"Vierpaardenspel: Scotch-variant, Krause-gambiet, Leonhardt-verdediging",
"Vierpaardenspel: Scotch-variant, Oxford-gambiet",
"Vierpaardenspel: Scotch-variant, Schmid-verdediging",
"Vierpaardenspel: Spanish-variant",
"Vierpaardenspel: Spanish-variant, klassieke variant",
"Vierpaardenspel: Spanish-variant, Ranken-variant",
"Vierpaardenspel: Spanish-variant, Rubinstein-variant",
"Vierpaardenspel: Spanish-variant, Rubinstein-variant aangenomen",
"Vierpaardenspel: Spanish-variant, Rubinstein-variant, Henneberger-variant",
"Vierpaardenspel: Spanish-variant, Rubinstein-variant, Marshall-gambiet",
"Vierpaardenspel: Spanish-variant, Rubinstein-variant, Marshall-variant",
"Vierpaardenspel: Spanish-variant, Alatortsev-variant",
"Vierpaardenspel: Spanish-variant, Double Spanish",
"Vierpaardenspel: Spanish-variant, Gunsberg Counterattack",
"Vierpaardenspel: Spanish-variant, Nimzowitsch-variant",
"Vierpaardenspel: Spanish-variant, Svenonius-variant",
"Vierpaardenspel: Spanish-variant, Symmetrical-variant",
"Vierpaardenspel: Spanish-variant, Symmetrical-variant, Tarrasch-variant",
"Italiaans",
"Italiaans: Anti-Fried Liver-verdediging",
"Italiaans: Blackburne-Kostić-gambiet",
"Italiaans: klassieke variant, Albin-gambiet",
"Italiaans: Deutz-gambiet",
"Italiaans: Giuoco Pianissimo",
"Italiaans: Giuoco Pianissimo, Canal-variant",
"Italiaans: Giuoco Pianissimo, Dubois-variant",
"Italiaans: Giuoco Pianissimo, Italian Four Knights-variant",
"Italiaans: Giuoco Pianissimo, Lucchini-gambiet",
"Italiaans: Giuoco Pianissimo, Normal",
"Italiaans: Giuoco Piano",
"Italiaans: Hungarian-verdediging",
"Italiaans: Hungarian-verdediging, Tartakower-variant",
"Italiaans: Jerome-gambiet",
"Italiaans: Paris-verdediging",
"Italiaans: Rosentreter-gambiet",
"Italiaans: Rousseau-gambiet",
"Italiaans: Evans-gambiet",
"Italiaans: Evans-gambiet aangenomen",
"Italiaans: Evans-gambiet geweigerd",
"Italiaans: Evans-gambiet geweigerd, Cordel-variant",
"Italiaans: Evans-gambiet geweigerd, Hirschbach-variant",
"Italiaans: Evans-gambiet geweigerd, Lange-variant",
"Italiaans: Evans-gambiet geweigerd, Showalter-variant",
"Italiaans: Evans-gambiet, Anderssen-variant",
"Italiaans: Evans-gambiet, Anderssen-variant, Cordel-variant",
"Italiaans: Evans-gambiet, Fontaine-tegengambiet",
"Italiaans: Evans-gambiet, Hein-tegengambiet",
"Italiaans: Evans-gambiet, Mayet-verdediging",
"Italiaans: Evans-gambiet, McDonnell-verdediging",
"Italiaans: Evans-gambiet, Stone-Ware-variant",
"Italiaans: Evans-gambiet, Alapin-Steinitz-variant",
"Italiaans: Evans-gambiet, Anderssen-verdediging",
"Italiaans: Evans-gambiet, Bronstein-verdediging",
"Italiaans: Evans-gambiet, Compromised-verdediging",
"Italiaans: Evans-gambiet, Dufresne-verdediging",
"Italiaans: Evans-gambiet, Johner-verdediging",
"Italiaans: Evans-gambiet, Laroche-variant",
"Italiaans: Evans-gambiet, Lasker-verdediging",
"Italiaans: Evans-gambiet, Leonhardt-tegengambiet",
"Italiaans: Evans-gambiet, hoofdvariant",
"Italiaans: Evans-gambiet, Mieses-verdediging",
"Italiaans: Evans-gambiet, Pierce-verdediging",
"Italiaans: Evans-gambiet, Sanders-Alapin-variant",
"Italiaans: Evans-gambiet, Slow-variant",
"Italiaans: Evans-gambiet, Sokolsky-variant",
"Italiaans: Evans-gambiet, Tartakower-aanval",
"Italiaans: Bird's-aanval",
"Italiaans: klassieke variant",
"Italiaans: klassieke variant, Center Holding-variant",
"Italiaans: klassieke variant, gesloten-variant",
"Italiaans: klassieke variant, Eisinger-variant",
"Italiaans: klassieke variant, La Bourdonnais-variant",
"Italiaans: klassieke variant, Mestel-variant",
"Italiaans: klassieke variant, Center-aanval",
"Italiaans: klassieke variant, Giuoco Pianissimo",
"Italiaans: klassieke variant, Giuoco Pianissimo, Albin-variant",
"Italiaans: klassieke variant, Giuoco Pianissimo, with a4 a5",
"Italiaans: klassieke variant, Giuoco Pianissimo, with a5",
"Italiaans: klassieke variant, Giuoco Pianissimo, with a6",
"Italiaans: klassieke variant, Giuoco Pianissimo, with h6",
"Italiaans: klassieke variant, Greco-gambiet, Dubov Italian",
"Italiaans: klassieke variant, Greco-gambiet, Modern-variant",
"Italiaans: klassieke variant, Greco-gambiet, Traditional-variant",
"Italiaans: klassieke variant, with d5",
"Italiaans: Giuoco Piano, Cracow-variant",
"Italiaans: Giuoco Piano, Greco's-aanval",
"Italiaans: Two Knights-verdediging",
"Italiaans: Two Knights-verdediging, Modern Bishop's-opening",
"Italiaans: Scotch-gambiet",
"Italiaans: Scotch-gambiet, Canal-variant",
"Italiaans: Scotch-gambiet, Double-gambiet aangenomen",
"Italiaans: Scotch-gambiet, Janowski-verdediging",
"Italiaans: Scotch-gambiet, Max Lange-aanval",
"Italiaans: Scotch-gambiet, Max Lange-aanval, Spielmann-verdediging",
"Italiaans: Scotch-gambiet, Nakhmanson-gambiet",
"Italiaans: Scotch-gambiet, Walbrodt-Baird-gambiet",
"Italiaans: Scotch-gambiet, de Riviere-verdediging",
"Italiaans: Scotch Invitation geweigerd",
"Italiaans: Two Knights-verdediging, Max Lange-aanval",
"Italiaans: Two Knights-verdediging, Max Lange-aanval, Krause-variant",
"Italiaans: Two Knights-verdediging, open-variant",
"Italiaans: Two Knights-verdediging, Perreux-variant",
"Italiaans: Two Knights-verdediging, Fried Liver-aanval",
"Italiaans: Two Knights-verdediging, Fritz-variant",
"Italiaans: Two Knights-verdediging, Kloss-gambiet",
"Italiaans: Two Knights-verdediging, Knight-aanval",
"Italiaans: Two Knights-verdediging, Knight-aanval, Normal-variant",
"Italiaans: Two Knights-verdediging, Lolli-aanval",
"Italiaans: Two Knights-verdediging, Pincus-variant",
"Italiaans: Two Knights-verdediging, Ponziani-Steinitz-gambiet",
"Italiaans: Two Knights-verdediging, Traxler Counterattack",
"Italiaans: Two Knights-verdediging, Traxler Counterattack, Bishop Sacrifice-variant",
"Italiaans: Two Knights-verdediging, Traxler Counterattack, King March-variant",
"Italiaans: Two Knights-verdediging, Traxler Counterattack, Knight Sacrifice-variant",
"Italiaans: Two Knights-verdediging, Traxler-variant, Trencianske-Teplice-gambiet",
"Italiaans: Two Knights-verdediging, Ulvestad-variant",
"Italiaans: Two Knights-verdediging, Ulvestad-variant, Kurkin-gambiet",
"Italiaans: Two Knights-verdediging, Polerio-verdediging",
"Italiaans: Two Knights-verdediging, Polerio-verdediging, Bishop Check-variant",
"Italiaans: Two Knights-verdediging, Polerio-verdediging, Kieseritzky-variant",
"Spaans",
"Spaans: Alapin-verdediging",
"Spaans: Alapin-verdediging, Alapin-gambiet",
"Spaans: Brentano-gambiet",
"Spaans: Bulgarian-variant",
"Spaans: Cozio-verdediging",
"Spaans: Cozio-verdediging, Paulsen-variant",
"Spaans: Fianchetto-verdediging",
"Spaans: Fianchetto-verdediging, Kevitz-gambiet",
"Spaans: Lucena-variant",
"Spaans: Nürnberg-variant",
"Spaans: Pollock-verdediging",
"Spaans: Retreat-variant",
"Spaans: Rotary-Albany-gambiet",
"Spaans: Spanish-tegengambiet",
"Spaans: Spanish-tegengambiet, Harding-tegengambiet, Fricke-gambiet",
"Spaans: Spanish-tegengambiet, Harding-gambiet",
"Spaans: Vinogradov-variant",
"Spaans: Bird-variant",
"Spaans: Bird-variant, Paulsen-variant",
"Spaans: Steinitz-verdediging",
"Spaans: Steinitz-verdediging, Center-gambiet",
"Spaans: Steinitz-verdediging, Nimzowitsch-aanval",
"Spaans: Steinitz-verdediging, Semi-Duras-variant",
"Spaans: Schliemann-verdediging",
"Spaans: Schliemann-verdediging, klassieke variant",
"Spaans: Schliemann-verdediging, Dyckhoff-variant",
"Spaans: Schliemann-verdediging, ruilvariant",
"Spaans: Schliemann-verdediging, Jaenisch-gambiet aangenomen",
"Spaans: Schliemann-verdediging, Kostić-verdediging",
"Spaans: Schliemann-verdediging, Möhring-variant",
"Spaans: Schliemann-verdediging, Schönemann-aanval",
"Spaans: Schliemann-verdediging, Tartakower-variant",
"Spaans: Klassieke verdediging, Benelux-variant",
"Spaans: Klassieke verdediging, Boden-variant",
"Spaans: Klassieke verdediging, Zaitsev-variant",
"Spaans: klassieke variant",
"Spaans: klassieke variant, Central-variant",
"Spaans: klassieke variant, Charousek-variant",
"Spaans: klassieke variant, Cordel-gambiet",
"Spaans: klassieke variant, Konikowski-gambiet",
"Spaans: klassieke variant, Modern hoofdvariant",
"Spaans: klassieke variant, Spanish Wing-gambiet",
"Spaans: Berlin-verdediging",
"Spaans: Berlin-verdediging, Anti-Berlin-variant",
"Spaans: Berlin-verdediging, Anti-Berlin-variant, Anderssen-variant",
"Spaans: Berlin-verdediging, Anti-Berlin-variant, Duras-variant",
"Spaans: Berlin-verdediging, Anti-Berlin-variant, Kaufmann-variant",
"Spaans: Berlin-verdediging, Anti-Berlin-variant, Mortimer Trap",
"Spaans: Berlin-verdediging, Anti-Berlin-variant, Mortimer-variant",
"Spaans: Berlin-verdediging, Beverwijk-variant",
"Spaans: Berlin-verdediging, Fishing Pole-variant",
"Spaans: Berlin-verdediging, Nyholm-aanval",
"Spaans: klassieke variant, Zukertort-gambiet",
"Spaans: Halloween-aanval",
"Spaans: Berlin-verdediging, gesloten Bernstein-variant",
"Spaans: Berlin-verdediging, gesloten Showalter-variant",
"Spaans: Berlin-verdediging, gesloten Wolf-variant",
"Spaans: Berlin-verdediging, Hedgehog-variant",
"Spaans: Berlin-verdediging, Improved Steinitz-verdediging",
"Spaans: Berlin-verdediging, Tarrasch Trap",
"Spaans: gesloten Berlin-verdediging, Chigorin-variant",
"Spaans: Berlin-verdediging, Minckwitz-variant",
"Spaans: Berlin-verdediging, Rio-gambiet aangenomen",
"Spaans: Berlin-verdediging, Rio de Janeiro-variant",
"Spaans: Berlin-verdediging, Rosenthal-variant",
"Spaans: Berlin-verdediging, Trifunovic-variant",
"Spaans: Berlin-verdediging, l'Hermet-variant",
"Spaans: Berlin-verdediging, l'Hermet-variant, Westerinen-variant",
"Spaans: open Berlin-verdediging, Showalter-variant",
"Spaans: open Berlin-verdediging, l'Hermet-variant",
"Spaans: ruilvariant",
"Spaans: ruilvariant, Alekhine-variant",
"Spaans: ruilvariant, Keres-variant",
"Spaans: ruilvariant, Lutikov-variant",
"Spaans: ruilvariant, Romanovsky-variant",
"Spaans: Exchange, Alekhine-variant",
"Spaans: ruilvariant, Alapin-gambiet",
"Spaans: ruilvariant, Bronstein-variant",
"Spaans: ruilvariant, Gligoric-variant",
"Spaans: ruilvariant, King's Bishop-variant",
"Spaans: ruilvariant, Normal-variant",
"Spaans: Bird's-verdediging Deferred",
"Spaans: Morphy-verdediging",
"Spaans: Morphy-verdediging, Alapin's-verdediging Deferred",
"Spaans: Morphy-verdediging, Caro-variant",
"Spaans: Morphy-verdediging, Klassieke verdediging Deferred",
"Spaans: Morphy-verdediging, Cozio-verdediging",
"Spaans: Morphy-verdediging, Fianchetto-verdediging Deferred",
"Spaans: Morphy-verdediging, Graz-variant",
"Spaans: Morphy-verdediging, Norwegian-variant",
"Spaans: Morphy-verdediging, Norwegian-variant, Nightingale-gambiet",
"Spaans: Morphy-verdediging, Schliemann-verdediging Deferred",
"Spaans: Morphy-verdediging, Schliemann-verdediging Deferred, Jaenisch-gambiet Deferred",
"Spaans: Morphy-verdediging, Modern Steinitz-verdediging",
"Spaans: Morphy-verdediging, Modern Steinitz-verdediging, Siesta-variant",
"Spaans: Morphy-verdediging, Modern Steinitz-verdediging, Fianchetto-variant",
"Spaans: Morphy-verdediging, Anderssen-variant",
"Spaans: Morphy-verdediging, Bayreuth-variant",
"Spaans: Morphy-verdediging, Duras-variant",
"Spaans: Morphy-verdediging, Jaffe-gambiet",
"Spaans: Morphy-verdediging, Mackenzie-variant",
"Spaans: Morphy-verdediging, Tarrasch-variant",
"Spaans: Morphy-verdediging, Wormald-aanval",
"Spaans: Brix-variant",
"Spaans: Central-tegengambiet",
"Spaans: Morphy-verdediging, Arkhangelsk-variant",
"Spaans: Morphy-verdediging, Møller-variant",
"Spaans: Morphy-verdediging, Neo-Arkhangelsk-variant",
"Spaans: Morphy-verdediging, Wing-aanval",
"Spaans: Morphy-verdediging, Steinitz Deferred",
"Spaans: Steinitz-verdediging Deferred, Lipnitsky-variant",
"Spaans: Morphy-verdediging, Tartakower-variant",
"Spaans: open",
"Spaans: open, Friess-aanval",
"Spaans: open, Knorre-variant",
"Spaans: open, Richter-variant",
"Spaans: open, Riga-variant",
"Spaans: open, Skipworth-gambiet",
"Spaans: gesloten",
"Spaans: gesloten, Center-aanval",
"Spaans: gesloten, Martinez-variant",
"Spaans: gesloten, Morphy-aanval",
"Spaans: gesloten, Delayed Exchange",
"Spaans: gesloten, Worrall-aanval",
"Spaans: gesloten, Worrall-aanval, Castling-variant",
"Spaans: gesloten, Worrall-aanval, Delayed Castling-variant",
"Spaans: gesloten, Averbakh-variant",
"Spaans: gesloten, Trajkovic Counterattack",
"Amazon-aanval",
"Blackmar-Diemer-gambiet",
"Blackmar-Diemer-gambiet aangenomen",
"Blackmar-Diemer-gambiet aangenomen: Bogoljubow-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Bogoljubow-verdediging, Mad Dog-aanval",
"Blackmar-Diemer-gambiet aangenomen: Bogoljubow-verdediging, Nimzowitsch-aanval",
"Blackmar-Diemer-gambiet aangenomen: Euwe-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Euwe-verdediging, Duthilleul-gambiet",
"Blackmar-Diemer-gambiet aangenomen: Gunderam-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Gunderam-verdediging, Stader-variant",
"Blackmar-Diemer-gambiet aangenomen: Holwell-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Kaulich-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Pietrowsky-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Ritter-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Ryder-gambiet",
"Blackmar-Diemer-gambiet aangenomen: Schlutter-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Teichmann-verdediging",
"Blackmar-Diemer-gambiet aangenomen: Ziegler-verdediging",
"Blackmar-Diemer-gambiet geweigerd: Brombacher-tegengambiet",
"Blackmar-Diemer-gambiet geweigerd: Elbert-tegengambiet",
"Blackmar-Diemer-gambiet geweigerd: Gedult-verdediging",
"Blackmar-Diemer-gambiet geweigerd: Lamb-verdediging",
"Blackmar-Diemer-gambiet geweigerd: Langeheinicke-verdediging",
"Blackmar-Diemer-gambiet geweigerd: O'Kelly-verdediging",
"Blackmar-Diemer-gambiet geweigerd: Vienna-verdediging",
"Blackmar-Diemer-gambiet geweigerd: Weinsbach-verdediging",
"Blackmar-Diemer-gambiet geweigerd: Weinsbach-verdediging, Pfrang-gambiet",
"Blackmar-Diemer-gambiet: Blackmar-gambiet",
"Blackmar-Diemer-gambiet: Diemer-Rosenberg-aanval",
"Blackmar-Diemer-gambiet: Fritz-aanval",
"Blackmar-Diemer-gambiet: Lemberger-tegengambiet",
"Blackmar-Diemer-gambiet: Lemberger-tegengambiet, Endgame-variant",
"Blackmar-Diemer-gambiet: Lemberger-tegengambiet, Lange-gambiet",
"Blackmar-Diemer-gambiet: Lemberger-tegengambiet, Rasmussen-aanval",
"Blackmar-Diemer-gambiet: Lemberger-tegengambiet, Sneiders-aanval",
"Blackmar-Diemer-gambiet: Lemberger-tegengambiet, Soller-aanval",
"Blackmar-Diemer-gambiet: Netherlands-variant",
"Blackmar-Diemer-gambiet: Rasa-Studier-gambiet",
"Blackmar-Diemer-gambiet: Reversed Albin-tegengambiet",
"Blackmar-Diemer-gambiet: Zeller-verdediging",
"Blackmar-Diemer-gambiet: Zeller-verdediging, Soller-aanval",
"Blackmar-Diemer-gambiet: von Popiel-gambiet",
"Damepion: Accelerated London-systeem",
"Damepion: Accelerated London-systeem, Steinitz-tegengambiet",
"Damepion: Accelerated London-systeem, Steinitz-tegengambiet aangenomen",
"Damepion: Accelerated London-systeem, Steinitz-tegengambiet, Morris-tegengambiet",
"Damepion: Accelerated London-systeem, Steinitz-tegengambiet, Morris-tegengambiet aangenomen",
"Damepion: Chigorin-variant, Alburt-verdediging",
"Damepion: Chigorin-variant, Anti-Veresov",
"Damepion: Chigorin-variant, Fianchetto-verdediging",
"Damepion: Chigorin-variant, Irish-gambiet",
"Damepion: Chigorin-variant, Shaviliuk-gambiet",
"Damepion: Chigorin-variant, Shropshire-verdediging",
"Damepion: Hübsch-gambiet",
"Damepion: Levitsky-aanval",
"Damepion: Levitsky-aanval, Welling-variant",
"Damepion: Mason-aanval",
"Damepion: Stonewall-aanval",
"Damepion: Zurich-gambiet",
"Rapport-Jobava-systeem",
"Rapport-Jobava-systeem, with e6",
"Richter-Veresov-aanval",
"Richter-Veresov-aanval: Boyce-verdediging",
"Richter-Veresov-aanval: Malich-gambiet",
"Richter-Veresov-aanval: Richter-variant",
"Richter-Veresov-aanval: Two Knights-systeem",
"Richter-Veresov-aanval: Two Knights-systeem, Grünfeld-verdediging",
"Richter-Veresov-aanval: Veresov-variant",
"Londen-systeem: Poisoned Pawn-variant",
"Geweigerd damegambiet: Baltic-verdediging, Pseudo-Slav",
"Damepion: Anti-Torre",
"Damepion: Chandler-gambiet",
"Damepion: Krause-variant",
"Damepion: Levitsky-aanval, Euwe-variant, Modern-variant",
"Damepion: London-systeem",
"Damepion: London-systeem, Pterodactyl-variant",
"Damepion: London-systeem, with e6",
"Damepion: Symmetrical-variant",
"Damepion: Symmetrical-variant, Pseudo-Catalan",
"Damepion: Zilbermints-tegengambiet",
"Damepion: Zukertort-variant",
"Damepion: Torre-aanval",
"Damepion: Torre-aanval, Gossip-variant",
"Damepion: Torre-aanval, Grünfeld-variant",
"Damepion: Colle-systeem",
"Damepion: Colle-systeem, Anti-Colle",
"Damepion: Colle-systeem, Grünfeld Formation",
"Damepion: Colle-systeem, Traditional Colle",
"Rubinstein-opening",
"Rubinstein-opening: Bogoljubow-verdediging",
"Rubinstein-opening: Klassieke verdediging",
"Rubinstein-opening: Semi-Slav-verdediging",
"Damegambiet",
"Geweigerd damegambiet: Austrian-aanval, Salvio-tegengambiet",
"Geweigerd damegambiet: Austrian-verdediging",
"Geweigerd damegambiet: Austrian-verdediging, Gusev-tegengambiet",
"Geweigerd damegambiet: Austrian-verdediging, Haberditz-variant",
"Geweigerd damegambiet: Baltic-verdediging",
"Geweigerd damegambiet: Baltic-verdediging, Argentinian-gambiet",
"Geweigerd damegambiet: Baltic-verdediging, Pseudo-Chigorin",
"Geweigerd damegambiet: Baltic-verdediging, Queen-aanval",
"Geweigerd damegambiet: Baltic-verdediging, Queen-aanval Deferred",
"Geweigerd damegambiet: Marshall-verdediging",
"Geweigerd damegambiet: Marshall-verdediging, Tan-gambiet",
"Geweigerd damegambiet: Zilbermints-gambiet",
"Geweigerd damegambiet: Chigorin-verdediging",
"Geweigerd damegambiet: Chigorin-verdediging, ruilvariant",
"Geweigerd damegambiet: Chigorin-verdediging, Janowski-variant",
"Geweigerd damegambiet: Chigorin-verdediging, Lazard-gambiet",
"Geweigerd damegambiet: Chigorin-verdediging, hoofdvariant",
"Geweigerd damegambiet: Chigorin-verdediging, hoofdvariant, Alekhine-variant",
"Geweigerd damegambiet: Chigorin-verdediging, Modern-gambiet",
"Geweigerd damegambiet: Chigorin-verdediging, Tartakower-gambiet",
"Geweigerd damegambiet: Albin-tegengambiet",
"Geweigerd damegambiet: Albin-tegengambiet, Balogh-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Janowski-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Lasker Trap",
"Geweigerd damegambiet: Albin-tegengambiet, Modern-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Normal-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Spassky-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Tartakower-verdediging",
"Geweigerd damegambiet: Albin-tegengambiet, Fianchetto-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Fianchetto-variant, Be6-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Fianchetto-variant, Bf5-variant",
"Geweigerd damegambiet: Albin-tegengambiet, Fianchetto-variant, Bg4-variant",
"Slavisch",
"Slavisch: Diemer-gambiet",
"Slavisch: ruilvariant",
"Slavisch: ruilvariant, Boor-aanval",
"Slavisch: Slav-gambiet, Alekhine-aanval",
"Slavisch: Winawer-tegengambiet",
"Slavisch: Winawer-tegengambiet, Anti-Winawer-gambiet",
"Slavisch: Bonet-gambiet",
"Slavisch: Breyer-variant",
"Slavisch: Modern-variant",
"Slavisch: Quiet-variant",
"Slavisch: Quiet-variant, Pin-verdediging",
"Slavisch: Quiet-variant, Amsterdam-variant",
"Slavisch: Quiet-variant, Schallopp-verdediging",
"Slavisch: ruilvariant, Schallopp-variant",
"Slavisch: ruilvariant, Symmetrical-variant",
"Slavisch: Alekhine-variant",
"Slavisch: Chebanenko-variant",
"Slavisch: Chebanenko-variant, Advance-systeem",
"Slavisch: Geller-gambiet",
"Slavisch: Schlechter-variant",
"Slavisch: Süchting-variant",
"Slavisch: Three Knights-variant",
"Slavisch: Two Knights-aanval",
"Slavisch: Alapin-variant",
"Slavisch: Smyslov-variant",
"Slavisch: Soultanbeieff-variant",
"Slavisch: Steiner-variant",
"Slavisch: Czech-variant",
"Slavisch: Czech-variant, Bled-aanval",
"Slavisch: Czech-variant, Krause-aanval",
"Slavisch: Czech-variant, Krause-aanval, Fazekas-gambiet",
"Slavisch: Czech-variant, Wiesbaden-variant",
"Slavisch: Czech-variant, Klassieke systeem",
"Slavisch: Czech-variant, Lasker-variant",
"Aangenomen damegambiet",
"Aangenomen damegambiet: Accelerated Mannheim-variant",
"Aangenomen damegambiet: Central-variant, Alekhine-systeem",
"Aangenomen damegambiet: Central-variant, Greco-variant",
"Aangenomen damegambiet: Central-variant, McDonnell-verdediging",
"Aangenomen damegambiet: Central-variant, McDonnell-verdediging, Somov-gambiet",
"Aangenomen damegambiet: Central-variant, Modern-verdediging",
"Aangenomen damegambiet: Central-variant, Rubinstein-verdediging",
"Aangenomen damegambiet: Central-variant, Rubinstein-verdediging, Yefimov-gambiet",
"Aangenomen damegambiet: Linares-variant",
"Aangenomen damegambiet: Old-variant",
"Aangenomen damegambiet: Old-variant, Billinger-gambiet",
"Aangenomen damegambiet: Old-variant, Christensen-gambiet",
"Aangenomen damegambiet: Old-variant, Korchnoi-gambiet",
"Aangenomen damegambiet: Old-variant, Novikov-gambiet",
"Aangenomen damegambiet: Saduleto-variant",
"Aangenomen damegambiet: Schwartz-verdediging",
"Aangenomen damegambiet: Alekhine-verdediging, Borisenko-Furman-variant",
"Aangenomen damegambiet: Godes-variant",
"Aangenomen damegambiet: Gunsberg-verdediging",
"Aangenomen damegambiet: Normal-variant",
"Aangenomen damegambiet: Rosenthal-variant",
"Aangenomen damegambiet: Slav-gambiet",
"Aangenomen damegambiet: Alekhine-verdediging",
"Aangenomen damegambiet: Alekhine-verdediging, Alatortsev-variant",
"Aangenomen damegambiet: Alekhine-verdediging, Haberditz-variant",
"Aangenomen damegambiet: Mannheim-variant",
"Aangenomen damegambiet: Bogoljubow-verdediging",
"Aangenomen damegambiet: Gunsberg-verdediging, Prianishenmo-gambiet",
"Aangenomen damegambiet: Showalter-variant",
"Aangenomen damegambiet: Janowski-Larsen-variant",
"Aangenomen damegambiet: Smyslov-variant",
"Aangenomen damegambiet: Winawer-verdediging",
"Aangenomen damegambiet: Klassieke verdediging",
"Aangenomen damegambiet: Klassieke verdediging, Normal-variant",
"Aangenomen damegambiet: Klassieke verdediging, Steinitz-variant, Development-variant",
"Aangenomen damegambiet: Klassieke verdediging, Steinitz-variant, ruilvariant",
"Aangenomen damegambiet: Normal-variant, .. a6 Sideline",
"Aangenomen damegambiet: Normal-variant, Traditional-systeem",
"Aangenomen damegambiet: Klassieke verdediging, hoofdvariant",
"Aangenomen damegambiet: Klassieke verdediging, Rubinstein-variant",
"Aangenomen damegambiet: Klassieke verdediging, Russian-gambiet",
"Aangenomen damegambiet: Furman-variant",
"Aangenomen damegambiet: Klassieke verdediging, Alekhine-systeem",
"Geweigerd damegambiet",
"Geweigerd damegambiet: Capablanca-variant",
"Geweigerd damegambiet: Semmering-variant",
"Geweigerd damegambiet: Spielmann-variant",
"Geweigerd damegambiet: Stonewall-variant",
"Geweigerd damegambiet: Tarrasch-verdediging, Pseudo-Tarrasch",
"Geweigerd damegambiet: Tarrasch-verdediging, Pseudo-Tarrasch Bishop-aanval",
"Geweigerd damegambiet: Traditional-variant",
"Geweigerd damegambiet: Vienna-variant",
"Half-Slavisch: Quiet-variant",
"Geweigerd damegambiet: Alapin-variant",
"Geweigerd damegambiet: Charousek-variant",
"Geweigerd damegambiet: Charousek-variant, Miladinovic-gambiet",
"Geweigerd damegambiet: Janowski-variant",
"Geweigerd damegambiet: Queen's Knight-variant",
"Geweigerd damegambiet: Semi-Slav, Abrahams-variant",
"Geweigerd damegambiet: Semi-Slav, Junge-variant",
"Geweigerd damegambiet: Semi-Slav, Koomen-variant",
"Half-Slavisch: Accelerated Move Order",
"Half-Slavisch: Anti-Noteboom, Stonewall-variant",
"Half-Slavisch: Anti-Noteboom, Stonewall-variant, Portisch-gambiet",
"Half-Slavisch: Gunderam-gambiet",
"Half-Slavisch: Marshall-gambiet",
"Half-Slavisch: Marshall-gambiet, Forgotten-variant",
"Half-Slavisch: Marshall-gambiet, hoofdvariant",
"Half-Slavisch: Noteboom-variant",
"Half-Slavisch: Noteboom-variant, Anti-Noteboom-gambiet",
"Half-Slavisch: Noteboom-variant, Anti-Noteboom-variant",
"Half-Slavisch: Noteboom-variant, Anti-Noteboom-variant, Belyavsky-variant",
"Geweigerd damegambiet: Tarrasch-verdediging",
"Tarrasch-verdediging",
"Tarrasch-verdediging: Grünfeld-gambiet",
"Tarrasch-verdediging: Marshall-gambiet",
"Tarrasch-verdediging: Schara-gambiet",
"Tarrasch-verdediging: Symmetrical-variant",
"Tarrasch-verdediging: Tarrasch-gambiet",
"Tarrasch-verdediging: Two Knights-variant",
"Tarrasch-verdediging: von Hennig-gambiet",
"Tarrasch-verdediging: Prague-variant",
"Tarrasch-verdediging: Rubinstein-systeem",
"Tarrasch-verdediging: Swedish-variant",
"Tarrasch-verdediging: Swedish-variant, Central Break",
"Tarrasch-verdediging: Wagner-variant",
"Tarrasch-verdediging: Prague-variant, hoofdvariant",
"Geweigerd damegambiet: ruilvariant",
"Geweigerd damegambiet: ruilvariant, Carlsen-variant",
"Geweigerd damegambiet: ruilvariant, Positional-variant",
"Geweigerd damegambiet: ruilvariant, Sämisch-variant",
"Geweigerd damegambiet: Harrwitz-aanval",
"Geweigerd damegambiet: Normal-verdediging",
"Geweigerd damegambiet: ruilvariant, Reshevsky-variant",
"Geweigerd damegambiet: Barmen-variant",
"Geweigerd damegambiet: Harrwitz-aanval, Fianchetto-verdediging",
"Geweigerd damegambiet: Harrwitz-aanval, hoofdvariant",
"Geweigerd damegambiet: Harrwitz-aanval, Orthodox-verdediging",
"Geweigerd damegambiet: Harrwitz-aanval, Two Knights-verdediging",
"Geweigerd damegambiet: Harrwitz-aanval, Two Knights-verdediging, Blockade-variant",
"Geweigerd damegambiet: Knight-verdediging, Alekhine-gambiet",
"Geweigerd damegambiet: Miles-variant",
"Geweigerd damegambiet: Three Knights-variant",
"Geweigerd damegambiet: Three Knights, Vienna-variant",
"Geweigerd damegambiet: Vienna-variant, Quiet-variant",
"Geweigerd damegambiet: Ragozin-verdediging",
"Geweigerd damegambiet: Ragozin-verdediging, Alekhine-variant",
"Geweigerd damegambiet: Westphalian-variant",
"Geweigerd damegambiet: Ragozin-verdediging, Vienna-variant",
"Geweigerd damegambiet: Semi-Tarrasch-verdediging",
"Geweigerd damegambiet: Semi-Tarrasch-verdediging, Pillsbury-variant",
"Geweigerd damegambiet: Semi-Tarrasch-verdediging, Symmetrical-variant",
"Geweigerd damegambiet: Semi-Tarrasch-verdediging, with e3",
"Geweigerd damegambiet: Semi-Tarrasch-verdediging, ruilvariant",
"Geweigerd damegambiet: Semi-Tarrasch-verdediging, hoofdvariant",
"Half-Slavisch",
"Half-Slavisch: Anti-Moscow-gambiet",
"Half-Slavisch: Hastings-variant",
"Half-Slavisch: Moscow-variant",
"Semi-Slav-verdediging aangenomen",
"Half-Slavisch: Botvinnik-variant",
"Half-Slavisch: Accelerated Meran-variant",
"Half-Slavisch: hoofdvariant",
"Half-Slavisch: Normal-variant",
"Half-Slavisch: Rubinstein-systeem",
"Half-Slavisch: Stoltz-variant",
"Half-Slavisch: Stoltz-variant, Center-variant",
"Half-Slavisch: Stoltz-variant, Shabalov-aanval",
"Half-Slavisch: Stonewall-verdediging",
"Half-Slavisch: Bogoljubow-variant",
"Half-Slavisch: Chigorin-verdediging",
"Half-Slavisch: Romih-variant",
"Half-Slavisch: Meran-variant",
"Half-Slavisch: Semi-Meran-variant",
"Geweigerd damegambiet: Been-Koomen-variant",
"Geweigerd damegambiet: Modern-variant",
"Geweigerd damegambiet: Pseudo-Tarrasch-variant",
"Geweigerd damegambiet: Pseudo-Tarrasch-variant, Canal-variant",
"Geweigerd damegambiet: Pseudo-Tarrasch-variant, Primitive Pillsbury-variant",
"Geweigerd damegambiet: Alekhine-variant",
"Geweigerd damegambiet: Capablanca-variant, Anti-Cambridge Springs-variant",
"Geweigerd damegambiet: Manhattan-variant",
"Geweigerd damegambiet: Modern-variant, Knight-verdediging",
"Geweigerd damegambiet: Rochlin-variant",
"Geweigerd damegambiet: Cambridge Springs-verdediging",
"Geweigerd damegambiet: Cambridge Springs-verdediging, Capablanca-variant",
"Geweigerd damegambiet: Cambridge Springs-verdediging, Rubinstein-variant",
"Geweigerd damegambiet: Cambridge Springs-verdediging, Yugoslav-variant",
"Geweigerd damegambiet: Lasker-verdediging",
"Geweigerd damegambiet: Modern-variant, Heral-variant",
"Geweigerd damegambiet: Uhlmann-variant",
"Geweigerd damegambiet: Neo-Orthodox-variant",
"Geweigerd damegambiet: Anti-Tartakower-variant",
"Geweigerd damegambiet: Modern-variant, Normal-variant",
"Geweigerd damegambiet: Neo-Orthodox-variant, hoofdvariant",
"Geweigerd damegambiet: Tartakower-verdediging",
"Geweigerd damegambiet: Orthodox-verdediging",
"Geweigerd damegambiet: Orthodox-verdediging, Botvinnik-variant",
"Geweigerd damegambiet: Orthodox-verdediging, Rauzer-variant",
"Geweigerd damegambiet: Orthodox-verdediging, Rubinstein-variant",
"Geweigerd damegambiet: Orthodox-verdediging, Henneberger-variant",
"Geweigerd damegambiet: Orthodox-verdediging, hoofdvariant",
"Neo-Grünfeld-verdediging: Goglidze-aanval",
"Neo-Grünfeld-verdediging: with Nf3",
"Neo-Grünfeld-verdediging: with g3",
"Neo-Grünfeld-verdediging: ruilvariant",
"Neo-Grünfeld-verdediging: Delayed ruilvariant",
"Neo-Grünfeld-verdediging: klassieke variant",
"Neo-Grünfeld-verdediging: klassieke variant, Modern-verdediging",
"Neo-Grünfeld-verdediging: klassieke variant, Polgar-variant",
"Neo-Grünfeld-verdediging: klassieke variant, Original-verdediging",
"Neo-Grünfeld-verdediging: Ultra-Delayed ruilvariant",
"Grünfeld",
"Grünfeld: Gibbon-gambiet",
"Grünfeld: Lundin-variant",
"Grünfeld: Lutikov-variant",
"Grünfeld: Lutikov-variant, Murrey-aanval",
"Grünfeld: Stockholm-variant",
"Grünfeld: Zaitsev-gambiet",
"Grünfeld: Russian-variant, Accelerated-variant",
"Grünfeld: Brinckmann-aanval",
"Grünfeld: Brinckmann-aanval, Grünfeld-gambiet",
"Grünfeld: Brinckmann-aanval, Grünfeld-gambiet, Botvinnik-variant",
"Grünfeld: Brinckmann-aanval, Grünfeld-gambiet, Capablanca-variant",
"Grünfeld: Brinckmann-aanval, Reshevsky-gambiet",
"Grünfeld: ruilvariant",
"Grünfeld: ruilvariant, Modern ruilvariant",
"Grünfeld: ruilvariant, Nadanian-aanval",
"Grünfeld: ruilvariant, klassieke variant",
"Grünfeld: Flohr-variant",
"Grünfeld: Three Knights-variant",
"Grünfeld: Three Knights-variant, Petrosian-systeem",
"Grünfeld: Three Knights-variant, Hungarian-aanval",
"Grünfeld: Three Knights-variant, Hungarian-variant",
"Grünfeld: Flohr-verdediging",
"Grünfeld: Makogonov-variant",
"Grünfeld: Opocensky-variant",
"Grünfeld: Smyslov-verdediging",
"Grünfeld: Three Knights-variant, Burille-variant",
"Grünfeld: Three Knights-variant, Paris-variant",
"Grünfeld: Botvinnik-variant",
"Grünfeld: Three Knights-variant, Vienna-variant",
"Grünfeld: Russian-variant",
"Grünfeld: Russian-variant, Byrne-variant",
"Grünfeld: Russian-variant, Hungarian-variant",
"Grünfeld: Russian-variant, Levenfish-variant",
"Grünfeld: Russian-variant, Prins-variant",
"Grünfeld: Russian-variant, Szabo-variant",
"Grünfeld: Russian-variant, Smyslov-variant",
"Catalaans",
"Catalaans: Hungarian-gambiet",
"Indisch: Devin-gambiet",
"Indisch: Seirawan-aanval",
"Catalaans: open-verdediging",
"Catalaans: Tarrasch-verdediging",
"Catalaans: open-verdediging, Alekhine-variant",
"Catalaans: open-verdediging, Modern Sharp-variant",
"Catalaans: open-verdediging, klassieke variant",
"Catalaans: gesloten",
"Blumenfeld-tegengambiet",
"Blumenfeld-tegengambiet aangenomen",
"Blumenfeld-tegengambiet: Duz-Khotimirsky-variant",
"Blumenfeld-tegengambiet: Spielmann-variant",
"Indisch: Anti-Nimzo-Indian",
"Indisch: Dzindzi-Indian-verdediging",
"Indisch: Döry Indian",
"Bogo-Indian-verdediging",
"Bogo-Indian-verdediging: ruilvariant",
"Bogo-Indian-verdediging: Grünfeld-variant",
"Bogo-Indian-verdediging: Haiti-variant",
"Bogo-Indian-verdediging: New England-variant",
"Bogo-Indian-verdediging: Nimzowitsch-variant",
"Bogo-Indian-verdediging: Retreat-variant",
"Bogo-Indian-verdediging: Vitolins-variant",
"Bogo-Indian-verdediging: Wade-Smyslov-variant",
"Dame-Indisch",
"Dame-Indisch: Kasparov-variant",
"Dame-Indisch: Kasparov-variant, Botvinnik-aanval",
"Dame-Indisch: Kasparov-Petrosian-variant",
"Dame-Indisch: Kasparov-Petrosian-variant, Andersson-variant",
"Dame-Indisch: Kasparov-Petrosian-variant, klassieke variant",
"Dame-Indisch: Kasparov-Petrosian-variant, Hedgehog-variant",
"Dame-Indisch: Kasparov-Petrosian-variant, Kasparov-aanval",
"Dame-Indisch: Kasparov-Petrosian-variant, hoofdvariant",
"Dame-Indisch: Kasparov-Petrosian-variant, Marco-verdediging",
"Dame-Indisch: Kasparov-Petrosian-variant, Modern-variant",
"Dame-Indisch: Kasparov-Petrosian-variant, Petrosian-aanval",
"Dame-Indisch: Kasparov-Petrosian-variant, Polovodin-gambiet",
"Dame-Indisch: Kasparov-Petrosian-variant, Rashkovsky-aanval",
"Dame-Indisch: Kasparov-Petrosian-variant, Romanishin-aanval",
"Dame-Indisch: Miles-variant",
"Dame-Indisch: Petrosian-variant",
"Dame-Indisch: Petrosian-variant, Farago-verdediging",
"Queen's Indian-verdediging, with e3",
"Queen's Indian-verdediging, with e3, Bb4+-variant",
"Dame-Indisch: Spassky-systeem",
"Dame-Indisch: Spassky System3",
"Dame-Indisch: Buerger-variant",
"Dame-Indisch: Fianchetto-variant",
"Dame-Indisch: Fianchetto-variant, Check-variant",
"Dame-Indisch: Fianchetto-variant, Check-variant, Intermezzo-variant",
"Dame-Indisch: Fianchetto-variant, Check-variant, Modern-variant",
"Dame-Indisch: Fianchetto-variant, Nimzowitsch-variant",
"Dame-Indisch: Fianchetto-variant, Nimzowitsch-variant, Nimzowitsch-aanval",
"Dame-Indisch: Fianchetto-variant, Nimzowitsch-variant, Quiet-variant",
"Dame-Indisch: Fianchetto-variant, Nimzowitsch-variant, Timman's-variant",
"Dame-Indisch: Fianchetto-variant, Rubinstein-variant",
"Dame-Indisch: Fianchetto-variant, Sämisch-variant",
"Dame-Indisch: Fianchetto-variant, Traditional-variant",
"Dame-Indisch: Capablanca-variant",
"Dame-Indisch: Riumin-variant",
"Dame-Indisch: Yates-variant",
"Dame-Indisch: Anti-Queen's Indian-systeem",
"Dame-Indisch: klassieke variant",
"Dame-Indisch: Euwe-variant",
"Dame-Indisch: Fianchetto-variant, Kramnik-variant",
"Dame-Indisch: Opocensky-variant",
"Dame-Indisch: Traditional-variant",
"Dame-Indisch: klassieke variant, Tiviakov-verdediging",
"Dame-Indisch: klassieke variant, Traditional-variant",
"Dame-Indisch: klassieke variant, Traditional-variant, Nimzowitsch-variant",
"Nimzo-Indisch",
"Nimzo-Indisch: Dilworth-gambiet",
"Nimzo-Indisch: Kmoch-variant",
"Nimzo-Indisch: Mikenas-aanval",
"Nimzo-Indisch: Romanishin-variant",
"Nimzo-Indisch: Three Knights-variant",
"Nimzo-Indisch: Three Knights-variant, Euwe-variant",
"Nimzo-Indisch: Three Knights-variant, Korchnoi-variant",
"Nimzo-Indisch: Three Knights-variant, Shocron-gambiet",
"Nimzo-Indisch: Spielmann-variant",
"Nimzo-Indisch: Spielmann-variant, Carlsbad-variant",
"Nimzo-Indisch: Spielmann-variant, Romanovsky-gambiet",
"Nimzo-Indisch: Spielmann-variant, Stahlberg-variant",
"Nimzo-Indisch: Sämisch-variant",
"Nimzo-Indisch: Sämisch-variant, O'Kelly-variant",
"Nimzo-Indisch: Leningrad-variant",
"Nimzo-Indisch: Leningrad-variant, Averbakh-gambiet",
"Nimzo-Indisch: Leningrad-variant, Benoni-verdediging",
"Nimzo-Indisch: klassieke variant",
"Nimzo-Indisch: klassieke variant, Keres-verdediging",
"Nimzo-Indisch: klassieke variant, Vitolins-Adorjan-gambiet",
"Nimzo-Indisch: klassieke variant, Milner-Barry-variant",
"Nimzo-Indisch: klassieke variant, Zurich-variant",
"Nimzo-Indisch: klassieke variant, Belyavsky-gambiet",
"Nimzo-Indisch: klassieke variant, Noa-variant",
"Nimzo-Indisch: klassieke variant, Noa-variant, Botvinnik-variant",
"Nimzo-Indisch: klassieke variant, Noa-variant, hoofdvariant",
"Nimzo-Indisch: klassieke variant, Romanishin-gambiet",
"Nimzo-Indisch: klassieke variant, Modern-variant",
"Nimzo-Indisch: klassieke variant, Berlin-variant",
"Nimzo-Indisch: klassieke variant, Berlin-variant, Steiner-variant",
"Nimzo-Indisch: klassieke variant, Berlin-variant, Macieja-systeem",
"Nimzo-Indisch: klassieke variant, Berlin-variant, Pirc-variant",
"Nimzo-Indisch: Rubinstein-systeem",
"Nimzo-Indisch: Rubinstein-systeem, Taimanov-variant",
"Nimzo-Indisch: Rubinstein-systeem, Hübner-variant",
"Nimzo-Indisch: Rubinstein-systeem, Rubinstein-variant",
"Nimzo-Indisch: Rubinstein-systeem, Rubinstein-variant, hoofdvariant",
"Nimzo-Indisch: Rubinstein-systeem, Rubinstein-variant, Sherbakov-aanval",
"Nimzo-Indisch: St. Petersburg-variant",
"Nimzo-Indisch: St. Petersburg-variant, with Ne4",
"Nimzo-Indisch: St. Petersburg-variant, American-variant",
"Nimzo-Indisch: St. Petersburg-variant, Romanishin-Psakhis-variant",
"Nimzo-Indisch: St. Petersburg-variant, Fischer-variant",
"Nimzo-Indisch: Normal-variant",
"Nimzo-Indisch: Reshevsky-variant",
"Nimzo-Indisch: Simagin-variant",
"Nimzo-Indisch: Normal-variant, Klassieke verdediging",
"Nimzo-Indisch: Ragozin-verdediging",
"Nimzo-Indisch: Normal-variant, Botvinnik-systeem",
"Nimzo-Indisch: Normal-variant, Ragozin-variant",
"Nimzo-Indisch: Normal-variant, Sämisch Deferred",
"Nimzo-Indisch: Ragozin-variant",
"Nimzo-Indisch: Normal-variant, Schlechter-verdediging",
"Nimzo-Indisch: Normal-variant, Gligoric-systeem",
"Nimzo-Indisch: Normal-variant, Gligoric-systeem, Keres-variant",
"Nimzo-Indisch: Normal-variant, Gligoric-systeem, Bernstein-verdediging",
"Grünfeld: Counterthrust-variant",
"Indisch: Anti-Grünfeld, Adorjan-gambiet",
"Indisch: Anti-Grünfeld, opmarsvariant",
"Indisch: Anti-Grünfeld, Alekhine-variant",
"Indisch: Anti-Grünfeld, Alekhine-variant, Leko-gambiet",
"Indisch: Anti-Grünfeld, Basman-Williams-aanval",
"Indisch: West Indian-verdediging",
"Koningsindisch: Fianchetto-variant",
"Koningsindisch: Fianchetto-variant, Immediate Fianchetto",
"Koningsindisch: Normal-variant, King's Knight-variant",
"Koningsindisch: Santasiere-variant",
"Koningsindisch: Semi-klassieke variant, Benoni-variant",
"Koningsindisch: Semi-klassieke variant, Hollywood-variant",
"Queen's Pawn, Mengarini-aanval",
"Koningsindisch",
"Koningsindisch: Fianchetto-variant, Benjamin-verdediging",
"Koningsindisch: Semi-klassieke variant",
"Koningsindisch: Smyslov-variant",
"Koningsindisch: Fianchetto-variant, Carlsbad-variant",
"Koningsindisch: Fianchetto-variant, Delayed Fianchetto",
"Koningsindisch: Fianchetto-variant, Kavalek-verdediging",
"Koningsindisch: Fianchetto-variant, Larsen-verdediging",
"Koningsindisch: Fianchetto-variant, Lesser Simagin (Spassky)",
"Koningsindisch: Fianchetto-variant, Simagin-variant",
"Koningsindisch: Fianchetto-variant, Uhlmann-Szabo-systeem",
"Koningsindisch: Fianchetto-variant, Panno-variant",
"Koningsindisch: Fianchetto-variant, Hungarian-variant",
"Koningsindisch: Fianchetto-variant, Pterodactyl-variant",
"Koningsindisch: Fianchetto-variant, Yugoslav-systeem",
"Koningsindisch: Fianchetto-variant, Yugoslav-variant, Rare-variant",
"Koningsindisch: Fianchetto-variant, Yugoslav-variant",
"Koningsindisch: Fianchetto-variant, Classical Fianchetto",
"Koningsindisch: Fianchetto-variant, Debrecen-verdediging",
"Koningsindisch: Accelerated Averbakh-variant",
"Koningsindisch: Kramer-variant",
"Koningsindisch: Normal-variant",
"Koningsindisch: Karpov-systeem",
"Koningsindisch: Makogonov-variant",
"Koningsindisch: Normal-variant, Deferred Fianchetto",
"Koningsindisch: Pomar-systeem",
"Koningsindisch: Averbakh-variant",
"Koningsindisch: Averbakh-variant, Flexible-verdediging",
"Koningsindisch: Averbakh-variant, Geller-verdediging",
"Koningsindisch: Averbakh-variant, Modern-verdediging",
"Koningsindisch: Averbakh-variant, Modern-verdediging, Burgess-variant",
"Koningsindisch: Averbakh-variant, Nc6-verdediging",
"Koningsindisch: Averbakh-variant, Spanish-verdediging",
"Koningsindisch: Normal-variant, Standard Development",
"Koningsindisch: Semi-Averbakh-systeem",
"Koningsindisch: Averbakh-variant, Benoni-verdediging",
"Koningsindisch: Averbakh-variant, Benoni-verdediging, opmarsvariant",
"Koningsindisch: Averbakh-variant, Benoni-verdediging, ruilvariant",
"Koningsindisch: Averbakh-variant, hoofdvariant",
"Koningsindisch: Four Pawns-aanval",
"Koningsindisch: Four Pawns-aanval, Dynamic-aanval",
"Koningsindisch: Four Pawns-aanval, Modern-verdediging",
"Koningsindisch: Four Pawns-aanval, Fluid-aanval",
"Koningsindisch: Sämisch-variant",
"Koningsindisch: Steiner-aanval",
"Koningsindisch: Sämisch-variant, Bobotsov-Korchnoi-Petrosian-variant",
"Koningsindisch: Sämisch-variant, Byrne-verdediging",
"Koningsindisch: Sämisch-variant, Normal-verdediging",
"Koningsindisch: Sämisch-variant, Sämisch-gambiet",
"Koningsindisch: Sämisch-variant, Double Fianchetto",
"Koningsindisch: Sämisch-variant, Panno Formation",
"Koningsindisch: Sämisch-variant, Ruban-variant",
"Koningsindisch: Sämisch-variant, Yates-verdediging",
"Koningsindisch: Sämisch-variant, Orthodox-variant",
"Koningsindisch: Sämisch-variant, gesloten-variant",
"Koningsindisch: Larsen-variant",
"Koningsindisch: Normal-variant, Rare Defenses",
"Koningsindisch: Zinnowitz-variant",
"Koningsindisch: Kazakh-variant",
"Koningsindisch: Orthodox-variant",
"Koningsindisch: ruilvariant",
"Koningsindisch: Orthodox-variant, Gligoric-Taimanov-systeem",
"Koningsindisch: Petrosian-variant",
"Koningsindisch: Petrosian-variant, Stein-verdediging",
"Koningsindisch: Petrosian-variant, Normal-verdediging",
"Koningsindisch: Orthodox-variant, Donner-verdediging",
"Koningsindisch: Orthodox-variant, Glek-verdediging",
"Koningsindisch: Orthodox-variant, Positional-verdediging",
"Koningsindisch: Orthodox-variant, Ukrainian-verdediging",
"Koningsindisch: Orthodox-variant, Aronin-Taimanov-verdediging"];

// Elke regel: de stelling, wie aan zet is en het nummer van de naam.
const POSITIONS = `
rnbqkbnr/pppppppp/8/8/8/7N/PPPPPPPP/RNBQKB1R b 0
rnbqkbnr/ppp2ppp/8/3pp3/5P2/6PN/PPPPP2P/RNBQKB1R b 1
rn1qkbnr/ppp2ppp/8/3p4/8/6PB/PPPPP3/RNBQ1RK1 b 2
r1bqkb1r/ppp2ppp/2np1n2/4p3/2P5/1PN1P3/P2P1PPP/R1BQKBNR w 3
rnbqkbnr/pppppppp/8/8/8/P7/1PPPPPPP/RNBQKBNR b 4
rnbqkbnr/1ppppppp/8/p7/1P6/P7/2PPPPPP/RNBQKBNR b 5
rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b 6
rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w 7
rnbqkbnr/ppp1pp1p/6p1/8/3Pp3/2P2P2/PP4PP/RNBQKBNR b 8
rnbqkbnr/ppppp1pp/8/8/4p3/2N2P2/PPPP2PP/R1BQKBNR b 8
rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPPKPP/RNBQ1BNR b 9
rnbqkbnr/pppppppp/8/8/8/7P/PPPPPPP1/RNBQKBNR b 10
rnbqkbnr/ppppppp1/8/7p/6P1/7P/PPPPPP2/RNBQKBNR b 11
rnbqkbnr/ppp2ppp/8/3pp3/8/P6P/1PPPPPP1/RNBQKBNR w 12
r1bq1rk1/ppp2ppp/2nb1n2/3pp3/8/PPPPPPP1/7P/RNBQKBNR b 13
r1bq1rk1/ppp2ppp/2nb1n2/3pp3/8/P2PP1PP/1PPN1PB1/R1BQK1NR b 14
rnbqkbnr/pppp1ppp/8/4p3/8/P6P/1PPPPPP1/RNBQKBNR b 15
rnbqkbnr/pppppppp/8/8/6P1/8/PPPPPP1P/RNBQKBNR b 16
rnbqkbnr/ppppp1pp/8/5p2/6P1/8/PPPPPP1P/RNBQKBNR w 17
rnbqkbnr/pppppp1p/8/6p1/6P1/8/PPPPPP1P/RNBQKBNR w 18
rnbqkbnr/pppppp1p/8/6p1/5PP1/8/PPPPP2P/RNBQKBNR b 19
rnbqkbnr/ppp1pppp/8/3p4/6P1/8/PPPPPPBP/RNBQK1NR b 20
rnbqkbnr/pp2pppp/2p5/3p4/6P1/8/PPPPPPBP/RNBQK1NR w 21
rnbqkbnr/ppp1ppp1/8/3p3P/8/8/PPPPPPBP/RNBQK1NR b 22
rn1qkbnr/ppp1pppp/8/3p4/2P3b1/8/PP1PPPBP/RNBQK1NR b 23
q3kbnr/p1pnpppp/8/8/2Pp2b1/8/PP1PPP1P/RNBQK1NR w 24
rnbqkbnr/ppp2ppp/8/3p4/3p2P1/2P5/PP2PPBP/RNBQK1NR b 25
rnbqkbnr/pp2pppp/2p5/8/2p3P1/1P6/P2PPPBP/RNBQK1NR b 26
rnbqkbnr/pp3ppp/2p5/3pp3/6P1/7P/PPPPPPB1/RNBQK1NR w 27
rnbqk2r/pp2nppp/2pb4/3p4/2PPp1P1/2N4P/PP2PPB1/R1BQK1NR w 28
r1bqkbnr/pppp1ppp/2n5/4p3/6P1/7P/PPPPPP2/RNBQKBNR w 29
rn1qkbnr/ppp1pppp/8/8/2Pp2b1/8/PP1PPPBP/RNBQK1NR w 30
rnbqkbnr/pp2pppp/2p5/3p2P1/8/8/PPPPPPBP/RNBQK1NR b 31
rnbqkbnr/ppp2ppp/8/3pp3/2P3P1/8/PP1PPPBP/RNBQK1NR b 32
rnbqkbnr/ppp1pppp/8/8/4p1P1/2N5/PPPP1P1P/R1BQKBNR b 33
rnbqkbnr/ppp1ppp1/8/7p/4p1P1/2N5/PPPP1P1P/R1BQKBNR w 34
rnbqkbnr/ppp2ppp/8/4p3/4p1P1/2NP4/PPP2P1P/R1BQKBNR b 35
rnbqkbnr/pppppppp/8/8/8/6P1/PPPPPP1P/RNBQKBNR b 36
r1bqkbnr/ppp3pp/2n5/4Pp2/3pN3/6P1/PPP1PP1P/R1BQKBNR w 37
rnbqk1nr/ppp1bppp/8/3p4/4p2N/P2P2P1/1PP1PP1P/RNBQKB1R b 38
rnbqkbnr/ppp2ppp/8/3pp3/1P6/6P1/P1PPPPBP/RNBQK1NR b 39
rnbqkbnr/ppp2ppp/4p3/3p4/8/6P1/PPPPPPBP/RNBQK1NR w 40
rnbqkbnr/ppppp1pp/8/5p2/8/6P1/PPPPPP1P/RNBQKBNR w 41
rnbqkb1r/pppppppp/5n2/8/8/6P1/PPPPPP1P/RNBQKBNR w 42
rnbqkbnr/pppppp1p/8/6p1/8/6P1/PPPPPP1P/RNBQKBNR w 43
rnbqkbnr/ppppp2p/6p1/7Q/4p3/6P1/PPPP1P1P/RNB1KBNR w 44
rn1qkbnr/ppp2ppp/8/3p4/5p2/6PB/PPPPP2P/RNBQ1RK1 b 45
rnbqkbnr/pppp1ppp/8/4p3/8/5NP1/PPPPPP1P/RNBQKB1R b 46
rnbqkb1r/pppp1ppp/5n2/8/1P2p3/6P1/P1PPPP1P/RNBQKBNR b 47
rnbqkbnr/pp2pppp/8/2pp4/8/6P1/PPPPPPBP/RNBQK1NR w 48
rnbqkbnr/pppp1ppp/8/8/4p2N/6P1/PPPPPP1P/RNBQKB1R b 49
rnbqkbnr/pp1ppppp/8/2p5/8/6P1/PPPPPP1P/RNBQKBNR w 50
rnbqkbnr/pp2pppp/2p5/3p4/8/6P1/PPPPPPBP/RNBQK1NR w 51
rnbqkbnr/pppppp1p/6p1/8/8/6P1/PPPPPP1P/RNBQKBNR w 52
rnbqkbnr/ppppppp1/8/8/7p/5NP1/PPPPPP1P/RNBQKB1R w 53
rnbqkbnr/ppp2ppp/8/4p3/2p5/1P4P1/P2PPPBP/RNBQK1NR b 54
rnbqkbnr/pppppppp/8/8/7P/8/PPPPPPP1/RNBQKBNR b 55
rnbqkbnr/ppp1pppp/8/3p4/7P/7R/PPPPPPP1/RNBQKBN1 b 56
rnbqkbnr/1ppppppp/8/p7/7P/8/PPPPPPP1/RNBQKBNR w 57
rnbqkbnr/pp1ppppp/8/2p5/1P5P/8/P1PPPPP1/RNBQKBNR b 58
rnbqkbnr/pp2pppp/8/3p4/3p3P/2P2N2/PP2PPP1/RNBQKB1R b 58
rnbqkbnr/pppp1ppp/8/8/3p3P/2P5/PP2PPP1/RNBQKBNR b 58
rnbqkbnr/pp2pppp/8/2pp4/3PP2P/8/PPP2PP1/RNBQKBNR b 59
rnbqkbnr/pppppp1p/8/6p1/7P/8/PPPPPPP1/RNBQKBNR w 60
rnbqkbnr/ppppp1pp/8/8/4p2P/3P4/PPP2PP1/RNBQKBNR b 61
rnbqkbnr/ppppppp1/8/7p/8/6P1/PPPPPP1P/RNBQKBNR w 62
rnbqkbnr/pppppppp/8/8/8/3P4/PPP1PPPP/RNBQKBNR b 63
rnbqkbnr/pppppp1p/6p1/8/6P1/3P4/PPP1PP1P/RNBQKBNR b 64
rnbqkbnr/pppp1ppp/8/4p3/8/3P4/PPP1PPPP/RNBQKBNR w 65
r1bqkbnr/pp1ppppp/2n5/2p5/8/2NP2P1/PPP1PP1P/R1BQKBNR b 66
rnbqkbnr/pppppppp/8/8/1P6/8/P1PPPPPP/RNBQKBNR b 67
rnbqkbnr/ppp1pppp/8/3p4/1P6/8/P1PPPPPP/RNBQKBNR w 68
rnbqkb1r/ppp1pppp/5n2/3p4/1P6/5N2/PBPPPPPP/RN1QKB1R b 68
rn1qkbnr/ppp1pppp/8/3p1b2/1P6/8/PBPPPPPP/RN1QKBNR w 69
rnbqkbnr/pp1ppppp/8/2p5/1P6/8/P1PPPPPP/RNBQKBNR w 70
rnbqkbnr/pppp2pp/5p2/1P2p3/8/8/PBPPPPPP/RN1QKBNR b 71
rnbqkbnr/pppp1ppp/8/4p3/1P6/P7/2PPPPPP/RNBQKBNR b 72
rnbqkbnr/ppp2ppp/3p4/4p3/1P6/8/PBPPPPPP/RN1QKBNR w 73
rnbqkbnr/ppppp1pp/8/5p2/1P6/8/P1PPPPPP/RNBQKBNR w 74
rnb1kbnr/ppp1pppp/3q4/3p4/1P6/8/PBPPPPPP/RN1QKBNR w 75
r1bqkbnr/pppppppp/2n5/8/1P6/8/P1PPPPPP/RNBQKBNR w 76
rnbqkb1r/pppppppp/7n/8/1P6/8/P1PPPPPP/RNBQKBNR w 77
rnbqkb1r/pppppp1p/5np1/8/1P6/8/PBPPPPPP/RN1QKBNR w 78
rnbqkb1r/pppppp1p/5np1/8/1P2P3/8/PBPP1PPP/RN1QKBNR b 79
rnbq1rk1/ppp1ppbp/3p1np1/8/1PPP4/4PN2/PB3PPP/RN1QKB1R b 80
rnbqkbnr/pp2pppp/2p5/3p4/PP6/8/1BPPPPPP/RN1QKBNR b 81
rnbqkbnr/pp1ppppp/2p5/8/1P6/8/P1PPPPPP/RNBQKBNR w 82
rnbqkbnr/1p1ppppp/2p5/pP6/8/8/PBPPPPPP/RN1QKBNR b 83
rnbqkb1r/p1pp1ppp/1p2pn2/1P6/8/8/PBPPPPPP/RN1QKBNR w 84
rnbqkb1r/1ppp1ppp/p3pn2/1P6/8/8/PBPPPPPP/RN1QKBNR w 85
1nbqkb1r/1ppp1ppp/4pn2/1P6/8/8/2PPPPPP/BN1QKBNR b 86
rnbqkb1r/ppp2ppp/4pn2/1P1p4/8/4P3/PBPP1PPP/RN1QKBNR b 87
rnbqkbnr/1p1ppppp/8/pp6/4P3/8/PBPP1PPP/RN1QKBNR b 88
rnbqkbnr/p1pppppp/8/1p6/1P6/8/P1PPPPPP/RNBQKBNR w 89
rnbqkbnr/pppp2pp/5p2/4p3/1P2P3/8/PBPP1PPP/RN1QKBNR b 90
rnbqkbnr/pp1p1ppp/8/2p1p3/1P6/8/PBPPPPPP/RN1QKBNR w 91
rnbqkbnr/pppppppp/8/8/8/2P5/PP1PPPPP/RNBQKBNR b 92
rnbqkbnr/pppppppp/8/8/8/N7/PPPPPPPP/R1BQKBNR b 93
rnbqk1nr/pp3ppp/8/2ppp3/8/P2PP3/P1P2PPP/1RBQKBNR b 94
rnbqkbnr/pppppp1p/6p1/8/6P1/N7/PPPPPP1P/R1BQKBNR b 95
r1bqkbnr/pppp2pp/2n5/4pp2/2N1P3/8/PPPP1PPP/R1BQKBNR w 96
rnbqkbnr/pppp1ppp/8/4p3/8/3P4/PPPNPPPP/R1BQKBNR b 97
rnbqkbnr/pppppppp/8/8/8/2N5/PPPPPPPP/R1BQKBNR b 98
rnbqkbnr/pppp1ppp/8/4p3/8/P1N5/1PPPPPPP/R1BQKBNR b 99
rnbqk1nr/pppp1ppp/8/2b1p3/8/2N2N2/PPPPPPPP/R1BQKB1R w 100
rnbqkbnr/ppp2ppp/8/3pp3/5P2/2N5/PPPPP1PP/R1BQKBNR w 101
rnbqkbnr/ppp1pppp/8/8/4p3/2N2P2/PPPP2PP/R1BQKBNR b 102
rnbqkbnr/ppp1pppp/8/8/4p3/2NP4/PPP2PPP/R1BQKBNR b 103
rnbqkbnr/pp1ppppp/8/2p5/1P6/2N5/P1PPPPPP/R1BQKBNR b 104
rnbqkbnr/ppp2ppp/8/4p3/4p3/1PNP4/P1P2PPP/R1BQKBNR b 105
rnbqkbnr/ppp1pppp/8/8/2B1p3/2N5/PPPP1PPP/R1BQK1NR b 106
r1bqkbnr/ppp2ppp/2np4/4P3/8/2N5/PPPPP1PP/R1BQKBNR w 107
rn1qkbnr/ppp2ppp/4b3/3pp2Q/8/2N1P3/PPPP1PPP/R1B1KBNR w 108
rnbqkb1r/pp2p1pp/5n2/2p2p2/1P1p1P2/5N2/P1PPPNPP/R1BQKB1R b 109
rnbqkbnr/ppppp1pp/8/8/4p3/2NP4/PPP2PPP/R1BQKBNR b 110
rnbqkbnr/p1pppppp/8/1p6/8/2N5/PPPPPPPP/R1BQKBNR w 111
rnbqkb1r/ppp2ppp/5n2/3pp2Q/8/2N1P3/PPPP1PPP/R1B1KBNR w 112
rnbqkbnr/pp2pppp/8/2p5/3pNP2/8/PPPPP1PP/R1BQKBNR w 113
rnbqkbnr/pppppp1p/6p1/8/7P/2N5/PPPPPPP1/R1BQKBNR b 114
r1bqkbnr/pppp1ppp/2n5/4p3/3P4/2N2N2/PPP1PPPP/R1BQKB1R b 115
r1bqkbnr/pp1ppppp/2n5/8/7Q/2N5/PPP1PPPP/R1B1KBNR b 116
rnbqkbnr/pppp1ppp/8/8/4Pp2/2N5/PPPP2PP/R1BQKBNR b 117
rnbqkbnr/ppp2ppp/8/4p3/3pNP2/8/PPPPP1PP/R1BQKBNR w 118
rnbqkbnr/ppp2ppp/8/4p3/3pNP2/5N2/PPPPP1PP/R1BQKB1R b 119
rnbqkbnr/pppp1ppp/8/4p3/8/2N5/PPPPPPPP/R1BQKBNR w 120
r1bqkbnr/pppp1ppp/2n5/8/Q7/2N5/PPP1PPPP/R1B1KBNR b 121
r1bqkbnr/pp1ppppp/2n5/8/3N4/2N5/PPP1PPPP/R1BQKB1R b 122
rnbqk1nr/ppp2ppp/8/3pp3/1b1P4/2N1P3/PPP2PPP/R1BQKBNR w 123
rnbqkbnr/pp1ppppp/8/2p5/8/2N5/PPPPPPPP/1RBQKBNR b 124
rnbqkb1r/pppppppp/5n2/8/6P1/2N5/PPPPPP1P/R1BQKBNR b 125
rnbqkb1r/ppp1pppp/5n2/3p4/8/2NP2P1/PPP1PP1P/R1BQKBNR b 126
rnbqkbnr/ppp1pp1p/8/3p2p1/5P2/2N5/PPPPP1PP/R1BQKBNR w 127
rnbqkbnr/pppppppp/8/8/8/4P3/PPPP1PPP/RNBQKBNR b 128
rnbqkbnr/p1pp1ppp/8/1p2p3/8/1B2P3/PPPP1PPP/RNBQK1NR b 129
rnbqkb1r/pppp1ppp/5n2/8/5p2/2N1PN2/PPPP2PP/R1BQKB1R b 130
r1bqkbnr/pppp1ppp/2n5/8/5p2/2N1PN2/PPPP2PP/R1BQKB1R b 131
rnbqkbnr/ppp2ppp/8/3p4/5p2/2N1PN2/PPPP2PP/R1BQKB1R b 132
rnbqkbnr/pppppppp/8/8/P7/8/1PPPPPPP/RNBQKBNR b 133
r1bqkbnr/p1pnpppp/1p6/3p4/P2P4/2N5/1PP1PPPP/R1BQKBNR w 134
rnbqkbnr/pppp1ppp/8/4p3/P6P/8/1PPPPPP1/RNBQKBNR b 135
rnbqkbnr/pppp1ppp/8/4p3/P7/R7/1PPPPPPP/1NBQKBNR b 136
rnbqkbnr/1ppppppp/8/p7/P7/8/1PPPPPPP/RNBQKBNR w 137
rnbqkbnr/ppp3pp/P7/3ppp2/8/4P3/1PPP1PPP/RNBQKBNR b 138
rn1qkbnr/pbpppppp/8/1P6/8/8/1PPPPPPP/RNBQKBNR w 139
rnbqkbnr/pppppppp/8/8/8/1P6/P1PPPPPP/RNBQKBNR b 140
rnbqkbnr/ppp1pppp/8/3p4/8/1P6/P1PPPPPP/RNBQKBNR w 141
rnbqkbnr/ppppp1pp/8/5p2/8/1P6/P1PPPPPP/RNBQKBNR w 142
rnbqkbnr/pp1ppppp/8/2p5/8/1P6/P1PPPPPP/RNBQKBNR w 143
rnbqkbnr/ppp1pppp/8/3p4/8/BP6/P1PPPPPP/RN1QKBNR b 144
rnbqkb1r/pppppppp/5n2/8/8/1P6/P1PPPPPP/RNBQKBNR w 145
rnbqkbnr/pppp1ppp/8/4p3/8/1P6/P1PPPPPP/RNBQKBNR w 146
r1bqkbnr/pppp1ppp/2n5/4p3/8/1P6/PBPPPPPP/RN1QKBNR w 146
r1bqkbnr/pppp1ppp/2n5/4p3/8/1P2P3/PBPP1PPP/RN1QKBNR b 146
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/1P6/PB1PPPPP/RN1QKBNR w 146
r1bqkbnr/pppp1ppp/2n5/4p3/5P2/1P6/PBPPP1PP/RN1QKBNR b 147
rnbqkbnr/p1pppppp/8/1p6/8/1P6/P1PPPPPP/RNBQKBNR w 148
rnbqkbnr/pppp2pp/4p3/5p2/4P3/1P6/PBPP1PPP/RN1QKBNR b 149
rnbqkb1r/pppppp1p/5np1/8/6P1/1P6/PBPPPP1P/RN1QKBNR b 150
rnbqkbnr/p1pppppp/1p6/8/8/1P6/P1PPPPPP/RNBQKBNR w 151
rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b 152
rnbqkb1r/pppppp1p/5np1/8/1P3P2/5N2/P1PPP1PP/RNBQKB1R b 153
rnbqkbnr/ppp1p1pp/8/3p1p2/3P1P2/8/PPP1P1PP/RNBQKBNR w 154
rnbqkbnr/pppp1ppp/8/4p3/5P2/8/PPPPP1PP/RNBQKBNR w 155
rnbqkbnr/pppp1ppp/8/4p3/5P2/2N5/PPPPP1PP/R1BQKBNR b 156
rnbqkb1r/ppp2ppp/3P1n2/8/8/8/PPPPP1PP/RNBQKBNR w 157
rnbqk1nr/ppp2p1p/3b4/6p1/8/5N2/PPPPP1PP/RNBQKB1R w 158
rnbqk2r/ppp2ppp/3b3n/8/3P4/5N2/PPP1P1PP/RNBQKB1R b 159
rnbqkbnr/pppppp1p/8/6p1/5P2/8/PPPPP1PP/RNBQKBNR w 160
rnbqkbnr/pppppp2/7p/6p1/5P2/5N2/PPPPP1PP/RNBQKB1R w 161
rnbqkb1r/pppppppp/7n/8/5P2/8/PPPPP1PP/RNBQKBNR w 162
rnbqkbnr/pppp2pp/5p2/4P3/8/8/PPPPP1PP/RNBQKBNR w 163
rnbqkb1r/pppppppp/5n2/8/2P2P2/8/PP1PP1PP/RNBQKBNR b 164
rnbqkbnr/p1pppppp/8/1p6/5P2/8/PPPPP1PP/RNBQKBNR w 165
rnbqkb1r/ppppnppp/8/4P3/8/8/PPPPP1PP/RNBQKBNR w 166
r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPPPP1PP/RNBQKBNR w 167
rnbqkbnr/pp1p1ppp/8/2p5/3p1P2/2P2N2/PP2P1PP/RNBQKB1R b 168
rnbqkb1r/ppppp1pp/5n2/8/4pPP1/2N5/PPPP3P/R1BQKBNR b 169
rnbqkbnr/ppppp1pp/8/5p2/4PP2/8/PPPP2PP/RNBQKBNR b 170
rnbqkbnr/ppp1pppp/8/3p4/5P2/8/PPPPP1PP/RNBQKBNR w 171
rnbqkbnr/ppp1pppp/8/3p4/5PP1/8/PPPPP2P/RNBQKBNR b 172
rnbqkb1r/pp2pppp/5n2/2pp4/5P2/4PN2/PPPP2PP/RNBQKB1R w 173
rnbqkbnr/ppp1pppp/8/3p4/2P2P2/8/PP1PP1PP/RNBQKBNR b 174
rnbqkb1r/pp2pppp/5n2/2p5/3p1P2/1P2PN2/PBPP2PP/RN1QKB1R b 175
rnbqkbnr/ppp1pppp/8/3p4/4PP2/8/PPPP2PP/RNBQKBNR b 176
rnbqkb1r/ppp1pppp/5n2/8/4pP2/2N5/PPPPQ1PP/R1B1KBNR b 176
rnbqkb1r/ppp1pppp/5n2/8/4pP2/2N5/PPPPN1PP/R1BQKB1R b 177
rnb1k1nr/pp1pppbp/6p1/q1P5/8/4PN2/PPP2PPP/RNBQKB1R w 178
rnb1k1nr/pp1pppbp/1q4p1/2p5/2PPP3/5N2/PP3PPP/RNBQKB1R w 179
rnb1k1nr/pp1pppbp/6p1/q1p5/2PPP3/5N2/PP3PPP/RNBQKB1R w 180
rnb1k1nr/pp2ppbp/3p2p1/q1P5/2P1P3/5N2/PP3PPP/RNBQKB1R w 181
rnbqkb1r/pppppp1p/6pn/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 182
r1bqkbnr/pp1ppppp/n7/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 183
rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b 184
rnbqkbnr/ppppp1pp/5p2/8/8/5N2/PPPPPPPP/RNBQKB1R w 185
rnbqkb1r/pppppnpp/5p2/8/3PP3/5N2/PPP2PPP/RNBQKB1R w 186
rnbqkbnr/ppppppp1/7p/8/8/5N2/PPPPPPPP/RNBQKB1R w 187
r1bqkbnr/pppppppp/2n5/8/8/5N2/PPPPPPPP/RNBQKB1R w 188
r1bqkb1r/pppppppp/n6n/8/4P3/5N2/PPPP1PPP/RNBQKB1R w 189
rnbqkbnr/ppppp1pp/8/5p2/8/5N2/PPPPPPPP/RNBQKB1R w 190
rnbqkbnr/pppppp1p/8/6p1/8/5N2/PPPPPPPP/RNBQKB1R w 191
rnbqkbnr/pppppp1p/6p1/8/8/5N2/PPPPPPPP/RNBQKB1R w 192
rnbqkbnr/ppppp1pp/8/5p2/4P3/5N2/PPPP1PPP/RNBQKB1R b 193
rnbqkb1r/ppppp1pp/5n2/5p2/4P3/3P1N2/PPP2PPP/RNBQKB1R b 194
rnbqkbnr/ppp1pppp/3p4/8/8/5N2/PPPPPPPP/RNBQKB1R w 195
rnbqkbnr/p1pppppp/8/1p6/8/5N2/PPPPPPPP/RNBQKB1R w 196
rnbqkbnr/pppp1ppp/4p3/8/8/5N2/PPPPPPPP/RNBQKB1R w 197
rnbqkbnr/p1pppppp/1p6/8/8/5N2/PPPPPPPP/RNBQKB1R w 198
rnbqkbnr/pppp1ppp/8/4p3/8/5N2/PPPPPPPP/RNBQKB1R w 199
rnbqkbnr/3p1ppp/p3p3/1pp5/2P5/2N2NP1/PP1PPP1P/R1BQKB1R w 200
rnbqkbnr/pp1ppppp/8/2p5/8/5N2/PPPPPPPP/RNBQKB1R w 201
rnbqkbnr/pp1ppppp/2p5/8/8/5N2/PPPPPPPP/RNBQKB1R w 202
rnbqkbnr/pp1ppppp/8/8/3p4/4PN2/PPP2PPP/RNBQKB1R b 203
rnbqkbnr/1ppppppp/p7/8/8/5N2/PPPPPPPP/RNBQKB1R w 204
r1bqkbnr/ppp2ppp/2p5/8/8/8/PPPPPPPP/RNBQKB1R w 205
rnbqkbnr/ppp2ppp/3p4/4p3/3P4/5N2/PPP1PPPP/RNBQKB1R w 206
rn1qkbnr/ppp1pppp/3p4/8/4P1b1/5N2/PPPP1PPP/RNBQKB1R w 207
rnbqkbnr/1ppppppp/8/p7/8/5N2/PPPPPPPP/RNBQKB1R w 208
rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPP1P/RNBQKB1R w 209
rnbqkb1r/pppppp1p/5np1/8/1P6/5NP1/P1PPPP1P/RNBQKB1R b 210
rnbqkb1r/p1pppppp/5n2/1p6/8/5NP1/PPPPPP1P/RNBQKB1R w 211
rnbqkb1r/pppppp1p/5np1/8/8/5NP1/PPPPPP1P/RNBQKB1R w 212
rnbq1rk1/ppp1ppbp/5np1/3p4/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w 213
rnbqkb1r/pppppp1p/5np1/8/1P6/5N2/PBPPPPPP/RN1QKB1R b 214
rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w 184
r1bqkb1r/pppppppp/2n2n2/8/8/2N2N2/PPPPPPPP/R1BQKB1R w 184
rnbq1rk1/ppp1ppbp/3p1np1/8/8/1P3NP1/PBPPPPBP/RN1Q1RK1 b 215
rnbqkb1r/pppppppp/5n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b 216
rnbqkb1r/pppppp1p/5np1/8/PP6/5N2/2PPPPPP/RNBQKB1R b 217
rnbqkb1r/pppppppp/5n2/8/8/1P3N2/P1PPPPPP/RNBQKB1R b 218
rnbqkb1r/pppppppp/5n2/8/8/4PN2/PPPP1PPP/RNBQKB1R b 219
rnbqkbnr/ppp1pppp/8/3p4/8/1P3N2/P1PPPPPP/RNBQKB1R b 141
rnbqkbnr/pp2pppp/8/2pp4/4P3/1P3N2/P1PP1PPP/RNBQKB1R b 220
rnbqkb1r/pp2pppp/5n2/2pp4/4P3/1P3N2/PBPP1PPP/RN1QKB1R b 220
rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R w 184
rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKBR1 b 221
rnbqkbnr/ppp1pppp/8/3p4/8/3P1N2/PPP1PPPP/RNBQKB1R b 222
rnbqkbnr/pp2pppp/8/2p5/2p5/1P2PN2/P2P1PPP/RNBQKB1R b 223
rnbqkbnr/pp2pppp/8/2p5/2p5/1PN2N2/P2PPPPP/R1BQKB1R b 224
rnbqkbnr/ppp1pppp/8/3p4/8/2N2N2/PPPPPPPP/R1BQKB1R b 225
rnbqkbnr/ppp1pppp/8/3p4/1P6/5N2/P1PPPPPP/RNBQKB1R b 226
rnbqkbnr/ppp1pppp/8/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R b 227
rn2kb1r/ppp1pppp/5n2/5bN1/3qp3/2N5/PPPPQPPP/R1B1KB1R w 228
rnbqkbnr/ppp1pppp/8/3p4/P7/5N2/1PPPPPPP/RNBQKB1R b 229
rnbqkbnr/ppp1pp1p/8/3p2p1/8/5NP1/PPPPPP1P/RNBQKB1R w 230
rnbqkbnr/ppp1pppp/8/3p4/8/5NP1/PPPPPP1P/RNBQKB1R b 209
rn1qkb1r/pp2pppp/2p2n2/3p1b2/8/5NP1/PPPPPPBP/RNBQ1RK1 w 231
rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w 231
rn1qkb1r/pp2ppp1/2p2n1p/5b2/2p5/3P1NP1/PP2PPBP/RNBQ1RK1 w 231
rn1qkb1r/pp3ppp/2p1pn2/3p1b2/8/3P1NP1/PPPNPPBP/R1BQ1RK1 b 231
rn1qkb1r/pp3ppp/2p1pn2/3p1b2/7N/3P2P1/PPP1PPBP/RNBQ1RK1 b 231
rnbqkb1r/ppp2ppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQK2R w 232
rnbqk2r/ppp1bppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQ1RK1 w 232
rnbqkbnr/ppp1pp1p/6p1/3p4/8/5NP1/PPPPPP1P/RNBQKB1R w 233
rn1qkbnr/ppp1pppp/8/3p4/6b1/5NP1/PPPPPP1P/RNBQKB1R w 234
r2qkbnr/pppnpppp/8/3p4/6b1/5NP1/PPPPPPBP/RNBQK2R w 234
r2qkbnr/pp1npppp/2p5/3p4/6b1/5NP1/PPPPPPBP/RNBQ1RK1 w 234
rnbqkbnr/ppp2ppp/8/3pp3/8/5NP1/PPPPPP1P/RNBQKB1R w 235
rnbqk2r/ppp1npbp/6p1/3pp3/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w 236
rnbqkbnr/pp2pppp/8/2pp4/8/5NP1/PPPPPP1P/RNBQKB1R w 237
rn1qkb1r/pp2pppp/2p2n2/3p4/6b1/5NP1/PPPPPPBP/RNBQ1RK1 w 238
rnbqkb1r/p1p2ppp/1p2pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1 b 238
r1bqkbnr/pp2pppp/2n5/2pp4/8/5NP1/PPPPPPBP/RNBQK2R w 239
rnbqkbnr/pp2pppp/8/2pp4/8/5NP1/PPPPPPBP/RNBQK2R b 237
rnbqkb1r/pp3ppp/4pn2/2pp4/8/3P1NP1/PPP1PPBP/RNBQ1RK1 b 237
r1bqkbnr/pp2pppp/2n5/2pp4/3P4/5NP1/PPP1PPBP/RNBQK2R b 240
r1bqkb1r/pp2pppp/2n2n2/2pp4/3P4/5NP1/PPP1PPBP/RNBQK2R w 240
r1bqkb1r/pp2pppp/2n2n2/2pp4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b 240
r1bqkbnr/pp3ppp/2n1p3/2pp4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b 240
rnbqkbnr/ppp1pppp/8/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R b 241
rnbqkbnr/ppp1pppp/8/8/2Pp4/5N2/PP1PPPPP/RNBQKB1R w 242
rnbqkbnr/pp2pppp/8/2p5/1PPp4/5N2/P2PPPPP/RNBQKB1R w 243
rnbqkbnr/ppp1pp1p/8/6p1/1PPp4/5N2/P2PPPPP/RNBQKB1R w 244
rnbqkbnr/ppp1pppp/8/8/2Pp4/5N2/PP1PPPPP/RNBQKBR1 b 245
rnbqkbnr/pp2pppp/8/2p5/1PPp4/4PN2/P2P1PPP/RNBQKB1R b 246
rnbqkbnr/ppp1pppp/8/8/2p5/5N2/PP1PPPPP/RNBQKB1R w 247
rn1qkbnr/ppp1pppp/4b3/8/2p5/4PN2/PP1P1PPP/RNBQKB1R w 248
rnbqkbnr/p1p1pppp/8/1p1p4/2P5/5N2/PP1PPPPP/RNBQKB1R w 249
rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b 250
rnbqkb1r/pppppppp/5n2/8/2P1P3/8/PP1P1PPP/RNBQKBNR b 251
rnbqkbnr/pppp1p1p/6p1/4p3/2P1P3/8/PP1P1PPP/RNBQKBNR w 252
rnbqkbnr/ppppp1pp/8/5p2/2P5/8/PP1PPPPP/RNBQKBNR w 253
rnbqkbnr/ppppp1pp/8/5p2/2P1P3/8/PP1P1PPP/RNBQKBNR b 254
rnbqkbnr/ppp1p1pp/3p4/5p2/2P1P3/5N2/PP1P1PPP/RNBQKB1R b 255
rnbqkb1r/ppppp1pp/5n2/5p2/2P1P3/2N5/PP1P1PPP/R1BQKBNR b 256
r1bqkbnr/pppppppp/2n5/8/2P5/8/PP1PPPPP/RNBQKBNR w 257
rnbqkbnr/ppp1pppp/8/3p4/2P5/8/PP1PPPPP/RNBQKBNR w 258
rnbqkbnr/ppp2ppp/4p3/3P4/8/8/PP1PPPPP/RNBQKBNR w 259
rnb1kbnr/ppp1pppp/8/q7/8/2N5/PP1PPPPP/R1BQKBNR w 260
rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PP1PPPPP/RNBQKBNR w 261
rnbqkbnr/pppppp1p/6p1/8/2P5/8/PP1PPPPP/RNBQKBNR w 262
rnbqkbnr/p1pppppp/8/1p6/2P5/8/PP1PPPPP/RNBQKBNR w 263
rnbqkbnr/pppppp1p/8/6p1/2P5/8/PP1PPPPP/RNBQKBNR w 264
rnbqk1nr/ppppppbp/8/6p1/2PP4/8/PP2PPPP/RNBQKBNR w 265
rnbqkb1r/ppppp1pp/5n2/8/2P1p1P1/2N5/PP1P1P1P/R1BQKBNR b 266
rnbqkbnr/ppppp1pp/8/5p2/2P3P1/8/PP1PPP1P/RNBQKBNR b 267
rnbqkbnr/pppp1p1p/8/4p1p1/2PP4/8/PP2PPPP/RNBQKBNR w 268
rnbqkbnr/pp1ppppp/2p5/8/2P5/8/PP1PPPPP/RNBQKBNR w 269
rnbqkbnr/pp2pppp/2p5/3p4/2P5/4PN2/PP1P1PPP/RNBQKB1R b 270
rnbqkb1r/pp2pppp/2p2n2/3p4/2P5/4PN2/PPQP1PPP/RNB1KB1R b 270
r1bqkb1r/pp1npppp/2p2n2/3p4/2P5/2N1PN2/PPQP1PPP/R1B1KB1R b 270
r1bqkb1r/pp1n1ppp/2p2n2/3pp3/2P5/1PN1PN2/P2P1PPP/R1BQKB1R w 270
rnbqk2r/pp3ppp/2pbpn2/3p4/2P5/1PN1PN2/P2P1PPP/R1BQKB1R w 270
rnbqkb1r/pp2pp1p/2p2np1/3p4/2P5/1P3NP1/P2PPP1P/RNBQKB1R w 271
rnbqkb1r/pp2pppp/2p2n2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R b 271
rnbqkb1r/pp2pppp/2p2n2/8/2p5/5NP1/PP1PPPBP/RNBQK2R w 271
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/5NP1/PP1PPPBP/RNBQK2R w 271
rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2P5/3P1NP1/PP2PPBP/RNBQ1RK1 b 271
rn1qkb1r/pp3pp1/2p1pn1p/3p1b2/2P5/3P1NP1/PP2PPBP/RNBQ1RK1 w 271
rnbqkb1r/pp2pppp/2p2n2/3p4/2P5/1P3NP1/P2PPP1P/RNBQKB1R b 272
rnbqkb1r/pp2pp1p/2p2np1/3p4/2P5/1P3N2/PB1PPPPP/RN1QKB1R w 273
rnbqkbnr/pp2pppp/2p5/3p4/2P5/1P3N2/P2PPPPP/RNBQKB1R b 274
rn1qkbnr/pp2pppp/2p5/3p4/2P3b1/1P3N2/P2PPPPP/RNBQKB1R w 274
rn1qkbnr/pp2pppp/2p5/3p1b2/2P5/1P3N2/P2PPPPP/RNBQKB1R w 274
rn1qkbnr/pp2pppp/2p5/3p1b2/2P5/1P3N2/PB1PPPPP/RN1QKB1R b 274
rn1qkb1r/pp2pppp/2p2n2/3p4/2P3b1/1P3N2/PB1PPPPP/RN1QKB1R w 275
rn1qkb1r/pp2pppp/2p2n2/3p4/2P3b1/1P2PN2/PB1P1PPP/RN1QKB1R b 275
rn1qkb1r/pp2pppp/2p2n2/3p4/2P3b1/1P1P1N2/PB2PPPP/RN1QKB1R b 275
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P3NP1/P2PPP1P/RNBQKB1R w 276
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P3NP1/P2PPPBP/RNBQK2R b 276
rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2P5/1P3NP1/PB1PPPBP/RN1QK2R b 276
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P3NP1/PB1PPP1P/RN1QKB1R b 276
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P3N2/PB1PPPPP/RN1QKB1R w 277
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P2PN2/PB1P1PPP/RN1QKB1R b 277
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P1P1N2/PB2PPPP/RN1QKB1R b 277
rn1qkb1r/pp2pppp/2p2n2/3p4/2P3b1/1P3NP1/P2PPP1P/RNBQKB1R w 278
rn1qkb1r/pp2pppp/2p2n2/3p4/2P3b1/1P3NP1/P2PPPBP/RNBQK2R b 278
rn1qkb1r/pp3ppp/2p1pn2/3p4/2P3b1/1P3NP1/PB1PPPBP/RN1QK2R b 278
rn1qkb1r/pp2pppp/2p2n2/3p4/2P3b1/1P3NP1/PB1PPP1P/RN1QKB1R b 278
rnbqkb1r/pp2pppp/2p2n2/8/2p5/1P3NP1/P2PPP1P/RNBQKB1R w 279
rnbqkbnr/pppp1ppp/4p3/8/2P5/8/PP1PPPPP/RNBQKBNR w 280
rnbqkbnr/pppp1ppp/4p3/8/2P5/5N2/PP1PPPPP/RNBQKB1R b 280
rnbqkbnr/ppp2ppp/4p3/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R w 280
rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/1P2PN2/PB1P1PPP/RN1QKB1R w 280
rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/1P2PN2/PB3PPP/RN1QKB1R b 280
rnbqk2r/ppp2ppp/3bpn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R w 281
rn1qkbnr/pbp2ppp/1p2p3/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1 b 282
rnbqkbnr/pp3ppp/4p3/2pp4/2P5/5NP1/PP1PPP1P/RNBQKB1R w 282
rnbqkb1r/ppp2ppp/4pn2/8/2p5/5NP1/PP1PPPBP/RNBQK2R w 283
rnbqkb1r/pp3ppp/2p1pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R w 284
rnbqkbnr/pp3ppp/2p1p3/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R w 285
r1bqk2r/pp2bppp/2n1pn2/2pp4/2P5/1P3NP1/P2PPPBP/RNBQ1RK1 w 286
rnbqkb1r/pp3ppp/4pn2/2pp4/2P5/1P2PN2/PB1P1PPP/RN1QKB1R b 287
rnbqkb1r/ppp2ppp/4pn2/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R w 288
rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R w 289
rnbqkb1r/2pp1ppp/p3pn2/1p6/2P5/5NP1/PP1PPPBP/RNBQK2R w 290
r1bqk2r/pp2bppp/2n1p3/2pn4/8/2N2NP1/PP1PPPBP/R1BQ1RK1 w 291
rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1 b 292
rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/1P3NP1/P2PPPBP/RNBQ1RK1 b 292
rnbq1rk1/pp2bppp/4pn2/2pp4/2P5/1P3NP1/P2PPPBP/RNBQ1RK1 w 292
rnbq1rk1/pp2bppp/4pn2/2pp4/2P5/1P2PNP1/P2P1PBP/RNBQ1RK1 b 292
rnbq1rk1/pp2bppp/4pn2/2p5/2Pp4/1P2PNP1/P2P1PBP/RNBQ1RK1 w 292
r1bq1rk1/pp2bppp/2n1pn2/2pp4/2P5/1P2PNP1/P2P1PBP/RNBQ1RK1 w 292
rnbqk2r/ppp1bppp/4pn2/3p4/2P5/1P3NP1/P2PPPBP/RNBQK2R b 293
rnbqk2r/p1p1bppp/1p2pn2/3p4/2P5/1P3NP1/P2PPPBP/RNBQK2R w 293
rnbqk2r/pp2bppp/4pn2/2pp4/2P5/1P3NP1/P2PPPBP/RNBQK2R w 293
rnbqk2r/pp2bppp/2p1pn2/3p4/2P5/1P3NP1/PB1PPPBP/RN1QK2R b 272
rnbq1rk1/pp2bppp/2p1pn2/3p4/2P5/1P3NP1/PB1PPPBP/RN1Q1RK1 b 294
rnbqkb1r/pppppppp/5n2/8/2P5/8/PP1PPPPP/RNBQKBNR w 295
rnbqk2r/ppppppbp/5np1/8/2P1P3/2N2N2/PP1P1PPP/R1BQKB1R b 296
rnbqkb1r/ppp1pp1p/5np1/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R w 297
rnbqkb1r/pppppp1p/5np1/8/2P5/5N2/PP1PPPPP/RNBQKB1R w 298
rn1qkb1r/pbpppp1p/1p3np1/8/2P5/5NP1/PP1PPPBP/RNBQK2R w 299
rnbqkb1r/pppppppp/5n2/8/2P5/5N2/PP1PPPPP/RNBQKB1R b 300
rnbqkb1r/ppp1pppp/3p1n2/8/2P5/5N2/PP1PPPPP/RNBQKB1R w 301
rnbqkb1r/p1pppppp/1p3n2/8/2P5/5N2/PP1PPPPP/RNBQKB1R w 302
rn1qkb1r/pbpp1ppp/1p2pn2/8/2P5/5NP1/PP1PPPBP/RNBQK2R w 302
rnbqkb1r/1ppp1ppp/p3pn2/8/2P5/5NP1/PP1PPP1P/RNBQKB1R w 303
rnbqkb1r/ppp1pppp/5n2/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R w 304
rnbqkb1r/ppp1pppp/8/3n4/8/5N2/PP1PPPPP/RNBQKB1R w 305
rnbqkb1r/pp1ppp1p/2p2np1/8/2P5/5NP1/PP1PPP1P/RNBQKB1R w 306
rnbqkb1r/pppppppp/5n2/8/1PP5/8/P2PPPPP/RNBQKBNR b 307
rnbqkb1r/pppppp1p/5np1/8/1PP5/5N2/P2PPPPP/RNBQKB1R b 307
rnbqkb1r/ppp1pppp/5n2/3p4/2P5/2N5/PP1PPPPP/R1BQKBNR w 308
rnbqk2r/ppp2pbp/6p1/3np3/8/2N2NP1/PP1PPPBP/R1BQK2R w 309
rnbqkb1r/ppp1pppp/8/3n4/8/2N2N2/PP1PPPPP/R1BQKB1R b 310
rnbqkb1r/ppp1pp1p/6p1/3n4/8/2N2N2/PP1PPPPP/R1BQKB1R w 310
rnbqkb1r/ppp1pp1p/1n4p1/8/8/2N3P1/PP1PPPBP/R1BQK1NR w 310
rnbqkb1r/ppp1pp1p/6p1/8/8/2n3P1/PP1PPPBP/R1BQK1NR w 310
rnbqkb1r/pppppppp/5n2/8/2P5/2N5/PP1PPPPP/R1BQKBNR b 311
rnbqkb1r/pp3ppp/4p3/2pn4/8/2N1PN2/PP1P1PPP/R1BQKB1R w 295
rnbqkb1r/pppp1ppp/4pn2/8/2P5/2N5/PP1PPPPP/R1BQKBNR w 312
rnbqk2r/pppp1ppp/4pn2/8/1bP5/2N2N2/PP1PPPPP/R1BQKB1R w 313
rnbqkb1r/p1pp1ppp/1p2pn2/8/2P5/2N2N2/PP1PPPPP/R1BQKB1R w 302
rn1qkb1r/pbpp1ppp/1p2pn2/8/2P1P3/2NB1N2/PP1P1PPP/R1BQK2R b 314
rnbqk2r/pppp1ppp/4pn2/8/1bP3P1/2N2N2/PP1PPP1P/R1BQKB1R b 315
rnbqkb1r/pppp1ppp/4pn2/8/2P1P3/2N5/PP1P1PPP/R1BQKBNR b 316
r1bqkb1r/pppp1ppp/2n1pn2/8/2P1P3/2N5/PP1P1PPP/R1BQKBNR w 316
rnbqkb1r/ppp2ppp/4pn2/3pP3/2P5/2N5/PP1P1PPP/R1BQKBNR b 316
rnbqkbnr/pp1p1ppp/4p3/2p1P3/2P5/2N5/PP1P1PPP/R1BQKBNR w 317
rnbqkb1r/pp1p1ppp/4pn2/2p5/2P1P3/2N5/PP1P1PPP/R1BQKBNR w 318
rnbqkbnr/pppp1pp1/8/4p2p/2P5/6P1/PP1PPP1P/RNBQKBNR w 319
rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w 320
rnbqkb1r/pppp1ppp/5n2/8/2P2p2/4PN2/PP1P2PP/RNBQKB1R b 321
rnbqkbnr/pppp1ppp/8/4p3/2P5/5N2/PP1PPPPP/RNBQKB1R b 322
rnbqkbnr/pppp1ppp/8/8/2P1p3/5N2/PP1PPPPP/RNBQKB1R w 323
rnbqkbnr/ppp2ppp/3p4/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R b 320
rnbqkbnr/pp3ppp/2pp4/4p3/2P5/2N3P1/PP1PPP1P/R1BQKBNR w 324
rnbqk1nr/pppp1ppp/8/4p3/1bP5/2N5/PP1PPPPP/R1BQKBNR w 325
rnbqkbnr/pppp1ppp/8/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR b 326
rn1qkbnr/ppp2ppp/3p4/4p3/2P3b1/2N2N2/PP1PPPPP/R1BQKB1R w 327
r2qkbnr/ppp2ppp/2npb3/4p3/2P5/2N3P1/PP1PPPBP/R1BQK1NR w 328
rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N3P1/PP1PPP1P/R1BQKBNR b 329
rnbqkb1r/pp1p1ppp/2p2n2/6N1/2P1p3/2N5/PP1PPPPP/R1BQKB1R w 330
rnbqkb1r/p1pp1ppp/5n2/1p4N1/2P1p3/2N5/PP1PPPPP/R1BQKB1R w 331
rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w 332
rnbqkb1r/ppp2ppp/5n2/3pp3/2P5/2N3P1/PP1PPP1P/R1BQKBNR w 333
rnbqk2r/pppp1ppp/5n2/4p3/1bP5/2N3P1/PP1PPP1P/R1BQKBNR w 334
rnbqkb1r/pppp1ppp/8/6N1/2P1p1n1/2N5/PP1PPPPP/R1BQKB1R w 335
rnbqkb1r/pppp1ppp/5n2/4p3/2P2P2/2N5/PP1PP1PP/R1BQKBNR b 336
rnbqkb1r/pp1p1ppp/2p2n2/4p3/2P5/2N3P1/PP1PPP1P/R1BQKBNR w 337
rnbqk2r/pp1p1ppp/2p2n2/2b1p3/2P5/2N3P1/PP1PPPBP/R1BQK1NR w 337
rnbqkb1r/pppp1p1p/5np1/4p3/2P5/2N3P1/PP1PPP1P/R1BQKBNR w 338
r1bqk2r/pppp1pbp/2n3pn/4p3/2P5/2N3P1/PP1PPPBP/1RBQK1NR w 339
r1bqk2r/ppp2pbp/2np2pn/4p3/2P5/2N1P1P1/PP1PNPBP/R1BQK2R w 339
r2qk1nr/ppp2pbp/2npb1p1/4p3/2P5/2N1P1P1/PP1PNPBP/R1BQK2R w 340
r1bqk1nr/pppp1pbp/2n3p1/4p3/2P5/2NP2P1/PP2PPBP/R1BQK1NR b 341
r1bqk1nr/pppp1pbp/2n3p1/4p3/2P5/2N3P1/PP1PPPBP/1RBQK1NR b 342
r1bqkbnr/pppp1ppp/2n5/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w 343
r1bqk2r/pppp1ppp/2n2n2/3Np3/1bP5/6P1/PP1PPPBP/R1BQK1NR b 343
r1bqk2r/ppp2ppp/2np1n2/4p3/1bP1P3/2N3P1/PP1PNPBP/R1BQK2R b 343
r2qk2r/ppp2ppp/2np1n2/4p3/1bP1P1b1/2N3P1/PP1PNPBP/R1BQK2R w 343
r1bq1rk1/pppp1ppp/2n2n2/4p3/1bP1P3/2N3P1/PP1PNPBP/R1BQK2R b 343
r1bqk1nr/pppp1pbp/2n3p1/4p3/2P5/2N3P1/PP1PPPBP/R1BQK1NR w 344
r1bqk1nr/ppp2pbp/2np2p1/4p3/2P1P3/2NP2P1/PP3PBP/R1BQK1NR b 345
r1bqk1nr/ppp2pbp/2np2p1/4p3/2P5/2NP2P1/PP2PPBP/R1BQK1NR w 346
r1bqkbnr/pppp1ppp/2n5/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R b 347
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/2N2N2/PP1P1PPP/R1BQKB1R b 348
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w 349
r1bqkb1r/pppp1ppp/2n2n2/8/2PPp3/2N2N2/PP2PPPP/R1BQKB1R w 350
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2NP1N2/PP2PPPP/R1BQKB1R b 351
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/P1N2N2/1P1PPPPP/R1BQKB1R b 352
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N1PN2/PP1P1PPP/R1BQKB1R b 353
r1bqk2r/pppp1ppp/2n2n2/4p3/2P5/2b1PN2/PPQP1PPP/R1B1KB1R w 353
r1bqr1k1/pppp1ppp/2n2n2/3NpQ2/1bP5/4PN2/PP1P1PPP/R1B1KB1R b 353
r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R b 354
r1bqk2r/pppp1ppp/2n2n2/4p3/1bP5/2N2NP1/PP1PPP1P/R1BQKB1R w 354
r1bq1rk1/ppp2ppp/2np1n2/4p3/2P5/2P2NP1/PP2PPBP/R1BQ1RK1 w 354
r1bqkb1r/ppp2ppp/2n5/3np3/8/5NP1/PP1PPPBP/RNBQK2R w 354
r1bqkb1r/ppp2ppp/2n5/3np3/8/3P1NP1/PP2PPBP/RNBQK2R b 354
r1bq1rk1/ppp1bppp/2n5/3np3/8/3P1NP1/PP2PPBP/RNBQ1RK1 w 354
r1bqr1k1/pppp1ppp/2n2n2/8/1bPNp3/2N3P1/PP1PPPBP/R1BQ1RK1 w 355
r1bqk2r/ppp2ppp/2np1n2/2b1p3/2P5/2NP1NP1/PP2PPBP/R1BQK2R b 356
r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2P5/2NP1NP1/PP2PPBP/R1BQ1RK1 b 356
r1bq1rk1/ppp1bppp/2np1n2/4p3/2P5/2NP1NP1/PP2PPBP/R1BQK2R w 357
r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2P5/2NP1NP1/PP2PPBP/R1BQK2R w 358
r1bqk2r/ppp2pp1/2np1n1p/2b1p3/2P5/2NP1NP1/PP2PPBP/R1BQK2R w 359
r1bqk2r/ppp2ppp/2n5/2bnp3/8/2N2NP1/PP1PPPBP/R1BQK2R w 360
r1bqkb1r/ppp2ppp/1nn5/4p3/8/2N2NP1/PP1PPPBP/R1BQK2R w 361
rnbqkbnr/pp1ppppp/8/2p5/2P5/8/PP1PPPPP/RNBQKBNR w 362
rnbqkbnr/pp1ppppp/8/2p5/2P5/5N2/PP1PPPPP/RNBQKB1R b 362
rn1qk2r/pb1pbppp/1p2pn2/2p5/2P5/2N2NP1/PP1PPPBP/R1BQ1RK1 w 363
rnbqkb1r/pp1ppppp/5n2/2p5/1PP5/5N2/P2PPPPP/RNBQKB1R b 364
rnbqkbnr/pp1ppppp/8/2p5/1PP5/8/P2PPPPP/RNBQKBNR b 365
rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R b 366
rnbqkb1r/pp3ppp/5n2/1N1pp3/2P5/8/PP2PPPP/RNBQKB1R w 367
rnbqkb1r/pp1p1ppp/4pn2/8/2PN4/8/PP2PPPP/RNBQKB1R w 368
r1b1kb1r/pp1p1ppp/1qn1pn2/8/2PN4/2N3P1/PP2PP1P/R1BQKB1R w 369
r1bqkb1r/pp1p1ppp/2n1pn2/8/2PN4/2N5/PP2PPPP/R1BQKB1R w 368
r1bqkb1r/pp2pppp/2n2n2/3p4/2Pp4/2N2NP1/PP2PP1P/R1BQKB1R w 362
rnbqkb1r/pp1ppppp/5n2/2p5/2P5/2N3P1/PP1PPP1P/R1BQKBNR b 370
rnbqkbnr/pp1ppppp/8/2p5/2P5/2N5/PP1PPPPP/R1BQKBNR b 371
rnbqkb1r/ppn1pppp/8/2p5/8/2N3P1/PP1PPPBP/R1BQK1NR w 372
r1bqkb1r/ppn1pppp/2n5/2p5/8/2N2NP1/PP1PPPBP/R1BQK2R w 372
rnbqkb1r/pp1ppppp/5n2/2p5/2P5/2N2N2/PP1PPPPP/R1BQKB1R b 373
rnbqkb1r/pp1p1ppp/5n2/2p1p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w 362
r1bqkb1r/pp1ppppp/2n2n2/2p5/2P5/2N2N2/PP1PPPPP/R1BQKB1R w 374
r1bqkb1r/pp1p1ppp/2n1pn2/2p5/2P5/2N2NP1/PP1PPP1P/R1BQKB1R w 375
r1bqkbnr/pp1ppppp/2n5/2p5/2P5/2N5/PP1PPPPP/R1BQKBNR w 376
r1bqk1nr/pp1pppbp/2n3p1/2p5/2P1P3/2N3P1/PP1P1PBP/R1BQK1NR b 377
r1bqk1nr/pp1p1pbp/2n3p1/2p1p3/2P5/2N1P1P1/PP1P1PBP/R1BQK1NR w 378
r1bqkbnr/pp1ppppp/2n5/2p5/2P5/2N3P1/PP1PPP1P/R1BQKBNR b 379
r1bqk1nr/pp1pppbp/2n3p1/2p5/2P5/2N3P1/PP1PPPBP/R1BQK1NR w 380
r1bqk1nr/pp1p1pbp/2n3p1/2p1p3/2P5/2N2NP1/PP1PPPBP/R1BQK2R w 381
r1bqk1nr/pp3pbp/2np2p1/2p1p3/2P5/2N2NP1/PP1PPPBP/R1BQ1RK1 w 381
r1bqk2r/pp1pnpbp/2n3p1/2p1p3/2P5/2N2NP1/PP1PPPBP/R1BQ1RK1 w 381
r1bqk2r/pp1pnpbp/2n3p1/2p1p3/2P5/P1N2NP1/1P1PPPBP/R1BQ1RK1 b 381
r1bqk2r/pp1pnpbp/2n3p1/2p1p3/2P5/2NP1NP1/PP2PPBP/R1BQ1RK1 b 381
r1bqk2r/pp2npbp/2np2p1/2p1p3/2P5/2NP1NP1/PP2PPBP/R1BQ1RK1 w 381
r1bqk1nr/pp1pppbp/2n3p1/2p5/2P5/2N2NP1/PP1PPPBP/R1BQK2R b 382
r1bqk1nr/pp2ppbp/2np2p1/2p5/2P5/2N2NP1/PP1PPPBP/R1BQ1RK1 b 382
r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2P5/2N2NP1/PP1PPPBP/R1BQ1RK1 b 382
r1bq1rk1/pp1pppbp/2n2np1/2p5/2P5/1PN2NP1/P2PPPBP/R1BQ1RK1 b 383
r1bq1rk1/pp1pppbp/2n2np1/2p5/2P5/2NP1NP1/PP2PPBP/R1BQ1RK1 b 384
r1bqk2r/pp1pppbp/2n2np1/2p5/2P5/2N2NP1/PP1PPPBP/R1BQK2R w 385
r1bq1rk1/pp1pppbp/2n2np1/2p5/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 b 386
r1bqkbnr/pppppppp/n7/8/3P4/8/PPP1PPPP/RNBQKBNR w 387
rnbqk2r/pp2npbp/3p2p1/2pP4/4P3/2N2N2/PP3PPP/R1BQKB1R w 388
rnbqkbnr/pppppp1p/8/6p1/3P4/8/PPP1PPPP/RNBQKBNR w 389
rnb1k1nr/pp1pppbp/6p1/q1p5/3P4/3BPN2/PPP2PPP/RNBQK2R w 390
rnb1k1nr/pp1pppbp/6p1/q7/3N4/3BP3/PPP2PPP/RNBQK2R w 391
rnbqkbnr/p1pppppp/1p6/8/3P4/8/PPP1PPPP/RNBQKBNR w 392
rnbqkbnr/p1pp1ppp/1p2p3/8/2PP4/8/PP2PPPP/RNBQKBNR w 392
rn1qkbnr/pbpp1ppp/1p6/4p3/2PP4/2N5/PP2PPPP/R1BQKBNR w 393
rn1qkb1r/pbpp2pp/1p2pn2/5P2/2PP4/2N5/PP3PPP/R1BQKBNR w 394
rn1qkbnr/pbpp2pp/1p2p3/3P1p2/2P1P3/2N5/PP3PPP/R1BQKBNR b 395
r2qkbnr/pbpp1ppp/1pn1p3/8/2PPP3/3B4/PP3PPP/RNBQK1NR w 396
rn1qkb1r/pbpp2pp/1p2p2n/5P2/2PP4/5P2/PP4PP/RNBQKBNR w 397
rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w 398
rnbqkbnr/pppp1ppp/8/3Pp3/8/8/PPP1PPPP/RNBQKBNR b 399
rnb1k1nr/pppp1ppp/8/2bPp3/4P2q/8/PPP2PPP/RNBQKBNR w 400
rnbqkbnr/pppp1ppp/8/4p3/3P4/5N2/PPP1PPPP/RNBQKB1R b 401
rnbqkbnr/pppp1ppp/8/8/3Pp3/8/PPP1PPPP/RNBQKBNR b 402
rnbqkbnr/pppp1ppp/8/4p3/3P4/4P3/PPP2PPP/RNBQKBNR b 403
rnbqkbnr/pppp1ppp/8/8/3Pp3/5N2/PPP1PPPP/RNBQKB1R w 404
rnbqkbnr/pppp1ppp/8/4N3/3Pp3/8/PPP1PPPP/RNBQKB1R b 405
r1bqk1nr/pppp1ppp/2n5/2b1P3/8/5N2/PPP1PPPP/RNBQKB1R w 406
rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w 407
r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w 408
rnb1kbnr/pppp1ppp/8/4P3/7q/8/PPP1PPPP/RNBQKBNR w 409
rnbqkbnr/pppp2pp/5p2/4P3/8/8/PPP1PPPP/RNBQKBNR w 410
r1bqkbnr/pppp2pp/2n2p2/4P3/8/5N2/PPP1PPPP/RNBQKB1R w 411
r1b1kbnr/ppppqppp/2n5/3QP3/8/5N2/PPP1PPPP/RNB1KB1R b 412
r1bqkb1r/ppppnppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w 413
rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w 414
rnbqkbnr/pppp1ppp/8/4p3/2PP4/8/PP2PPPP/RNBQKBNR w 415
rnbqk1nr/pppp1ppp/4p3/8/1bPP4/8/PP2PPPP/RNBQKBNR w 416
rnbqk1nr/pppp1ppp/4p3/8/1bPP4/2N5/PP2PPPP/R1BQKBNR b 417
r1bqkbnr/pppppppp/2n5/8/3P4/8/PPP1PPPP/RNBQKBNR w 418
r1bqkbnr/pppp1ppp/8/3Pp3/2Pn4/8/PP2PPPP/RNBQKBNR w 419
r1bqkbnr/ppppnppp/8/3Pp3/2P5/8/PP2PPPP/RNBQKBNR w 420
r1bqkbnr/pppp1ppp/8/8/2n5/2N5/PP2PPPP/R1BQKBNR w 421
rnbqk1nr/pp1pp2p/6p1/2pP1p2/2P5/2P5/P3PPPP/R1BQKBNR w 422
rnbqkb1r/pppppp1p/5np1/7P/3P4/8/PPP1PPP1/RNBQKBNR b 423
rnbqkbnr/pppppppp/8/3P4/8/8/PPP1PPPP/RNBQKBNR w 424
rnbqkbnr/p1pppppp/8/1p6/3P4/8/PPP1PPPP/RNBQKBNR w 425
rn1qkbnr/pbpppppp/8/1B6/3PP3/8/PPP2PPP/RNBQK1NR b 426
rnb1k1nr/pp2pp1p/3p2p1/q1pP4/2P1P3/2P5/P4PPP/R1BQKBNR w 427
rnb1k1nr/pp1pppbp/6p1/q1pP4/2P1P3/8/PP3PPP/RNBQKBNR w 428
rnb1k1nr/pp1pppbp/6p1/q1pP4/2P5/2N5/PP2PPPP/R1BQKBNR w 429
rnb1k1nr/pp1ppp1p/6p1/q1pP4/2P5/2P5/P3PPPP/R1BQKBNR w 430
rnb1k1nr/pp1pppbp/6p1/q1p5/3P4/5NP1/PPP1PPBP/RNBQK2R w 431
rnbqk1nr/pp1pppbp/6p1/2p5/2PP4/2N1P3/PP3PPP/R1BQKBNR b 432
rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b 433
rnbqkbnr/pp2pppp/2pp4/8/2PP4/8/PP2PPPP/RNBQKBNR w 434
rnbqkbnr/pppppp1p/6p1/8/3P4/8/PPP1PPPP/RNBQKBNR w 435
rnbqkb1r/p2ppppp/2p2n2/1p6/2PP4/5N2/PP2PPPP/RNBQKB1R w 436
rnbqkbnr/pppppppp/8/3PP3/8/8/PPP2PPP/RNBQKBNR w 437
rnbqk1nr/ppp1ppbp/3p2p1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w 438
rnbqk1nr/pppp1pbp/6p1/4p3/2PPP3/8/PP3PPP/RNBQKBNR w 439
rnbqkbnr/ppp1pppp/3p4/8/2PP4/8/PP2PPPP/RNBQKBNR b 440
rnbqkbnr/ppp1pppp/3p4/8/3P4/8/PPP1PPPP/RNBQKBNR w 433
rnbqkbnr/ppp1pp1p/3p2p1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 441
rnbqkbnr/ppp2ppp/3p4/4p3/2PP4/8/PP2PPPP/RNBQKBNR w 442
r1bqkbnr/ppp2ppp/2np4/4P3/2P5/8/PP2PPPP/RNBQKBNR w 443
rn1qkbnr/ppp2ppp/3pb3/4P3/2P5/8/PP2PPPP/RNBQKBNR w 444
rn1qk1nr/ppp1ppbp/3p2p1/8/2PPP1b1/5N2/PP3PPP/RNBQKB1R w 445
rn1qkbnr/ppp1pppp/3p4/8/3P2b1/5N2/PPP1PPPP/RNBQKB1R w 446
1r1qkbnr/pppnpppp/3p4/8/2PP2b1/1Q3N2/PP2PPPP/RNB1KB1R w 447
rnbqk1nr/ppp1ppbp/3p2p1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b 448
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/4BP2/PP4PP/RN1QKBNR b 449
r1bqk1nr/ppp1ppbp/2np2p1/8/2PPP3/2N5/PP3PPP/R1BQKBNR w 450
rnbqk1nr/ppp1p1bp/3p2p1/5p2/2PPP3/2N5/PP3PPP/R1BQKBNR w 451
rnb1k1nr/pp2ppbp/3p2p1/q1p5/2PPP3/2N2N2/PP3PPP/R1BQKB1R w 452
rnb1k1nr/pp2ppbp/3p2p1/q1p5/2PPP3/2N5/PP2NPPP/R1BQKB1R w 453
rnbqkbnr/pp1ppppp/8/2P5/8/8/PPP1PPPP/RNBQKBNR b 454
r1bqkbnr/pp1ppppp/n7/2P5/8/8/PPP1PPPP/RNBQKBNR w 455
rnbqkb1r/pp1ppppp/5n2/2pP4/8/8/PPP1PPPP/RNBQKBNR w 456
rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b 457
rnbqkbnr/pp1pp1pp/8/2pP1p2/4P3/8/PPP2PPP/RNBQKBNR b 458
rnbqkbnr/p2ppppp/1p6/2P5/8/8/PPP1PPPP/RNBQKBNR w 459
rnbqkbnr/pp1p1ppp/4p3/2pP4/4P3/8/PPP2PPP/RNBQKBNR b 460
rnbqkb1r/pp1ppppp/5n2/3P4/2p5/5N2/PPP1PPPP/RNBQKB1R w 461
rnbqkbnr/pp1ppppp/8/2p5/3P4/8/PPP1PPPP/RNBQKBNR w 462
rnbqkbnr/pp1ppppp/8/2pP4/8/8/PPP1PPPP/RNBQKBNR b 462
rnbqkbnr/pp2pppp/3p4/2pP4/8/8/PPP1PPPP/RNBQKBNR w 462
rnbqkbnr/pp1pp1pp/8/2pP1p2/8/8/PPP1PPPP/RNBQKBNR w 463
rnbqkbnr/pp2pp1p/3p2p1/2pP4/8/2N5/PPP1PPPP/R1BQKBNR w 464
r1bqkbnr/pp1ppppp/n7/2pP4/8/8/PPP1PPPP/RNBQKBNR w 465
rnb1kb1r/pp1ppppp/5n2/q1pP4/8/2N5/PPP1PPPP/R1BQKBNR w 466
rnbqkbnr/pp1ppppp/8/2p5/1P1P4/8/P1P1PPPP/RNBQKBNR b 467
rnbqkbnr/pp1ppppp/8/8/1P1p4/5N2/P1P1PPPP/RNBQKB1R b 467
rnbqkbnr/pp1p1ppp/8/4p3/1P1p4/5N2/P1P1PPPP/RNBQKB1R w 468
rnbqkb1r/p2ppppp/5n2/1ppP4/8/5N2/PPP1PPPP/RNBQKB1R w 469
rnbqkbnr/pp1ppppp/8/8/2Pp4/4P3/PP3PPP/RNBQKBNR b 470
rnbqkbnr/pp1p1ppp/8/2pPp3/8/8/PPP1PPPP/RNBQKBNR w 462
rnbqkbnr/pp3ppp/3p4/2pPp3/4P3/8/PPP2PPP/RNBQKBNR w 471
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2NQ4/PPP1PPPP/R1B1KBNR b 472
rnbqkb1r/pppppppp/5n2/8/3P4/1P6/P1P1PPPP/RNBQKBNR b 473
rnbqkb1r/pppppppp/5n2/8/3P1P2/8/PPP1P1PP/RNBQKBNR b 474
rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w 475
rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b 476
rnbqkb1r/ppp1pppp/5n2/3p4/3P2P1/5P2/PPP1P2P/RNBQKBNR b 477
rnbqkb1r/pppppppp/5n2/8/3P2P1/8/PPP1PP1P/RNBQKBNR b 478
rnbqkb1r/pppppppp/8/8/3P2n1/8/PPP1PP1P/RNBQKBNR w 479
rnbqkb1r/pppppppp/5n2/8/3PP3/5P2/PPP4P/RNBQKBNR b 480
rnbqkb1r/pppp1ppp/5n2/4p3/3P2P1/8/PPP1PP1P/RNBQKBNR w 481
rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP1BP1P/R1BQK1NR b 482
rnbqkb1r/pppp1ppp/5n2/4p3/3P4/8/PPPNPPPP/R1BQKBNR w 483
rnbqkb1r/pppp1ppp/5n2/4p3/3P4/2N5/PPP1PPPP/R1BQKBNR w 484
rnbqkb1r/pppppppp/5n2/8/3PP3/8/PPP2PPP/RNBQKBNR b 485
rnbqkb1r/pppppppp/5n2/6B1/3P4/3B4/PPP2PPP/RN1QK1NR b 486
rnbqkb1r/ppp1pppp/5n2/3p4/3PP3/5P2/PPP3PP/RNBQKBNR b 487
rnbqkb1r/pppppppp/5n2/3P4/8/8/PPP1PPPP/RNBQKBNR b 488
rnbqkb1r/pp1ppppp/5n2/2p5/3P4/2N5/PPP1PPPP/R1BQKBNR w 489
rnbqkb1r/pppppppp/5n2/8/3P4/6P1/PPP1PP1P/RNBQKBNR b 490
rnbqkb1r/pppppppp/5n2/8/3P4/5P2/PPP1P1PP/RNBQKBNR b 491
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w 492
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N2P2/PPP1P1PP/R1BQKBNR b 493
rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b 494
rnbqkb1r/pppppp1p/8/6p1/3PnB2/8/PPP1PPPP/RN1QKBNR w 495
rnbqkb1r/pppp1ppp/4pn2/6B1/3P4/8/PPP1PPPP/RN1QKBNR w 496
rnbqkb1r/pppp1ppp/4pn2/6B1/3PP3/8/PPP2PPP/RN1QKBNR b 497
rnbqkb1r/pppppppp/8/8/3Pn2B/8/PPP1PPPP/RN1QKBNR b 498
rnb1kb1r/pp2pppp/2p5/q2p4/3PP2B/2P5/PP1Q1PPP/R3KBNR b 499
rn1qkb1r/ppp1pppp/5n2/3p1b2/3PP2B/2N2P2/PPP3PP/R2QKBNR b 499
rnb1kb1r/pp1ppppp/1q3n2/2pP2B1/8/2N5/PPP1PPPP/R2QKBNR b 500
rnbqkb1r/pppppppp/8/6B1/3Pn2P/8/PPP1PPP1/RN1QKBNR b 501
rnbqkb1r/pppp1ppp/8/4p1P1/3P4/8/PPP1PPP1/RN1QKBNR w 502
rnbqkb1r/pppppppp/8/8/3Pn3/5N2/PPP1PPPP/RNBQKB1R w 503
rnbqkb1r/pp1ppppp/2p2n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 504
rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b 505
rnbqkb1r/1ppppppp/p4n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 506
rnbqkb1r/pppp1ppp/4pn2/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b 507
rnbqkb1r/p1pppppp/5n2/1p6/3P4/5N2/PPP1PPPP/RNBQKB1R w 508
rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w 509
rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 510
rnb1kb1r/pp3ppp/1q2pn2/2pp2B1/3P4/2P1PN2/PP3PPP/RN1QKB1R w 511
rnbqkb1r/ppp2ppp/4pn2/3p2B1/3P4/2N2N2/PPP1PPPP/R2QKB1R b 512
rnbqkb1r/pppp1ppp/4pn2/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b 513
rnbqkb1r/pppp1pp1/4pn1p/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w 514
rnbqkb1r/p2p1ppp/1p2pn2/2pP2B1/8/4PN2/PPP2PPP/RN1QKB1R b 515
rnbqkb1r/pp1p1ppp/4pn2/2p3B1/3PP3/5N2/PPP2PPP/RN1QKB1R b 516
rnbqkb1r/pppp1ppp/4pn2/8/3P4/4PN2/PPP2PPP/RNBQKB1R b 517
rnbqkb1r/p1pp1ppp/1p3n2/4p3/3P4/2P2N2/PP2PPPP/RNBQKB1R w 518
rn1qkb1r/pb1ppppp/1p3n2/2p5/3P4/5NP1/PPP1PPBP/RNBQK2R w 519
rn1qkb1r/pb1ppppp/1p3n2/8/2PQ4/5NP1/PP2PPBP/RNB1K2R b 520
rnbqkb1r/p1pppppp/1p3n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 521
rn1qk2r/pb1pbppp/1p2pn2/2p5/3P4/1P1BPN2/P1PN1PPP/R1BQK2R w 521
rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w 522
rnbqk2r/ppp1ppbp/3p1np1/8/3P4/3BPN2/PPP2PPP/RNBQK2R w 523
rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b 524
rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b 524
rnbqk2r/ppp1ppbp/3p1np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w 524
rnbqk2r/ppp1ppbp/3p1np1/8/3P1B2/3BPN2/PPP2PPP/RN1QK2R b 525
rnbqk2r/ppp1ppbp/3p1np1/8/3P1B2/4PN2/PPP1BPPP/RN1QK2R b 526
rnbq1rk1/ppp1ppbp/3p1np1/8/3P1B2/4PN2/PPP1BPPP/RN1QK2R w 526
rnbqk2r/pp2ppbp/3p1np1/2p5/3P1B2/4PN1P/PPP1BPP1/RN1QK2R b 526
rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b 527
rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R w 527
rnbq1rk1/ppp1ppbp/5np1/3p4/3P1B2/2N1PN2/PPP1BPPP/R2QK2R b 528
rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPPQPPPP/R3KB1R b 529
rnbq1rk1/ppp1ppbp/5np1/3p2B1/3P4/4PN2/PPPN1PPP/R2QKB1R w 530
rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b 531
rnbqk2r/pp1pppbp/5np1/2p3B1/3P4/5N2/PPPNPPPP/R2QKB1R w 532
rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b 533
rnbqkb1r/pppppp1p/5n2/6p1/2PP4/8/PP2PPPP/RNBQKBNR w 534
rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b 535
rnbqkb1r/p1pppppp/5n2/1p6/2PP4/8/PP2PPPP/RNBQKBNR w 536
r1bqkb1r/pppppppp/2n2n2/8/2PP4/8/PP2PPPP/RNBQKBNR w 537
r1bqkb1r/pppppppp/5n2/3Pn3/2P2P2/8/PP2P1PP/RNBQKBNR b 538
rnbqkb1r/p1pppppp/1p3n2/8/2PP4/8/PP2PPPP/RNBQKBNR w 539
rnbqkb1r/pp1ppppp/2p2n2/8/2PP4/8/PP2PPPP/RNBQKBNR w 540
rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/8/PP2PPPP/RNBQKBNR w 541
rnbqkb1r/pppp1ppp/5n2/4P3/2P5/8/PP2PPPP/RNBQKBNR b 542
rnbqkb1r/pppp1ppp/8/4P3/2P1n3/8/PP2PPPP/RNBQKBNR w 543
rnbqkb1r/pppp1ppp/8/4P3/2P1n3/P7/1P2PPPP/RNBQKBNR b 544
rnbqkb1r/pppp1ppp/8/4P3/2P1n3/8/PPQ1PPPP/RNB1KBNR b 545
rnbqkb1r/pppp1ppp/8/4P3/2P3n1/8/PP2PPPP/RNBQKBNR w 546
rnbqkb1r/pppp1ppp/8/4P3/2P3n1/5N2/PP2PPPP/RNBQKB1R b 547
rnbqkb1r/pppp1ppp/8/4P3/2P1P1n1/8/PP3PPP/RNBQKBNR b 548
rnbqkb1r/pppp1ppp/8/4n3/2P1P3/8/PP3PPP/RNBQKBNR w 549
rnbqkb1r/ppp2ppp/3p4/4P3/2P1P1n1/8/PP3PPP/RNBQKBNR w 550
rnbqkb1r/pppp1ppp/8/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR b 551
rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/8/PP2PPPP/RNBQKBNR w 440
rnbqkb1r/ppp1pppp/3p1n2/8/2PP2P1/8/PP2PP1P/RNBQKBNR b 552
rnbqkb1r/pp2pppp/2pp1n2/8/2PP4/2N5/PP2PPPP/R1BQKBNR w 553
rnbqkb1r/pp2pppp/2pp1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w 554
rn1qkb1r/ppp1pppp/3p1n2/5b2/2PP4/2N5/PP2PPPP/R1BQKBNR w 555
rn1qkb1r/ppp1pppp/3p1n2/5b2/2PP4/2N3P1/PP2PP1P/R1BQKBNR b 556
rn1qkb1r/ppp1pppp/3p1n2/5b2/2PPP3/2N5/PP3PPP/R1BQKBNR b 557
rn1qkb1r/ppp1pppp/3p1n2/5b2/2PP4/2N2P2/PP2P1PP/R1BQKBNR b 558
r1bqkb1r/pppn1ppp/3p1n2/4p3/2PP4/2NBP3/PP3PPP/R1BQK1NR b 559
rn1qkb1r/ppp1pppp/3p1n2/8/2PP2b1/5N2/PP2PPPP/RNBQKB1R w 560
rnbqkb1r/ppp2ppp/3p1n2/4p3/2PP4/2N2N2/PP2PPPP/R1BQKB1R b 561
rnbqkb1r/ppp2ppp/3p1n2/4p3/2PP4/2N5/PP2PPPP/R1BQKBNR w 562
r1bqkb1r/pppn1ppp/3p1n2/4p3/2PPP3/2N2N2/PP3PPP/R1BQKB1R b 563
rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/8/PP2PPPP/RNBQKBNR w 564
rnbqkb1r/pp1p1ppp/5n2/2pPp3/2P5/8/PP2PPPP/RNBQKBNR w 565
rnbqkb1r/pp2pppp/3p1n2/2pP4/2P5/8/PP2PPPP/RNBQKBNR w 566
rnbqkb1r/pp3p1p/3p1np1/2pPp3/2P1P3/2N5/PP3PPP/R1BQKBNR w 567
rnbqkb1r/pp1p1ppp/4pn2/2P5/2P5/8/PP2PPPP/RNBQKBNR w 568
rnbqkb1r/pp1ppppp/8/2pP4/2P1n3/8/PP2PPPP/RNBQKBNR w 569
rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/8/PP2PPPP/RNBQKBNR w 570
rnbqkb1r/3ppppp/p4n2/1PpP4/8/8/PP2PPPP/RNBQKBNR w 571
rnbqkb1r/3ppppp/p4n2/1PpP4/8/5P2/PP2P1PP/RNBQKBNR b 572
rnbqkb1r/3ppppp/p4n2/1PpP4/8/4P3/PP3PPP/RNBQKBNR b 573
rnbqkb1r/3ppppp/pP3n2/2pP4/8/8/PP2PPPP/RNBQKBNR b 574
rnbqkb1r/p2ppppp/5n2/1ppP2B1/2P5/8/PP2PPPP/RN1QKBNR b 575
rnbqkb1r/p2ppppp/5n2/1ppP4/2P1P3/8/PP3PPP/RNBQKBNR b 576
rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/5N2/PP2PPPP/RNBQKB1R b 577
rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/5P2/PP2P1PP/RNBQKBNR b 578
rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/8/PP1NPPPP/R1BQKBNR b 579
rnbqkb1r/p2ppppp/5n2/1ppP4/P1P5/8/1P2PPPP/RNBQKBNR b 580
rnbqkb1r/p2ppppp/5n2/1ppP4/2P3P1/8/PP2PP1P/RNBQKBNR b 581
rnbqkb1r/3ppppp/p4n2/1PpP4/8/2N5/PP2PPPP/R1BQKBNR b 582
rnbqkb1r/3ppppp/5n2/1NpP4/1p2P3/8/PP3PPP/R1BQKBNR b 583
rn1qkb1r/3ppp1p/b4np1/2pP4/5P2/2N5/PP2P1PP/R1BQKBNR b 584
rnbqkb1r/3ppppp/P4n2/2pP4/8/8/PP2PPPP/RNBQKBNR b 585
rn1qkb1r/4pppp/b2p1n2/2pP4/4P3/2N5/PP3PPP/R1BQKBNR b 586
rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/8/PP2PPPP/RNBQKBNR w 587
rnbqk2r/pp1p1ppp/3b1n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR w 588
rnbqkb1r/pp3p1p/3p1np1/2pP4/8/2N2N2/PP2PPPP/R1BQKB1R w 564
rnbqkb1r/pp3p1p/3p1np1/2pP4/8/2N2NP1/PP2PP1P/R1BQKB1R b 589
rnbqkb1r/pp3p1p/3p1np1/2pP4/8/2N5/PP1NPPPP/R1BQKB1R b 590
rnbqkb1r/pp3p1p/3p1np1/2pP2B1/8/2N2N2/PP2PPPP/R2QKB1R b 591
rnbqkb1r/pp3ppp/3p1n2/2pP4/4P3/2N5/PP3PPP/R1BQKBNR b 592
rnbqk2r/pp3pbp/3p1np1/2pP4/4P3/2N2P2/PP4PP/R1BQKBNR w 592
rnbq1rk1/pp2ppbp/3p1np1/2pP2B1/2P1P3/2N2P2/PP4PP/R2QKBNR b 593
rnbqkb1r/pp3p1p/3p1np1/2pP4/4PP2/2N5/PP4PP/R1BQKBNR b 594
rnbqkb1r/pp3p1p/3p1np1/2pP4/4P3/2N2N2/PP3PPP/R1BQKB1R b 595
rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w 596
rnbqkbnr/ppppp1pp/8/5p2/3P4/3Q4/PPP1PPPP/RNB1KBNR b 597
rnbqkb1r/ppppp1pp/5n2/5p2/3P4/2P2N2/PP2PPPP/RNBQKB1R b 598
rnbqkbnr/pppp2pp/8/4pp2/3P2P1/8/PPP1PP1P/RNBQKBNR w 599
rnbqkbnr/ppppp1pp/8/5pB1/3P4/8/PPP1PPPP/RN1QKBNR b 600
rnbqkb1r/ppppp1pp/5n2/5p2/3P2P1/7P/PPP1PP2/RNBQKBNR b 601
rnbqkbnr/ppp1p1pp/8/3p1p2/3PP3/2N5/PPP2PPP/R1BQKBNR b 602
rnbqkbnr/ppppp1pp/8/5p2/3P4/7P/PPP1PPP1/RNBQKBNR b 603
rnbqkbnr/ppppp1pp/8/5p2/3P2P1/8/PPP1PP1P/RNBQKBNR b 604
rnbqkbnr/ppp1p1pp/8/3p4/3PP1p1/2N5/PPP2P1P/R1BQKBNR b 605
rnbqkbnr/pppp2pp/4p3/5p2/3P2P1/3Q4/PPP1PP1P/RNB1KBNR b 606
rnbqkbnr/ppppp2p/6p1/5p2/3P2P1/3Q4/PPP1PP1P/RNB1KBNR b 607
rnbqkbnr/ppp1p1pp/3p4/5p2/3P2P1/3Q4/PPP1PP1P/RNB1KBNR b 608
rnbqkbnr/ppp1p1pp/8/3p1p2/3P2P1/3Q4/PPP1PP1P/RNB1KBNR b 609
rnbqkbnr/pppp2pp/8/4pp2/3P4/5N2/PPP1PPPP/RNBQKB1R w 610
rnbqkbnr/ppppp1pp/8/5p2/3P4/2N5/PPP1PPPP/R1BQKBNR b 611
rnbqkbnr/pppp2pp/4p3/5p2/3P1BP1/8/PPP1PP1P/RN1QKBNR b 612
rnbqkb1r/ppppp1pp/5n2/5p2/3P2P1/2N5/PPP1PP1P/R1BQKBNR b 613
rnbqkbnr/ppp1p1pp/8/3p1p2/3P4/2N5/PPP1PPPP/R1BQKBNR w 614
rnbqkb1r/pppp2pp/4pn2/5p2/3P4/6PN/PPP1PPBP/RNBQK2R b 615
rnbqkbnr/ppppp1pp/8/5p2/3P4/6P1/PPP1PP1P/RNBQKBNR b 616
rnbqk1nr/ppppp1bp/6p1/5p2/3P4/6PN/PPP1PPBP/RNBQK2R b 617
rnbqk2r/pp1pp1bp/2p3pn/5p2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w 618
rnbqkb1r/ppppp2p/5np1/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR w 619
rnbqkb1r/ppppp1pp/5n2/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR b 620
rnbqkbnr/ppppp1pp/8/5p2/3PP3/8/PPP2PPP/RNBQKBNR b 621
rnbqkbnr/ppppp1pp/8/8/3Pp3/8/PPP2PPP/RNBQKBNR w 622
rnbqkbnr/ppppp1pp/8/8/3Pp3/8/PPPN1PPP/R1BQKBNR b 623
rnbqkb1r/ppppp1pp/5n2/8/3Pp1P1/2N5/PPP2P1P/R1BQKBNR b 624
rnbqkbnr/ppp1p1pp/3p4/5p2/3PP3/8/PPP2PPP/RNBQKBNR w 625
rnbqkb1r/ppppp1pp/5n2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR b 621
rnbqkb1r/ppppp2p/5np1/6B1/3Pp2P/2N5/PPP2PP1/R2QKBNR b 626
rnbqkb1r/pp1pp1pp/2p2n2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR w 627
rnbqkb1r/ppppp2p/5np1/6B1/3Pp3/2N2P2/PPP3PP/R2QKBNR b 628
rnbqkb1r/p1ppp1pp/1p3n2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR w 629
rnbqkbnr/ppppp1pp/8/5p2/2PP4/8/PP2PPPP/RNBQKBNR b 596
rnbqkbnr/pppp2pp/4p3/5p2/2PPP3/8/PP3PPP/RNBQKBNR b 630
rnbqkb1r/ppppp2p/6pn/5p2/2PP4/2N5/PP2PPPP/R1BQKBNR w 631
rnbqkbnr/pppp2pp/4p3/5p2/2PP4/8/PP2PPPP/RNBQKBNR w 632
r1bqkb1r/ppp1p1pp/2np1n2/5p2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 633
rnbqkb1r/ppppp1pp/5n2/5p2/2PP4/8/PP2PPPP/RNBQKBNR w 634
rnbqkbnr/pppp2pp/4p3/5p2/2PP4/2N5/PP2PPPP/R1BQKBNR b 635
rnbqkb1r/ppppp1pp/5n2/5p2/2PP4/2N5/PP2PPPP/R1BQKBNR b 636
rnbqkb1r/ppppp1pp/5n2/5p2/2PP4/6P1/PP2PP1P/RNBQKBNR b 637
rnb1kb1r/ppq1p1pp/2pp1n2/5p2/2PP4/2N3P1/PP2PPBP/R1BQK1NR w 638
rnbqkb1r/ppppp2p/5np1/5p2/2PP4/6P1/PP2PP1P/RNBQKBNR w 639
rnbqk2r/ppppp1bp/5np1/5p2/2PP4/5NP1/PP2PPBP/RNBQK2R b 639
rnbq1rk1/pp2p1bp/2pp1np1/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 640
r1bq1rk1/ppp1p1bp/2np1np1/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 641
rnbqkb1r/pppp2pp/4pn2/5p2/2PP4/6P1/PP2PPBP/RNBQK1NR b 632
rnbqkb1r/ppp3pp/4pn2/3p1p2/2PP4/5NP1/PP2PPBP/RNBQK2R b 632
rnbqk2r/pppp2pp/4pn2/5p2/1bPP4/6P1/PP2PPBP/RNBQK1NR w 642
rnbqk2r/ppppb1pp/4pn2/5p2/2PP4/6P1/PP1BPPBP/RN1QK1NR w 643
rnbqk2r/pp4pp/2pbpn2/3p1p2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 644
rnbqk2r/ppppb1pp/4pn2/5p2/2PP4/6P1/PP2PPBP/RNBQK1NR w 632
rnbqk2r/ppppb1pp/4pn2/5p2/2PP4/6PN/PP2PPBP/RNBQK2R b 645
rnbq1rk1/ppppb1pp/4p3/5p2/2PPn3/5NP1/PP2PPBP/RNBQ1RK1 w 646
rnbq1rk1/ppppb1pp/4pn2/5p2/2PP4/5NP1/PP2PPBP/RNBQK2R w 632
rnbq1rk1/ppp1b1pp/4pn2/3p1p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 b 647
rnbq1rk1/ppp1b1pp/4pn2/3p1p2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 647
rnbq1rk1/ppp1b1pp/4pn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 b 648
rnbq1rk1/pp2b1pp/2p1pn2/3p1p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 647
rnbq1rk1/ppp1b1pp/3ppn2/5p2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 632
rnbq1rk1/1pp1b1pp/3ppn2/p4p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 649
rnbq1rk1/ppp1b1pp/3pp3/5p2/2PPn3/2N2NP1/PP2PPBP/R1BQ1RK1 w 650
rnb1qrk1/ppp1b1pp/3ppn2/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 651
rnbqkbnr/ppppp1pp/5p2/8/4P3/8/PPPP1PPP/RNBQKBNR w 652
rnbqkbnr/pppppp1p/8/6p1/4P3/8/PPPP1PPP/RNBQKBNR w 653
rnbqk1nr/ppppppbp/8/6p1/3PP3/8/PPP2PPP/RNBQKBNR w 389
rnbqkbnr/pppppp2/7p/8/3PP1pP/8/PPP2PP1/RNBQKBNR w 654
rnbqkbnr/pppp1p1p/8/4p1p1/3PP3/8/PPP2PPP/RNBQKBNR w 655
rnbqkbnr/ppppppp1/7p/8/4P3/8/PPPP1PPP/RNBQKBNR w 656
rnbqkbnr/pppp1pp1/7p/4p3/3PP3/8/PPP2PPP/RNBQKBNR w 657
rnbqkbnr/ppppp1pp/8/5p2/4P3/8/PPPP1PPP/RNBQKBNR w 658
rnbq1bnr/pppppkpp/5p2/8/3PP3/8/PPP2PPP/RNBQKBNR w 659
rnbqkbnr/ppppppp1/8/7p/4P3/8/PPPP1PPP/RNBQKBNR w 660
rnbqkb1r/ppppppp1/5n2/7p/3PP3/8/PPP2PPP/RNBQKBNR w 661
rnbqkb1r/pppppppp/7n/8/4P3/8/PPPP1PPP/RNBQKBNR w 662
rnbqkb1r/ppppp2p/5ppn/8/2PPP3/8/PP3PPP/RNBQKBNR w 662
rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b 663
r1bqkbnr/pppppppp/n7/8/4P3/8/PPPP1PPP/RNBQKBNR w 664
rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/5P2/PPP3PP/RNBQKBNR b 665
r1bqkbnr/pppppppp/2n5/8/4P3/8/PPPP1PPP/RNBQKBNR w 666
r1bqkbnr/pppppppp/2n5/8/3PP3/8/PPP2PPP/RNBQKBNR b 666
r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N5/PPP2PPP/R1BQKBNR w 667
r1bqkbnr/ppppp1pp/2n5/5p2/4P3/5N2/PPPP1PPP/RNBQKB1R w 668
r1bqkbnr/ppppp1pp/2n5/5P2/8/5N2/PPPP1PPP/RNBQKB1R b 669
r1bqkbnr/pppppppp/2n5/8/4P3/5N2/PPPP1PPP/RNBQKB1R b 670
r1bqkb1r/pppppppp/2n5/4P3/6n1/5N2/PPPP1PPP/RNBQKB1R w 671
r1bqkb1r/ppp1pppp/2npP2n/8/3P4/5N1P/PPP2PP1/RNBQKB1R b 672
r1bqkb1r/ppp1pppp/2nP3n/8/3P4/5N1P/PPP2PP1/RNBQKB1R b 673
r1bqkb1r/ppp1pppp/2np3n/1B2P3/3P4/5N1P/PPP2PP1/RNBQK2R b 674
r1bqkbnr/pppp1ppp/2n1p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R w 675
r1bqkbnr/pppp1ppp/2n1p3/8/4P3/2N5/PPPP1PPP/R1BQKBNR w 676
r1bqkbnr/ppp1pppp/2n5/3p4/3PP3/4B3/PPP2PPP/RN1QKBNR b 677
r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/8/PPP2PPP/RNBQKBNR w 678
r1bqk1nr/pppp1ppp/2n5/2b1P3/4P3/8/PPP2PPP/RNBQKBNR w 679
r1bqkbnr/pppp2pp/2n2p2/4P3/4P3/8/PPP2PPP/RNBQKBNR w 680
r1b1kbnr/pppp1ppp/2n5/4P3/4P2q/8/PPP2PPP/RNBQKBNR w 681
r1bqkbnr/pppp1ppp/8/4n3/4P3/2N5/PPP2PPP/R1BQKBNR b 682
r1bqkbnr/pppp1ppp/2n5/3Pp3/4P3/8/PPP2PPP/RNBQKBNR b 683
r1bqkbnr/pppp1ppp/6n1/8/4PP2/8/PPP3PP/RNBQKBNR w 684
r1bqkbnr/pppp1ppp/8/4n3/4P3/5N2/PPP2PPP/RNBQKB1R b 685
r1bqkbnr/pppp1ppp/2n5/8/4PP2/8/PPP3PP/RNBQKBNR w 686
r1bqkbnr/ppp2ppp/2np4/4P3/4P3/8/PPP2PPP/RNBQKBNR w 687
r1bqkbnr/ppp1pppp/2np4/8/3PP3/8/PPP2PPP/RNBQKBNR w 688
r1bqkbnr/ppppp1pp/2n2p2/8/3PP3/8/PPP2PPP/RNBQKBNR w 689
r1bqkbnr/pppppp1p/2n3p1/8/4P3/2N5/PPPP1PPP/R1BQKBNR w 690
r1bqkbnr/pppppppp/2n5/1B6/4P3/8/PPPP1PPP/RNBQK1NR b 691
r1bqkbnr/ppp1pppp/2n5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w 692
r1bqkbnr/ppp1pppp/8/3P4/1n1P4/8/PPP2PPP/RNBQKBNR w 693
r1bqkbnr/ppp1pppp/2n5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b 694
r1bqkbnr/ppp1pppp/2n5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b 695
r1bqkbnr/ppp1pppp/2n5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w 695
r1bqkbnr/1pp1pppp/p1n5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 696
r1bqkbnr/ppp1pp1p/2n3p1/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 697
r1bqkbnr/ppp2ppp/2n5/3pp3/3PP3/2N5/PPP2PPP/R1BQKBNR w 698
r1bqkbnr/ppp1pppp/8/3Pn3/4p3/2N5/PPP2PPP/R1BQKBNR w 699
rnbqkbnr/ppp1pppp/8/3P4/4p3/2N2P2/PPP3PP/R1BQKBNR b 700
r1bqkb1r/ppp1pppp/2n2n2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 701
r1b1kbnr/ppp1pppp/2n5/3q4/3P4/8/PPP2PPP/RNBQKBNR w 702
r1b1kbnr/ppp1pppp/2n5/3q4/3P4/2N5/PPP2PPP/R1BQKBNR b 703
r1bqkbnr/pppppppp/2n5/8/1P2P3/8/P1PP1PPP/RNBQKBNR b 704
r1bqkbnr/ppp1pppp/2np4/8/4P3/5N2/PPPP1PPP/RNBQKB1R w 705
r1bqkbnr/1ppppppp/p1n5/8/3PP3/8/PPP2PPP/RNBQKBNR w 706
rnbqkbnr/p1pppppp/1p6/8/4P3/8/PPPP1PPP/RNBQKBNR w 707
rn1qkbnr/p1pppppp/bp6/8/3PP3/8/PPP2PPP/RNBQKBNR w 708
r1bqkbnr/p2ppppp/1pn5/2P5/4P3/8/PPP2PPP/RNBQKBNR w 709
rn1qkbnr/p1ppp2p/1p4p1/5P1Q/3P4/3B4/PPP2PbP/RNB1K1NR w 710
rn1qkbnr/pbpppppp/1p6/6B1/3PP3/8/PPP2PPP/RN1QKBNR b 711
rn1qkbnr/pbpppppp/1p6/8/3PP3/5N2/PPP2PPP/RNBQKB1R b 712
rn1qkbnr/pbppp1pp/1p3p2/8/2PPP3/8/PP3PPP/RNBQKBNR w 713
rn1qkbnr/pbpp1ppp/1p6/4p3/3PP3/5P2/PPP3PP/RNBQKBNR w 714
rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w 715
rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b 715
rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w 715
rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/5N2/PPP2PPP/RNBQKB1R b 716
r1bqkbnr/pppnpppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR w 717
rnbqkb1r/ppp1pppp/5n2/3P4/5P2/8/PPPP2PP/RNBQKBNR w 718
rnbqkbnr/ppp1pppp/3p4/8/4PP2/8/PPPP2PP/RNBQKBNR b 719
rnbqkbnr/ppp1pppp/3p4/8/4P2P/8/PPPP1PP1/RNBQKBNR b 720
rnbqkbnr/ppp1pppp/3p4/8/4P1P1/8/PPPP1P1P/RNBQKBNR b 721
rnbqkbnr/1ppppppp/p7/8/4P3/8/PPPP1PPP/RNBQKBNR w 722
rn1qkbnr/1bpp1ppp/p3p3/1p6/3PP3/3B1N2/PPP2PPP/RNBQK2R w 723
rn1qk1nr/1bp1ppbp/p2p2p1/1p6/3PP3/2PB1N2/PP3PPP/RNBQ1RK1 w 724
rnbqkbnr/1ppp1ppp/p7/4p3/3PP3/8/PPP2PPP/RNBQKBNR w 725
r1bqkbnr/ppp1pppp/2n5/3P4/4p3/2N5/PPP2PPP/R1BQKBNR b 726
rnbqkbnr/1ppppppp/8/p7/4P3/8/PPPP1PPP/RNBQKBNR w 727
r1bqkbnr/1ppppppp/2n5/p7/3PP3/8/PPP2PPP/RNBQKBNR w 728
rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w 729
rnbqkbnr/ppp1pppp/8/3p4/4P3/1P6/P1PP1PPP/RNBQKBNR b 729
rnb1kbnr/ppp2ppp/8/q3p3/3P4/2N5/PPP2PPP/R1BQKBNR w 730
rn2kbnr/ppp2ppp/8/q3p3/3P2b1/2N2N2/PPP2PPP/R1BQKB1R w 731
rnb1kbnr/ppp2ppp/8/q3p3/3P4/2N2N2/PPP2PPP/R1BQKB1R b 732
r1b1k1nr/ppp2ppp/2n5/q3P3/1b6/2N2N2/PPPB1PPP/R2QKB1R b 733
r1bqkbnr/pp2pppp/2n5/8/8/8/PPPP1PPP/RNBQKBNR w 734
rnbqkbnr/pp2pppp/2p5/3P4/8/8/PPPP1PPP/RNBQKBNR w 735
rn1qkbnr/ppp2ppp/4b3/8/8/8/PPPP1PPP/RNBQKBNR w 736
rnb1kb1r/1pp1pppp/p2q1n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R w 737
rn2kb1r/ppp1pppp/5n2/q4b2/3P4/2N2N2/PPP2PPP/R1BQKB1R w 738
rn2kb1r/pp2pppp/2p2n2/q3Nb2/3P2P1/2N5/PPP2P1P/R1BQKB1R b 739
rnb1kbnr/ppp1pppp/3q4/8/8/2N5/PPPP1PPP/R1BQKBNR w 740
rnbqkb1r/ppp2ppp/4pn2/3P4/2P5/8/PP1P1PPP/RNBQKBNR w 741
rnbqkb1r/ppp1pppp/8/8/1nPP4/8/PP3PPP/RNBQKBNR w 742
rnbqkbnr/pp3ppp/2P5/4p3/8/8/PPPP1PPP/RNBQKBNR w 743
rnbqkb1r/pp3ppp/2P2n2/4p3/3P4/8/PPP2PPP/RNBQKBNR w 744
rn2kb1r/ppp1pppp/5n2/q7/3P2b1/2N2N1P/PPP2PP1/R1BQKB1R b 745
rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w 746
rnb1kbnr/ppp1pppp/8/q7/1P6/2N5/P1PP1PPP/R1BQKBNR b 747
rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N5/PPP2PPP/R1BQKBNR w 748
rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w 749
rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w 750
rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w 751
rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b 751
rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w 752
rnbqkb1r/p1p1pp1p/5np1/1p1P4/2PP4/8/PP3PPP/RNBQKBNR w 753
rnbqkb1r/pp2pppp/2p2n2/3P4/2P5/8/PP1P1PPP/RNBQKBNR w 754
rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w 755
rn1qkb1r/ppp1pppp/5n2/3P1b2/2PP4/5P2/PP4PP/RNBQKBNR b 756
rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5N2/PPP2PPP/RNBQKB1R b 757
rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b 758
rn1qkb1r/pp2pppp/2p2n2/1B1P4/3P2b1/8/PPP2PPP/RNBQK1NR w 759
r2qkb1r/pppnpppp/5n2/1B1P1b2/2PP4/5P2/PP4PP/RNBQK1NR b 760
r2qkb1r/pppnpppp/5n2/3P4/3P2b1/8/PPP1BPPP/RNBQK1NR b 761
r2qkb1r/pppnpppp/5n2/1B1P1b2/3P4/2N2P2/PPP3PP/R1BQK1NR b 762
rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP1BPPP/RNBQK1NR b 763
rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/5N2/PPP2PPP/RNBQKB1R w 764
rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/8/PPP2PPP/RNBQKBNR w 764
rnb1kbnr/pp2pppp/2pq4/8/3P4/2N5/PPP2PPP/R1BQKBNR w 765
rn2kb1r/pp2pppp/2p2n2/5b2/1qBP1B2/2N5/PPP1NPPP/R2QK2R w 766
rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w 767
rnbqkb1r/pp2pppp/2p2n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R w 768
rn1qkb1r/ppp1pppp/5n2/8/3P2b1/2N2N2/PPP2PPP/R1BQKB1R w 769
rnbqkbnr/ppp1pppp/8/3p4/1P2P3/8/P1PP1PPP/RNBQKBNR b 770
rnbqkbnr/ppp2ppp/8/4p3/4N3/8/PPPP1PPP/R1BQKBNR w 771
rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w 772
rnbqkbnr/pppppppp/8/4P3/8/8/PPPP1PPP/RNBQKBNR w 773
rnbqkbnr/ppppp1pp/8/4Pp2/3P4/8/PPP2PPP/RNBQKBNR w 774
rnbqkb1r/pppppppp/8/3nP3/8/N7/PPPP1PPP/R1BQKBNR b 775
rnbqkb1r/pppp1ppp/4p3/2PnP3/2B5/2N5/PP1P1PPP/R1BQK1NR b 776
rnbqkb1r/ppp1pppp/3p4/2P1P1B1/8/2P5/PP3PPP/R2QKBNR b 777
rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1B1P4/PPP2PPP/RNBQK1NR b 778
rnbqkb1r/pppppppp/5n2/8/2B1P3/8/PPPP1PPP/RNBQK1NR b 779
rnbqkb1r/pppppBpp/8/8/4n3/8/PPPP1PPP/RNBQK1NR b 780
rnbqkb1r/pppppppp/5n2/8/4P3/3P4/PPP2PPP/RNBQKBNR b 781
rnbqkb1r/pppppppp/8/4P3/4n3/8/PPPP1PPP/RNBQKBNR w 782
rnbqkb1r/ppppp1pp/5p2/4P3/3Pn3/8/PPP2PPP/RNBQKBNR w 783
rnbqkb1r/pppp1ppp/4p3/4P3/3Pn3/8/PPP2PPP/RNBQKBNR w 784
rnbqkb1r/pppppppp/8/3nP3/8/8/PPPP1PPP/RNBQKBNR w 785
rnbqkb1r/ppp1pppp/5n2/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR w 786
rnbqkb1r/pp2pppp/2p2n2/3P4/8/2N5/PPPP1PPP/R1BQKBNR w 787
rnbqkb1r/ppp1pppp/5n2/6B1/4p3/2NP4/PPP2PPP/R2QKBNR b 788
rnbqkb1r/pppnpppp/4P3/3p4/8/2N5/PPPP1PPP/R1BQKBNR b 789
rnbqkb1r/pppppppp/1n6/4P3/2P5/1P6/P2P1PPP/RNBQKBNR b 790
rnbqkb1r/pppppppp/8/3nP3/8/2N5/PPPP1PPP/R1BQKBNR b 791
rnbqkb1r/pppppppp/8/4P3/2P2n2/8/PP1P1PPP/RNBQKBNR w 792
rnbqkb1r/pppppppp/8/3nP3/2P5/8/PP1P1PPP/RNBQKBNR b 793
rnbqkb1r/pppppppp/1n6/2P1P3/8/8/PP1P1PPP/RNBQKBNR b 794
rnbqkb1r/ppp2ppp/3pp3/2PnP3/2B5/2N5/PP1P1PPP/R1BQK1NR w 795
rnbqkb1r/pppppppp/1n6/4P3/P1P5/8/1P1P1PPP/RNBQKBNR b 796
rnbqkb1r/pppppppp/8/3nP3/8/1P6/P1PP1PPP/RNBQKBNR b 797
rnbqkb1r/pppppppp/8/3nP3/3P4/8/PPP2PPP/RNBQKBNR b 772
rnbqkb1r/ppp1pppp/3p4/3nP3/3P4/8/PPP2PPP/RNBQKBNR w 772
rnbqkb1r/ppp1pppp/3p4/3nP3/2PP4/8/PP3PPP/RNBQKBNR b 772
rnbqkb1r/ppp1pppp/3p4/3nP3/2BP4/8/PPP2PPP/RNBQK1NR b 798
rnbqkb1r/ppp1pppp/1n1P4/8/2PP4/8/PP3PPP/RNBQKBNR b 799
rnbqkb1r/ppp1pppp/1n1p4/4P3/2PP1P2/8/PP4PP/RNBQKBNR b 800
rnbqkb1r/ppp1pp1p/1n1p4/4P1p1/2PP1P2/8/PP4PP/RNBQKBNR w 801
rnbqkb1r/ppp1pp1p/1n1p2p1/4P3/2PP1P2/8/PP4PP/RNBQKBNR w 802
r1bqkb1r/ppp1pppp/1nn5/4P3/2PP4/4B3/PP4PP/RN1QKBNR b 803
rn1qkb1r/ppp1pppp/1n1p4/4Pb2/2PP1P2/8/PP4PP/RNBQKBNR w 804
rnbqkb1r/ppp1pppp/1n1p4/2P1P3/3P4/8/PP3PPP/RNBQKBNR b 805
rn1qkb1r/ppp1pppp/1n1p4/4P3/2PP2b1/5N2/PP2BPPP/RNBQK2R b 806
rnbqkb1r/p1pppppp/8/1p1nP3/3P4/8/PPP2PPP/RNBQKBNR w 807
rnbqkb1r/ppp1pppp/3p4/3nP3/3P4/5N2/PPP2PPP/RNBQKB1R b 808
rnbqkb1r/ppp1pp1p/3p2p1/3nP3/3P4/5N2/PPP2PPP/RNBQKB1R w 809
rnbqk2r/ppp1ppbp/1n1p2p1/4P3/P2P4/1B3N2/1PP2PPP/RNBQK2R b 810
rnbqkb1r/ppp1pppp/8/3np3/3P4/5N2/PPP2PPP/RNBQKB1R w 811
r1bqkb1r/ppp1pppp/2np4/3nP3/3P4/5N2/PPP2PPP/RNBQKB1R w 812
rnbqkb1r/ppp1pppp/1n1p4/4P3/3P4/5N2/PPP2PPP/RNBQKB1R w 813
rn1qkb1r/ppp1pppp/3p4/3nP3/2PP2b1/5N2/PP3PPP/RNBQKB1R b 814
rn1qkb1r/pp2pppp/2pp4/3nP3/3P2b1/5N2/PPP1BPPP/RNBQK2R w 815
rn1qkb1r/ppp1pppp/3p4/3nP3/3P2b1/5N2/PPP2PPP/RNBQKB1R w 816
rn1qkb1r/ppp1pppp/3p4/3nP3/3P2b1/5N1P/PPP2PP1/RNBQKB1R b 817
rn1qkb1r/ppp1pppp/1n1p4/3PP3/2P3b1/5N2/PP3PPP/RNBQKB1R b 818
rnbqkbnr/pppppp1p/6p1/8/4P3/8/PPPP1PPP/RNBQKBNR w 438
rnbqk1nr/ppppppbp/6p1/8/3PP3/8/PPP2PPP/RNBQKBNR w 438
rnbqk1nr/pp2ppbp/2pp2p1/8/2BPP3/2N5/PPP1QPPP/R1B1K1NR b 819
rnbqk1nr/ppppppbp/6p1/8/2BPP3/8/PPP2PPP/RNBQK1NR b 820
rnbqk1nr/p1ppppbp/6p1/1p6/2BPP3/8/PPP2PPP/RNBQK1NR w 821
rnbqk1nr/pppp1p1p/4p1p1/8/2BbP3/5Q2/PPP2PPP/RNB1K1NR w 822
rnbqk1nr/pp2pp1p/2P3p1/8/2Pb4/8/PP3PPP/RNBQKBNR w 823
rnbqkbnr/ppppp2p/6p1/5p2/3PP3/8/PPP2PPP/RNBQKBNR w 824
rnbqk1nr/pp2ppb1/2p3p1/3pP2p/3P1P2/2N5/PPP3PP/R1BQKBNR w 825
rnbqk1nr/ppp1ppbp/6p1/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 826
rnbq1rk1/ppppp2p/6pb/5P2/3P4/2N5/PPP2PPP/R2QKBNR w 827
rnbqk1nr/pp1pppbp/6p1/2p5/3PP3/2N5/PPP2PPP/R1BQKBNR w 828
rnbqk1nr/p1ppppbp/1p4p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 829
rnbqk1nr/p1ppppbp/1p4p1/8/3PP3/5N2/PPP2PPP/RNBQKB1R w 830
rnbqkb1r/pppppp1p/5np1/8/3PP3/8/PPP2PPP/RNBQKBNR w 831
rnbqkb1r/ppp1pp1p/3p2p1/4P2n/3P4/8/PPP1BPPP/RNBQK1NR w 832
rnbqk1nr/ppp1ppbp/3p2p1/8/3PPP2/2N5/PPP3PP/R1BQKBNR b 833
rnb1k1nr/pp2ppbp/3p2p1/q1p5/2PPP3/5N2/PP2BPPP/RNBQK2R w 834
rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 835
rnbqk1nr/ppppppbp/6p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR b 836
rnbqk1nr/ppppppbp/6p1/8/3PPP2/8/PPP3PP/RNBQKBNR b 837
rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b 838
rnbqk1nr/pp2ppbp/2pp2p1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w 839
rnb1k1nr/pp2ppbp/2pp2p1/6B1/3PP3/2N2N2/PqPQ1PPP/R3KB1R w 840
rnbqk1nr/ppppppbp/6p1/8/3PP3/8/PPPB1PPP/RN1QKBNR b 841
rnbqk1nr/ppppppbp/6p1/8/3PP3/3B4/PPP2PPP/RNBQK1NR b 842
rnb1k1nr/pp1pppbp/6p1/q1p5/3PPP2/5N2/PPP3PP/RNBQKB1R w 843
rnb1k1nr/pp1pppbp/6p1/q1p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w 844
rnb1k1nr/pp1pppbp/6p1/q1p5/3PPP2/2P5/PP4PP/RNBQKBNR w 845
rnb1k1nr/pp2ppbp/3p2p1/q1p5/2PPP3/2N1B3/PP3PPP/R2QKBNR w 846
rnb1k1nr/pp2ppbp/3p2p1/q1pP4/2P1P3/2N5/PP3PPP/R1BQKBNR w 847
rnb1k1nr/pp2ppbp/3p2p1/q1P5/2P1P3/2N5/PP3PPP/R1BQKBNR w 848
rnbqk1nr/pp1pppbp/6p1/2p5/3PP3/2N1B3/PPP2PPP/R2QKBNR b 849
rnbqk1nr/pp1pppbp/6p1/2pP4/4P3/2N5/PPP2PPP/R1BQKBNR b 850
rnb1k1nr/pp1ppp1p/6p1/q1pP4/4P3/2P5/P1P2PPP/R1BQKBNR w 851
rnb1k1nr/pp1pppbp/6p1/q1pP4/4P3/2N5/PPP2PPP/R1BQKBNR w 852
rnb1k1nr/pp1ppp1p/6p1/q1P5/4P3/2P5/P1P2PPP/R1BQKBNR w 853
rnb1k1nr/pp1pppbp/6p1/q1P5/4P3/2N5/PPP2PPP/R1BQKBNR w 854
rnb1k1nr/pp1pppbp/6p1/q1p5/3PP3/5NP1/PPP2P1P/RNBQKB1R w 855
rnb1k1nr/pp1pppbp/6p1/q1P5/4P3/6P1/PPP2P1P/RNBQKBNR w 856
rnb1k1nr/pp2ppbp/3p2p1/q1p5/3PP3/2N2N2/PPP1BPPP/R1BQK2R w 857
rnb1k1nr/pp1pppbp/6p1/q1p5/2BPP3/2N2N2/PPP2PPP/R1BQK2R b 858
rnb1k1nr/pp1pppbp/6p1/q1p5/3PP3/4BN2/PPP2PPP/RN1QKB1R w 859
rnb1k1nr/pp1pppbp/6p1/q7/2BNP3/8/PPP2PPP/RNBQK2R w 860
rnbqkbnr/pp2pp1p/2pp2p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 861
rnbqkb1r/pp2pppp/2pp1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 862
rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/8/PPP2PPP/RNBQKBNR w 863
r1bqkb1r/pppnpppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 864
r1bqkb1r/pppnpppp/3p1n2/8/3PPP2/2N5/PPP3PP/R1BQKBNR b 865
r1bqkb1r/pppn1ppp/3p1n2/4p3/3PPP2/2N5/PPP3PP/R1BQKBNR w 866
r1bqkb1r/pp1n1ppp/2p2n2/3p4/2BQPP2/2N2N2/PPP3PP/R1B1K2R w 867
r1bqkb1r/pppnpppp/3p1n2/8/3PP1P1/2N5/PPP2P1P/R1BQKBNR b 868
rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2P2N2/PP3PPP/RNBQKB1R b 869
rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 715
rnbqkb1r/pp2pp1p/2pp1np1/8/3PP3/2N1B3/PPPQ1PPP/R3KBNR b 870
rn1qkb1r/pp2pp1p/2pp1np1/8/3PP1b1/2N1B3/PPPQ1PPP/R3KBNR w 871
rnbqkb1r/pp2pp1p/2pp1np1/8/3PP3/2N1B2P/PPP2PP1/R2QKBNR b 872
rnbqk2r/ppp1ppbp/3p1np1/8/3PP2P/2N5/PPP1BPP1/R1BQK1NR b 873
rnbqkb1r/ppp1pp1p/3p1np1/6B1/3PP3/2N5/PPP2PPP/R2QKBNR b 874
rnbqk2r/ppp1ppbp/3p1np1/8/3PP1P1/2N5/PPP1BP1P/R1BQK1NR b 875
rnbqkb1r/ppp1pp1p/3p1np1/8/2BPP3/2N5/PPP2PPP/R1BQK1NR b 876
rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N3P1/PPP2P1P/R1BQKBNR b 877
rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b 878
rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w 878
rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R b 879
r1bq1rk1/ppp1ppbp/2np1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w 880
rnbq1rk1/pp2ppbp/2pp1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w 881
rn1q1rk1/ppp1ppbp/3p1np1/8/3PP1b1/2N2N2/PPP1BPPP/R1BQ1RK1 w 882
rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N1P/PPP2PP1/R1BQKB1R b 883
rnbqkb1r/ppp1pp1p/3p1np1/8/3PPP2/2N5/PPP3PP/R1BQKBNR b 884
rnbq1rk1/ppp1ppbp/3p1np1/8/3PPP2/2N2N2/PPP3PP/R1BQKB1R w 884
rnbqk2r/pp2ppbp/3p1np1/2p5/3PPP2/2N2N2/PPP3PP/R1BQKB1R w 885
rnbq1rk1/ppp1ppbp/3p1np1/8/3PPP2/2N1BN2/PPP3PP/R2QKB1R b 886
rnbqk2r/ppp1ppbp/3p1np1/8/2BPPP2/2N5/PPP3PP/R1BQK1NR b 887
rnbq1rk1/ppp1ppbp/3p1np1/4P3/3P1P2/2N2N2/PPP3PP/R1BQKB1R b 888
rnbq1rk1/pppnppbp/3p2p1/4P3/3P1P1P/2N2N2/PPP3P1/R1BQKB1R b 889
rnbq1rk1/ppp1ppbp/3p1np1/8/3PPP2/2NB1N2/PPP3PP/R1BQK2R b 890
rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w 891
rnbqkbnr/pp1ppppp/2p5/8/4P3/2N5/PPPP1PPP/R1BQKBNR b 891
rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR w 891
rnbqkbnr/pp1ppppp/2p5/8/2P1P3/8/PP1P1PPP/RNBQKBNR b 892
rnbqkbnr/pp2pppp/2p5/3p4/2P1P3/8/PP1P1PPP/RNBQKBNR w 892
rnbqkb1r/pp2pppp/5n2/3P4/8/8/PP1P1PPP/RNBQKBNR w 893
rnbqkbnr/pp1p1ppp/2p5/4p3/2P1P3/8/PP1P1PPP/RNBQKBNR w 894
rnb1kbnr/pp2pppp/8/3q4/8/8/PP1P1PPP/RNBQKBNR w 895
rnbqkbnr/pp2pppp/8/3p4/4P3/1Q6/PP1P1PPP/RNB1KBNR b 896
rnbqkbnr/pp2pppp/8/3pN3/8/8/PPPP1PPP/RNBQKB1R b 897
rnbqkbnr/pp1ppppp/2p5/8/4P3/3P4/PPP2PPP/RNBQKBNR b 898
rnbqkbnr/pp2pppp/2p5/6N1/4p3/3P4/PPP2PPP/RNBQKB1R b 899
rnbqkbnr/pp2pppp/2p5/3p4/4P3/3P1N2/PPP2PPP/RNBQKB1R b 900
rnb1kbnr/pp2pppp/2p5/8/4P3/5N2/PPP2PPP/RNBK1B1R b 901
rnbqkbnr/pp1ppppp/2p5/8/4P3/1P6/P1PP1PPP/RNBQKBNR b 902
rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N2Q2/PPPP1PPP/R1B1KBNR b 903
rnbqkbnr/pp2pppp/2p5/6N1/4p3/2N5/PPPP1PPP/R1BQKB1R b 904
rnbqkbnr/pp1ppppp/2p5/8/2B1P3/8/PPPP1PPP/RNBQK1NR b 905
rnbqkbnr/pp2pppp/2p5/7Q/4p3/1B6/PPPP1PPP/RNB1K1NR b 906
rnbqkbnr/pp1ppppp/2p5/8/1P2P3/8/P1PP1PPP/RNBQKBNR b 907
rnbqkbnr/pp2pppp/2p5/1P1p4/4P3/8/P1PP1PPP/RNBQKBNR b 908
rnbqkbnr/pp1p1ppp/2p5/4p3/1P2P3/8/PBPP1PPP/RN1QKBNR b 909
rnbqkbnr/pp2pppp/2p5/6B1/4p3/2NP4/PPP2PPP/R2QKBNR b 910
rnbqkbnr/pp1ppppp/2p5/8/4P1P1/8/PPPP1P1P/RNBQKBNR b 911
rnbqkbnr/pp2pppp/2p5/8/4p1P1/2NP4/PPP2P1P/R1BQKBNR b 912
rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N4P/PPPP1PP1/R1BQKBNR b 913
rnbqkbnr/pp2pppp/2p5/3pP3/2P5/8/PP1P1PPP/RNBQKBNR b 914
rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 915
rn1qkbnr/pp2pppp/2p5/3p4/4P1b1/2N2N2/PPPP1PPP/R1BQKB1R w 916
rn1qkbnr/pp2pppp/2p5/3p4/4P3/2N2b1P/PPPP1PP1/R1BQKB1R w 917
rn1qkbnr/pp2pppp/2p5/3p3b/4P3/2N2N1P/PPPP1PP1/R1BQKB1R w 918
rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b 891
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w 891
rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b 919
rn1qkbnr/pp2pppp/2p5/3pPb2/3P2P1/8/PPP2P1P/RNBQKBNR b 920
rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w 921
rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP1NPPP/RNBQKB1R b 922
rn1qkbnr/pp2pppp/2p5/3pPb2/1P1P4/8/P1P2PPP/RNBQKBNR b 923
rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R b 924
rn1qkbnr/pp2pppp/2p5/3pPb2/3P3P/8/PPP2PP1/RNBQKBNR b 925
rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/2N5/PPP2PPP/R1BQKBNR b 926
rn1qkbnr/pp3ppp/4p1b1/2ppP3/3P2PP/2N5/PPP1NP2/R1BQKB1R b 926
rn2kbnr/pp2pppp/1qp5/3pPb2/3P4/2N5/PPP2PPP/R1BQKBNR w 927
rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P5/PP2BPPP/RNBQK1NR b 928
r1bqkbnr/pp1ppppp/n1p5/8/3PP3/8/PPP2PPP/RNBQKBNR w 929
r1bqkbnr/ppnppppp/2p5/8/3PP3/2N5/PPP2PPP/R1BQKBNR w 929
rnb1kbnr/pp2pppp/1qp5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR w 930
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/5P2/PPP3PP/RNBQKBNR b 931
rnbqkbnr/pp3ppp/2p5/8/2BpP3/5N2/PPP3PP/RNBQK2R b 932
rnbqkb1r/pp1ppppp/2p2n2/8/3PP3/8/PPP2PPP/RNBQKBNR w 933
rnbqkbnr/pp1pp1pp/2p5/5p2/3PP3/8/PPP2PPP/RNBQKBNR w 934
rnbqkb1r/pp1npppp/2p1P3/3p4/3P4/3B4/PPP2PPP/RNBQK1NR b 935
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/4B3/PPP2PPP/RN1QKBNR b 936
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b 937
rnbqkbnr/pp2pppp/2p5/6N1/3Pp3/8/PPP2PPP/RNBQKB1R b 938
rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PPP2PPP/RNBQKBNR b 939
rnbqkbnr/pp2pppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w 939
rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PPP2PPP/RN1QKBNR b 939
r1bqkbnr/pp2pppp/2n5/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w 939
rnbqkbnr/pp2pppp/8/3p4/3P2P1/8/PPP2P1P/RNBQKBNR b 940
r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2PB4/PP3PPP/RN1QK1NR b 941
rnbqkbnr/pp2pppp/8/3p4/2PP4/8/PP3PPP/RNBQKBNR b 942
rnbqkb1r/pp2pppp/5n2/3p4/2PP4/2N5/PP3PPP/R1BQKBNR b 942
rnbqkb1r/pp2pppp/5n2/2Pp4/3P4/8/PP3PPP/RNBQKBNR b 943
r1bqkb1r/pp2pppp/2n2n2/3p4/2PP4/2N5/PP3PPP/R1BQKBNR w 944
r1bqkb1r/pp3ppp/2n1pn2/3p2B1/2PP4/2N5/PP3PPP/R2QKBNR w 945
r1b1kb1r/pp2pppp/2n2n2/q2p2B1/2PP4/2N5/PP3PPP/R2QKBNR w 946
r2qkb1r/pp2pppp/2n2n2/3p4/2PP2b1/2N2N2/PP3PPP/R1BQKB1R w 947
r1b1kb1r/pp2pppp/1qn2n2/3p2B1/2PP4/2N5/PP3PPP/R2QKBNR w 948
r1bqkb1r/pp2pppp/5n2/n2P2B1/2p5/2N5/PP3PPP/R2QKBNR w 949
rnbqkb1r/pp3ppp/4pn2/3p4/2PP4/2N5/PP3PPP/R1BQKBNR w 942
r1bqkb1r/pp3ppp/2n1pn2/2Pp4/3P4/2N2N2/PP3PPP/R1BQKB1R b 942
rnbqkb1r/pp2pp1p/5np1/3p4/2PP4/2N5/PP3PPP/R1BQKBNR w 950
rnbqk2r/pp2ppbp/5np1/3P4/3P4/2N5/PP3PPP/R1BQKBNR w 951
rnbqk2r/pp3ppp/4pn2/3p4/1bPP4/2N2N2/PP3PPP/R1BQKB1R w 952
rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b 891
rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w 891
rnbqkb1r/pp2pppp/2p2n2/8/3PN3/3B4/PPP2PPP/R1BQK1NR b 953
rnbqkb1r/pp2pNp1/2p2n1p/8/3P4/8/PPP2PPP/R1BQKBNR b 954
rnbqkb1r/pp2pppp/2p2n2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 955
rnbqkb1r/pp3ppp/2p2p2/8/2BP4/8/PPP2PPP/R1BQK1NR b 956
rnbqkbnr/p3pppp/2p5/1p1p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 957
rnbqkbnr/pp2pp1p/2p3p1/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 958
rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b 959
rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR b 960
rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w 961
rnbqkbnr/pp2pppp/2p5/8/2BPp3/2N5/PPP2PPP/R1BQK1NR b 962
rnbqkb1r/pp2pp1p/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w 963
rnbqkbnr/pp2ppp1/2p4p/8/3PN3/8/PPP2PPP/R1BQKBNR w 964
r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w 965
r1bqkbnr/pp1npppp/2p5/6N1/3P4/8/PPP2PPP/R1BQKBNR b 966
r1bqkbnr/pp2pppp/2p2n2/6N1/3P4/8/PPP2PPP/R1BQKBNR w 967
r1bqkb1r/pp1npppp/2p2n2/8/3P4/5NN1/PPP2PPP/R1BQKB1R b 968
r1bqkb1r/pp3ppp/1np1pn2/6N1/2BP4/8/PPP1QPPP/R1B1K1NR w 969
r1bqkb1r/pp2pppp/2p2n2/8/2BP4/8/PPP2PPP/R1BQK1NR w 970
rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w 971
rn1qkbnr/pp2pppp/2p3b1/8/3P4/6NN/PPP2PPP/R1BQKB1R b 972
rn1qkbnr/pp2pppp/2p3b1/8/3P3P/6N1/PPP2PP1/R1BQKBNR b 973
rn1qkbnr/pp2pppp/2p3b1/8/3P1P2/6N1/PPP3PP/R1BQKBNR b 974
rn1qkbnr/pp2ppp1/2p1N1bp/8/3P4/5N2/PPP2PPP/R1BQKB1R b 975
r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w 971
rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w 976
rnbqkbnr/pp1ppppp/8/2p5/4P1Q1/8/PPPP1PPP/RNB1KBNR b 977
r1bqkbnr/pp2pppp/2np4/2p5/4PP2/2PP4/PP4PP/RNBQKBNR b 978
rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b 979
rnbqkbnr/pp1ppppp/8/2p5/4P3/7N/PPPP1PPP/RNBQKB1R b 980
rnbqkbnr/pp1ppppp/8/2p5/4P3/1P6/P1PP1PPP/RNBQKBNR b 981
rnbqkbnr/p2ppppp/1p6/2p5/4P3/1P6/P1PP1PPP/RNBQKBNR w 982
rnbqkbnr/pp2pppp/8/2pp4/4P3/1P6/PBPP1PPP/RN1QKBNR b 983
r1bqkbnr/pp2ppp1/2np4/2p4p/2P1P3/2N3P1/PP1P1P1P/R1BQKBNR w 984
rnbqkbnr/pp1ppppp/8/2p5/4P1P1/8/PPPP1P1P/RNBQKBNR b 985
rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPPNPPP/RNBQKB1R b 986
rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPPKPPP/RNBQ1BNR b 987
rnbqkbnr/pp1ppppp/8/2p5/4P3/N7/PPPP1PPP/R1BQKBNR b 988
r1bqkbnr/pp1ppppp/2n5/8/2BpP3/N7/PPP2PPP/R1BQK1NR b 989
rnbqkbnr/pp1ppppp/8/2p5/4P3/6P1/PPPP1P1P/RNBQKBNR b 990
rnbqkbnr/pp1ppppp/8/2p5/4P3/P7/1PPP1PPP/RNBQKBNR b 991
rnbqkbnr/pp1ppppp/8/2p5/P3P3/8/1PPP1PPP/RNBQKBNR b 992
rnbqkbnr/pp1ppppp/8/2p5/4P2P/8/PPPP1PP1/RNBQKBNR b 993
rnbqkbnr/pp1ppppp/8/2p5/2P1P3/8/PP1P1PPP/RNBQKBNR b 994
rnbqkbnr/pp1ppppp/8/2p5/1P2P3/8/P1PP1PPP/RNBQKBNR b 995
rnbqkbnr/pp1ppppp/8/8/1p2P3/8/PBPP1PPP/RN1QKBNR b 996
rnbqkbnr/pp1ppppp/8/8/4P3/p7/2PP1PPP/RNBQKBNR w 997
rnb1kbnr/pp2pppp/8/3q4/1p6/P7/1BPP1PPP/RN1QKBNR b 998
rnbqkbnr/pp1ppppp/8/8/1p2P3/P7/2PP1PPP/RNBQKBNR b 999
rnb1kbnr/pp3ppp/4q3/4p3/1pP5/P2B1N2/3P1PPP/RNBQK2R b 1000
r1b1kbnr/pp3ppp/2n1q3/4p3/1pP5/P4N2/1B1P1PPP/RN1QKB1R w 1001
rnbqkbnr/pp1ppppp/8/8/1pP1P3/8/P2P1PPP/RNBQKBNR b 1002
rnbqkbnr/pp2pppp/8/2p5/4pP2/5N2/PPPP2PP/RNBQKB1R w 1003
r1bqkb1r/pp1ppppp/2n2n2/8/2B1P3/8/PPP2PPP/RNBQK1NR b 1004
rnbqkbnr/pp1ppppp/8/8/3pPP2/8/PPP3PP/RNBQKBNR b 1005
rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b 1006
r1bqkbnr/pp1p1ppp/2n1p3/2p5/4PP2/5N2/PPPP2PP/RNBQKB1R w 1006
r1bqkbnr/pp1p1ppp/2n1p3/2p5/4PP2/3P1N2/PPP3PP/RNBQKB1R b 1006
r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/5N2/PPPP2PP/RNBQK2R w 1006
r1bqk2r/pp1pppbp/2n2np1/1Bp5/4PP2/2P2N2/PP1P2PP/RNBQK2R w 1006
r1bqk2r/p3ppbp/2pp1np1/2p5/4PP2/3P1N2/PPP3PP/RNBQ1RK1 w 1006
rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w 1007
rnbqkbnr/pp2pppp/8/2pp4/4PP2/2N5/PPPP2PP/R1BQKBNR b 1008
rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b 1009
rnbqkbnr/pp1p1ppp/8/4p3/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1010
rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b 1011
rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b 1011
rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w 1012
rnbqkb1r/1p3ppp/p2ppn2/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1 w 1013
r1bqkb1r/1p2pppp/p1np1n2/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1 w 1014
rnbqkbnr/pp1ppppp/8/8/4P3/2p2N2/PP3PPP/RNBQKB1R b 1015
rnbqkbnr/pp1ppp1p/6p1/8/4P3/2N5/PP3PPP/R1BQKBNR w 1016
r1bqkbnr/pp1ppp1p/2n3p1/8/4P3/2N2N2/PP3PPP/R1BQKB1R w 1016
r1bqkbnr/pp2pp1p/2np2p1/8/2B1P3/2N2N2/PP3PPP/R1BQK2R w 1016
rnbqkbnr/pp2pp1p/3p2p1/8/4P3/2N2N2/PP3PPP/R1BQKB1R w 1016
rnbqkbnr/1p1p1ppp/p3p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w 1017
r1bqk1nr/pp1p1ppp/2n1p3/2b5/2B1P3/2N2N2/PP3PPP/R1BQK2R w 1018
r1bqkbnr/1p1p1ppp/p1n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R w 1019
r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w 1020
r1bqkbnr/pp3ppp/2npp3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R w 1021
r1b1kbnr/ppqp1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R w 1022
rnbqkb1r/1p1pnppp/p3p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R w 1023
rnbqkb1r/pp1ppppp/5n2/8/3pP3/2P5/PP3PPP/RNBQKBNR w 1024
rnbqkbnr/pp1p1ppp/8/4p3/3pP3/2P5/PP3PPP/RNBQKBNR w 1025
rnbqkbnr/pp1ppppp/8/8/2P1P3/3p4/PP3PPP/RNBQKBNR b 1026
rnbqkbnr/pp1ppppp/8/8/4P3/2Pp4/PP3PPP/RNBQKBNR w 1027
rnbqkbnr/pp2pppp/8/3p4/3pP3/2P5/PP3PPP/RNBQKBNR w 1028
rnb1kbnr/pp1ppppp/8/q7/3pP3/2P5/PP3PPP/RNBQKBNR w 1029
rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b 1030
rnbqkb1r/pp2pppp/5n2/2pP4/8/2P5/PP1P1PPP/RNBQKBNR w 1031
rnb1kbnr/pp2pppp/8/2pq4/8/2P5/PP1P1PPP/RNBQKBNR w 1032
rnb1kbnr/pp2pp1p/6p1/2pq4/3P4/2P2N2/PP3PPP/RNBQKB1R b 1032
r1b1kbnr/pp2pppp/2n5/2pq4/3P4/2P2N2/PP3PPP/RNBQKB1R b 1032
r3kbnr/pp2pppp/2n5/3q4/3P2b1/5N2/PP3PPP/RNBQKB1R w 1033
rn2kb1r/pp2pppp/5n2/2pq4/3P2b1/2P2N2/PP3PPP/RNBQKB1R w 1034
rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w 1035
r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b 1036
rnb1kb1r/pp3ppp/4pn2/2pq4/3P4/2P2N2/PP3PPP/RNBQKB1R w 1037
r1bqk1nr/pp3ppp/2nb4/1Bpp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b 1037
r1bqkb1r/pp1ppppp/2n5/2pnP3/8/N1P2N2/PP1P1PPP/R1BQKB1R b 1038
rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b 1039
rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w 1039
rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b 1039
r1bqkbnr/pp3ppp/2n1p3/2pp4/4PP2/2N2N2/PPPP2PP/R1BQKB1R w 1039
r1bqkbnr/pp3ppp/2n1p3/1Bpp4/4PP2/2N2N2/PPPP2PP/R1BQK2R b 1039
rnbqkbnr/1p1p1ppp/p3p3/2p5/4P3/2N3P1/PPPPNP1P/R1BQKB1R b 1039
r1bqkbnr/pp2pppp/2np4/8/4P3/2N5/PPPQ1PPP/R1B1KBNR b 1040
r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b 1041
r1bqkbnr/pp1ppppp/2n5/2p5/4P1P1/2N5/PPPP1P1P/R1BQKBNR b 1042
rnbqkbnr/pp3ppp/4p3/2pp4/4P3/2N3P1/PPPP1P1P/R1BQKBNR w 1043
r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P1P1/2NP4/PPP2P1P/R1BQKBNR b 1044
r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w 1045
r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b 1046
r1bqk1nr/pp1p1pbp/2n1p1p1/2p2P2/2B1P3/2N2N2/PPPP2PP/R1BQK2R b 1047
r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w 1039
r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w 1039
r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b 1048
r1bqk1nr/pp1p1pbp/4p1p1/2p5/3nP3/3PB1P1/PPP1NPBP/R2QK1NR b 1049
r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w 1039
r1bqk1nr/pp2ppbp/2np2p1/2p5/4PP2/2NP2P1/PPP3BP/R1BQK1NR b 1039
r1bqk2r/pp2npbp/2np2p1/2p1p3/4PP2/2NP2PN/PPP3BP/R1BQK2R w 1050
r1bqk1nr/pp3pbp/2np2p1/2p1p3/4P3/2NP2P1/PPP1NPBP/R1BQK2R w 1051
r1bqk1nr/pp3pbp/2np2p1/2p1p3/4PP2/2NP2P1/PPP3BP/R1BQK1NR w 1052
r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b 1039
rnb1k1nr/pp1pppbp/6p1/q1p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R w 1053
rnb1k1nr/pp1pppbp/6p1/q1p5/3PP3/2N1BN2/PPP2PPP/R2QKB1R b 1054
rnb1k1nr/pp1pppbp/6p1/q1pP4/4P3/2N2N2/PPP2PPP/R1BQKB1R b 1055
rnb1k1nr/pp1ppp1p/6p1/q1P5/4P3/2P2N2/P1P2PPP/R1BQKB1R b 1056
rnb1k1nr/pp1pppbp/6p1/q1P5/4P3/2N2N2/PPP2PPP/R1BQKB1R b 1057
rnb1k1nr/pp1pppbp/6p1/q1p5/3PP3/2N2N2/PPPB1PPP/R2QKB1R b 1058
rnb1k1nr/pp1pppbp/6p1/q1p5/3PP3/2P2N2/PP3PPP/RNBQKB1R w 1059
rnb1k1nr/pp1pppbp/6p1/q1P5/4P3/5N2/PPP2PPP/RNBQKB1R w 1060
rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b 976
rnbqk1nr/pp1ppp1p/6pb/2p5/2P1P3/5N2/PP1P1PPP/RNBQKB1R w 1061
rnbqkbnr/pp1pp1pp/8/2p2p2/4P3/5N2/PPPP1PPP/RNBQKB1R w 1062
rnbqkbnr/pp1pppp1/7p/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1063
rnbqkb1r/pp1pp1pp/7n/2p2P2/8/5N2/PPPP1PPP/RNBQKB1R w 1064
rnbqkbnr/pp1pp2p/6p1/2p2p2/3PP3/5N2/PPP2PPP/RNBQKB1R w 1065
rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1066
rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b 1066
rnbqk1nr/pp1pppbp/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w 1067
rnb1k1nr/pp1ppp1p/6p1/2P5/4P3/2q2N2/P1P2PPP/R1BQKB1R w 1068
rnbqkbnr/pp1p1ppp/8/2p1p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1069
rnbqkbnr/p2ppppp/1p6/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1070
rnb1kbnr/pp1ppppp/8/q1p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1071
rnbqkbnr/p2ppppp/8/1pp5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1072
rnb1kbnr/ppqppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1073
rnbqkbnr/1p1ppppp/p7/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1074
rnbqkbnr/1p1ppppp/p7/2p5/4P3/5N2/PPPPBPPP/RNBQK2R b 1075
rnbqkbnr/1p1ppppp/p7/2p5/4P3/1P3N2/P1PP1PPP/RNBQKB1R b 1076
rnbqkbnr/1p1ppppp/p7/2p5/2P1P3/5N2/PP1P1PPP/RNBQKB1R b 1077
rnbqkbnr/1p1p1ppp/p3p3/2p5/2P1P3/5N2/PP1P1PPP/RNBQKB1R w 1078
rnbqkbnr/1p2pppp/p2p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQKB1R w 1079
rnbqkbnr/1p1ppppp/p7/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b 1080
rnbqkbnr/1p1ppppp/p7/8/2BpP3/5N2/PPP2PPP/RNBQK2R b 1081
rnbqkbnr/1p1ppppp/p7/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1082
rnbqkbnr/1p1p1ppp/p7/4p3/3NP3/8/PPP2PPP/RNBQKB1R w 1083
rnbqkbnr/1p1ppppp/p7/8/3QP3/5N2/PPP2PPP/RNB1KB1R b 1084
rnbqkbnr/1p1ppppp/p7/2p5/4P3/3P1N2/PPP2PPP/RNBQKB1R b 1085
rnbqkbnr/1p1ppppp/p7/2p5/4P3/5NP1/PPPP1P1P/RNBQKB1R b 1086
rnbqkbnr/1p1ppppp/p7/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b 1087
rnbqkb1r/1p1ppppp/p4n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1088
rnbqkb1r/1p2pppp/p4n2/2pP4/8/2P2N2/PP1P1PPP/RNBQKB1R w 1089
rnbqkbnr/3ppppp/p7/1pp5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1090
rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1091
rnbqkbnr/1p1ppppp/p7/2p5/1P2P3/5N2/P1PP1PPP/RNBQKB1R b 1092
rnbqkbnr/1p1ppppp/p7/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 1093
rnbqkb1r/pp1ppppp/5n2/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1094
rnbqkb1r/pp1ppppp/5n2/2p1P3/8/5N2/PPPP1PPP/RNBQKB1R b 1095
rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 1096
rnbqkb1r/pp1ppppp/8/2p1P3/8/2n2N2/PPPP1PPP/R1BQKB1R w 1097
r1bqkb1r/pp1p1ppp/2n5/2ppP3/3P4/5N2/PPP2PPP/R1BQKB1R w 1098
r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w 1099
r1bqk1nr/pp3ppp/2np4/2p1p1b1/2B1P3/2NP4/PPPN1PPP/R1BQK2R w 1100
r1bqk2r/pp1pbppp/2n2n2/2p1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w 1101
r1bqk1nr/pp2bppp/2np4/2p1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w 1102
r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b 1103
rnbqkbnr/pp1ppppp/8/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w 1104
r1bqkbnr/pp1ppppp/8/nBp5/1P2P3/5N2/P1PP1PPP/RNBQK2R b 1105
r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1106
r1bqkbnr/pp1ppppp/2n5/2p5/1P2P3/5N2/P1PP1PPP/RNBQKB1R b 1107
r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w 1108
r1bqk1nr/pp1p1pbp/2n3p1/1Bp1p3/3PP3/2P2N2/PP3PPP/RNBQ1RK1 b 1109
r1bqk2r/pp1pppbp/2n2np1/1Bp5/3PP3/2P2N2/PP3PPP/RNBQ1RK1 b 1110
r1bqk2r/pp1pppbp/2n2np1/1Bp5/Q3P3/2P2N2/PP1P1PPP/RNB2RK1 b 1111
r1bqk1nr/pp1p1pbp/2n3p1/1Bp1p3/1P2P3/5N2/P1PP1PPP/RNBQR1K1 b 1112
r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/8/PPP2PPP/RNBQKB1R w 1113
r1b1kbnr/ppqppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R w 1114
r1bqkbnr/pp1p1ppp/2n1p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w 1115
r1b1kbnr/pp1ppppp/1qn5/8/3NP3/8/PPP2PPP/RNBQKB1R w 1116
r1bqkbnr/pp3ppp/2np4/1N2p3/4P3/8/PPP2PPP/RNBQKB1R w 1117
r1bqkbnr/pp1p1ppp/2n5/4p3/3NP3/8/PPP2PPP/RNBQKB1R w 1118
r1bqkbnr/pp2pppp/2n5/3p4/3NP3/8/PPP2PPP/RNBQKB1R w 1119
r1bqkbnr/1p1p1ppp/p1n5/4p3/2PNP3/8/PP3PPP/RNBQKB1R w 1120
r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b 1121
r1bqkbnr/pp1ppppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w 1121
r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b 1121
r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w 1122
r1bqkb1r/pp1p1ppp/2N2n2/4p3/4P3/2N5/PPP2PPP/R1BQKB1R b 1123
r1bqkb1r/pp1p1ppp/2n2n2/4p3/4P3/2N2N2/PPP2PPP/R1BQKB1R b 1124
r1bqkb1r/pp1p1ppp/2n2n2/4p3/4P3/1NN5/PPP2PPP/R1BQKB1R b 1125
r1bqkb1r/pp1ppppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w 1121
r1bqkbnr/pp1ppp1p/2N3p1/8/4P3/8/PPP2PPP/RNBQKB1R b 1126
r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/2N5/PPP2PPP/R1BQKB1R b 1127
r1bqk2r/pp1pppbp/2n2np1/8/2BNP3/2N1B3/PPP2PPP/R2QK2R b 1128
r1bqk2r/pp2ppbp/2np1np1/8/2BNP3/2N1B3/PPP2PPP/R2QK2R w 1129
r1bqkbnr/pp1ppp1p/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R b 1130
r1bqkb1r/pp2pp1p/3p1np1/8/2PQP3/2N5/PP3PPP/R1B1KB1R w 1131
r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w 1130
r1bqk2r/pp2ppbp/2np2pn/8/2P1P3/8/PPN1BPPP/RNBQK2R w 1132
r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b 1130
r1bqk2r/pp1pppbp/2n3p1/8/2PNP1n1/2N1B3/PP3PPP/R2QKB1R w 1133
r1bqkb1r/pp1p1ppp/2n1p3/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R w 1134
rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b 1135
rnbqkbnr/1p1p1ppp/p3p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w 1136
rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1137
rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w 1138
rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w 1139
rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/1P3N2/P1PP1PPP/RNBQKB1R b 1140
rnb1kb1r/pp1p1ppp/1q2pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1141
rnbqkbnr/3p1ppp/p3p3/1p6/3NP3/2N3P1/PPP2P1P/R1BQKB1R b 1142
rnbqkbnr/pp1p1ppp/4p3/2p5/2P1P3/5N2/PP1P1PPP/RNBQKB1R b 1143
rnb1kbnr/pp1p1ppp/1q2p3/8/3NP3/8/PPP2PPP/RNBQKB1R w 1144
rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/5N2/PPP2PPP/RNBQKB1R w 1145
rnbqk1nr/pp1p1ppp/4p3/2b5/3NP3/8/PPP2PPP/RNBQKB1R w 1146
rnbqk2r/pp1p1ppp/4pn2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w 1147
rnbqk2r/pp1p1ppp/5n2/4p3/1b1NP3/2NB4/PPP2PPP/R1BQK2R w 1148
rnbqk2r/pp1p1ppp/4pn2/4P3/1b1N4/2N5/PPP2PPP/R1BQKB1R b 1149
rnbqkbnr/pp1p1ppp/4p3/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1150
rnbqkbnr/pp1p1ppp/4p3/2p5/1P2P3/5N2/P1PP1PPP/RNBQKB1R b 1151
rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w 1152
r1bqk2r/1p1p1ppp/p1n1pn2/8/1bPNP3/2NB4/PP3PPP/R1BQK2R w 1153
rnbqkbnr/1p1p1p1p/p3p1p1/8/2PNP3/8/PP3PPP/RNBQKB1R w 1154
rnbqkbnr/1p1p1ppp/p3p3/8/2PNP3/8/PP3PPP/RNBQKB1R b 1155
rnbqkb1r/1p3p1p/p2ppnp1/8/2PNP3/3B4/PP3PPP/RNBQ1RK1 w 1156
rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b 1157
rnbqk1nr/1p1p1ppp/p3p3/2b5/3NP3/3B4/PPP2PPP/RNBQK2R w 1158
rnbqkbnr/1p1p1p1p/p3p1p1/8/3NP3/3B4/PPP2PPP/RNBQK2R w 1159
rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b 1160
rn1qkbnr/1b1p1ppp/p3p3/1p6/3NP3/2N3P1/PPP2PBP/R1BQK2R b 1160
rnbqkbnr/3p1ppp/p3p3/1p6/3NP3/2N5/PPP2PPP/R1BQKB1R w 1161
rnb1kbnr/3p1ppp/pq2p3/1p6/4P3/2NB1N2/PPP2PPP/R1BQK2R b 1162
r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w 1163
r1bqkbnr/pp1p1ppp/2n1p3/1N6/4P3/8/PPP2PPP/RNBQKB1R b 1164
r1bqkb1r/pp1p1ppp/2n1pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1165
r1bqk2r/pp1p1ppp/2nNpn2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b 1166
r1bqk2r/pp1p1ppp/2n1pn2/1Nb5/4P3/2N5/PPP2PPP/R1BQKB1R w 1167
r1bqkb1r/pp1p1ppp/2N1pn2/8/4P3/2N5/PPP2PPP/R1BQKB1R b 1168
r1bqkb1r/pp3ppp/2nppn2/1N6/4P3/2N5/PPP2PPP/R1BQKB1R w 1169
r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b 1163
r1bqkbnr/1p1p1ppp/p1n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1163
r1b1kbnr/ppqp1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1170
r1b1kbnr/ppqp1ppp/2n1p3/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b 1171
r1b1kbnr/1pqp1ppp/p1n1p3/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b 1170
rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b 976
rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w 976
r1bqkb1r/pp2pppp/2np4/8/3Pn3/5N2/PP2BPPP/RNBQK2R w 1172
rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b 1173
rnbqkbnr/pp2pppp/3p4/2p5/4P3/3B1N2/PPPP1PPP/RNBQK2R b 1174
rnbqkbnr/p3pppp/3p4/1pp5/4P3/5NP1/PPPP1P1P/RNBQKB1R w 1175
rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w 1176
rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w 1177
rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w 1178
rnbqkbnr/pp2pppp/3p4/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1179
rnbqkbnr/pp2pppp/3p4/2p5/1P2P3/5N2/P1PP1PPP/RNBQKB1R b 1180
rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b 1181
r2qkbnr/pp1bpp1p/2np2p1/1Bp1P3/8/5N2/PPPPQPPP/RNB2RK1 b 1182
r3kb1r/pp1qpppp/2np1n2/2p5/3PP3/2P2N2/PP3PPP/RNBQ1RK1 b 1183
rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w 1184
rn2kbnr/pp1qpppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b 1185
rnbqkbnr/pp2pppp/3p4/8/3QP3/5N2/PPP2PPP/RNB1KB1R b 1186
r1b1kbnr/pp1qpppp/2np4/1B6/3QP3/5N2/PPP2PPP/RNB1K2R w 1187
rnbqkbnr/pp2pp1p/3p2p1/8/3NP3/8/PPP2PPP/RNBQKB1R w 1188
rnbqkb1r/pp2pppp/3p1n2/8/2BNP3/8/PPP2PPP/RNBQK2R b 1189
rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w 1190
rnbqkb1r/pp2pppp/3p1n2/8/3NP3/5P2/PPP3PP/RNBQKB1R b 1191
rnbqkb1r/pp3ppp/3p1n2/1B2p3/3NP3/5P2/PPP3PP/RNBQK2R b 1192
r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1193
r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R b 1194
rn1qkb1r/pp1bpppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1195
r1bqkb1r/pp2pppp/2np1n2/8/4P3/2N5/PPP1NPPP/R1BQKB1R b 1196
rnbqkb1r/pp3ppp/3p1n2/1B2p3/3NP3/2N5/PPP2PPP/R1BQK2R b 1197
r1b1kb1r/pp2pppp/1qnp1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w 1198
r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b 1199
r1bqkb1r/pp3ppp/2np1n2/4p3/3NP3/2N5/PPP1BPPP/R1BQK2R w 1200
r1bqkb1r/pp3ppp/2Np1n2/4p3/4P3/2N5/PPP1BPPP/R1BQK2R b 1201
r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b 1193
r1bqkb1r/pp2pp1p/3p1np1/8/3QP3/2N5/PPP1BPPP/R1B1K2R w 1202
r1bqkb1r/pp3ppp/2np1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQK2R b 1200
r1bqkb1r/pp2pppp/2np1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b 1203
r1bqkb1r/pp2pp1p/2np1np1/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w 1204
r2qkb1r/pp1bpppp/2np1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w 1205
r2qkb1r/pp1bpppp/2np1n2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b 1205
r1bqkb1r/pp3ppp/2nppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w 1203
r1bqkb1r/pp3ppp/2nppn2/6B1/3NP3/2NQ4/PPP2PPP/R3KB1R b 1203
r1bqkb1r/pp3ppp/2Nppn2/6B1/4P3/2N5/PPP2PPP/R2QKB1R b 1206
r1bqkb1r/pp3ppp/2nppn2/6B1/4P3/1NN5/PPP2PPP/R2QKB1R b 1207
r1bqkb1r/pp3ppp/2nppn2/1B4B1/3NP3/2N5/PPP2PPP/R2QK2R b 1208
r1bqk2r/pp2bppp/2nppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R w 1209
r1b1kb1r/pp3ppp/1qnppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R w 1210
r1bqkb1r/pp3ppp/2nppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b 1211
r1bqkb1r/1p3ppp/p1nppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R w 1212
rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1213
rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP1BPPP/R1BQK2R b 1214
rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R b 1215
rnbqkb1r/pp2pp1p/3p1np1/8/3NPP2/2N5/PPP3PP/R1BQKB1R b 1216
r1bqkb1r/pp1npp1p/3p1np1/8/3NPP2/2N5/PPP3PP/R1BQKB1R w 1217
rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b 1213
rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b 1214
r1bqk2r/pp2ppbp/2np1np1/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w 1214
r1bqk2r/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w 1218
rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b 1219
r1bqkb1r/pp2pp2/2np1np1/7p/3NP3/2N1BP2/PPP3PP/R2QKB1R w 1220
rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w 1221
rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1222
rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPPQ1PPP/R3KB1R b 1223
rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R b 1224
rnbqkb1r/pp3ppp/3ppn2/1B6/3NP3/2N5/PPP2PPP/R1BQK2R b 1225
rnbqkb1r/pp3ppp/3ppn2/8/3NP1P1/2N5/PPP2P1P/R1BQKB1R b 1226
rnbqkb1r/pp3ppp/3ppn2/8/3NPP2/2N5/PPP3PP/R1BQKB1R b 1227
rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b 1228
r1bqkb1r/pp3ppp/2nppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w 1229
r1bqkb1r/1p1n1ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w 1230
rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w 1228
rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w 1228
rnbqkb1r/pp3ppp/3ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b 1231
rnbqkb1r/5ppp/p2ppn2/1p6/3NP3/1BN5/PPP2PPP/R1BQK2R w 1232
r1bqkb1r/pp3ppp/2nppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w 1233
r1bqkb1r/pp3ppp/2nppn2/8/2BNP3/2N1B3/PPP2PPP/R2QK2R b 1234
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w 1235
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b 1236
rnbqkb1r/1p2pppp/p2p1n2/8/3NP1P1/2N5/PPP2P1P/R1BQKB1R b 1237
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b 1238
rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w 1239
rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b 1240
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKBR1 b 1241
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b 1242
rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N1B3/PPP2P1P/R2QKB1R b 1243
rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b 1244
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R b 1245
rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b 1246
rnbqkb1r/1p2pppp/p2p1n2/8/3NPP2/2N5/PPP3PP/R1BQKB1R b 1247
rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b 1235
rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w 1235
rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b 1235
r1bqkb1r/1p3ppp/p1nppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w 1248
rnbqkb1r/5ppp/p2ppn2/1p4B1/3NPP2/2N5/PPP3PP/R2QKB1R w 1249
rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w 1250
rnbqk2r/1p2bppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w 1235
rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w 1251
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w 1251
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/4B3/PPP2PPP/RN1QKBNR b 1252
rnbqkbnr/p1pp1ppp/4p3/1p6/3PP3/8/PPP2PPP/RNBQKBNR w 1253
rnbqkbnr/pppp1ppp/4p3/8/1P2P3/8/P1PP1PPP/RNBQKBNR b 1254
rnbqk1nr/pppp1ppp/4p3/4P3/1b6/8/P1PP1PPP/RNBQKBNR b 1255
rnbqkbnr/pppp1ppp/4p3/1B6/4P3/8/PPPP1PPP/RNBQK1NR b 1256
rnbqkbnr/ppp2ppp/4p3/4N3/3Pp3/8/PPP2PPP/RNBQKB1R b 1257
rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPPQPPP/RNB1KBNR b 1258
rnbqkbnr/ppp2ppp/4p3/3p4/2PPP3/8/PP3PPP/RNBQKBNR b 1259
rnbqkbnr/ppp2ppp/4p3/8/2PPp3/8/PP3PPP/RNBQKBNR w 1260
rnbqkbnr/pppp2pp/4p3/5p2/3PP3/8/PPP2PPP/RNBQKBNR w 1261
rnbqkbnr/pppp2pp/4p3/5P2/3P4/8/PPP2PPP/RNBQKBNR b 1262
rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/8/PPP2PPP/RNBQKBNR w 1263
rnbqkbnr/ppp2ppp/8/3p4/3PPp2/8/PPP1Q1PP/RNB1KBNR w 1264
rnbqkbnr/pppp1ppp/4p3/8/4P3/1P6/P1PP1PPP/RNBQKBNR b 1265
rnbqkbnr/ppp2ppp/4p3/3p4/4P3/1P6/PBPP1PPP/RN1QKBNR b 1266
rnbqkbnr/pppp1ppp/4p3/8/4P3/3P4/PPP2PPP/RNBQKBNR b 1267
rnbqkbnr/pppp2pp/4p3/5p2/4P3/3P4/PPP2PPP/RNBQKBNR w 1268
rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b 1269
rnbqkbnr/pppp2pp/4p3/5p2/4P3/5N2/PPPP1PPP/RNBQKB1R w 1270
rnbqkbnr/pppp1ppp/4p3/8/4PP2/8/PPPP2PP/RNBQKBNR b 1271
rnbqkbnr/ppp2ppp/4p3/8/4pP2/5N2/PPPP2PP/RNBQKB1R w 1272
rnbqkb1r/pppp1ppp/4pn2/8/3PP3/8/PPP2PPP/RNBQKBNR w 1273
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/7N/PPP2PPP/RNBQKB1R b 1274
rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b 1275
rnbqkbnr/ppp2ppp/8/3p4/4P3/1Q6/PP1P1PPP/RNB1KBNR b 1276
rnbqkbnr/ppp2ppp/4p3/3p4/4PP2/2N5/PPPP2PP/R1BQKBNR b 1277
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/5N2/PPP2PPP/RNBQKB1R b 1278
rnbqkbnr/pppp1ppp/4p3/8/4P3/2N5/PPPP1PPP/R1BQKBNR b 1279
r1bqkb1r/ppp2ppp/2n1pn2/3p4/4P3/3P1N2/PPPNBPPP/R1BQK2R b 1280
rnbqkbnr/pppp1ppp/4p3/8/4P3/6P1/PPPP1P1P/RNBQKBNR b 1281
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/3B4/PPP2PPP/RNBQK1NR b 1282
rnbqkbnr/1ppp1ppp/p3p3/8/3PP3/8/PPP2PPP/RNBQKBNR w 1283
rnbqkbnr/2pp1ppp/p3p3/1p6/2PPP3/8/PP3PPP/RNBQKBNR w 1284
rnbqkbnr/2pp1ppp/4p3/1p6/3PP3/8/PP3PPP/RNBQKBNR w 1285
rnbqkbnr/1ppp1ppp/p3p3/8/2PPP3/8/PP3PPP/RNBQKBNR b 1286
rn1qkb1r/1b1p1ppp/p3pn2/1pp5/3PP3/2PB1N2/PP3PPP/RNBQ1RK1 w 1287
rnbqkbnr/pppp1ppp/4p3/8/2P1P3/8/PP1P1PPP/RNBQKBNR b 1288
rnbqkbnr/pppp1ppp/4p3/4P3/8/8/PPPP1PPP/RNBQKBNR b 1289
rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 1290
rnbqkbnr/pp3ppp/4p3/2ppP3/1P6/5N2/P1PP1PPP/RNBQKB1R b 1291
rnbqkbnr/ppp2ppp/3pp3/8/3PP3/8/PPP2PPP/RNBQKBNR w 1292
rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b 1293
rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b 1293
rnbqkbnr/ppp2ppp/8/3p4/3P4/2N5/PPP2PPP/R1BQKBNR b 1293
r1bqkb1r/ppp2ppp/2n2n2/3p2B1/3P4/2N5/PPP2PPP/R2QKBNR w 1294
rnbqkbnr/ppp2ppp/8/3p4/2PP4/8/PP3PPP/RNBQKBNR b 1295
rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PPP2PPP/R2QKBNR b 1296
rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b 1297
rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w 1297
rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b 1297
r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w 1297
r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w 1298
rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w 1299
rnbqkbnr/pp3ppp/4p3/2ppP3/1P1P4/8/P1P2PPP/RNBQKBNR b 1300
r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P1B3/PP3PPP/RN1QKBNR b 1301
r1b1kb1r/pp3ppp/1qn1p2n/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R w 1302
r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R b 1303
r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQK2R b 1304
r1b1kbnr/pp3ppp/1qn1p3/3pP3/3p4/2PB1N2/PP3PPP/RNBQ1RK1 b 1305
rnbqkbnr/pp3ppp/4p3/2ppP3/3P2Q1/8/PPP2PPP/RNB1KBNR b 1306
rnbqkbnr/pp3ppp/4p3/3pP3/3p2Q1/5N2/PPP2PPP/RNB1KB1R b 1307
rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R b 1308
r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b 1309
rnbqkbnr/pp3ppp/4p3/3pP3/3p4/3B1N2/PPP2PPP/RNBQK2R b 1310
rnbqkbnr/pp3ppp/4p3/2PpP3/8/8/PPP2PPP/RNBQKBNR b 1311
rn2kbnr/pp1b1ppp/1q2p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w 1312
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b 1313
r1bqkbnr/ppp2ppp/2n1p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR w 1314
r1bqkbnr/ppp2ppp/2n5/4p3/3PN3/2P5/PP3PPP/R1BQKBNR w 1315
rnbqkbnr/ppp3pp/4p3/3p1p2/3PP3/8/PPPN1PPP/R1BQKBNR w 1316
rnbqkbnr/1pp2ppp/p3p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR w 1317
rnbqk1nr/ppp1bppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR w 1318
r1bqkb1r/ppp2ppp/2n1pn2/3p4/3PP3/5N2/PPPN1PPP/R1BQKB1R w 1319
rnbqkb1r/p2n1ppp/1p2p3/2ppP3/3P4/2PB4/PP1N1PPP/R1BQK1NR w 1320
rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/8/PPPN1PPP/R1BQKBNR w 1321
r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P4/2PB4/PP1N1PPP/R1BQK1NR w 1321
rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/8/PPPN2PP/R1BQKBNR b 1322
rnb1kbnr/pp3ppp/4p3/2pq4/3P4/8/PPPN1PPP/R1BQKBNR w 1323
rnbqkbnr/pp3ppp/4p3/8/2Bp4/5N2/PPPN1PPP/R1BQK2R w 1324
rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/8/PPPN1PPP/R1BQKBNR w 1325
rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/5N2/PPPN1PPP/R1BQKB1R b 1326
rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/8/PPPN1PPP/R1BQKBNR w 1327
rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2P5/PP1N1PPP/R1BQKBNR b 1328
rnbqkbnr/pp3ppp/8/2pp4/3P4/8/PPPN1PPP/R1BQKBNR w 1325
rnbqkbnr/pp3ppp/8/3p4/2pP4/5N2/PPPN1PPP/R1BQKB1R w 1329
r1bqkbnr/pp3ppp/2n5/2pp4/3P4/5N2/PPPN1PPP/R1BQKB1R w 1330
r1bqkbnr/ppp2ppp/2n1p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 1331
rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w 1332
rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b 1333
rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w 1334
r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w 1335
r1bqkb1r/ppp2ppp/4pn2/4N3/3P4/8/PPP2PPP/R1BQKB1R b 1336
rnbqkbnr/ppp2ppp/8/4p3/3PN3/8/PPP2PPP/R1BQKBNR w 1337
rn1qkbnr/ppp2ppp/2b1p3/8/3PN3/5N2/PPP2PPP/R1BQKB1R w 1338
r1bqkb1r/ppp2ppp/4pn2/8/3P4/2P2N2/PP3PPP/R1BQKB1R b 1339
rnb1kbnr/ppp2ppp/4p3/3q4/3PN3/8/PPP2PPP/R1BQKBNR w 1340
rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w 1341
rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PPP2PPP/R1BQKBNR b 1342
rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/8/PPP1NPPP/R1BQKBNR b 1343
rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b 1344
rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2NB4/PPP2PPP/R1BQK1NR b 1345
rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N1B3/PPP2PPP/R2QKBNR b 1346
rnbqkb1r/1ppn1ppp/p3p3/3pP3/3P4/2N2N2/PPP2PPP/R1BQKB1R w 1347
rnbqkb1r/1ppn1ppp/p3p3/3pP3/3P4/P1N2N2/1PP2PPP/R1BQKB1R b 1347
rnbqkb1r/1ppn1ppp/p3p3/3pP3/3P4/5N2/PPP1NPPP/R1BQKB1R b 1347
r1bqkb1r/pp1n1ppp/2n1p3/2PpP3/5P2/2N5/PPP3PP/R1BQKBNR w 1347
rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N2N2/PPP3PP/R1BQKB1R b 1347
r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b 1348
rnbqk2r/pp1n1ppp/4p3/2bpP3/5PQ1/2N5/PPP3PP/R1B1KBNR b 1349
rnbqkb1r/pppn1ppp/4p3/3pP3/3P2Q1/2N5/PPP2PPP/R1B1KBNR b 1350
rnbqkb1r/ppp2ppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR b 1351
rnbqk2r/ppp2ppp/4pn2/3p2B1/1b1PP3/2N5/PPP2PPP/R2QKBNR w 1352
rnbqk2r/ppp2ppp/4pn2/3pP1B1/1b1P4/2N5/PPP2PPP/R2QKBNR b 1353
rnbqk2r/ppp2pp1/4pn1p/3pP3/1b1P3B/2N5/PPP2PPP/R2QKBNR b 1354
rnb1k2r/ppp2p1p/4pp2/q7/1b1P4/2N5/PPPQ1PPP/R3KBNR w 1355
rnbqk2r/ppp2pp1/4pP1p/3p2B1/1b1P4/2N5/PPP2PPP/R2QKBNR b 1356
rnbqk2r/ppp2pp1/4pn1p/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b 1357
rnbqk2r/ppp2ppp/4pn2/3P2B1/1b1P4/2N5/PPP2PPP/R2QKBNR b 1358
rnbqk2r/ppp2pp1/4pn1p/3pP3/1b1P4/2N1B3/PPP2PPP/R2QKBNR b 1359
rnbqk2r/ppp2pp1/4pn1p/3pP3/3P4/2b5/PPPB1PPP/R2QKBNR w 1360
rnbqk2r/pppn1pp1/4p2p/3pP3/1b1P4/2N5/PPPB1PPP/R2QKBNR w 1361
rnbqk2r/pppnbppp/4p3/3pP1B1/3P3P/2N5/PPP2PP1/R2QKBNR b 1362
rnb1k2r/pppn1ppp/4p3/3pP1q1/3P4/2N5/PPP2PP1/R2QKBNR w 1363
rnbqk2r/pp1nbppp/4p3/2ppP1B1/3P3P/2N5/PPP2PP1/R2QKBNR w 1364
rnbqk2r/1ppnbppp/p3p3/3pP1B1/3P3P/2N5/PPP2PP1/R2QKBNR w 1365
rnbq1rk1/pppnbppp/4p3/3pP1B1/3P3P/2N5/PPP2PP1/R2QKBNR w 1366
rnbqk2r/pppnb1pp/4pp2/3pP1B1/3P3P/2N5/PPP2PP1/R2QKBNR w 1367
rnbqk2r/ppp1bppp/4pn2/6B1/3PN3/8/PPP2PPP/R2QKBNR w 1341
rnbqkb1r/ppp2ppp/4pn2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR w 1368
rnbq1rk1/ppp2ppp/4pb2/8/3PN3/5N2/PPP2PPP/R2QKB1R w 1369
rnbqk2r/ppp1bp1p/4pp2/8/3PN3/8/PPP2PPP/R2QKBNR w 1370
rnbqk1nr/p1p1bppp/1p2p3/3pP3/3P4/2N1B3/PPP2PPP/R2QKBNR w 1371
rnbqk2r/ppp1bppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR w 1372
rnbqk2r/ppp1bppp/4pB2/3p4/3PP3/2N5/PPP2PPP/R2QKBNR b 1373
rnbqk2r/ppp1bppp/4p3/3pP3/3P2Q1/2N5/PPP2PPP/R3KBNR b 1373
rnbqk2r/ppp1bppp/4p3/3pP1B1/3Pn3/2N5/PPP2PPP/R2QKBNR w 1374
rnbqk1nr/ppp1bppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR w 1375
rnbqkb1r/1ppn1ppp/p3p3/3pP1B1/3P4/2N2N2/PPP2PPP/R2QKB1R b 1341
rnb1k2r/pppnqppp/4p3/3pP3/3P4/2N5/PPP2PPP/R2QKBNR w 1341
rnb1k2r/pppnqppp/4p3/1N1pP3/3P4/8/PPP2PPP/R2QKBNR b 1376
rnb1k2r/pppnqppp/4p3/3pP3/3P2Q1/2N5/PPP2PPP/R3KBNR b 1377
rnb1k2r/pppnqppp/4p3/3pP3/3P4/2N5/PPPQ1PPP/R3KBNR b 1378
rnb1k2r/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR b 1344
rnb1k2r/pppnqppp/4p3/3pP3/3P4/2NB4/PPP2PPP/R2QK1NR b 1379
rnbqk2r/ppp2ppp/4pn2/3p2B1/1b1PP3/2N5/PPP1NPPP/R2QKB1R b 1380
rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w 1381
rnbqk1nr/ppp2ppp/4p3/8/3Pp3/P1b5/1PP1NPPP/R1BQKB1R w 1382
r1bqk1nr/ppp2ppp/2n1p3/8/3Pp3/P1N5/1PP2PPP/R1BQKB1R w 1383
rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP1NPPP/R1BQKB1R b 1384
rnbqk1nr/ppp2ppp/4p3/3P4/1b1P4/2N5/PPP2PPP/R1BQKBNR b 1385
rnbqk2r/ppp1nppp/8/3p3Q/1b1P4/2NB4/PPP2PPP/R1B1K1NR b 1386
rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPPB1PPP/R2QKBNR b 1387
rnb1k1nr/ppp2ppp/4p3/8/1b1qp1Q1/2N5/PPPB1PPP/R3KBNR w 1388
rnbqk1r1/ppp2p1p/4pn1Q/8/1b1Pp3/2N5/PPPB1PPP/R3KBNR b 1389
rnbqk2r/ppp1nppp/4p3/3p4/1b1PP3/8/PPPB1PPP/RN1QKBNR b 1390
rnb1k1nr/pp3ppp/4p3/2pq4/1b1P4/2NB4/PPPB1PPP/R2QK1NR b 1391
rnbqk1nr/ppp2ppp/4p3/8/3Pp3/P1P2P2/2P3PP/R1BQKBNR b 1392
rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b 1393
rnb1k1nr/pppq1ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w 1394
rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w 1393
rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b 1393
rnbqk1nr/pp3ppp/4p3/3pP3/1P6/2p2N2/1PP2PPP/R1BQKB1R b 1393
rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P2Q1/2N5/PPP2PPP/R1B1KBNR b 1395
rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPPB1PPP/R2QKBNR b 1396
rnbqk2r/pp2nppp/4p3/2ppP3/1b1P1P2/2N5/PPPB2PP/R2QKBNR b 1397
rnbqk1nr/pp3ppp/4p3/3pP3/1P6/2p5/1PP2PPP/R1BQKBNR w 1398
rnbqk1nr/pp3ppp/4p3/b1ppP3/3P4/P1N5/1PP2PPP/R1BQKBNR w 1399
rnbqk1nr/pp3ppp/4p3/b2pP3/1P1p4/P1N5/2P2PPP/R1BQKBNR w 1400
rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b 1393
rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w 1393
rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1PB4/2P2PPP/R1BQK1NR b 1401
rnb1k2r/ppq1nppp/4p3/2ppP3/3P4/P1PB4/2P2PPP/R1BQK1NR w 1401
rnbqk2r/pp2nppp/4p3/2ppP3/3P3P/P1P5/2P2PP1/R1BQKBNR b 1402
rnb1k2r/ppq1nppp/4p3/2ppP3/3P3P/P1P5/2P2PP1/R1BQKBNR w 1402
rnb1k1nr/ppq2ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w 1403
rnbq1k1r/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR w 1404
rnb1k2r/ppq1nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR w 1405
rnb1k1nr/pp3ppp/4p3/q1ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w 1406
rnbq1rk1/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR w 1407
rnbqk2r/pp2nppp/4p3/2ppP3/P2P4/2P5/2P2PPP/R1BQKBNR b 1408
rnb1k2r/ppq1nppp/4p3/2ppP3/P2P4/2P5/2P2PPP/R1BQKBNR w 1408
rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P2N2/2P2PPP/R1BQKB1R b 1409
r1bqk2r/pp2nppp/2n1p3/2ppP3/3P4/P1P2N2/2P2PPP/R1BQKB1R w 1409
rnb1k2r/ppq1nppp/4p3/2ppP3/3P4/P1P2N2/2P2PPP/R1BQKB1R w 1409
rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5P2/PPPP2PP/RNBQK1NR b 1410
rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPPKPPP/RNBQ1BNR b 1411
rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b 1412
rnbqkbnr/pppp1ppp/8/4p3/2P1P3/8/PP1P1PPP/RNBQKBNR b 1413
rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w 663
rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPPNPPP/RNBQKB1R b 1414
rnbqkbnr/ppp2ppp/8/3pp3/2P1P3/8/PP1P1PPP/RNBQKBNR w 1415
rnbqkbnr/ppp2ppp/8/3pp3/3PP3/8/PPP2PPP/RNBQKBNR w 1416
rnbqkbnr/pppp2pp/8/4pp2/4P3/3P4/PPP2PPP/RNBQKBNR w 1417
rnbqk2r/pppp1ppp/5n2/2b1p3/4PP2/3P4/PPP3PP/RNBQKBNR w 1418
rnbqkbnr/pppp1ppp/8/4p3/4P3/5P2/PPPP2PP/RNBQKBNR b 1419
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2P2/PPPP2PP/R1BQKBNR b 1419
rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b 1420
rnbqkbnr/pppp1ppp/8/4p3/4P3/2P5/PP1P1PPP/RNBQKBNR b 1421
rnbqkbnr/pppp2pp/8/4pp2/4P3/2P5/PP1P1PPP/RNBQKBNR w 1422
rnbqk1nr/ppp2ppp/3b4/3pp2Q/4P3/2P5/PP1P1PPP/RNB1KBNR w 1423
rnbqkbnr/pppp1ppp/8/4p3/4P3/P7/1PPP1PPP/RNBQKBNR b 1424
rnbqkbnr/pppp1ppp/8/4p3/4P3/5Q2/PPPP1PPP/RNB1KBNR b 1425
rn1qkbnr/pppb1ppp/3p4/4P3/4P3/8/PPP2PPP/RNBQKBNR w 1426
rnbqkbnr/pppp1ppp/8/4p3/4P3/3B4/PPPP1PPP/RNBQK1NR b 1427
rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b 1428
rnbqkb1r/pppp1ppp/5n2/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w 1429
r1bqkb1r/ppp4p/2n2ppn/3pp3/2B1P3/3P1Q2/PPP1NPPP/RNB1K2R w 1430
r1bqkbnr/pp3ppp/2n5/4p3/8/3P4/PPP2PPP/RNBQKBNR w 1431
rnbqkbnr/pppp1ppp/8/4p3/4P3/1P6/P1PP1PPP/RNBQKBNR b 1432
rnbqkb1r/pppp1ppp/5n2/4pQ2/4P3/8/PPPP1PPP/RNB1KBNR b 1433
r1bqk2r/pppp1ppp/5n2/2b5/3nP3/5N2/PP2QPPP/RNB1KB1R w 1434
rnbqkbnr/pppp1ppp/8/1B2p3/4P3/8/PPPP1PPP/RNBQK1NR b 1435
rnbqk1nr/pppp1ppp/8/1Bb1p3/1P2P3/8/P1PP1PPP/RNBQK1NR b 1436
rnbqkb1r/pppp1ppp/5n2/1B2p3/3PP3/8/PPP2PPP/RNBQK1NR b 1437
rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b 1412
rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w 1438
rnbqkbnr/pppp1ppp/8/8/3pPP2/8/PPP3PP/RNBQKBNR b 1439
r1bqk1nr/pppp1ppp/2n5/2b5/3pPP2/2P2N2/PP4PP/RNBQKB1R b 1440
rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b 1441
rnbqkbnr/pp1p1ppp/8/2p5/3pP3/5N2/PPP2PPP/RNBQKB1R w 1441
rnbqkbnr/pp1p1ppp/8/2p5/2BpP3/5N2/PPP2PPP/RNBQK2R b 1441
rnbqk1nr/pppp1ppp/8/2b5/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1442
rnbqk1nr/pppp1ppp/8/2b5/2B1P3/2p2N2/PP3PPP/RNBQK2R b 1443
rnbqkbnr/pppp1ppp/8/8/3pP3/3B4/PPP2PPP/RNBQK1NR b 1444
rnbqkbnr/pppp1ppp/8/8/2BpP3/8/PPP2PPP/RNBQK1NR b 1445
rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b 1446
rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w 1447
rnb1kbnr/ppppqppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR w 1448
rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w 1449
rnbqk1nr/pppp1ppp/8/8/1bB1P3/8/PB3PPP/RN1QK1NR w 1450
rnbqkbnr/ppp2ppp/8/3p4/2B1P3/8/PB3PPP/RN1QK1NR w 1451
rnbqkb1r/ppppnppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR w 1452
rnbqkbnr/ppp2ppp/8/3p4/3pP3/2P5/PP3PPP/RNBQKBNR w 1453
r1bqkb1r/pppp1ppp/2n2n2/8/4P3/4Q3/PPP2PPP/RNB1KBNR w 1454
r1bqk1nr/ppppbppp/2n5/8/4P3/2P1Q3/PP3PPP/RNB1KBNR w 1455
r1bqkbnr/pppp1ppp/2n5/8/2Q1P3/8/PPP2PPP/RNB1KBNR b 1456
r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w 1457
r1bqkbnr/pppp1ppp/2n5/8/4P3/4Q3/PPP2PPP/RNB1KBNR b 1458
r1bqkbnr/pppp2pp/2n5/5p2/4P3/4Q3/PPP2PPP/RNB1KBNR w 1459
rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b 1460
rnbqkbnr/p2p1ppp/2p5/1B2p3/4P3/8/PPPP1PPP/RNBQK1NR w 1461
rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR w 1462
rnbqkbnr/pppp2pp/8/4pp2/2B1P3/8/PPPP1PPP/RNBQK1NR w 1463
rnbqkbnr/pppp2pp/8/4pp2/2B1P3/3P4/PPP2PPP/RNBQK1NR b 1464
rnbqkbnr/ppp2ppp/8/3pp3/2B1P3/8/PPPP1PPP/RNBQK1NR w 1465
rnbqk1nr/ppp2ppp/8/2bpp3/2B1P3/2P5/PP1P1PPP/RNBQK1NR w 1466
rnbqk2r/ppp2ppp/5n2/2bBp3/4P3/2P5/PP1P1PPP/RNBQK1NR w 1466
rnbqk2r/ppp2ppp/5n2/2bBp3/3PP3/2P5/PP3PPP/RNBQK1NR b 1467
rnbqk1nr/pppp1ppp/8/2b1p3/2BPP3/8/PPP2PPP/RNBQK1NR b 1468
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1PP2/2P5/PP1PQ1PP/RNB1K1NR b 1469
rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/8/PPPPQPPP/RNB1K1NR b 1470
rnbqk2r/pppp1ppp/5n2/2b1p3/2B1PP2/8/PPPPQ1PP/RNB1K1NR b 1471
rnbqk1nr/pppp1ppp/8/2b1p3/1PB1P3/8/P1PP1PPP/RNBQK1NR b 1472
rnbqk1nr/pppp1ppp/8/4p3/1bB1P3/2P5/P2P1PPP/RNBQK1NR b 1473
rnbqk1nr/pppp1ppp/8/4p3/1bB1PP2/8/P1PP2PP/RNBQK1NR b 1474
rnbqkbnr/pp1p1ppp/2p5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w 1475
rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/2P5/PP1P1PPP/RNBQK1NR b 1476
rnbq1rk1/ppp2ppp/5P2/2b4Q/2pp4/2P5/PP3PPP/RNB1K1NR w 1477
rnbqk1nr/pppp1ppp/8/2b1p3/2B1PP2/8/PPPP2PP/RNBQK1NR b 1478
rnbqkbnr/p1pp2pp/8/1B2pp2/4P3/8/PPPP1PPP/RNBQK1NR w 1479
rnb1k1nr/pppp1ppp/8/2b1p1q1/2B1P3/2P5/PP1P1PPP/RNBQK1NR w 1480
rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w 1481
rnbqkb1r/pppp1ppp/5n2/4p3/2B1PP2/8/PPPP2PP/RNBQK1NR b 1482
rnbq1rk1/ppppbppp/5n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w 1483
r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PB1P3/5P2/P1PPN1PP/RNBQK2R b 1484
rnbqkb1r/pppp1ppp/8/4p3/2B1n3/2N5/PPPP1PPP/RNBQK2R b 1485
rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w 1486
rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b 1487
rnb1k2r/ppp1qppp/5n2/3P4/1bBp4/2P2N2/PP3PPP/RNBQK2R w 1488
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b 1489
rnbqkb1r/pppp1ppp/5n2/8/2BpP3/2P5/PP3PPP/RNBQK1NR b 1490
r1bqkbnr/pppp1ppp/2n5/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b 1491
r1bqk1nr/ppppbppp/2n5/8/4Pp2/2N2N2/PPPP2PP/R1BQKB1R w 1492
r1bqkbnr/pppp1p1p/2n5/6N1/4PppP/2N5/PPPP2P1/R1BQKB1R b 1493
r1bqkbnr/ppp2p1p/2np4/6N1/4PppP/2N5/PPPP2P1/R1BQKB1R w 1494
r1bqkbnr/pppp1p1p/2n5/8/2B1Pp2/2N2p2/PPPP2PP/R1BQ1RK1 w 1495
r1bqkbnr/pppp1ppp/2n5/8/4Pp2/2N2N2/PPPP2PP/R1BQKB1R b 1496
r1bqkbnr/pppp1p1p/2n5/6p1/3PPp2/2N2N2/PPP3PP/R1BQKB1R b 1497
r1bqk1nr/ppp2ppp/2np4/2b1P3/4P3/2N5/PPPP2PP/R1BQKBNR w 1498
r1bqkbnr/pppp1ppp/2n5/8/3PPp2/2N5/PPP3PP/R1BQKBNR b 1499
r1b1kbnr/p1pp1ppp/1pn5/8/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR w 1500
r1b1kbnr/pppp1ppp/2n5/8/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR b 1501
r1b1kbnr/ppp2ppp/2np4/8/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR w 1502
r1b1kbnr/pppp1p1p/2n5/6p1/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR w 1503
r1b1kbnr/ppp2ppp/2n5/3p4/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR w 1504
rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b 1505
rnbqk1nr/pppp1ppp/8/2b1p3/4P3/2N5/PPPP1PPP/R1BQKBNR w 1506
r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/2N5/PPP2PPP/R1BQKBNR b 1507
rnbqk1nr/pppp1ppp/8/2b1p3/4P1Q1/2N5/PPPP1PPP/R1B1KBNR b 1508
rnbqk1nr/pppp1ppp/8/2b1p3/N3P3/8/PPPP1PPP/R1BQKBNR b 1509
r1bqkbnr/pppp1p1p/2n5/8/2B1Ppp1/2N2N2/PPPP2PP/R1BQ1RK1 b 1510
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w 1511
rnbqkbnr/ppp2ppp/3p4/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b 1512
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N3P1/PPPP1P1P/R1BQKBNR b 1513
r1bqk2r/ppp2ppp/2n2n2/2bpp3/4P3/2N3P1/PPPPNPBP/R1BQK2R w 1513
r1bqk1nr/pppp1pp1/2n5/2b1p3/4P2p/2N2NP1/PPPP1PBP/R1BQK2R w 1514
r1bqkbnr/pppp2pp/2n5/4pp2/3PP3/2N5/PPP2PPP/R1BQKBNR w 1515
r1b1k1nr/pppp1ppp/2n2q2/2bNp3/2B1P1Q1/8/PPPP1PPP/R1B1K1NR b 1516
rnbqk2r/pppp1ppp/5n2/4p3/1b2P1Q1/2N5/PPPP1PPP/R1B1KBNR w 1517
rnbqkb1r/p1pp1ppp/5n2/1p2p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w 1518
rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b 1519
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w 1520
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/P1N5/1PPP1PPP/R1BQKBNR b 1521
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N3P1/PPPP1P1P/R1BQKBNR b 1522
rnbqkb1r/pp3ppp/2p2n2/3Pp3/8/2N3P1/PPPP1P1P/R1BQKBNR w 1523
r1bqk2r/ppp2ppp/2n2n2/2bPp3/8/2N3P1/PPPPNPBP/R1BQK2R b 1524
rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b 1525
rnbqk2r/p1pp1ppp/5n2/1pb1p3/2B1P3/2N5/PPPPNPPP/R1BQK2R w 1526
rnbqk2r/pppp1ppp/5n2/4p3/1bB1P3/2N5/PPPP1PPP/R1BQK1NR w 1527
rnbqkb1r/pppp1ppp/8/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R b 1528
rnbqkb1r/ppp2ppp/8/3pp3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w 1529
r1bqkb1r/pppp1ppp/2nn4/4p2Q/3P4/1BN5/PPP2PPP/R1B1K1NR b 1530
rnbqkb1r/pppp1ppp/8/4p3/2B1n3/2N5/PPPP1PPP/R1BQK1NR w 1531
r1bqk2r/ppppbppp/2nn4/4N2Q/8/1BN5/PPPP1PPP/R1B1K2R b 1532
rnbqk2r/ppppbppp/3n4/4p2Q/8/1BN5/PPPP1PPP/R1B1K1NR w 1533
r1bqk2r/pppp1ppp/2n2n2/4p3/1bB1P3/2NP4/PPP1NPPP/R1BQK2R b 1534
r1bqkb1r/pppp1ppp/2n5/4p3/2B1nP2/2N2N2/PPPP2PP/R1BQK2R b 1535
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w 1536
rnbqkb1r/ppp3pp/8/3pPp2/3Pn3/2N2Q2/PPP3PP/R1B1KBNR b 1537
rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b 1538
rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w 1539
rnbqk2r/ppp1bppp/8/3pP3/4n3/2N2N2/PPPP2PP/R1BQKB1R w 1540
rn1qkb1r/ppp2ppp/8/3pP3/4n1b1/2N2N2/PPPPQ1PP/R1B1KB1R b 1541
rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w 1542
rnbqkb1r/ppp2ppp/8/3pP3/4n3/2NP4/PPP3PP/R1BQKBNR b 1543
rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b 1544
rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2NP4/PPP3PP/R1BQKBNR b 1545
rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b 1546
rnbqk1nr/pppp1ppp/8/2b1p3/4PP2/8/PPPP2PP/RNBQKBNR w 1547
rnbqk1nr/ppp2ppp/3p4/2b1p3/4PP2/2P2N2/PP1P2PP/RNBQKB1R b 1547
rn1qk1nr/ppp2ppp/8/2b1p3/Q3P1b1/2P2N2/PP1P2PP/RNB1KB1R b 1548
rnbqk1nr/ppp2ppp/3p4/2b1p3/1P2PP2/5N2/P1PP2PP/RNBQKB1R b 1549
rnbqk1nr/ppp3pp/3p4/2b1pp2/4PP2/2P2N2/PP1P2PP/RNBQKB1R w 1550
rnbqk1nr/pppp1ppp/8/2b1p2Q/4PP2/8/PPPP2PP/RNB1KBNR b 1551
r1bqk1nr/pppn1ppp/3p4/2b1p3/4PP2/2N2N2/PPPP2PP/R1BQKB1R w 1552
rnbqk1nr/ppp3pp/8/2b2p2/2BpP3/2P2N2/PP4PP/RNBQK2R b 1553
rnbqk1nr/ppp2ppp/3p4/2b1P3/4P3/5N2/PPPP2PP/RNBQKB1R b 1554
r1bqkbnr/pppp1p2/2n4p/4p1P1/4P3/5N2/PPPP2PP/RNBQKB1R w 1555
rnb1kbnr/ppppqppp/8/4p3/4PP2/6P1/PPPP3P/RNBQKBNR w 1556
rnb1kbnr/pppp1ppp/8/4p3/4PP1q/8/PPPP2PP/RNBQKBNR w 1557
rnb1kbnr/pppp1ppp/8/4p3/4PP1q/6P1/PPPP3P/RNBQKBNR b 1557
rnbqkbnr/pp1p1ppp/8/2p1p3/4PP2/8/PPPP2PP/RNBQKBNR w 1558
r1bqkbnr/pppp2pp/2n5/4pp2/4PP2/5N2/PPPP2PP/RNBQKB1R w 1559
rnb1kbnr/pppp1ppp/5q2/4p3/4PP2/8/PPPP2PP/RNBQKBNR w 1560
rnb1k1nr/pppp1ppp/8/4p3/1bB1Pq2/2N2N2/PPPP2PP/R1BQK2R b 1561
rnb1kbnr/pppp1ppp/8/4p3/3PPq2/2N5/PPP3PP/R1BQKBNR b 1562
rnbqkbnr/pppp2pp/8/4pp2/4PP2/8/PPPP2PP/RNBQKBNR w 1563
rnb1kbnr/pppp2pp/8/4pP2/5P1q/8/PPPP2PP/RNBQKBNR w 1564
rnb1kbnr/ppppq2p/6P1/7Q/5p2/8/PPPP2PP/RNBK1BNR b 1565
rnbqk1nr/pppp2pp/8/2b1pP2/5P2/8/PPPP2PP/RNBQKBNR w 1566
rnbq1bnr/ppppk1pp/8/5P1Q/5p2/8/PPPP2PP/RNB1KBNR w 1567
rnbqk1nr/ppp3pp/3b4/3p1P2/3P1p2/3B1N2/PPP3PP/RNBQK2R b 1568
rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/8/PPPP2PP/RNBQKBNR w 1569
r1bqkbnr/pppp1ppp/2n5/4p3/4PP2/8/PPPP2PP/RNBQKBNR w 1570
rnbqk1nr/pppp1p1p/8/2b1p1p1/4PP2/5N2/PPPP2PP/RNBQKB1R w 1571
r1bqkbnr/pppp2pp/2n2p2/4P3/4P3/8/PPPP2PP/RNBQKBNR w 1572
rnbqkbnr/pppp1p1p/8/4p1p1/4PP2/8/PPPP2PP/RNBQKBNR w 1573
r1bqkbnr/pppp1p1p/2n5/4p1p1/4PP2/5N2/PPPP2PP/RNBQKB1R w 1574
rnbqkbnr/ppp2ppp/8/3pp3/4PP2/8/PPPP2PP/RNBQKBNR w 1575
rnbqkbnr/ppp2ppp/8/3Pp3/5P2/8/PPPP2PP/RNBQKBNR b 1576
rnbqkbnr/ppp2ppp/8/1B1P4/4pP2/8/PPPP2PP/RNBQK1NR b 1577
rnbqkbnr/ppp2ppp/8/3pp3/4PP2/5N2/PPPP2PP/RNBQKB1R b 1578
rnbqkbnr/ppp2ppp/8/3P4/4pP2/3P4/PPP3PP/RNBQKBNR b 1579
rnbqk2r/ppp2ppp/5n2/3P4/1b3P2/2NPp3/PPPB2PP/R2QKBNR w 1580
rnbqkbnr/ppp2ppp/8/3pp3/3PPP2/8/PPP3PP/RNBQKBNR b 1581
rnbqk1nr/ppp2ppp/8/2bPp3/5P2/8/PPPP2PP/RNBQKBNR w 1582
rnbqkbnr/ppp2ppp/8/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR b 1583
rnbqkbnr/ppp2ppp/8/3P4/5p2/8/PPPP2PP/RNBQKBNR w 1584
rnbqkbnr/pp3ppp/2p5/3Pp3/5P2/8/PPPP2PP/RNBQKBNR w 1585
rnbqk1nr/pp3ppp/2P5/2b1p3/5P2/8/PPPP2PP/RNBQKBNR w 1586
rnbqkb1r/ppp2ppp/5n2/3P4/4pP2/2N5/PPPPQ1PP/R1B1KBNR b 1587
rnbqkbnr/ppp2ppp/8/3P4/4pP2/8/PPPP2PP/RNBQKBNR w 1588
rnbqkbnr/ppp2ppp/8/4p3/4NP2/8/PPPP2PP/R1BQKBNR b 1589
rnbqkb1r/ppp2ppp/8/3P4/4nP2/8/PPP1Q1PP/RNB1KBNR b 1579
rnbqkb1r/ppp2ppp/5n2/3P4/4PP2/8/PPP3PP/RNBQKBNR b 1590
rnbqkb1r/ppp2ppp/5n2/3P4/4pP2/3P4/PPPN2PP/R1BQKBNR b 1591
rn1qk2r/ppp2ppp/8/2bP1b2/4nP2/5N2/PPP1Q1PP/RNB1KB1R w 1592
rnbqkb1r/ppp2ppp/5n2/3P4/4pP2/3P4/PPP1Q1PP/RNB1KBNR b 1593
rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR w 1594
rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPPQ1PP/RNB1KBNR b 1595
rnbqkbnr/pppp1ppp/8/8/2B1Pp2/8/PPPP2PP/RNBQK1NR b 1596
rnbqkbnr/pppp1p1p/8/6p1/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1597
rnbqkbnr/pp3ppp/2p5/3B4/4Pp2/8/PPPP2PP/RNBQK1NR w 1598
rnbqkb1r/ppp2ppp/5n2/3B4/4Pp2/8/PPPP2PP/RNBQK1NR w 1599
rnbqkbnr/ppp2ppp/8/3p4/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1600
r1b1kbnr/pppp1ppp/2n5/8/2B1Pp1q/8/PPPP2PP/RNBQ1KNR w 1601
rnbqkb1r/pp1p1ppp/2p2n2/8/2B1Pp2/2N5/PPPP2PP/R1BQK1NR w 1602
rnbqkb1r/pppp1ppp/5n2/8/2B1Pp2/2N5/PPPP2PP/R1BQK1NR b 1603
rnb1k1nr/ppp2ppp/3b4/3B4/4Pp1q/8/PPPP2PP/RNBQ1KNR w 1604
rnb1kbnr/p1pp1ppp/8/1p6/2B1Pp1q/8/PPPP2PP/RNBQ1KNR w 1605
rnb1kbnr/ppp2p1p/8/3B2p1/4Pp1q/6P1/PPPP3P/RNBQ1KNR b 1606
rnb1k2r/ppppnpbp/8/6p1/2BPPp1q/2N5/PPP3PP/R1BQ1KNR w 1607
rnb1kbnr/pppp1p1p/8/6p1/2B1Pp1q/5Q2/PPPP2PP/RNB2KNR b 1608
rnbqkb1r/pppp1ppp/5n2/8/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1609
rnb1kbnr/ppp2ppp/3p4/8/2B1Pp1q/8/PPPP2PP/RNBQ1KNR w 1610
rnb1kb1r/pppp1ppp/5n2/8/2B1Pp1q/8/PPPP2PP/RNBQ1KNR w 1611
rnb1k1nr/pppp1pbp/8/6p1/2B1P2q/2N2Qp1/PPPP3P/R1B2KNR b 1612
rnbqkbnr/pppp2pp/8/5p2/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1613
rnb1k1nr/pppp1ppp/8/2b5/2B1Pp1q/8/PPPP2PP/RNBQ1KNR w 1614
rnb1k1nr/ppp2pbp/3p4/4P1p1/2BP1p1q/2N5/PPP3PP/R1BQ1KNR b 1615
rnbqkbnr/p1pp1ppp/8/1p6/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1616
rnbqkbnr/pp1p1ppp/2p5/8/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1617
rnb1kbnr/pppp1p1p/8/6p1/2B1Pp1q/8/PPPP2PP/RNBQ1KNR w 1618
r1bqkbnr/pppp1ppp/2n5/8/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1619
rnb1k2r/ppppnpbp/8/6p1/2BPPp1q/2N3P1/PPP4P/R1BQ1KNR b 1620
rnb1k1nr/pppp1pbp/8/6p1/2B1Pp1q/2N3P1/PPPP3P/R1BQ1KNR b 1620
rnbqk2r/pppp1ppp/5n2/4P3/1bB2p2/2N5/PPPP2PP/R1BQK1NR b 1621
rnbqkb1r/ppppnppp/8/8/2B1Pp2/8/PPPP2PP/RNBQK1NR w 1622
rnbqkbnr/pppp1ppp/8/8/4Pp2/5Q2/PPPP2PP/RNB1KBNR b 1623
rnbqkbnr/pppp1ppp/8/7Q/4Pp2/8/PPPP2PP/RNB1KBNR b 1624
rnbqkbnr/pppp1ppp/8/8/4PpQ1/8/PPPP2PP/RNB1KBNR b 1625
rnbqkbnr/pppp1ppp/8/8/4Pp2/7N/PPPP2PP/RNBQKB1R b 1626
rnbqkbnr/pppp1ppp/8/8/4Pp2/6P1/PPPP3P/RNBQKBNR b 1627
rnbk1bnr/pppp2pp/8/8/2B1pp1q/2N5/PPPPQ1PP/R1BK2NR w 1628
rnbqkbnr/pppp1ppp/8/8/4Pp2/1P6/P1PP2PP/RNBQKBNR b 1629
rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPPN1PP/RNBQKB1R b 1630
rnbqkbnr/pppp1ppp/8/1B6/4Pp2/8/PPPP2PP/RNBQK1NR b 1631
rnbqkbnr/pppp1ppp/8/8/4Pp2/3B4/PPPP2PP/RNBQK1NR b 1632
rnbqkbnr/pppp1ppp/8/8/4Pp1P/8/PPPP2P1/RNBQKBNR b 1633
rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPPB1PP/RNBQK1NR b 1634
rnbqkbnr/ppp3pp/3p4/5P2/5p2/8/PPPPB1PP/RNBQK1NR w 1635
rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP1KPP/RNBQ1BNR b 1636
rnbqkbnr/pppp1ppp/8/8/3PPp2/8/PPP3PP/RNBQKBNR b 1637
rnbqkbnr/pppp1pp1/7p/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1638
rnbqkb1r/ppppnppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1639
rnbqkbnr/ppp2ppp/3p4/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1640
rnbqkbnr/ppp2ppp/3p4/8/1P2Pp2/5N2/P1PP2PP/RNBQKB1R b 1641
rnbqkb1r/ppp2ppp/3p1n2/8/3PPp2/3B1N2/PPP3PP/RNBQK2R b 1642
rnbqkbnr/pppp2pp/8/5p2/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1643
rnbqk1nr/ppp2pb1/3p3p/6p1/2BPPp1P/5N2/PPP3P1/RNBQK2R w 1644
rnbqkbnr/pppp1p1p/8/6p1/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1645
rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b 1645
r1bqkbnr/pppp1ppp/2n5/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1646
rnbqkb1r/pppp1ppp/5n2/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1647
rnbqkb1r/pppp1ppp/8/4P2n/5pP1/5N2/PPPP3P/RNBQKB1R b 1648
rnbqkbnr/pppp1pp1/8/7p/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1649
rnbqk1nr/ppppbppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1650
rnbqk1nr/pppp1ppp/8/8/2B1Pp1b/5NP1/PPPP3P/RNBQK2R b 1651
rnbqk1nr/pppp1ppp/8/8/2B1P2b/5N2/PPPP3p/RNBQ1R1K b 1651
rnbqk2r/ppppbppp/5n2/8/2B1Pp2/5N2/PPPP2PP/RNBQK2R w 1652
rnbqkb1r/ppp2ppp/5n2/3P4/5p2/5N2/PPPP2PP/RNBQKB1R w 1653
rnbqkb1r/p4ppp/2p5/3n4/2B2p2/5N2/PPPP2PP/RNBQK2R w 1654
rnbqkbnr/ppp2ppp/8/3p4/4Pp2/5N2/PPPP2PP/RNBQKB1R w 1655
rnbqkbnr/ppp2ppp/8/3P4/5p2/5N2/PPPP2PP/RNBQKB1R b 1655
rnbqkbnr/pppp1p1p/8/8/2B1PppP/5N2/PPPP2P1/RNBQK2R b 1656
r1bqkbnr/pppp1p1p/2n5/6p1/2B1Pp2/5N2/PPPP2PP/RNBQK2R w 1657
rnb1kbnr/pppp1p1p/5q2/8/2B1Pp2/2N2Q2/PPPP2PP/R1B2RK1 b 1658
rnbqkbnr/pppp1p1p/8/8/2BPPpp1/5N2/PPP3PP/RNBQK2R b 1659
rnbqkbnr/pppp1p1p/8/8/2BPPp2/5Q2/PPP3PP/RNB1K2R b 1659
rnbqkbnr/pppp1p1p/8/6p1/2B1Pp2/5N2/PPPP2PP/RNBQK2R b 1645
rnbqkbnr/pppp1p1p/8/8/2BPPB2/5p2/PPP3PP/RN1QK2R b 1660
rnbqkbnr/pppp1B1p/8/8/4Ppp1/5N2/PPPP2PP/RNBQK2R b 1661
rnbqkbnr/pppp1p1p/8/8/2B1Ppp1/2N2N2/PPPP2PP/R1BQK2R b 1662
rn1qkbnr/ppp2p2/3p4/6p1/2B1Ppp1/5N2/PPPP2P1/RNBQ1RK1 w 1663
rnb1kbnr/ppppqp1p/8/8/2B1Pp2/5Q2/PPPP2PP/RNB2RK1 w 1664
rnbqkbnr/ppp2p1p/8/3p4/2B1Ppp1/5N2/PPPP2PP/RNBQ1RK1 w 1665
r1bqkbnr/pppp1p1p/2n5/8/2B1Pp2/5Q2/PPPP2PP/RNB2RK1 w 1666
rnb1kbnr/ppppqp1p/8/8/2B1Ppp1/5N2/PPPP2PP/RNBQ1RK1 w 1667
rnb1kbnr/pppp1p1p/5q2/8/2B1Pp2/5Q2/PPPP2PP/RNB2RK1 w 1668
rnbqkbnr/pppp1p1p/8/8/2B1Ppp1/5N2/PPPP2PP/RNBQ1RK1 b 1669
rnbqkbnr/pppp1p1p/8/6p1/4Pp2/2N2N2/PPPP2PP/R1BQKB1R b 1670
rnbqkbnr/pppp1p1p/8/6p1/3PPp2/5N2/PPP3PP/RNBQKB1R b 1671
rnb1kbnr/pppp1p1p/8/4N3/3PPppq/6P1/PPP4P/RNBQKB1R b 1672
rnbqkbnr/pppp1p1p/8/8/3PPpp1/2N2N2/PPP3PP/R1BQKB1R b 1673
rnbqkbnr/pppp1p1p/8/8/3PPBp1/5N2/PPP3PP/RN1QKB1R b 1674
rnbqkbnr/pppp1p1p/8/4N3/2B1Ppp1/8/PPPP2PP/RNBQK2R b 1675
rnb1kb1r/ppp2p1p/3p3n/4N3/2BPPppq/8/PPP3PP/RNBQ1K1R w 1676
rnb1kbnr/pppp1p1p/8/4N3/2B1P1pq/5p2/PPPP2PP/RNBQ1K1R w 1677
rnb1kb1r/pppp1p1p/5n2/4N3/2B1Pppq/8/PPPP2PP/RNBQ1K1R w 1678
rnb1kb1r/pppp1p1p/7n/4N3/2B1Pppq/8/PPPP2PP/RNBQ1K1R w 1679
r1b1kbnr/pppp1p1p/2n5/4N3/2B1Pppq/8/PPPP2PP/RNBQ1K1R w 1680
rnb1kb1r/pppp1p1p/7n/4N3/2BPP1pq/5p2/PPP3PP/RNBQ1K1R w 1681
rnbqkbnr/pppp1p1p/8/4N3/3PPpp1/8/PPP3PP/RNBQKB1R b 1682
rnbqk1nr/pppp1pbp/8/6p1/2B1Pp2/5N2/PPPP2PP/RNBQ1RK1 b 1683
rnbqk1nr/ppp2pbp/3p4/6p1/2BPPp2/2P2N2/PP4PP/RNBQK2R b 1684
rnbqk1nr/pppp1pbp/8/6p1/2B1Pp1P/5N2/PPPP2P1/RNBQK2R b 1685
rnbqk1nr/ppp2pb1/3p3p/6p1/2BPPp1P/3Q1N2/PPP3P1/RNB1K2R b 1686
rnbqk1nr/pppp1pbp/8/6p1/2B1Pp2/5N2/PPPP2PP/RNBQK2R w 1687
rnbqkbnr/pppp1p1p/8/6N1/4PppP/8/PPPP2P1/RNBQKB1R b 1688
rnbq1bnr/pppp1k2/7p/8/3PPppP/8/PPP3P1/RNBQKB1R b 1689
rnbq1bnr/pppp1k2/7p/8/2B1PppP/8/PPPP2P1/RNBQK2R b 1690
rnbq1bnr/pppp1k2/7p/8/4PppP/2N5/PPPP2P1/R1BQKB1R b 1691
rnbqkb1r/pppp1p1p/5n2/6N1/4PppP/8/PPPP2P1/RNBQKB1R w 1692
rnbqkbnr/pppp1p1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R b 1693
rnbqk2r/ppp2p1p/3b1n2/3PN3/2B2ppP/8/PPPP2P1/RNBQK2R w 1694
rnbqkb1r/pppp1p1p/5n2/4N3/4PppP/8/PPPP2P1/RNBQKB1R w 1695
rnbqkb1r/pppp1p1p/5n2/4N3/3PPppP/8/PPP3P1/RNBQKB1R b 1696
rnbqkb1r/ppp2p1p/5n2/3p4/4PpNP/8/PPPP2P1/RNBQKB1R w 1697
rnbqkbnr/ppp2p1p/8/3pN3/4PppP/8/PPPP2P1/RNBQKB1R w 1698
rnbqkb1r/ppp2p1p/5n2/3pN3/3PPBpP/8/PPP3P1/RN1QKB1R b 1698
rnbqkbnr/pppp1N2/7p/8/4PppP/8/PPPP2P1/RNBQKB1R b 1699
rnbqkbnr/ppp2p1p/3p4/4N3/4PppP/8/PPPP2P1/RNBQKB1R w 1700
rnbqkbnr/pppp1p2/8/4N2p/4PppP/8/PPPP2P1/RNBQKB1R w 1701
r1bqkbnr/pppp1p1p/2n5/4N3/4PppP/8/PPPP2P1/RNBQKB1R w 1702
rnbqk1nr/pppp1pbp/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R w 1703
rnbqk2r/ppp2pbp/5n2/3PN3/2B2ppP/8/PPPP2P1/RNBQK2R w 1704
rnb1kbnr/ppppqp1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R w 1705
rnbqk1nr/ppppbp1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R w 1706
rnb1kbnr/ppppq2p/8/4Np2/2BPPppP/8/PPP3P1/RNBQK2R b 1707
rnbqkbnr/pppp1p1p/8/6p1/4Pp1P/5N2/PPPP2P1/RNBQKB1R b 1645
rnbqkbnr/ppp2ppp/8/3pp3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1708
rnbqk1nr/ppp2ppp/3b4/3Pp3/8/5N2/PPPP1PPP/RNBQKB1R w 1709
rnbqkbnr/ppp2ppp/8/3P4/4p3/5N2/PPPP1PPP/RNBQKB1R w 1710
rnb1kbnr/ppp2ppp/8/4N1q1/2B1p3/8/PPPP1PPP/RNBQK2R w 1711
rnb1kbnr/ppppqppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1712
rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b 1713
rnbqk1nr/pppp1ppp/8/2b1p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1714
r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/8/PPPP1PPP/RNBQKB1R w 1715
rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1716
rnb1kbnQ/ppppq2p/6p1/8/4P3/8/PPPP1PPP/RNB1KB1R b 1717
rnb1kbnr/ppp1q1pp/5p2/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w 1718
rnb1kbnr/ppppq1pp/8/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1719
rnbqkbnr/pp1p1ppp/2p5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1720
rnb1kbnr/pppp1ppp/6q1/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b 1721
rnb1kbnr/pppp1ppp/5q2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1722
rnbqkbnr/pppp2pp/8/4pp2/4P3/5N2/PPPP1PPP/RNBQKB1R w 1723
rnbqkbnr/pppp2pp/8/4pP2/8/5N2/PPPP1PPP/RNBQKB1R b 1724
rnb1kbnr/ppp3pp/3p1q2/5p2/2NPP3/8/PPP2PPP/RNBQKB1R b 1725
rnb1kbnr/ppp3pp/3p1q2/8/2NPp3/8/PPP1BPPP/RNBQK2R b 1726
rnb1kbnr/ppp4p/3p1qp1/8/2NPp3/8/PPP1QPPP/RNB1KB1R b 1727
rnb1kbnr/pppp2pp/5q2/8/2N1p3/3P4/PPP2PPP/RNBQKB1R b 1728
rnb1kbnr/pppp2pp/5q2/5p2/2N1P3/8/PPPP1PPP/RNBQKB1R b 1729
rnb1kbnr/pppp2pp/5q2/8/2N1p3/2N5/PPPP1PPP/R1BQKB1R b 1730
rnb1kbnr/pppp2pp/5q2/4Np2/3PP3/8/PPP2PPP/RNBQKB1R b 1731
rnb1kbnr/ppp3pp/3p1q2/8/3Pp3/4N3/PPP2PPP/RNBQKB1R b 1732
rnb1kb1N/ppp3pp/5n2/3p4/2B1p3/8/PPPP1PqP/RNBQKR2 w 1733
rnbqkb1r/pppp2pp/5n2/4N3/2B1p3/8/PPPP1PPP/RNBQK2R w 1734
rnb1kb1N/ppp1q1pp/5n2/3p4/2B1p3/8/PPPP1PPP/RNBQK2R w 1735
rnbqkbnr/pppp2pp/8/4pp2/2P1P3/5N2/PP1P1PPP/RNBQKB1R b 1736
r1bqkbnr/pppp2pp/2n5/4Np2/4P3/8/PPPP1PPP/RNBQKB1R w 1737
rnb1kbnr/ppppq1pp/8/4Np2/4P3/8/PPPP1PPP/RNBQKB1R w 1738
rnbqkbnr/pppp2pp/8/4pp2/4P1P1/5N2/PPPP1P1P/RNBQKB1R b 1739
rnbqkbnr/pppp2pp/8/4pp2/3PP3/5N2/PPP2PPP/RNBQKB1R b 1740
rnbqkbnr/pppp2pp/8/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R b 1741
rnbqkb1r/pppp2pp/5n2/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1742
rnb1kbnr/pppp2pp/8/4N3/2BPp3/8/PPP2PqP/RNBQK2R w 1743
rnbqkbnr/ppp3pp/8/3pN3/2B1p3/8/PPPP1PPP/RNBQK2R w 1744
rnbqkbnr/p1pp2pp/8/1p2pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1745
rnbqkbnr/pppp2pp/8/4pp2/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 1746
rnbqkbnr/pppp2pp/8/4pp2/1P2P3/5N2/P1PP1PPP/RNBQKB1R b 1747
rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1748
rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b 1748
rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b 1748
rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1748
r2qkbnr/pppn1ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R w 1749
rnbqkbnr/ppp2ppp/3p4/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1750
rn1qkbnr/pppb1ppp/3p4/8/3QP3/5N2/PPP2PPP/RNB1KB1R w 1751
rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w 1752
rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b 1752
rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w 1752
r1bqkbnr/pppn1ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w 1753
r1bqkbnr/pp1n1ppp/2pp4/4p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b 1754
r1bqkbnr/pp1n1ppp/2pp4/4p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1 b 1755
r1bqkbnr/pp1n1ppp/2pp4/4p3/2BPP3/2N2N2/PPP2PPP/R1BQK2R b 1756
r1bqkbnr/ppp2ppp/1n1p4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w 1757
r1bqk1nr/pp1nbppp/2pp4/4P3/2B1P3/5N2/PPP2PPP/RNBQ1RK1 b 1758
r1bqkbnr/pp1n1ppp/2pp4/4p1N1/2BPP3/8/PPP2PPP/RNBQK2R b 1759
rnbqkbnr/ppp2p1p/3p2p1/8/3NP3/8/PPP2PPP/RNBQKB1R w 1760
r1bqkb1r/pppn1ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w 1761
r1bqk2r/pppnbBpp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b 1762
r1bqk2r/pppnbBpp/5n2/4p3/4P3/2N2N2/PPP2PPP/R1BQK2R b 1763
r1bqk2r/pppnbpp1/3p1n1p/4p3/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 w 1764
r1bqk2r/pp1nbppp/2pp1n2/4p3/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w 1765
r1bqkb1r/pppn1ppp/3p1n2/4p3/3PP1P1/2N2N2/PPP2P1P/R1BQKB1R b 1766
rnbqkbnr/ppp3pp/3p4/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1767
rnbqkb1r/ppp3pN/3p3n/5p2/2BpP3/8/PPP2PPP/RNBQK2R b 1768
rnbqkbnr/ppp2ppp/3p4/8/2BpP3/5N2/PPP2PPP/RNBQK2R b 1769
rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w 1770
rnbqkb1r/ppp2ppp/3p1n2/4P3/4P3/5N2/PPP2PPP/RNBQKB1R b 1770
rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b 1771
rnbqkb1r/ppp2ppp/3p4/3QP3/4n3/5N2/PPP2PPP/RNB1KB1R b 1772
rnbqkb1r/ppp2ppp/3p4/4P3/4n3/5N2/PPPN1PPP/R1BQKB1R b 1773
r1bq1rk1/pppnbBpp/3p1n2/4p1N1/3PP3/2N5/PPP2PPP/R1BQK2R b 1774
rnbqkb1r/ppp2ppp/3p1n2/4p1N1/3PP3/8/PPP2PPP/RNBQKB1R b 1775
rnbqkbnr/ppp2ppp/8/3P4/3N4/8/PPP2PPP/RNBQKB1R b 1776
rnbqkbnr/ppp3pp/3p4/4pp2/3PP3/5N2/PPP2PPP/RNBQKB1R w 1777
rnbqk1nr/ppp3pp/4P3/2bp2N1/4p3/2N5/PPP2PPP/R1BQKB1R b 1778
rnbqkbnr/ppp3pp/3p4/4pp2/3PP3/2N2N2/PPP2PPP/R1BQKB1R b 1779
rnbqkbnr/ppp3pp/4P3/3p2N1/4p3/8/PPP2PPP/RNBQKB1R b 1780
rn1qkbnr/pppb1ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w 1781
rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b 1782
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1783
rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b 1783
rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w 1783
rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b 1783
rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w 1783
rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b 1784
rnbqkb1r/ppp2ppp/3p1n2/8/3P4/5N2/PPP2PPP/RNBQKB1R w 1785
rnbqk2r/ppp2ppp/3b4/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R w 1786
rnbq1rk1/ppp1bppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQ1RK1 w 1787
r1bqkb1r/ppp2ppp/2n5/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R w 1788
rnbqkb1r/ppp2Npp/3p1n2/8/4P3/8/PPPP1PPP/RNBQKB1R b 1789
rnbq1b1r/ppp2kpp/3p1n2/8/2B1P3/8/PPPP1PPP/RNBQK2R b 1790
rnbq1b1r/ppp2kpp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKB1R b 1791
rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPPQPPP/RNB1KB1R b 1792
rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w 1793
rnb1kb1r/ppppqppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R w 1794
rnbqkb1r/ppp2ppp/3p4/8/4n3/3P1N2/PPP2PPP/RNBQKB1R b 1795
rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b 1796
rnbqkb1r/ppp2ppp/3p1n2/8/4P3/3N4/PPPP1PPP/RNBQKB1R b 1797
rnbqkb1r/ppp2ppp/3p4/8/2P1n3/5N2/PP1P1PPP/RNBQKB1R b 1798
rnbqkb1r/ppp2ppp/3p4/8/4n3/3B1N2/PPPP1PPP/RNBQK2R b 1799
r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/5N2/PPP1QPPP/RNB1KB1R b 1800
rnbqkb1r/ppp2ppp/3p4/8/4n3/2N2N2/PPPP1PPP/R1BQKB1R b 1801
rnbqkb1r/ppp2ppp/3p1n2/8/2N1P3/8/PPPP1PPP/RNBQKB1R b 1802
r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w 1803
r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w 1804
r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w 1804
r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/3P4/PPP2PPP/RNBQKB1R w 1804
rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 1805
rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b 1806
rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b 1807
rnbqkb1r/pppp1ppp/5n2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b 1808
rnbqkb1r/pppp1ppp/5n2/8/3pP3/5N2/PPP2PPP/RNBQKB1R w 1808
r1bqkb1r/pppp1ppp/2n5/2n1P3/3N4/8/PPP1QPPP/RNB1KB1R w 1809
rnbqkb1r/pppp1ppp/8/4P3/3Qn3/5N2/PPP2PPP/RNB1KB1R b 1810
rnbqkb1r/pppp1ppp/8/4p3/3Pn3/3B1N2/PPP2PPP/RNBQK2R b 1811
r1bqkb1r/pppp1ppp/2n5/4p3/3Pn3/3B1N2/PPP2PPP/RNBQK2R w 1812
rnbqkb1r/pppp1ppp/8/4P3/3pn3/5N2/PPP1QPPP/RNB1KB1R b 1813
rnbqkb1r/ppp2ppp/5n2/3pp3/3PP3/5N2/PPP2PPP/RNBQKB1R w 1814
rnbqkb1r/pppp1ppp/8/1B2P3/3pn3/5N2/PPP2PPP/RNBQK2R b 1815
rnbq1rk1/ppp2ppp/8/3pb3/2PPn3/3B4/PP3PPP/RNBQ1RK1 w 1816
r1bqkb1r/pppp1ppp/2n2n2/4N3/2P1P3/8/PP1P1PPP/RNBQKB1R b 1817
r1bqkbnr/pppp1ppp/2n5/4N3/4P3/8/PPPP1PPP/RNBQKB1R b 1818
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5NP1/PPPP1P1P/RNBQKB1R b 1819
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w 1820
r1bqkbnr/pppp1ppp/2n5/4p3/2P1P3/5N2/PP1P1PPP/RNBQKB1R b 1821
r1bqkbnr/pppp1ppp/2n5/4p3/1P2P3/5N2/P1PP1PPP/RNBQKB1R b 1822
r1bqkbnr/pppp1ppp/8/4n3/3PP3/8/PPP2PPP/RNBQKB1R b 1823
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPPBPPP/RNBQK2R b 1824
r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/5N2/PPP1BPPP/RNBQK2R b 1824
r1bqkb1r/pppp1ppp/2n2n2/4P3/3p4/5N2/PPP1BPPP/RNBQK2R b 1825
r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/3P1N2/PPPNBPPP/R1BQK2R b 1826
r1bqkbnr/pppp2pp/2n5/4pP2/8/3P1N2/PPP2PPP/RNBQKB1R b 1827
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b 1828
r2qkbnr/pppb1ppp/2n5/3pp3/Q3P3/2P2N2/PP1P1PPP/RNB1KB1R w 1829
r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1830
r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2PP1N2/PP3PPP/RNBQKB1R b 1830
r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/2PP1N2/PP3PPP/RNBQKB1R w 1830
r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/2PP1N2/PP1N1PPP/R1BQKB1R b 1830
r1bqkb1r/ppp2ppp/2n2n2/3pp3/Q3P3/2P2N2/PP1P1PPP/RNB1KB1R w 1831
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b 1832
r1bqkbnr/pppp2pp/2n5/4pp2/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1833
r1bqkbnr/ppp3pp/2np4/3Ppp2/4P3/2P2N2/PP3PPP/RNBQKB1R b 1834
r1bqk1nr/ppppbppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1835
r1bqkb1r/ppppnppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w 1836
r1bqkbnr/ppp2ppp/2n5/1B1pp3/4P3/2P2N2/PP1P1PPP/RNBQK2R b 1837
r1b1kbnr/ppp2ppp/2n5/1B1qN3/Q3p3/2P5/PP1P1PPP/RNB1K2R b 1838
r1bqkbnr/ppp3pp/2n2p2/3pp3/Q3P3/2P2N2/PP1P1PPP/RNB1KB1R w 1839
r1bqk2r/pppp1ppp/2n5/2bPp3/4n3/2P2N2/PP3PPP/RNBQKB1R w 1840
r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b 1841
r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w 1841
r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w 1842
r1bqk1nr/pppp1ppp/2n5/b3P3/2B5/2P2N2/P4PPP/RNBQK2R b 1843
r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b 1844
r1bqk2r/pppp1ppp/2n2n2/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w 1845
r1bqkbnr/pppp1ppp/2n5/8/2B1P3/2p2N2/PP3PPP/RNBQK2R b 1846
r1bqk1nr/pppp1ppp/2n5/8/1b2P3/2N2N2/PP3PPP/R1BQKB1R w 1847
r1bqk1nr/pppp1ppp/2n5/2b5/2BpP3/5N2/PPP2PPP/RNBQK2R w 1848
r1bqkbnr/pppp1ppp/8/4p3/3nP3/5N2/PPP2PPP/RNBQKB1R w 1849
r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b 1849
r1bqkbnr/pppp1ppp/8/8/2BpP3/8/PPP2PPP/RNBQK2R b 1850
r1bqkbnr/pppp1ppp/2n5/1B6/3pP3/5N2/PPP2PPP/RNBQK2R b 1851
r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b 1852
r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b 1853
r2qk1nr/ppp2ppp/2np4/2b5/2BpP1b1/2P2N2/PP3PPP/RNBQ1RK1 w 1854
r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w 1855
r1bqkbnr/ppp2ppp/2n5/3p4/3pP3/2P2N2/PP3PPP/RNBQKB1R w 1856
r1bqkb1r/pppp1ppp/2n5/4P3/2Bp2n1/5N2/PPP2PPP/RNBQK2R w 1857
r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w 1858
r1bqk1nr/pppp1ppp/2n5/2b3N1/2BpP3/8/PPP2PPP/RNBQK2R b 1859
r1bqk2r/pppp1ppp/2n4n/2b3NQ/2BpP3/8/PPP2PPP/RNB1K2R b 1860
r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b 1841
r1b1k1nr/pppp1ppp/2n5/1N6/1b2P2q/8/PPPB1PPP/RN1QKB1R b 1841
r1bqkb1r/pppp1ppp/2n2n2/4P3/3N4/8/PPP2PPP/RNBQKB1R b 1861
r1b1k1nr/pppp1ppp/2n2q2/1Nb5/4P3/4B3/PPP2PPP/RN1QKB1R b 1862
r1b1kbnr/pppp1ppp/2n5/8/3NP2q/4B3/PPP2PPP/RN1QKB1R b 1863
r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w 1864
r1b1k2r/ppppnppp/2n2q2/2b5/3NP3/2P1B3/PP1Q1PPP/RN2KB1R b 1865
r1b1k1nr/pppp1ppp/2N2q2/2b5/4P3/8/PPP2PPP/RNBQKB1R w 1866
r1b1k1nr/pppp1ppp/2n3q1/2b5/3NP3/2P1B3/PP3PPP/RN1QKB1R w 1867
r1b1kbnr/pppp1ppp/2n5/8/4P2q/5N2/PPP2PPP/RNBQKB1R b 1868
r1bqkbnr/ppp2ppp/3p4/8/3QP3/3B4/PPP2PPP/RNB1K2R b 1869
r1b1kbnr/pppp1ppp/2n5/1N6/4P2q/8/PPP2PPP/RNBQKB1R b 1870
r1bqk1nr/pppp1ppp/2n5/8/1b1NP3/8/PPP2PPP/RNBQKB1R w 1871
r1b1k2r/ppppnppp/2n2q2/2b5/4P3/2P1B3/PPN2PPP/RN1QKB1R b 1872
r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b 1873
r1b1k1nr/pppp1ppp/2n5/8/1b1NP2q/2N5/PPP2PPP/R1BQKB1R w 1874
r1b1k2r/ppppnppp/2n2q2/1Bb5/3NP3/2P1B3/PP3PPP/RN1QK2R b 1875
r1b1kbnr/pppp1ppp/2n5/5N2/4P2q/8/PPP2PPP/RNBQKB1R b 1876
r1bnk2r/ppppnppp/5q2/1Bb5/3NP3/2P1B3/PP3PPP/RN1QK2R w 1877
r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b 1878
r1bqk1nr/pppp1ppp/2n5/8/1b2P3/1N6/PPP2PPP/RNBQKB1R w 1879
r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w 1880
r1b1kbnr/pppp1ppp/2n5/8/3NP2q/8/PPP2PPP/RNBQKB1R w 1881
r1b1kbnr/pppp1ppp/2n5/8/3NP2q/2N5/PPP2PPP/R1BQKB1R b 1881
r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPPN1PPP/R1BQKB1R b 1882
r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b 1883
r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w 1883
r1bqk2r/pppp1ppp/2n2n2/3Np3/1b2P3/5N2/PPPP1PPP/R1BQKB1R w 1884
r1bqkbnr/pppp1p1p/2n3p1/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w 1885
r1bqkbnr/pppp1p1p/2n3p1/3N4/3pP3/5N2/PPP2PPP/R1BQKB1R b 1886
r1bqkbnr/pppp2pp/2n5/4pp2/4P3/2N2N2/PPPP1PPP/R1BQKB1R w 1887
r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w 1888
r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2NP1/PPPP1P1P/R1BQKB1R b 1889
r1bqkb1r/ppp2ppp/2n5/4p3/8/2P2NP1/P1PP1PBP/R1BQK2R b 1889
r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P1N2N2/1PPP1PPP/R1BQKB1R b 1890
r1bqkb1r/ppp2ppp/2np1n2/4p3/4P3/P1N2N1P/1PPP1PP1/R1BQKB1R b 1891
r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/2N5/PPPP1PPP/R1BQKB1R b 1892
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b 1893
r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b 1894
r1bqkb1r/pppp1ppp/2n2n2/3Np3/4P3/5N2/PPPP1PPP/R1BQKB1R b 1895
r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b 1896
r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w 1897
r1bqkb1r/pppp1ppp/2n2n2/3N4/3pP3/5N2/PPP2PPP/R1BQKB1R b 1898
r1bqkb1r/pppp2pp/2n5/3N1p2/3pn3/5N2/PPP1QPPP/R1B1KB1R w 1899
r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b 1900
r1b1k2r/ppppqppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R w 1901
r1bqk2r/pppp1ppp/5n2/3Pp3/1b1nP3/2N2N2/PPP2PPP/R1BQKB1R w 1902
r1bqkb1r/pppp1ppp/2n5/8/3Nn3/2N5/PPP2PPP/R1BQKB1R w 1903
r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b 1904
r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2N2N2/PPPP1PPP/R1BQK2R w 1905
r1bqkb1r/1ppp1ppp/p1B2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b 1906
r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w 1907
r1bqkb1r/pppp1ppp/5n2/4p3/3nP3/2N2N2/PPPPBPPP/R1BQK2R b 1907
r1b1kb1r/ppppqppp/5n2/1B2N3/3nPP2/2N5/PPPP2PP/R1BQK2R b 1907
r1bqkb1r/pppp1ppp/5n2/1B2p3/3NP3/2N5/PPPP1PPP/R1BQK2R b 1908
r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQ1RK1 b 1909
r1bq1rk1/pppp1ppp/5n2/2b1N3/B2nP3/2N5/PPPP1PPP/R1BQK2R w 1910
r1bq1rk1/pppp1ppp/5n2/1Bb1N3/3nP3/2N5/PPPP1PPP/R1BQ1RK1 w 1911
r1bq1rk1/pppp1ppp/2n2n2/1B2p3/4P3/2bP1N2/PPP2PPP/R1BQ1RK1 w 1904
r1b2rk1/ppp1qppp/2n2n2/1B1pp3/1b2P3/3P1N2/PPP1NPPP/R1BQ1RK1 w 1912
r1bqk2r/pppp1ppp/2n2n2/1B2p3/1b2P3/2N2N2/PPPP1PPP/R1BQK2R w 1913
r1bq1rk1/pppp1ppp/2n2n2/1B2p3/1b2P3/2NP1N2/PPP2PPP/R1BQ1RK1 b 1913
r1bq1rk1/pppp1ppp/2n5/1B1P4/1b2p3/5N2/PPPP1PPP/R1BQ1RK1 w 1914
r1bq1rk1/pppp1ppp/2B2n2/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQ1RK1 b 1915
r1bq1rk1/ppp2ppp/2n2n2/1B1pp3/4P3/2PP1N2/P1P2PPP/R1BQ1RK1 w 1916
r1bq1rk1/ppp2ppp/2np1n2/1B2p3/1b2P3/2NP1N2/PPP2PPP/R1BQ1RK1 w 1917
r1bq1rk1/ppp1nppp/3p1n2/1B2p1B1/1b2P3/2NP1N2/PPP2PPP/R2Q1RK1 w 1917
r1bq1rk1/ppp2ppp/2np1n2/1B2p3/1b2P3/3P1N2/PPP1NPPP/R1BQ1RK1 b 1917
r2q1rk1/ppp2ppp/2npbn2/1B2p1B1/1b2P3/2NP1N2/PPP2PPP/R2Q1RK1 w 1918
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w 1893
r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b 1919
r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1920
r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w 1921
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 b 1922
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1 b 1923
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b 1924
r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b 1924
r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 w 1924
r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b 1924
r1bqk2r/ppp2ppp/2np1n2/2b1p1B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b 1925
r1bqk1nr/pppp2pp/2n5/2b1p1N1/2B1Pp2/3P4/PPP2PPP/RNBQK2R w 1926
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b 1927
r1bqk1nr/pppp2pp/2n5/2b1pp2/2B1P3/3P1N2/PPP2PPP/RNBQK2R w 1928
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w 1929
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1930
r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1931
r1bqk2r/ppppbppp/2n5/4P3/2Bpn3/2P2N2/PP3PPP/RNBQK2R w 1932
r1bqk1nr/pppp1Bpp/2n5/2b1p3/4P3/5N2/PPPP1PPP/RNBQK2R b 1933
r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1934
r1bqk1nr/pppp1ppp/2n5/2b1p3/2BPP3/5N2/PPP2PPP/RNBQK2R b 1935
r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1936
r1bqk1nr/pppp1ppp/2n5/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R b 1937
r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/P1PP1PPP/RNBQK2R w 1938
r1bqk1nr/pppp1ppp/1bn5/4p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R w 1939
r1bqk1nr/pppp1ppp/1bn5/4p3/PPB1P3/5N2/2PP1PPP/RNBQK2R b 1939
r1bqk1nr/pppp1ppp/1bn5/4p3/1PB1P3/5N2/PBPP1PPP/RN1QK2R b 1940
r1b1k1nr/pppp1ppp/1b6/nP2N1q1/2B1P3/8/P1PP1PPP/RNBQK2R w 1941
r1bqk2r/pppp1ppp/1b5n/nP2N3/2B1P3/8/P1PP1PPP/RNBQK2R w 1942
r1bqk1nr/1ppp1ppp/pbn5/4p3/PPB1P3/2N2N2/2PP1PPP/R1BQK2R b 1943
r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w 1944
r1bqk1nr/ppppbppp/8/n3p3/2BPP3/2P2N2/P4PPP/RNBQK2R w 1945
r1bqk1nr/p1pp1ppp/2n5/1pb1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R w 1946
r1bqk1nr/ppp2ppp/2n5/2bpp3/1PB1P3/5N2/P1PP1PPP/RNBQK2R w 1947
r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w 1948
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w 1949
r1bqk1nr/pppp1ppp/2nb4/4p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w 1950
r1bqk1nr/ppp2ppp/2np4/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQ1RK1 w 1937
r2qk1nr/ppp2ppp/2np4/b3p3/2BPP1b1/2P2N2/P4PPP/RNBQ1RK1 w 1951
r1bqk2r/pppp1ppp/2n2n2/b7/2BpP3/2P2N2/P4PPP/RNBQ1RK1 w 1952
r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R w 1953
r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2p2N2/P4PPP/RNBQ1RK1 w 1954
r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2Pp1N2/P4PPP/RNBQ1RK1 w 1955
r1bqk1nr/p1pp1ppp/2n5/bp6/2BpP3/2P2N2/P4PPP/RNBQ1RK1 w 1956
r1bqk2r/pppp1ppp/2n2n2/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R w 1957
r1bqk1nr/ppp2ppp/1bnp4/4p3/2BPP3/2P2N2/P4PPP/RNBQ1RK1 w 1958
r1bqk1nr/p1pp1ppp/2n5/bp2p3/2BPP3/2P2N2/P4PPP/RNBQK2R w 1959
r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w 1960
r1bqk2r/ppppnppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQ1RK1 w 1961
r1bqk1nr/pppp1ppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQK2R w 1962
r2qk1nr/pppb1ppp/2np4/b3p3/2BPP3/2P2N2/P4PPP/RNBQ1RK1 w 1963
r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQ1RK1 b 1964
r1bqk1nr/ppp2ppp/2np4/b3p1B1/2BPP3/2P2N2/P4PPP/RN1QK2R b 1965
r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/1QP2N2/P4PPP/RNB1K2R b 1966
r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PB1P3/2P2N2/P2P1PPP/RNBQK2R b 1967
r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b 1968
r1b1k1nr/ppppqppp/1bn5/4p3/2BPP3/2P2N2/PP3PPP/RNBQK2R w 1969
r1b1k1nr/ppppqppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w 1970
rnb1k1nr/ppppqppp/1b1P4/4p3/2B1P3/2P2N2/PP3PPP/RNBQK2R b 1971
r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w 1972
r1b1k1nr/ppppqppp/1bn5/4p1B1/2BPP3/2P2N2/PP3PPP/RN1QK2R b 1973
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w 1968
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b 1974
r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b 1975
r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w 1975
r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP1N1PPP/R1BQ1RK1 b 1975
r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b 1975
r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b 1975
r1bqk2r/1pp2ppp/2np1n2/p1b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w 1975
r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w 1975
r1bqk2r/ppp2ppp/1bnp1n2/4p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w 1975
r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w 1975
r1bqk2r/1pp2ppp/p1np1n2/2b1p3/P1B1P3/2PP1N2/1P3PPP/RNBQ1RK1 b 1975
r1bqk2r/bpp2ppp/p1np1n2/4p3/P1B1P3/2PP1N2/1P3PPP/RNBQ1RK1 w 1975
r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/P1B1P3/2PP1N2/1P3PPP/RNBQ1RK1 w 1975
r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b 1975
r1bqk2r/bpp2ppp/p1np1n2/4p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 w 1975
r1bqk2r/ppp2pp1/2np1n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b 1975
r1bqk2r/ppp2pp1/2np1n1p/2b1p3/2B1P3/2PP1N2/PP1N1PPP/R1BQ1RK1 b 1975
r1bq1rk1/ppp2ppp/2n2n2/2bpp3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w 1975
r1bqk2r/ppp2ppp/2np1n2/2b1p3/1PB1P3/2PP1N2/P4PPP/RNBQK2R b 1976
r1bq1rk1/1pp2ppp/2np1n2/p1b1p3/P1B1P3/2PP1N2/1P3PPP/RNBQ1RK1 w 1977
r1bqk2r/1ppp1ppp/2n2n2/p1b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b 1978
r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w 1979
r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP1N1PPP/R1BQK2R w 1979
r1bqk2r/ppp2pp1/2np1n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w 1980
r1bqk2r/pppp1ppp/2n2n2/2b5/1PBpP3/2P2N2/P4PPP/RNBQK2R b 1981
r1bqk2r/pppp1ppp/2n2n2/2b1P3/2Bp4/2P2N2/PP3PPP/RNBQK2R b 1982
r1bqk2r/ppp2ppp/2n2n2/2bpP3/2Bp4/2P2N2/PP3PPP/RNBQK2R w 1982
r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b 1983
r1bqk2r/ppp2ppp/2n2n2/2bpp3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w 1984
r1bqk2r/pppp1ppp/2n2n2/8/1bBPP3/5N2/PP3PPP/RNBQ1K1R b 1985
r1bqk2r/pppp1ppp/2n2n2/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R b 1986
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w 1987
r1bqk2r/ppp2ppp/3p1n2/4p1B1/2BnP3/8/PPP2PPP/RN1Q1RK1 w 1987
r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w 1987
r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b 1988
r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w 1988
r1bqkb1r/ppp2pp1/2np1n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w 1988
r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b 1989
r1bqkb1r/ppp2ppp/2n5/3p4/2Bpn3/2N2N2/PPP2PPP/R1BQR1K1 b 1990
r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w 1991
r1bqkb1r/ppp2ppp/2np1n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 w 1992
r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/5N2/PPP2PPP/RNBQ1RK1 w 1993
r1bqkb1r/ppp2ppp/2n5/1B1pP3/3pn3/5N2/PPP2PPP/RNBQK2R w 1993
r1bqk2r/pppp1ppp/2n5/2b1P3/2Bp2n1/5N2/PPP2PPP/RNBQ1RK1 w 1994
r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/2N2N2/PPP2PPP/R1BQ1RK1 b 1995
r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQ1RK1 b 1996
r1bqk2r/ppppbppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 w 1997
r1bqkb1r/ppp2ppp/2np1n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w 1998
r1bqk2r/pppp1ppp/2n2n2/2b1P3/2Bp4/5N2/PPP2PPP/RNBQ1RK1 b 1999
r1bqk2r/pppp1ppp/2n5/2b1P3/2Bp2n1/2P2N2/PP3PPP/RNBQ1RK1 b 2000
r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b 2001
r1bqkb1r/pppp1ppp/2n2n2/6N1/2BpP3/8/PPP2PPP/RNBQK2R b 2002
r1bqkb1r/ppp2Npp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R b 2003
r1bqkb1r/ppp2ppp/5n2/3Pp1N1/2Bn4/8/PPPP1PPP/RNBQK2R w 2004
r1bqkb1r/ppp2ppp/5n2/3Pp1N1/1nB5/8/PPPP1PPP/RNBQK2R w 2005
r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b 2006
r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w 2007
r1bqkb1r/ppp2ppp/2n5/3np1N1/2BP4/8/PPP2PPP/RNBQK2R b 2008
r1bqk2r/ppp2ppp/2n5/3np1N1/1bBP4/8/PPP2PPP/RNBQK2R w 2009
r1bqkb1r/pppp1ppp/2n5/4p1N1/2B1n3/8/PPPP1PPP/RNBQK2R w 2010
r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w 2011
r1bqk2r/pppp1Bpp/2n2n2/2b1p1N1/4P3/8/PPPP1PPP/RNBQK2R b 2012
r1bqk2r/pppp1Npp/2n5/4p3/2B1n3/4K3/PPPP2PP/RNBQ3R b 2013
r1bqk2r/pppp1Npp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK2R b 2014
r1bq3r/ppppkBpp/2n2n2/2b1p1N1/3PP3/8/PPP2PPP/RNBQK2R b 2015
r1bqkb1r/p1p2ppp/2n2n2/1p1Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w 2016
r1bqkb1r/p1p2Np1/2n2n1p/1p1Pp3/8/8/PPPP1PPP/RNBQKB1R b 2017
r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w 2018
r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b 2019
r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/3P4/PPP2PPP/RNBQK2R b 2020
r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b 2021
r1bqk1nr/pppp1ppp/2n5/1B2p3/1b2P3/5N2/PPPP1PPP/RNBQK2R w 2022
r1bqk1nr/ppp2ppp/2p5/b3p3/4P3/2P2N2/PP1P1PPP/RNBQK2R w 2023
r1bqkbnr/pppp1p1p/2n5/1B2p1p1/4P3/5N2/PPPP1PPP/RNBQK2R w 2024
r1bqkbnr/1ppp1ppp/2n5/pB2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2025
r1bqkb1r/ppppnppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2026
r1bqkb1r/ppppnp1p/2n3p1/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R w 2027
r1bqkbnr/pppp1p1p/2n3p1/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2028
r1bqkbnr/pppp3p/2n3p1/1B2pp2/4P3/2P2N2/PP1P1PPP/RNBQK2R w 2029
r1bqk1nr/ppppbppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2030
r1bqkbnr/pppp2pp/2n2p2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2031
r1bqkbnr/pppp1ppp/8/nB2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2032
rnbqkbnr/pppp1ppp/8/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2033
r1bqkbnr/p1pp1ppp/1pn5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2034
r1bqkbnr/ppp2ppp/2n5/1B1pp3/4P3/5N2/PPPP1PPP/RNBQK2R w 2035
r1b1kbnr/ppp2ppp/2n5/1B1pN1q1/4P3/8/PPPP1PPP/RNBQ1RK1 b 2036
r1b1kbnr/ppp2ppp/2N5/1B1p2q1/4P3/8/PPPP1PPP/RNBQK2R b 2037
r1b1kbnr/ppppqppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2038
r1bqkbnr/pppp1ppp/8/1B2p3/3nP3/5N2/PPPP1PPP/RNBQK2R w 2039
r1bqkb1r/ppppnppp/8/1B6/3pP3/8/PPPP1PPP/RNBQ1RK1 w 2040
r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2041
r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b 2041
r1bqkbnr/ppp2ppp/2np4/1B6/3pP3/5N2/PPP2PPP/RNBQ1RK1 b 2042
r2qkb1r/pppb1ppp/2Bp1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b 2043
r2qkbnr/pppb1ppp/2np4/1B2p3/2PPP3/5N2/PP3PPP/RNBQK2R b 2044
r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/5N2/PPPP1PPP/RNBQK2R w 2045
r1b1kbnr/ppp3pp/2N5/1B4q1/4p3/8/PPPP1PPP/R1BQK2R w 2046
r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/2N2N2/PPPP1PPP/R1BQK2R b 2047
r1bqkbnr/pppp2pp/2B5/4pp2/4P3/5N2/PPPP1PPP/RNBQK2R b 2048
r1bqkbnr/pppp2pp/2n5/1B2pP2/8/5N2/PPPP1PPP/RNBQK2R b 2049
r1bqk1nr/ppppb1pp/2n5/1B2p3/4N3/5N2/PPPP1PPP/R1BQK2R w 2050
r1b1kbnr/ppp3pp/2N5/1B1q4/4p3/8/PPPP1PPP/R1BQK2R w 2051
r1bqkbnr/pppp2pp/2n5/1B2pp2/3PP3/5N2/PPP2PPP/RNBQK2R b 2052
r1bqkb1r/pppp2pp/2n2n2/1B2p3/4N3/5N2/PPPP1PPP/R1BQK2R w 2053
r1bq1rk1/pppp1ppp/1bn2n2/1B2p3/3PP3/2P2N2/PP3PPP/RNBQ1RK1 w 2054
r1b1k1nr/ppppqppp/2n5/1Bb1p3/4P3/2P2N2/PP1P1PPP/RNBQK2R w 2055
r1bqk1nr/pppp1ppp/8/1Bb1p3/1P1nP3/5N2/P1PP1PPP/RNBQ1RK1 b 2056
r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2057
r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/2P2N2/PP1P1PPP/RNBQK2R b 2058
r1bqk1nr/pppp1ppp/1bn5/1B2p3/4P3/2P2N2/PP1P1PPP/RNBQK2R w 2059
r1bqk1nr/pppp2pp/2n5/1Bb1pp2/4P3/2P2N2/PP1P1PPP/RNBQK2R w 2060
r1bqk1nr/ppp2ppp/2n5/1Bbpp3/4P3/2P2N2/PP1P1PPP/RNBQK2R w 2061
r1bq1rk1/pppp1ppp/1bn2n2/1B2p1B1/3PP3/2P2N2/PP3PPP/RN1Q1RK1 b 2062
r1bqk1nr/pppp1ppp/2n5/1Bb1p3/1P2P3/5N2/P1PP1PPP/RNBQK2R b 2063
r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2064
r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b 2064
r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b 2065
r1bqkb1r/ppp2ppp/2Bp1n2/4p3/4P3/3P1N2/PPP2PPP/RNBQK2R b 2066
r1bqkb1r/ppp2ppp/2np1n2/1B2p3/2P1P3/3P1N2/PP3PPP/RNBQK2R b 2067
r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3PBN2/PPP2PPP/RN1QK2R b 2068
r1bqkb1r/pp1pnppp/2p2n2/1B2N3/4P3/3P4/PPP2PPP/RNBQK2R w 2069
r1bqkb1r/ppppnppp/5n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R w 2070
r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w 2071
r1bqkb1r/pppp1ppp/2n5/1B2p3/4P1n1/5N2/PPPP1PPP/RNBQ1RK1 w 2072
r1bqkb1r/pppp1ppp/2n2n2/1B6/3pP3/5N2/PPP2PPP/RNBQ1RK1 b 2073
r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2P2N2/PP1P1PPP/RNBQ1RK1 b 2074
r1bqkb1r/pppp1ppp/2n2n2/1B2N3/4P3/8/PPPP1PPP/RNBQK2R b 2075
r2qk2r/pppbbppp/2np1n2/1B2p1B1/3PP3/2N2N2/PPP2PPP/R2Q1RK1 b 2076
r2qk2r/pppbbppp/2Bp1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQ1RK1 b 2077
r2qkb1r/pppb1ppp/2np1n2/1B6/3pP3/2N2N2/PPP2PPP/R1BQ1RK1 w 2078
r2qk2r/pppbbppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQ1RK1 w 2079
r1bqkb1r/ppp2ppp/2np1n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w 2080
r2q1rk1/pppbbppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQR1K1 w 2081
r1bqkb1r/pppn1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQ1RK1 w 2082
r1bqk2r/ppppbppp/2n5/1B2P3/4n3/5N2/PPP2PPP/RNBQ1RK1 b 2083
r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w 2084
r1bqk2r/ppppbppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 w 2085
r1bqkb1r/1ppp1ppp/p1n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 w 2086
r1bqk2r/ppp1bppp/2n5/1B1pp3/3Pn3/5N2/PPP1QPPP/RNB2RK1 w 2087
r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w 2088
r1bqkb1r/ppp2ppp/2p5/4P3/4n3/5N2/PPP2PPP/RNBQ1RK1 w 2089
r1bqkb1r/pppp1ppp/2nn4/4p3/B2P4/5N2/PPP2PPP/RNBQ1RK1 b 2090
r1bqkb1r/pppp1ppp/2nn4/1B2P3/8/5N2/PPP2PPP/RNBQ1RK1 b 2091
r1bqkbnr/1ppp1ppp/p1B5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b 2092
r1b1k1nr/1pp2ppp/p1pb4/8/3NP3/8/PPP2PPP/RNB1K2R w 2093
r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b 2094
r1bqkbnr/2pp1ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2095
r1bqkbnr/1pp3pp/p1p2p2/4p3/4P3/2NP1N2/PPP2PPP/R1BQK2R b 2096
r3kbnr/1ppb1ppp/p1p5/8/3NP3/8/PPP2PPP/RNB1K2R w 2097
r2qkbnr/1pp2pp1/p1p5/4p2p/4P1b1/5N1P/PPPP1PP1/RNBQ1RK1 w 2098
r1b1kbnr/1pp2ppp/p1pq4/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w 2099
r1bqkbnr/1pp3pp/p1p2p2/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w 2100
r1bqk1nr/1pp2ppp/p1pb4/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w 2101
r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b 2102
r1bqkbnr/1ppp1ppp/p7/4p3/B2nP3/5N2/PPPP1PPP/RNBQK2R w 2103
r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w 2104
r1bqk1nr/1ppp1ppp/p1n5/4p3/Bb2P3/5N2/PPPP1PPP/RNBQK2R w 2105
r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w 2106
r1bqk1nr/1ppp1ppp/p1n5/2b1p3/B3P3/5N2/PPPP1PPP/RNBQK2R w 2107
r1bqkb1r/1pppnppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w 2108
r1bqkbnr/1ppp1p1p/p1n3p1/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w 2109
r1bqk1nr/2pp1ppp/p1n5/1pb1p3/4P3/1B3N2/PPPP1PPP/RNBQK2R w 2110
r1bqkbnr/2pp1ppp/p7/np2p3/4P3/1B3N2/PPPP1PPP/RNBQK2R w 2111
r1bqkbnr/2pp1Bpp/p7/np2p3/4P3/5N2/PPPP1PPP/RNBQK2R b 2112
r1bqkbnr/1ppp2pp/p1n5/4pp2/B3P3/5N2/PPPP1PPP/RNBQK2R w 2113
r1bqkbnr/1ppp2pp/p1n5/4pP2/B7/5N2/PPPP1PPP/RNBQK2R b 2114
r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w 2115
r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/2N2N2/PPPP1PPP/R1BQK2R b 2115
r1bqkbnr/1pp2ppp/p1np4/4p3/B1P1P3/5N2/PP1P1PPP/RNBQK2R b 2115
r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b 2115
r1bqkbnr/2p2ppp/p1pp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b 2115
r1bqkbnr/2p3pp/p1pp1p2/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w 2115
r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/2P2N2/PP1P1PPP/RNBQK2R b 2115
r2qkbnr/1pp3pp/p1np4/4pb2/B7/2P2N2/PP1P1PPP/RNBQ1RK1 b 2115
r1bqkbnr/1pp3pp/p1np4/4pp2/B3P3/2P2N2/PP1P1PPP/RNBQK2R w 2116
r2qkbnr/1ppb1ppp/p1np4/4p3/B3P3/2P2N2/PP1P1PPP/RNBQK2R w 2115
r2qkb1r/1ppbnppp/p1np4/4p3/B2PP3/2P2N2/PP3PPP/RNBQK2R w 2115
r2qkbnr/1ppb1p1p/p1np2p1/4p3/B2PP3/2P2N2/PP3PPP/RNBQK2R w 2117
r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/3P1N2/PPP2PPP/RNBQK2R b 2118
r1bqkb1r/1ppp1ppp/p1B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b 2119
r1bqkb1r/1pp2ppp/p1np1n2/4p3/B1P1P3/3P1N2/PP3PPP/RNBQK2R b 2120
r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/2P2N2/PP1P1PPP/RNBQK2R b 2121
r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B2PP3/5N2/PPP2PPP/RNBQK2R b 2122
r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/2N2N2/PPPP1PPP/R1BQK2R b 2123
r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPPQPPP/RNB1K2R b 2124
r1bqkb1r/1ppp1p1p/p1n2np1/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w 2125
r1bqkb1r/1pp2ppp/p1n2n2/3pp3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w 2126
r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b 2104
r1bqkb1r/2p2ppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQ1RK1 w 2104
r2qkb1r/1bpp1ppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQ1RK1 w 2127
r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w 2128
r1bqk2r/2pp1ppp/p1n2n2/1pb1p3/4P3/1B3N2/PPPP1PPP/RNBQ1RK1 w 2129
r1bqk2r/2ppbppp/p1n2n2/1p2p3/P3P3/1B3N2/1PPP1PPP/RNBQ1RK1 b 2130
r1bqkb1r/1pp2ppp/p1np1n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w 2131
r1bqkb1r/2p2ppp/p1pp4/4p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 w 2131
r2qkb1r/2p2ppp/p1pp1n2/4p3/3PP1b1/5N2/PPP2PPP/RNBQ1RK1 w 2132
r1bqkb1r/1ppp1ppp/p1n5/4p3/B3n3/5N2/PPPPQPPP/RNB2RK1 b 2133
r1bqkb1r/1ppp1ppp/p1n5/4p3/B3n3/5N2/PPPP1PPP/RNBQ1RK1 w 2134
r1bqkb1r/1ppp1ppp/p1n5/4p3/B2Pn3/5N2/PPP2PPP/RNBQ1RK1 b 2134
r1bqkb1r/2pp1ppp/p1n5/1p2p3/3Pn3/1B3N2/PPP2PPP/RNBQ1RK1 b 2134
r1bqkb1r/2pp1ppp/p1n5/1p2N3/B2Pn3/8/PPP2PPP/RNBQ1RK1 b 2135
r1bqkb1r/1ppp1ppp/p1n5/4p3/B3n3/2N2N2/PPPP1PPP/R1BQ1RK1 b 2136
r1bqkb1r/2pp1ppp/p1n5/1p1Pp3/B3n3/5N2/PPP2PPP/RNBQ1RK1 b 2137
r1bqkb1r/1ppp1ppp/p1n5/8/B2pn3/5N2/PPP2PPP/RNBQ1RK1 w 2138
r1bqkb1r/1pp2ppp/p1n5/3pp3/B3n3/5N2/PPPP1PPP/RNBQR1K1 w 2139
r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w 2140
r1bqk2r/1pppbppp/p1n2n2/4p3/B2PP3/5N2/PPP2PPP/RNBQ1RK1 b 2141
r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/3P1N2/PPP2PPP/RNBQ1RK1 b 2142
r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/2N2N2/PPPP1PPP/R1BQ1RK1 b 2143
r1bqk2r/1pppbppp/p1B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b 2144
r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPPQPPP/RNB2RK1 b 2145
r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPPQPPP/RNB2RK1 w 2146
r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPPQPPP/RNB2RK1 w 2147
r1bqk2r/1pp1bppp/p1np1n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w 2148
r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 b 2140
r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w 2140
r2qk2r/1bppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w 2149
rnbqkbnr/ppp1pppp/8/3p4/3P4/3Q4/PPP1PPPP/RNB1KBNR b 2150
rnbqkbnr/ppp1pppp/8/3p4/3PP3/8/PPP2PPP/RNBQKBNR b 2151
rnbqkb1r/ppp1pppp/5n2/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w 2151
rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2p2/PPP3PP/R1BQKBNR w 2152
rnbqkb1r/ppp1pp1p/5np1/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2153
rnbqk2r/ppp1ppbp/5np1/8/2BP3P/2N2N2/PPP3P1/R1BQK2R b 2154
rnbqk2r/ppp1ppbp/5np1/4N3/2BP4/2N5/PPP3PP/R1BQK2R b 2155
rnbqkb1r/ppp2ppp/4pn2/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2156
rnbqkb1r/ppp2ppp/4pn2/8/3P4/2NB1N2/PPP3PP/R1BQK2R b 2157
rn1qkb1r/ppp1pppp/5n2/5b2/3P4/2N2N2/PPP3PP/R1BQKB1R w 2158
rn1qkb1r/ppp2ppp/4pn2/4N3/3Pb1P1/2N5/PPP4P/R1BQKB1R w 2159
rnb1kb1r/ppp1pppp/3q1n2/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2160
rnbqkb1r/pp2pppp/5n2/2p5/3P4/2N2N2/PPP3PP/R1BQKB1R w 2161
r1bqkb1r/ppp1pppp/2n2n2/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2162
rnbqkb1r/p1p1pppp/1p3n2/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2163
rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2Q2/PPP3PP/R1B1KBNR b 2164
r1bqkb1r/pppnpppp/5n2/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2165
rn1qkb1r/ppp1pppp/5n2/8/3P2b1/2N2N2/PPP3PP/R1BQKB1R w 2166
rnbqkb1r/pp2pppp/2p2n2/8/3P4/2N2N2/PPP3PP/R1BQKB1R w 2167
rnbqkb1r/pp2pppp/5n2/2p5/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2168
rnbqkb1r/ppp2ppp/5n2/4p3/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2169
rnbqkb1r/1pp1pppp/p4n2/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2170
r1bqkb1r/ppp1pppp/2n2n2/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2171
rnbqkb1r/ppp1pppp/5n2/8/3P4/2N1pP2/PPP3PP/R1BQKBNR w 2172
rnbqkb1r/pp2pppp/2p2n2/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2173
rn1qkb1r/ppp1pppp/5n2/5b2/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2174
rnbqkb1r/ppp2ppp/4pn2/8/3Pp3/2N2P2/PPP3PP/R1BQKBNR w 2175
rnbqkb1r/ppp2ppp/4pn2/8/3PP3/2N5/PPP3PP/R1BQKBNR b 2176
rnbqkbnr/ppp1pppp/8/8/3Pp3/5P2/PPP3PP/RNBQKBNR b 2177
rnbqkbnr/ppp1pppp/8/8/3Pp3/4B3/PPP2PPP/RN1QKBNR b 2178
rnbqkbnr/ppp1pppp/8/8/2BPp3/8/PPP2PPP/RNBQK1NR b 2179
rnbqkbnr/ppp2ppp/8/4p3/3Pp3/2N5/PPP2PPP/R1BQKBNR w 2180
rnbqkbnr/ppp2ppp/8/4P3/4p3/2N5/PPP2PPP/R1BQKBNR b 2181
rnbqkbnr/ppp2ppp/8/4p3/3PN3/8/PPP2PPP/R1BQKBNR b 2182
rnbqkbnr/ppp2ppp/8/4p3/3Pp3/2N5/PPP1NPPP/R1BQKB1R b 2183
rnbqkbnr/ppp2ppp/8/4p2Q/3Pp3/2N5/PPP2PPP/R1B1KBNR b 2184
rnbqkbnr/ppp2ppp/8/4p3/3Pp3/2N1B3/PPP2PPP/R2QKBNR b 2185
rnbqkbnr/ppp1p1pp/8/5p2/3Pp3/2N5/PPP2PPP/R1BQKBNR w 2186
rnbqkb1r/ppp1pppp/5n2/8/3Pp3/2N1B3/PPP2PPP/R2QKBNR b 2187
rnbqkbnr/pp2pppp/8/2p5/3Pp3/2N5/PPP2PPP/R1BQKBNR w 2188
rn1qkbnr/ppp1pppp/8/5b2/3Pp3/2N5/PPP2PPP/R1BQKBNR w 2189
rn1qkb1r/ppp1pppp/5n2/5b2/2BPp3/2N2P2/PPP3PP/R1BQK1NR b 2190
rnbqkb1r/ppp1pppp/5n2/6B1/3Pp3/2N5/PPP2PPP/R2QKBNR b 2191
rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w 433
rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b 433
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w 433
rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b 2192
rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w 2193
rnbqkbnr/pp2pppp/8/2Pp4/5B2/8/PPP1PPPP/RN1QKBNR b 2194
rnbqkbnr/pp2pppp/8/2pp4/3PPB2/8/PPP2PPP/RN1QKBNR b 2195
rnbqkbnr/pp2pppp/8/2p5/3PpB2/8/PPP2PPP/RN1QKBNR w 2196
rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b 492
rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w 492
rn1qkbnr/ppp1pppp/8/3p1b2/3P4/2N5/PPP1PPPP/R1BQKBNR w 2197
rn1qkbnr/ppp1pppp/8/3p4/3P2b1/2N5/PPP1PPPP/R1BQKBNR w 2198
rnbqk1nr/ppp1ppbp/6p1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w 2199
rnbqkbnr/pp2pppp/8/2pp4/3P4/2N5/PPP1PPPP/R1BQKBNR w 2200
rnbqkbnr/ppp2ppp/8/3pp3/3P4/2N5/PPP1PPPP/R1BQKBNR w 2201
rnbqkbnr/ppp1ppp1/8/3p3p/3P4/2N5/PPP1PPPP/R1BQKBNR w 2202
rnbqkb1r/ppp1pppp/5n2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b 2203
rnbqkbnr/ppp1pppp/8/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR b 2204
rn1qkbnr/ppp1pppp/8/3p2B1/3P2b1/8/PPP1PPPP/RN1QKBNR w 2205
rnbqkbnr/ppp1pppp/8/3p4/3P1P2/8/PPP1P1PP/RNBQKBNR b 2206
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b 2207
rnbqkbnr/ppp1pppp/8/3p4/3P2P1/8/PPP1PP1P/RNBQKBNR b 2208
rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b 2209
rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w 2209
rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w 2209
rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b 2210
rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b 2211
rn1qkb1r/ppp1pppp/5n2/3p1bB1/3P4/2N5/PPP1PPPP/R2QKBNR w 2211
rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/2N5/PPP1PPPP/R2QKBNR w 2212
rnbqkb1r/pp2pp1p/5p2/2pP4/4p3/2N5/PPP2PPP/R2QKBNR b 2213
rn1qkb1r/ppp1pppp/5n2/3p1bB1/3P4/2N2P2/PPP1P1PP/R2QKBNR b 2214
r1bqkb1r/pppnpppp/5n2/3p2B1/3P4/2N2N2/PPP1PPPP/R2QKB1R b 2215
r1bqkb1r/pppnpp1p/5np1/3p2B1/3P4/2N2N2/PPP1PPPP/R2QKB1R w 2216
rn1qkb1r/ppp1pppp/5B2/3p1b2/3P4/2N5/PPP1PPPP/R2QKBNR b 2217
rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2N1PN2/PPP2PPP/R2QKB1R b 2218
rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2219
rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w 2220
rnbqkbnr/pp2pppp/8/3p4/3p4/5NP1/PPP1PPBP/RNBQK2R b 2221
r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w 492
rnbqkbnr/pp2pppp/8/2pp4/3P4/5N2/PPP1PPPP/RNBQKB1R w 2222
rnb1kbnr/pp2ppp1/1qp4p/3p4/3P3B/5N2/PPP1PPPP/RN1QKB1R w 2223
rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b 2224
rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b 2224
r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPPN1PPP/R2QKB1R b 2224
r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R b 2224
rnb1k1nr/pp1pppbp/6p1/q7/3P1B2/5N2/PP2PPPP/RN1QKB1R w 2225
rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b 2226
rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w 2226
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w 2227
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b 2228
rn1qkb1r/pp2pppp/2p2n2/3p4/3P2b1/5NP1/PPP1PPBP/RNBQK2R w 2228
rn1qkb1r/pp3ppp/2p1pn2/3p4/3P2b1/5NP1/PPP1PPBP/RNBQ1RK1 w 2228
rnbqkb1r/p1p1pppp/5n2/1p1p4/2PP4/5N2/PP2PPPP/RNBQKB1R w 2229
rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b 2230
rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b 2231
rnbqkb1r/pp3ppp/4pn2/2pp2B1/3P4/4PN2/PPPN1PPP/R2QKB1R b 2231
r1bqkb1r/pp3ppp/2n1pn2/2pp2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R b 2231
r1bqkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P1PN2/PP3PPP/RN1QKB1R w 2231
r1bqkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R b 2231
r1bqk2r/pp1n1ppp/3bpn2/2pp2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R w 2231
r1bqk2r/pp1nbppp/4pn2/2pp2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R w 2231
r1bqkb1r/pp3ppp/2n1pn2/2pp2B1/3P4/2P1PN2/PP3PPP/RN1QKB1R w 2231
r1bqkb1r/pp3ppp/2n1pn2/2pp2B1/3P4/2PBPN2/PP3PPP/RN1QK2R b 2231
r1bqkb1r/pppn1ppp/4pn2/3p2B1/3P4/3BPN2/PPP2PPP/RN1QK2R b 2231
r1bqk2r/pppnbppp/4pn2/3p2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R b 2231
rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/5N2/PPP1PPPP/RN1QKB1R w 2232
rnbqkb1r/ppp1pp1p/5np1/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R w 2233
rnbqkb1r/ppp1pp1p/5np1/3p2B1/3P4/4PN2/PPP2PPP/RN1QKB1R b 2233
rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b 2234
rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/4PN2/PPP2PPP/RNBQKB1R w 2235
rnbqk2r/ppp1ppbp/5np1/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w 2236
rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w 2234
rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b 2234
rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/1P2PN2/P1P2PPP/RNBQKB1R b 2234
r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/1P2PN2/PBP2PPP/RN1QKB1R w 2234
r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/1P1BPN2/PBP2PPP/RN1QK2R b 2234
r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/1P2PN2/PBPN1PPP/R2QKB1R b 2234
rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R b 2237
rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/1P2PN2/P1PN1PPP/R1BQKB1R b 2230
rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/1P1BPN2/P1P2PPP/RNBQK2R b 2238
r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/1P1BPN2/PBP2PPP/RN1Q1RK1 w 2239
r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P4/1P1BPN2/PBP2PPP/RN1Q1RK1 w 2240
r1bq1rk1/pppn1ppp/3bpn2/3p4/3P4/1P1BPN2/PBP2PPP/RN1Q1RK1 b 2241
r1bq1rk1/pp1n1ppp/2pbpn2/3p4/3P4/1P1BPN2/PBP2PPP/RN1Q1RK1 w 2241
rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b 2242
rnbqkbnr/pp2pppp/8/2P5/2Pp4/8/PP2PPPP/RNBQKBNR w 2243
rnbqkbnr/pp2pppp/8/2pp4/2PP4/8/PP2PPPP/RNBQKBNR w 2244
rnbqkb1r/pp2pppp/5n2/2pP4/3P4/8/PP2PPPP/RNBQKBNR w 2245
rnb1kb1r/pp2pppp/8/q1PP4/4n3/8/PP3PPP/RNBQKBNR w 2246
rn1qkbnr/ppp1pppp/8/3p1b2/2PP4/8/PP2PPPP/RNBQKBNR w 2247
r2qkbnr/pp2pppp/2n5/8/Q2P4/8/PP2PPPP/RbB1KBNR w 2248
r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2249
rn1qkbnr/ppp1pppp/8/3p1b2/2PP4/1Q6/PP2PPPP/RNB1KBNR b 2250
rn1qkbnr/ppp2ppp/4p3/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b 2251
rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w 2252
rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/8/PP2PPPP/RNBQKBNR w 2253
rnbqkbnr/p1p1pppp/8/1p1p4/2PP4/8/PP2PPPP/RNBQKBNR w 2254
r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w 2255
r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b 2255
r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w 2255
r1bqkb1r/ppp2ppp/2n1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2255
r1bqkb1r/ppp2ppp/2n1pn2/3p4/2PP4/P1N2N2/1P2PPPP/R1BQKB1R b 2255
r1b1kbnr/ppp1pppp/2n5/3q4/3P4/8/PP2PPPP/RNBQKBNR w 2256
r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b 2257
r1bqkbnr/ppp2ppp/2n5/3pp3/2PP4/5N2/PP2PPPP/RNBQKB1R w 2258
r2qkbnr/ppp1pppp/2n5/3p4/2PP2b1/5N2/PP2PPPP/RNBQKB1R w 2259
r2qkbnr/ppp1pppp/2n5/3p4/Q1PP2b1/5N2/PP2PPPP/RNB1KB1R b 2260
r1bqkb1r/ppp1pppp/2n2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w 2261
r1bqkbnr/ppp2ppp/2n5/3pp3/2PP4/2N5/PP2PPPP/R1BQKBNR w 2262
rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w 2263
r1b1kbnr/ppp1qppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R w 2264
r1bqkbnr/ppp3pp/2n2p2/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R w 2265
rnbqk1nr/ppp2ppp/8/4P3/1bP5/4p3/PP1B1PPP/RN1QKBNR w 2266
r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b 2267
rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b 2268
rnbqkbnr/ppp2ppp/8/4P3/2PpP3/8/PP3PPP/RNBQKBNR b 2269
rnbqkbnr/pp3ppp/8/2p1P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w 2270
r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5NP1/PP2PP1P/RNBQKB1R b 2271
r2qkbnr/ppp2ppp/2n1b3/4P3/2Pp4/5NP1/PP2PP1P/RNBQKB1R w 2272
r2qkbnr/ppp2ppp/2n5/4Pb2/2Pp4/5NP1/PP2PP1P/RNBQKB1R w 2273
r2qkbnr/ppp2ppp/2n5/4P3/2Pp2b1/5NP1/PP2PP1P/RNBQKB1R w 2274
rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w 2275
rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b 2275
rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w 2275
rnbqkbnr/pp2pppp/2p5/3p4/2PPP3/8/PP3PPP/RNBQKBNR b 2276
rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b 2277
rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2P2/PP2P1PP/R1BQKBNR b 2278
rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b 2279
rnbqkbnr/pp3ppp/2p5/3pp3/2PP4/2N5/PP2PPPP/R1BQKBNR w 2280
rnbqkbnr/pp3ppp/2p5/3pp3/2PPP3/2N5/PP3PPP/R1BQKBNR b 2281
rnbqkb1r/pp2pppp/2p2n2/3p2B1/2PP4/5N2/PP2PPPP/RN1QKB1R b 2282
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP1NPPPP/R1BQKB1R b 2283
rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b 2284
rnbqkb1r/pp2pp1p/2p2np1/8/2pP4/5NP1/PP2PPBP/RNBQK2R w 2284
rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/5NP1/PP2PPBP/RNBQ1RK1 b 2284
r2qkb1r/pp1npppp/2p2n2/3p4/2PP2b1/5NP1/PP2PPBP/RNBQ1RK1 b 2284
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b 2285
rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w 2286
rn1qkb1r/pp1n1ppp/4p3/3pNb2/3P4/2N1P3/PP3PPP/R1BQKB1R w 2287
rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w 2288
rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2288
rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w 2277
rn1qkb1r/pp2pppp/5n2/3p1b2/3P4/2N1PN2/PP3PPP/R1BQKB1R b 2289
r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N2N2/PP2PPPP/R2QKB1R w 2290
rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b 2291
rnbqkb1r/1p2pppp/p1p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2292
rn1qkb1r/1p2pppp/p1p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2292
rnbqkb1r/1p2pppp/p1p2n2/2Pp4/3P4/2N2N2/PP2PPPP/R1BQKB1R b 2293
rnbqkb1r/pp2pppp/2p2n2/8/2pPP3/2N2N2/PP3PPP/R1BQKB1R b 2294
rnbqkb1r/p3pppp/2p2n2/1p2P3/2pP4/2N2N2/PP3PPP/R1BQKB1R b 2294
rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2295
rnb1kb1r/pp2pppp/1qp2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2296
rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b 2297
rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w 2298
rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b 2299
r1bqkb1r/pp2pppp/n1p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w 2300
rnbqkb1r/pp3ppp/2p1pn2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w 2301
rn1qkb1r/pp2pppp/2p2n2/8/P1pP2b1/2N2N2/1P2PPPP/R1BQKB1R w 2302
rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w 2303
rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP3N/2N5/1P2PPPP/R1BQKB1R b 2304
rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b 2305
r2qkb1r/pp2pppp/n1p2n2/4Nb2/P1pPP3/2N5/1P3PPP/R1BQKB1R b 2306
rn1qkb1r/pp3ppp/2p1pn2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R w 2307
rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R b 2308
r2qkb1r/pp2pppp/n1p2n2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R w 2309
rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w 2310
rnbqkbnr/ppp1pppp/8/8/Q1pP4/8/PP2PPPP/RNB1KBNR b 2311
rnbqkb1r/ppp1pppp/5n2/8/2pPP3/8/PP3PPP/RNBQKBNR w 2312
rnbqkbnr/p1p1pppp/8/1p6/2pPP3/8/PP3PPP/RNBQKBNR w 2313
rnbqkbnr/ppp2ppp/8/4p3/2pPP3/8/PP3PPP/RNBQKBNR w 2314
rnbqkbnr/ppp2ppp/8/4p3/2BPP3/8/PP3PPP/RNBQK1NR b 2315
r1bqkbnr/ppp1pppp/2n5/8/2pPP3/8/PP3PPP/RNBQKBNR w 2316
rnbqkbnr/pp2pppp/8/2p5/2pPP3/8/PP3PPP/RNBQKBNR w 2317
rnbqkbnr/p3pppp/8/1ppP4/2p1P3/8/PP3PPP/RNBQKBNR w 2318
rnbqkb1r/p3pppp/5n2/1ppP4/2p1P3/2N5/PP3PPP/R1BQKBNR w 2319
rnbqkbnr/ppp1pppp/8/8/2pP4/4P3/PP3PPP/RNBQKBNR b 2320
rnb1kbnr/ppp1qppp/8/8/2Bp4/PQ2P3/1P3PPP/RNB1K1NR b 2321
rnb1kbnr/ppp1qppp/8/8/2Bp4/1Q2PN2/PP3PPP/RNB1K2R b 2322
rnb1kbnr/ppp1qppp/8/8/2Bp4/1Q2P3/PP3PPP/RNB2KNR b 2323
rnb1kbnr/ppp1qppp/8/8/2Bp4/1Q2P3/PP1N1PPP/R1B1K1NR b 2324
rnbqkbnr/ppp1pppp/8/8/2pPP3/8/PP3PPP/RNBQKBNR b 2325
rnbqkbnr/ppp1p1pp/8/5p2/2pPP3/8/PP3PPP/RNBQKBNR w 2326
rnbqkbnr/1pp1pppp/p7/8/2pPP3/5N2/PP3PPP/RNBQKB1R b 2327
r1bqkbnr/pppnpppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R w 2328
rnbqkbnr/pp2pppp/8/2p5/2pP4/5N2/PP2PPPP/RNBQKB1R w 2329
rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b 2330
rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w 2331
rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w 2332
rnbqkbnr/1pp1pppp/p7/8/2pP4/5N2/PP2PPPP/RNBQKB1R w 2333
rn1qkbnr/1pp2ppp/p3p3/3P4/2B3b1/4PN2/PP3PPP/RNBQK2R b 2334
rnbqkbnr/2p1pppp/p7/1p6/2pP4/4PN2/PP3PPP/RNBQKB1R w 2335
rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w 2310
rnbqkb1r/ppp1pppp/5n2/8/Q1pP4/5N2/PP2PPPP/RNB1KB1R b 2336
rnbqkb1r/pp2pppp/2p2n2/8/2QP4/5N2/PP2PPPP/RNB1KB1R b 2336
rnbqkb1r/pp3ppp/2p1pn2/8/3P4/5N2/PPQ1PPPP/RNB1KB1R b 2336
rnbqkb1r/ppp2ppp/4pn2/8/2pPP3/2N2N2/PP3PPP/R1BQKB1R b 2310
rnbqkb1r/ppp2ppp/4pn2/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R b 2310
rnbqkb1r/1pp1pppp/p4n2/8/2pPP3/2N2N2/PP3PPP/R1BQKB1R b 2337
rnbqkb1r/pp3ppp/5n2/2ppP3/2p5/2N2N2/PP3PPP/R1BQKB1R b 2338
rnbqkb1r/ppp1pppp/5n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b 2339
rn1qkb1r/ppp1pppp/5n2/8/2pP2b1/4PN2/PP3PPP/RNBQKB1R w 2340
rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b 2330
rnbqkb1r/ppp1pp1p/5np1/8/2pP4/4PN2/PP3PPP/RNBQKB1R w 2341
rn1qkb1r/ppp1pppp/4bn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w 2342
rnbqkb1r/pp3ppp/4pn2/2p5/2BP4/4PN2/PP3PPP/RNBQK2R w 2343
rnbqkb1r/pp3ppp/4pn2/2p5/2BP4/4PN2/PP3PPP/RNBQ1RK1 b 2344
r1bqkb1r/pp3ppp/2n1pn2/2p5/2BP4/4PN2/PP3PPP/RNBQ1RK1 w 2345
rnbqkb1r/pp3ppp/4pn2/8/2Bp4/4PN2/PP3PPP/RNBQ1RK1 w 2346
rnbqkb1r/2p2ppp/p3pn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w 2347
rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w 2348
rnbqk2r/1pp1bppp/p3pn2/8/2BP4/4PN2/PP3PPP/RNBQ1RK1 w 2348
rnbq1rk1/ppp1bppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQ1RK1 w 2348
rnbq1rk1/ppp1bppp/4pn2/8/2BP4/2N1PN2/PP3PPP/R1BQ1RK1 b 2348
rnbqkb1r/1p3ppp/p3pn2/2p5/2BP4/4PN2/PP3PPP/RNBQ1RK1 w 2349
rnbqkb1r/1p3ppp/p3pn2/2p5/2BP4/2N1PN2/PP3PPP/R1BQ1RK1 b 2349
rnbqkb1r/1p3ppp/p3pn2/2p5/P1BP4/4PN2/1P3PPP/RNBQ1RK1 b 2350
rnbqkb1r/1p3ppp/p3pn2/2p5/2BPP3/5N2/PP3PPP/RNBQ1RK1 b 2351
rnbqk2r/1p3ppp/p3pn2/2b5/2B5/4PN2/PP3PPP/RNBQ1RK1 w 2352
rnbqkb1r/1p3ppp/p3pn2/2p5/2BP4/4PN2/PP2QPPP/RNB2RK1 b 2353
rnbqkb1r/5ppp/p3pn2/1pp5/2BP4/4PN2/PP2QPPP/RNB2RK1 w 2353
rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w 2354
rnbqkb1r/pp3ppp/2p1pn2/8/2QP4/5NP1/PP2PP1P/RNB1KB1R b 2354
rnbqkb1r/ppp2pp1/4pn1p/3p2B1/2PP4/5N2/PP2PPPP/RN1QKB1R w 2355
r1bqkb1r/pp1n1ppp/2p1pn2/3p2B1/2PP4/4PN2/PP1N1PPP/R2QKB1R b 2355
r1bqkb1r/pp1n1ppp/4pn2/2pp4/2PP4/3BPN2/PP1N1PPP/R1BQK2R w 2356
rnbqkb1r/pp3p1p/2p1pnp1/3p4/2PP4/4PN2/PP1N1PPP/R1BQKB1R w 2357
rnbqkb1r/pp4pp/2p1p3/3p1p2/2PPn3/3BPN2/PP1N1PPP/R1BQK2R w 2358
rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/5N2/PP2PPPP/RNBQKB1R w 2359
rnbqkbnr/pp3ppp/8/2pp2B1/3P4/5N2/PP2PPPP/RN1QKB1R b 2360
rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/5N2/PP2PPPP/RN1QKB1R b 2361
rnbqkb1r/pp3ppp/2p1pn2/6B1/2QP4/5N2/PP2PPPP/RN2KB1R b 2361
rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/5N2/PP2PPPP/RN1QKB1R w 2362
rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP1N1PPP/R1BQKB1R b 2363
r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/4PN2/PP1N1PPP/R1BQKB1R w 2363
rnbqkbnr/p1p2ppp/1p2p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2364
rnbqk1nr/ppp1bppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2365
rnbqk1nr/ppp1bppp/4p3/8/2PPp3/2N2P2/PP4PP/R1BQKBNR b 2366
rnbqkbnr/1pp2ppp/p3p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2367
rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b 2368
rnbqk1nr/5ppp/2p1p3/pp6/PbpP4/2N1PN2/1P1B1PPP/R2QKB1R w 2369
rnb1k1nr/p4ppp/1qp1p3/1p6/PbpP4/2N1PN2/1P1B1PPP/R2QKB1R w 2370
rnb1k1nr/p3qppp/2p1p3/1p6/PbpP4/2N1PN2/1P1B1PPP/R2QKB1R w 2371
rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2372
rnbqkbnr/pp4pp/2p1p3/3p1p2/2PP4/2N1P3/PP3PPP/R1BQKBNR w 2373
rnbqkbnr/pp4pp/2p1p3/3p1p2/2PP2P1/2N1P3/PP3P1P/R1BQKBNR b 2374
rnbqkbnr/pp3ppp/2p1p3/8/2PPp3/2N2P2/PP4PP/R1BQKBNR b 2375
rnbqkbnr/pp3ppp/2p1p3/3p4/2PPP3/2N5/PP3PPP/R1BQKBNR b 2376
rnbqk1nr/pp3ppp/2p1p3/8/1bPP4/2N5/PP3PPP/R1BQKBNR b 2377
rnbqk1nr/pp3ppp/2p1p3/8/1bPPN3/8/PP1B1PPP/R2QKBNR b 2378
rnbqkbnr/pp3ppp/2p1p3/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w 2379
rnbqkbnr/pp3ppp/2p1p3/8/2pP4/2N2NP1/PP2PP1P/R1BQKB1R b 2380
rnbqkbnr/pp3ppp/2p1p3/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R b 2381
rnbqkbnr/pp4pp/2p1pp2/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R w 2382
rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PP2PPPP/R1BQKBNR w 2383
r1bqk1nr/pp2bppp/2n5/2pp2B1/3P4/2N2N2/PP2PPPP/R2QKB1R w 2383
r1bqk2r/pp2nppp/2n5/2pp4/3P4/2N2N2/PP2PPPP/R2QKB1R w 2383
r1bqkb1r/1p3ppp/p1n2n2/2pp4/3P4/2N1PN2/PP2BPPP/R1BQK2R w 2383
rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2384
r1bqkbnr/p4ppp/2n5/1pP5/N2p4/5N2/PP2PPPP/R1BQKB1R w 2385
rnbqkbnr/pp3ppp/8/2pp4/3PP3/2N5/PP3PPP/R1BQKBNR b 2386
rnbqkbnr/pp3ppp/4p3/3P4/3p4/2N5/PP2PPPP/R1BQKBNR w 2387
r1bqkb1r/pp3ppp/2n1pn2/2pp4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2388
r1bqkb1r/pp3ppp/2n2n2/2pp4/3P4/2N1PN2/PP3PPP/R1BQKB1R w 2388
rnbqkbnr/p4ppp/8/1pP5/N2p4/8/PP2PPPP/R1BQKBNR w 2389
rnbqkbnr/pp3ppp/8/2pp4/3P4/2N2N2/PP2PPPP/R1BQKB1R b 2390
r2qkbnr/pp3ppp/2n1b3/3Q4/8/2N5/PP2PPPP/R1B1KBNR w 2391
r1bqkb1r/pp3ppp/2n2n2/2pp4/3P4/2N2NP1/PP2PP1P/R1BQKB1R w 2392
r1bqkbnr/pp3ppp/2n5/2pp4/3P4/2N2NP1/PP2PP1P/R1BQKB1R b 2393
r1bqkbnr/pp3ppp/2n5/3p4/2pP4/2N2NP1/PP2PP1P/R1BQKB1R w 2394
r1bqkbnr/pp3ppp/2n5/3p4/2pPP3/2N2NP1/PP3P1P/R1BQKB1R b 2395
r2qkb1r/pp3ppp/2n2n2/2pp4/3P2b1/2N2NP1/PP2PPBP/R1BQK2R w 2396
r1bqk2r/pp2bppp/2n2n2/2pp4/3P4/2N2NP1/PP2PPBP/R1BQK2R w 2397
rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b 2398
rnbqk2r/p1p2ppp/1p1b1n2/3p4/3P4/2N1PN2/PP3PPP/R1BQKB1R w 2398
rnbq1rk1/pp2bppp/2p2n2/3p4/3P4/2NBPN2/PP3PPP/R1BQK2R w 2398
r1bqk2r/ppp1bppp/2n2n2/3p2B1/3P4/2N1PN2/PP3PPP/R2QKB1R b 2398
rn1qk2r/ppp1bpp1/5n1p/3p4/3P2bB/2N1P3/PP3PPP/R2QKBNR w 2399
rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b 2400
rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w 2400
rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w 2400
r1bqk2r/pp1nbppp/2p2n2/3p2B1/3P4/2N1PN2/PP3PPP/R2QKB1R w 2400
r1bqkb1r/pppn1ppp/5n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b 2401
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b 2402
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2403
rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b 2404
r1bqkb1r/pppn1ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2405
rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b 2402
rnbq1rk1/p1p1bppp/1p2pn2/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w 2406
rnbq1rk1/pp3ppp/4pn2/2bp4/2P2B2/2N1PN2/PP3PPP/R2QKB1R w 2407
rnbq1rk1/pp2bppp/2p1pn2/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w 2408
r1bq1rk1/pppnbppp/4pn2/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w 2409
r1bq1rk1/pppnbppp/4pn2/2Pp4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b 2410
r1bqkb1r/pppn1pp1/4pn1p/8/2pP3B/2N2N2/PP2PPPP/R2QKB1R w 2411
rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N2N2/PPQ1PPPP/R3KB1R b 2412
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b 2413
rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2413
rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w 2414
rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b 2415
rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w 2416
rnbqk2r/ppp2ppp/4pn2/3p4/QbPP4/2N2N2/PP2PPPP/R1B1KB1R b 2417
r1bqk2r/pp1n1ppp/4pn2/2pp2B1/1bPP4/2N1PN2/PP3PPP/R2QKB1R w 2418
rnbqk2r/ppp2ppp/4pn2/6B1/1bpP4/2N2N2/PP2PPPP/R2QKB1R w 2419
rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2420
r1bqk2r/pp3ppp/2nbpn2/3p4/2PP4/P1N2N2/1P3PPP/R1BQKB1R w 2420
rnbqkb1r/pp3ppp/4pn2/2pp2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b 2421
r1bq1rk1/pp3ppp/2nbpn2/2pp4/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2422
r1bqkb1r/pp3ppp/2n1pn2/2pp4/2PP4/2NBPN2/PP3PPP/R1BQK2R b 2423
r1bqkb1r/pp3ppp/2n1pn2/2pp4/2PP4/2N2NP1/PP2PP1P/R1BQKB1R w 2420
rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b 2420
rnbqkb1r/pp3ppp/4p3/2pn4/3P4/2N2NP1/PP2PP1P/R1BQKB1R b 2420
r1bqkb1r/pp3ppp/2n1p3/2pn4/3P4/2N2NP1/PP2PPBP/R1BQK2R b 2420
rnbqkb1r/pp3ppp/4p3/2pn4/3PP3/2N2N2/PP3PPP/R1BQKB1R b 2424
rnbqkb1r/pp3ppp/4p3/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R b 2424
rnbqkb1r/pp3ppp/4p3/2pn4/3P4/2N1PN2/PP3PPP/R1BQKB1R b 2421
r1bqkb1r/pp3ppp/2n1p3/2pn4/3P4/2NBPN2/PP3PPP/R1BQK2R b 2425
rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2426
rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b 2427
rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/1QN2N2/PP2PPPP/R3KB1R b 2428
rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w 2429
rnbqkb1r/pp3ppp/2p1pn2/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R w 2430
rnbqkb1r/pp3ppp/2p1pn2/6B1/2pPP3/2N2N2/PP3PPP/R2QKB1R b 2431
rnbqkb1r/1p3ppp/p1p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2432
rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b 2433
r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2434
r1bq1rk1/pp1n1ppp/2pbpn2/3p4/2PP4/1PN1PN2/PB3PPP/R2QKB1R w 2434
r1bqkb1r/pp1n1ppp/2p1pn2/3pN3/2PP4/2N1P3/PP3PPP/R1BQKB1R b 2435
r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/2N1PN2/PPQ2PPP/R1B1KB1R b 2436
r1bqkb1r/p2n1ppp/1pp1pn2/3p4/2PP4/1PN1PN2/P1Q2PPP/R1B1KB1R b 2436
r2qkb1r/pb1n1ppp/1pp1pn2/3p4/2PP4/1PN1PN2/P1Q2PPP/R1B1KB1R w 2436
r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/1PN1PN2/P1Q2PPP/R1B1KB1R b 2436
r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PPP3/2N2N2/PPQ2PPP/R1B1KB1R b 2437
r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP2P1/2N1PN2/PPQ2P1P/R1B1KB1R b 2438
rnbqkb1r/pp4pp/2p1p3/3p1p2/2PPn3/2NBPN2/PP3PPP/R1BQK2R w 2439
r1bqk2r/pp1nbppp/2p1pn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R w 2440
r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R w 2441
r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/2NBPN2/PPQ2PPP/R1B1K2R b 2441
r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b 2433
r1bqk2r/pp1n1ppp/2p1pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQK2R w 2442
r1bqkb1r/p2n1ppp/2p1pn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w 2443
r1bqkb1r/pp1n1ppp/2p1pn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b 2444
rnbqkb1r/pp3ppp/4pn2/2pp2B1/2PP4/2N5/PP2PPPP/R2QKBNR w 2445
rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b 2446
rnbqkb1r/pp3ppp/4pn2/2pP2B1/3P4/2N5/PP2PPPP/R2QKBNR b 2447
rnb1kb1r/pp3ppp/1q2pn2/2pP2B1/3P4/2N5/PP2PPPP/R2QKBNR w 2448
rnbqkb1r/pp3ppp/4pn2/3p2B1/2PQ4/2N2N2/PP2PPPP/R3KB1R b 2449
r1bqkb1r/pp1n1ppp/2p1pn2/3p2B1/2PPP3/2N2N2/PP3PPP/R2QKB1R b 2450
r1bqkb1r/pp1n1ppp/2p1pn2/3p2B1/2PP4/P1N1P3/1P3PPP/R2QKBNR b 2451
r1bqk2r/pppn1ppp/4pn2/3p2B1/1bPP4/2N1P3/PP3PPP/R2QKBNR w 2452
r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w 2453
r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR b 2453
r1bqkb1r/pp1n1ppp/2p1pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR w 2453
r1b1kb1r/pp1n1ppp/2p1pn2/q2p4/2PP4/2N2N2/PP1BPPPP/2RQKB1R b 2454
r1bqkb1r/pp1n1ppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b 2354
r1b1kb1r/pp1n1ppp/2p1pn2/q2p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w 2455
r1b1kb1r/pp1n1ppp/2p1pn2/q2P2B1/3P4/2N1PN2/PP3PPP/R2QKB1R b 2455
r1b1kb1r/pp1n1ppp/2p1pB2/q2p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b 2456
r1b1kb1r/pp1n1ppp/2p1pn2/q5B1/2pP4/2N1P3/PP1N1PPP/R2QKB1R w 2457
r1b1kb1r/pp1n1ppp/2p1p3/q2n2B1/3P4/2N1PN2/PP3PPP/R2QKB1R w 2458
rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w 2354
rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b 2354
rnbqk2r/pp2bppp/2p1pn2/6B1/2BP4/2N1PN2/PP3PPP/R2QK2R b 2354
rnbqk2r/ppp1bppp/4pn2/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R w 2354
rnbqk2r/ppp1bppp/4pn2/6B1/2pPP3/2N2N2/PP3PPP/R2QKB1R b 2354
r1bq1rk1/ppp1bppp/2n1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w 2354
rnbqk2r/ppp1bppp/4p3/3p2B1/2PPn3/2N1P3/PP3PPP/R2QKBNR w 2459
rnbqk2r/ppp1bppp/4pB2/3p4/2PP4/2N5/PP2PPPP/R2QKBNR b 2460
rnbq1rk1/ppp1bpp1/4pn1p/8/2pP3B/2N2N2/PP2PPPP/2RQKB1R w 2461
rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/2RQKBNR b 2462
rnbq1rk1/ppp1bpp1/4pB1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b 2463
rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b 2464
rnbq1rk1/ppp1bpp1/4pn1p/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w 2462
rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b 2465
rnbq1rk1/ppp1bpp1/4p2p/3p4/2PPn2B/2N1PN2/PP3PPP/R2QKB1R w 2459
rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w 2466
r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w 2467
r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R b 2468
r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R w 2468
r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/1QN1PN2/PP3PPP/R3KB1R b 2469
r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PPQ2PPP/R3KB1R b 2470
r1bq1rk1/pp1nbppp/4pn2/2pp2B1/2PP4/2N1PN2/PPQ2PPP/R3KB1R w 2470
r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2N1PN2/PPQ2PPP/R3KB1R w 2470
r1bq1rk1/1ppnbppp/p3pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R w 2471
r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R b 2472
r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R w 2472
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/5P2/PP2P1PP/RNBQKBNR w 2473
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w 2474
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR w 2475
rnbqk2r/ppp1ppbp/6p1/3n4/3P4/6P1/PP2PPBP/RNBQK1NR w 2476
rnbqk2r/ppp1ppbp/6p1/3n4/3P4/5NP1/PP2PPBP/RNBQK2R b 2476
rnbqk2r/ppp1ppbp/1n4p1/8/3PP3/6P1/PP2NPBP/RNBQK2R b 2475
rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b 2475
rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/5NP1/PP2PPBP/RNBQ1RK1 b 2477
rnbq1rk1/ppp1ppbp/1n4p1/8/3P4/5NP1/PP2PPBP/RNBQ1RK1 w 2477
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b 2478
rnbq1rk1/ppp1ppbp/5np1/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w 2479
r1bq1rk1/ppp1ppbp/2n2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 2480
rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 2481
rnbq1rk1/pp2ppbp/5np1/3p4/3P4/5NP1/PP2PPBP/RNBQ1RK1 w 2482
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w 2483
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP2P1/2N5/PP2PP1P/R1BQKBNR b 2484
rnbqkb1r/pp2pp1p/6p1/2p3B1/2PPp3/8/PP1QPPPP/R3KBNR w 2485
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2P2/PP2P1PP/R1BQKBNR b 2486
rnbqkb1r/pp2pp1p/6p1/2pn4/N2P4/5P2/PP2P1PP/R1BQKBNR b 2487
rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b 2488
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP3P/2N5/PP2PPP1/R1BQKBNR b 2489
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/1QN5/PP2PPPP/R1B1KBNR b 2490
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b 2491
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR w 2492
rn1q1rk1/pp2ppbp/4bnp1/2Pp4/2P2B2/2N1P3/PP3PPP/2RQKBNR w 2493
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/2RQKBNR b 2494
rnb2rk1/pp2ppbp/5np1/q1Pp4/2P2B2/2N1P3/PP3PPP/2RQKBNR w 2495
rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w 2496
rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b 2497
rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w 2497
rnbqkb1r/ppp1pp1p/6p1/3n4/N2P4/8/PP2PPPP/R1BQKBNR b 2498
rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b 2499
rnbqk2r/ppp1ppbp/5np1/3p4/Q1PP4/2N2N2/PP2PPPP/R1B1KB1R b 2500
rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b 2501
rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w 2501
rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b 2502
rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b 2503
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b 2504
rn1q1rk1/pp2ppbp/2p2np1/3p1b2/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2505
rnbq1rk1/ppp1ppbp/5np1/3p4/1PPP4/2N1PN2/P4PPP/R1BQKB1R b 2506
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP1B1PPP/R2QKB1R b 2507
rn1q1rk1/pp2ppbp/2p2np1/3p4/2PP2b1/2NBPN2/PP3PPP/R1BQ1RK1 w 2508
rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b 2509
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b 2510
rnbq1rk1/ppp2pbp/4pnp1/3p4/2PP4/1QN1PN2/PP3PPP/R1B1KB1R w 2511
rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/1QN1PN2/PP3PPP/R1B1KB1R b 2512
rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b 2513
rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b 2513
r1bq1rk1/ppp1ppbp/2n2np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w 2514
rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w 2515
rnbq1rk1/p1p1ppbp/1p3np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w 2516
r1bq1rk1/ppp1ppbp/n4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w 2517
rnbq1rk1/pp2ppbp/2p2np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w 2518
rn1q1rk1/ppp1ppbp/5np1/8/2QPP1b1/2N2N2/PP3PPP/R1B1KB1R w 2519
rnbqkb1r/pppp1ppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR b 2520
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR w 2520
rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/6P1/PP2PP1P/RNBQKBNR w 2521
rnbqkb1r/pppp1ppp/4pn2/8/2PP4/1Q6/PP2PPPP/RNB1KBNR b 475
rnbqkb1r/pppp1ppp/4pn2/8/2PP2P1/8/PP2PP1P/RNBQKBNR b 2522
rnbqkb1r/pppp1ppp/4pn2/6B1/2PP4/8/PP2PPPP/RN1QKBNR b 2523
rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR b 2524
r1bqkb1r/pp3ppp/2n1pn2/2pp4/2PP4/5NP1/PP2PPBP/RNBQK2R w 2525
rnbqkb1r/ppp2ppp/4pn2/8/2pP4/6P1/PP2PPBP/RNBQK1NR w 2524
r1bqkb1r/pppn1ppp/4pn2/8/2QP4/6P1/PP2PPBP/RNB1K1NR b 2524
r1bqkb1r/1ppn1ppp/p3pn2/8/3P4/6P1/PPQ1PPBP/RNB1K1NR b 2526
rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b 2524
rnbqkb1r/pp3ppp/2p1pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w 2524
r1bqk2r/ppp2ppp/2n1pn2/8/QbpP4/5NP1/PP2PPBP/RNB1K2R w 2527
rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w 2528
rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w 2528
rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b 2529
rnbq1rk1/pp2bppp/2p1pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 2529
r1bq1rk1/pppnbppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 2529
r1bq1rk1/pppnbppp/4pn2/3p4/2PP4/5NP1/PPQ1PPBP/RNB2RK1 b 2529
rnbqkb1r/p2p1ppp/4pn2/1ppP4/2P5/5N2/PP2PPPP/RNBQKB1R w 2530
rnbqkb1r/p5pp/4pn2/1Ppp4/8/5N2/PP2PPPP/RNBQKB1R w 2531
rnbqkb1r/p2p1ppp/4pn2/1ppP2B1/2P5/5N2/PP2PPPP/RN1QKB1R b 2532
rnbqkb1r/p2p1pp1/5n1p/1ppP2B1/8/5N2/PP2PPPP/RN1QKB1R w 2533
rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b 2534
rnbqkb1r/1ppp1ppp/p3pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w 2535
rnbqkb1r/pppp1ppp/4p3/8/2PPn3/5N2/PP2PPPP/RNBQKB1R w 2536
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w 2537
rnbqk2r/pppp1ppp/4pn2/8/2PP4/5N2/PP1bPPPP/RN1QKB1R w 2538
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b 2539
r1bqk2r/pppp1ppp/2n1pn2/8/1bPP4/5N2/PP1BPPPP/RN1QKB1R w 2540
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/8/PP1NPPPP/RNBQKB1R b 2541
rnb1k2r/ppppqppp/4pn2/8/1bPP4/5N2/PP1BPPPP/RN1QKB1R w 2542
rnbqk2r/ppppbppp/4pn2/8/2PP4/5N2/PP1BPPPP/RN1QKB1R w 2543
rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP1BPPBP/RN1QK2R b 2543
rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP1BPPBP/RN1QK2R w 2543
rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP1BPPBP/RN1Q1RK1 b 2543
rnbqk2r/pp1p1ppp/4pn2/2p5/1bPP4/5N2/PP1BPPPP/RN1QKB1R w 2544
rnbqk2r/1ppp1ppp/4pn2/p7/1bPP4/5N2/PP1BPPPP/RN1QKB1R w 2545
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w 2546
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b 2547
rn1qkb1r/pbpp1p2/1p2p2p/6pn/2PP4/2N2NB1/PP2PPPP/R2QKB1R w 2548
rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P1N2N2/1P2PPPP/R1BQKB1R b 2549
rn1qkb1r/pbpp1ppp/1p2p3/8/2PPn3/P1N2N2/1P2PPPP/R1BQKB1R w 2550
rn1qkb1r/pbp2ppp/1p3n2/3p4/3P4/P1N2N2/1P2PPPP/R1BQKB1R w 2551
rn1qkb1r/pbpp1p1p/1p2pnp1/8/2PP4/P1N2N2/1P2PPPP/R1BQKB1R w 2552
rn1qkb1r/pbp2ppp/1p2p3/3n4/3P4/P1N2N2/1PQ1PPPP/R1B1KB1R b 2553
rn1qkb1r/pbp2ppp/1p2pn2/3p4/2PP4/P1N2N2/1P2PPPP/R1BQKB1R w 2554
rn1qk2r/pbppbppp/1p2pn2/8/2PP4/P1N2N2/1P2PPPP/R1BQKB1R w 2555
rn1qkb1r/pbp2ppp/1p2p3/3n4/3P4/P1N2N2/1P2PPPP/R1BQKB1R w 2556
rn1qkb1r/pbp2ppp/1p2p3/3n4/3P4/P1N1PN2/1P3PPP/R1BQKB1R b 2557
rn1qkb1r/pbp2ppp/1p2p3/3n4/3PP3/P1N2N2/1P3PPP/R1BQKB1R b 2558
rn1qkb1r/pbp2ppp/1p2p3/3n4/Q2P4/P1N2N2/1P2PPPP/R1B1KB1R b 2559
rn1qkb1r/pbp2ppp/1p2p3/3n4/3P4/P1N2N2/1P1BPPPP/R2QKB1R b 2560
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP1B2/5N2/PP2PPPP/RN1QKB1R b 2561
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b 2562
rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1PQ1PPPP/RNB1KB1R w 2563
rn1qk2r/pbpp1pp1/1p2pn1p/8/1bPP3B/2N2N2/PP2PPPP/R2QKB1R w 2547
rn1qkb1r/pb1p1ppp/1p2pn2/2p5/2PP4/3BPN2/PP3PPP/RNBQ1RK1 b 2564
rn1qk2r/pb1pbppp/1p2pn2/2p5/2PP4/3BPN2/PP3PPP/RNBQ1RK1 w 2564
rn1qkb1r/pb1p1p1p/1p2pnp1/2p5/2PP4/3BPN2/PP3PPP/RNBQ1RK1 w 2564
rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 b 2564
rn1qkb1r/pbp2ppp/1p2pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w 2564
rnbqk2r/p1p2ppp/1p1bpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b 2564
rn1q1rk1/pbp2ppp/1p1bpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2564
rnbq1rk1/p1p1bppp/1p2pn2/3p4/2PP4/1PN1PN2/P4PPP/R1BQKB1R w 2564
rnbq1rk1/p1p1bppp/1p2pn2/3p4/2PP4/1P1BPN2/P4PPP/RNBQK2R w 2564
rn1qk2r/pbpp1ppp/1p2pn2/8/2PP4/P3PN2/1P1Q1PPP/R1B1KB1R b 2564
rn1qk2r/pbpp1ppp/1p2pn2/8/1bPP4/4PN2/PP1N1PPP/R1BQKB1R w 2565
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/4PN2/PP3PPP/RNBQKB1R b 2566
rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/4PN2/PP3PPP/RNBQKB1R w 2566
rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/3BPN2/PP3PPP/RNBQK2R b 2566
rn1qkb1r/pbp2ppp/1p2pn2/3p4/2PP4/3BPN2/PP3PPP/RNBQK2R w 2566
rn1qkb1r/pb1p1ppp/1p2pn2/2p5/2PP4/3BPN2/PP3PPP/RNBQK2R w 2567
rn1qkb1r/pb1p1ppp/1p3n2/2pp2N1/2P5/6P1/PP2PPBP/RNBQK2R b 2568
rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b 2569
rn1qk2r/p1pp1ppp/bp2pn2/8/1bPP4/1P3NP1/P3PP1P/RNBQKB1R w 2570
rn1qk2r/p1ppbppp/bp2pn2/8/2PP4/1P3NP1/P2BPP1P/RN1QKB1R w 2571
rn2k2r/p1ppqppp/bp2pn2/8/1bPP4/1P3NP1/P2BPP1P/RN1QKB1R w 2572
rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w 2573
rn1qkb1r/p1pp1ppp/bp2pn2/8/Q1PP4/5NP1/PP2PP1P/RNB1KB1R b 2574
rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/1P3NP1/P3PP1P/RNBQKB1R b 2575
rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/1Q3NP1/PP2PP1P/RNB1KB1R b 2576
rn1qkb1r/pb1p1ppp/1p3n2/2pp4/2P4N/6P1/PP2PPBP/RNBQK2R b 2577
rn1qkb1r/pb1p1ppp/1p2pn2/2p5/2PP4/5NP1/PP2PPBP/RNBQK2R w 2578
rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w 2579
rn1qk2r/pbpp1ppp/1p2pn2/8/1bPP4/5NP1/PP2PPBP/RNBQK2R w 2580
rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/5NP1/PP1NPPBP/R1BQ1RK1 b 2580
rn1q1rk1/pbp2ppp/1p2pn2/3p4/1bPP4/5NP1/PP1NPPBP/R1BQ1RK1 w 2580
rn1q1rk1/1bpp1ppp/1p2pn2/p7/1bPP4/5NP1/PP1NPPBP/R1BQ1RK1 w 2580
rn1qk2r/pbppbppp/1p2pn2/8/2PP4/5NP1/PP1BPPBP/RN1QK2R w 2581
rn1qk2r/1bpp1ppp/1p2pn2/p7/1bPP4/5NP1/PP1BPPBP/RN1QK2R w 2582
rn1qk2r/pbppbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQK2R b 2583
rn1qk2r/pbppbppp/1p2pn2/8/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b 2584
rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 b 2585
rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/5NP1/PP2PPBP/RNBQR1K1 b 2586
rn1qk2r/pbppbppp/1p2p3/8/2PPn3/2N2NP1/PP1BPPBP/R2QK2R b 2587
rn1qk2r/pbppbppp/1p2pn2/8/2PP4/5NP1/PP2PPBP/RNBQK2R w 2588
r2q1rk1/pbppbppp/np2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2589
rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 b 2590
rn1q1rk1/pbp1bppp/1p2pn2/3p4/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2591
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w 2592
rnbqk2r/pppp1ppp/4pn2/8/1bPPP3/2N5/PP3PPP/R1BQKBNR b 2593
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N2P2/PP2P1PP/R1BQKBNR b 2594
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2NQ4/PP2PPPP/R1B1KBNR b 2595
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N3P1/PP2PP1P/R1BQKBNR b 2596
rnbq1rk1/pp1p1ppp/4pn2/2p5/1bPP4/2N2NP1/PP2PPBP/R1BQK2R b 2596
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N2N2/PP2PPPP/R1BQKB1R b 2597
rnbqk2r/pp1p1ppp/4p3/2pP4/1bP1n3/2N2N2/PP2PPPP/R1BQKB1R w 2598
rnbqk2r/pp1p1ppp/4pn2/2pP4/1bP5/2N2N2/PP2PPPP/R1BQKB1R b 2599
rnbqk2r/p2p1ppp/4pn2/1ppP4/1bP5/2N2N2/PP2PPPP/R1BQKB1R w 2600
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/1QN5/PP2PPPP/R1B1KBNR b 2601
r1bqk2r/pp1p1ppp/2n1p3/2P5/1bP5/1QN2N2/PP1nPPPP/R3KB1R w 2602
r1bqk2r/pp1p1ppp/2n1pn2/2P5/1bP5/1QN5/PP2PPPP/R1B1KBNR w 2603
r1bqk2r/pp1p1ppp/2n1p3/2n5/1bP5/1QN2N2/PP1BPPPP/R3KB1R w 2604
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR b 2605
rnbqk2r/pp3ppp/4pn2/2pP4/3P4/P1P2P2/4P1PP/R1BQKBNR b 2605
rnbqk2r/pp1p1ppp/4pn2/2p5/2PP4/P1P1P3/5PPP/R1BQKBNR b 2605
rnbqk2r/p2p1ppp/1p2pn2/2p5/2PP4/P1P1P3/5PPP/R1BQKBNR w 2606
rnbq1rk1/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR w 2605
rnbq1rk1/pppp1ppp/4pn2/8/2PP4/P1P1P3/5PPP/R1BQKBNR b 2605
r1bq1rk1/pp1p1ppp/2n1pn2/2p5/2PP4/P1PBP3/5PPP/R1BQK1NR w 2605
rnbqk2r/pppp1ppp/4pn2/6B1/1bPP4/2N5/PP2PPPP/R2QKBNR b 2607
rnbqk2r/p2p1pp1/4pn1p/1ppP4/1bP4B/2N5/PP2PPPP/R2QKBNR w 2608
rnbqk2r/pp3pp1/3ppn1p/2pP4/1bP4B/2N5/PP2PPPP/R2QKBNR w 2609
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR b 2610
rnbq1rk1/p1pp1ppp/1p2pn2/8/2PP4/P1Q5/1P2PPPP/R1B1KBNR w 2611
rnbq1rk1/p1pp1ppp/4pn2/1p6/2PP4/P1Q5/1P2PPPP/R1B1KBNR w 2612
r1bqk2r/ppp2ppp/2nppn2/8/1bPP4/2N2N2/PPQ1PPPP/R1B1KB1R w 2613
r1bqk2r/pppp1ppp/2n1pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR w 2614
r1bqk2r/pppp1ppp/2n1pn2/8/1bPP4/2N2N2/PPQ1PPPP/R1B1KB1R b 2614
r1bq1rk1/pppp1ppp/2n1pn2/8/1bPP4/2N1PN2/PPQ2PPP/R1B1KB1R b 2614
r1bqk2r/ppp2ppp/2nppn2/8/1bPP4/2N2N2/PPQBPPPP/R3KB1R b 2614
rnb1k2r/ppp2ppp/5n2/4pq2/1b1P4/2N2N2/PP2PPPP/R1BQKB1R w 2615
rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N5/PPQ1PPPP/R1B1KBNR w 2616
rnbqk2r/ppp2ppp/5n2/3p4/1b1P4/2N5/PPQ1PPPP/R1B1KBNR w 2616
rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N5/1PQ1PPPP/R1B1KBNR b 2616
r1bqk2r/ppp2ppp/2n1pn2/3p4/2PP4/P1Q5/1P2PPPP/R1B1KBNR w 2617
rnbqk2r/ppp2ppp/4p3/3p4/2PPn3/P1Q5/1P2PPPP/R1B1KBNR w 2618
rnbqk2r/pp3ppp/4pn2/2pp4/2PP4/P1Q5/1P2PPPP/R1B1KBNR w 2619
rnbqk2r/pp3ppp/4p3/2pp4/2PPn3/P7/1PQ1PPPP/R1B1KBNR w 2620
rnbqk2r/ppp2ppp/4p3/3p4/2PPn3/P7/1PQ1PPPP/R1B1KBNR b 2616
rnbqk2r/pp1p1ppp/4pn2/2p5/1bPP4/2N5/PPQ1PPPP/R1B1KBNR w 2621
rnbq1rk1/pp3ppp/4pn2/2pp4/1bPP4/2N1PN2/PPQ2PPP/R1B1KB1R w 2621
rnbqk2r/pp1p1ppp/4pn2/2P5/2P5/2b5/PPQ1PPPP/R1B1KBNR w 2622
rnbq1rk1/p2p1ppp/1p2pn2/2b5/2P5/P1N2N2/1PQ1PPPP/R1B1KB1R w 2623
rnbq1rk1/pp1p1ppp/4pn2/2P5/1bP5/2N5/PPQ1PPPP/R1B1KBNR w 2624
rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b 2625
r1bqk2r/pppp1ppp/2n1pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR w 2626
rnbqk2r/pp1p1ppp/4pn2/2p5/1bPP4/2N1P3/PP3PPP/R1BQKBNR w 2625
r1bqk2r/pp3ppp/2nppn2/2p5/2PP4/2PBPN2/P4PPP/R1BQK2R w 2627
rnbqk2r/pp1p1ppp/4pn2/2p5/1bPP4/2N1P3/PP2NPPP/R1BQKB1R b 2628
rnbq1rk1/pp1p1ppp/4pn2/8/1bPP4/P1N5/1P2NPPP/R1BQKB1R b 2629
rnbq1rk1/pp1p1ppp/4pn2/2P5/1b1P4/2N5/PP2NPPP/R1BQKB1R b 2630
rnbqk2r/p1pp1ppp/1p2pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR w 2631
rn1qk2r/pbpp1ppp/1p2pn2/8/1bPP4/2NBPN2/PP3PPP/R1BQK2R b 2631
rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/2NBPN2/PP3PPP/R1BQK2R w 2631
rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 b 2631
rn1q1rk1/pb1p1ppp/1p2pn2/2p5/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2631
rn1qk2r/pbpp2pp/1p2p3/5p2/1bPPn3/2NBPN2/PPQ2PPP/R1B1K2R w 2631
rnbqk2r/p1pp1ppp/1p2p3/8/1bPPn3/2N1PN2/PPQ2PPP/R1B1KB1R b 2631
rn1qk2r/pbpp1ppp/1p2p3/8/1bPPn3/2NBPN2/PP3PPP/R1BQK2R w 2632
rnbqk2r/p1pp1ppp/1p2pn2/8/1bPP4/2N1P3/PP2NPPP/R1BQKB1R b 2631
rnbqk2r/p1pp1ppp/1p2p3/8/1bPPn3/2N1P3/PP2NPPP/R1BQKB1R w 2633
rnbqk2r/p2p1ppp/1p2pn2/b1p5/2PP4/P1N1P3/1P2NPPP/R1BQKB1R w 2634
rn1qk2r/p1pp1ppp/bp2pn2/8/1bPP4/2N1P3/PP2NPPP/R1BQKB1R w 2635
rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR w 2636
rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP2NPPP/R1BQKB1R b 2637
rnbq1rk1/ppp2ppp/3bpn2/3p4/2PP4/P1N1P3/1P2NPPP/R1BQKB1R w 2638
rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR b 2636
rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2NBP3/PP3PPP/R1BQK1NR w 2639
r1bq1rk1/ppp2ppp/2n1pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 b 2640
rnbq1rk1/ppp2ppp/4pn2/3p4/2PP4/P1PBP3/5PPP/R1BQK1NR b 2641
rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N1PN2/PP3PPP/R1BQKB1R b 2592
rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2N1PN2/PP3PPP/R1BQKB1R w 2642
r1bq1rk1/ppp2ppp/2n1pn2/3p4/1bPP4/2N1PN2/PP1B1PPP/R2QKB1R w 2642
r1bq1rk1/ppp2ppp/2n1pn2/3p4/1bPP4/P1N1PN2/1P1B1PPP/R2QKB1R b 2642
rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/P1N1PN2/1P3PPP/R1BQKB1R b 2643
r1bq1rk1/ppp2ppp/2n1pn2/8/1bpP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2644
rnbq1rk1/p1p2ppp/1p2pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQK2R w 2645
rn1q1rk1/pbp2ppp/1p2pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2645
rnbq1rk1/pp3ppp/4pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQK2R w 2646
r1bq1rk1/pp1n1ppp/4pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2646
rnbq1rk1/p4ppp/1p2pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2647
r1bq1rk1/pp3ppp/2n1pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 w 2648
rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w 2649
rnbqkb1r/p1pppp1p/5np1/1p1P4/2P5/8/PP2PPPP/RNBQKBNR w 2650
rnbqkb1r/pppppp1p/5np1/3P4/2P5/8/PP2PPPP/RNBQKBNR b 2651
rnbqkb1r/pppppp1p/5np1/8/2PP4/5P2/PP2P1PP/RNBQKBNR b 2652
rnbqkb1r/pppp1p1p/5np1/4p3/2PP4/5P2/PP2P1PP/RNBQKBNR w 2653
rnbqkb1r/pppppp1p/5np1/8/2PP3P/8/PP2PPP1/RNBQKBNR b 2654
rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w 2655
rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b 2656
rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b 2657
rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b 2658
rnbqk2r/ppppppbp/5np1/8/1PPP4/5N2/P3PPPP/RNBQKB1R b 2659
rnbq1rk1/pp2ppbp/2pp1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w 2660
r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w 2661
rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PPQ1PPPP/RNB1KBNR b 2662
rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b 2663
rnb2rk1/pp2ppbp/1qpp1np1/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2664
rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b 2665
rnbqk2r/ppp1ppbp/3p1np1/6B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b 2666
r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N2NP1/PP2PPBP/R1BQK2R w 2667
rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2NP1/PP2PP1P/R1BQKB1R b 2668
rnb2rk1/pp2ppbp/2pp1np1/q7/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2669
rn1q1rk1/pp2ppbp/2pp1np1/5b2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2670
r2q1rk1/ppp1ppbp/2np1np1/5b2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2671
r2q1rk1/ppp1ppbp/2np1np1/8/2PP2b1/2N2NP1/PP2PPBP/R1BQ1RK1 w 2672
r1bq1rk1/ppp2pbp/2np1np1/4p3/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2673
r1bq1rk1/1pp1ppbp/p1np1np1/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2674
r1bq1rk1/1ppnppbp/p2p1np1/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2675
rnb1k2r/pp1pppbp/5np1/q1p5/2PP4/5NP1/PP2PPBP/RNBQK2R w 2676
rnbq1rk1/pp2ppbp/3p1np1/2p5/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w 2677
rnbq1rk1/pp2ppbp/3p1np1/2p5/2PP4/2N2NP1/PP2PPBP/R1BQK2R w 2678
rnbq1rk1/pp2ppbp/3p1np1/2p5/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 b 2679
r1bq1rk1/pppn1pbp/3p1np1/4p3/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w 2680
r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N2NP1/PP2PPBP/R1BQK2R w 2681
rnbqk2r/ppp1ppbp/3p1np1/6B1/2PPP3/2N5/PP3PPP/R2QKBNR b 2682
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP2NPPP/R1BQKB1R b 2683
rnbqk2r/ppppppbp/5np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b 2684
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR w 2684
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N1B2P/PP3PP1/R2QKBNR b 2685
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N4P/PP3PP1/R1BQKBNR b 2686
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N3P1/PP3P1P/R1BQKBNR b 2687
rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N3P1/PP2NPBP/R1BQK2R b 2688
rnbq1rk1/ppp1ppbp/3p1np1/6B1/2PPP3/2N5/PP2BPPP/R2QK1NR b 2689
rnbq1rk1/ppp1ppb1/3p1npp/6B1/2PPP3/2N5/PP2BPPP/R2QK1NR w 2690
r1bq1rk1/pppnppbp/3p1np1/6B1/2PPP3/2N5/PP2BPPP/R2QK1NR w 2691
r1bq1rk1/ppp1ppbp/n2p1np1/6B1/2PPP3/2N5/PP2BPPP/R2QK1NR w 2692
r1bq1rk1/pp2ppbp/n1pp1np1/6B1/2PPP3/2N5/PP1QBPPP/R3K1NR w 2693
r1bq1rk1/ppp1ppbp/2np1np1/6B1/2PPP3/2N5/PP2BPPP/R2QK1NR w 2694
rnbq1rk1/1pp1ppbp/p2p1np1/6B1/2PPP3/2N5/PP2BPPP/R2QK1NR w 2695
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP2BPPP/R1BQK1NR b 2696
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N1B3/PP2BPPP/R2QK1NR b 2697
rnbq1rk1/pp2ppbp/3p1np1/2p3B1/2PPP3/2N5/PP2BPPP/R2QK1NR w 2698
rnbq1rk1/pp2ppbp/3p1np1/2pP2B1/2P1P3/2N5/PP2BPPP/R2QK1NR b 2699
rnbq1rk1/pp2ppbp/3p1np1/2P3B1/2P1P3/2N5/PP2BPPP/R2QK1NR b 2700
rnbq1rk1/pp3pbp/3ppnp1/2pP2B1/2P1P3/2N5/PP2BPPP/R2QK1NR w 2701
rnbqk2r/ppp1ppbp/3p1np1/8/2PPPP2/2N5/PP4PP/R1BQKBNR b 2702
rnbq1rk1/pp2ppbp/3p1np1/2pP4/2P1PP2/2N2N2/PP4PP/R1BQKB1R b 2703
r1bqk2r/ppp1ppbp/n2p1np1/8/2PPPP2/2N5/PP4PP/R1BQKBNR w 2704
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPPP2/2N5/PP2B1PP/R1BQK1NR b 2702
rnbq1rk1/pp2ppbp/3p1np1/2p5/2PPPP2/2N2N2/PP2B1PP/R1BQK2R b 2705
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2P2/PP4PP/R1BQKBNR b 2706
rnbq1rk1/ppp1ppbp/3p1np1/6B1/2PPP3/2N2P2/PP4PP/R2QKBNR b 2707
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2P2/PP2N1PP/R1BQKB1R b 2708
rnbq1rk1/1p2ppbp/p1pp1np1/8/2PPP3/2NBBP2/PP4PP/R2QK1NR w 2709
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2P2/PP4PP/R1BQKBNR w 2710
rnbq1rk1/pp2ppbp/3p1np1/2p5/2PPP3/2N1BP2/PP4PP/R2QKBNR w 2711
rnbq1rk1/p1p1ppbp/1p1p1np1/8/2PPP3/2N1BP2/PP4PP/R2QKBNR w 2712
r1bq1rk1/1pp1ppbp/p1np1np1/8/2PPP3/2N1BP2/PP2N1PP/R2QKB1R w 2713
1rbq1rk1/ppp1ppbp/2np1np1/8/2PPP3/2N1BP2/PP2N1PP/R2QKB1R w 2714
r1bq1rk1/ppp1ppbp/2np1np1/8/2PPP3/2N1BP2/PP4PP/R2QKBNR w 2715
rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N1BP2/PP4PP/R2QKBNR w 2716
rnbq1rk1/pp3pbp/2pp1np1/4p3/2PPP3/2N1BP2/PP2N1PP/R2QKB1R w 2706
rnbq1rk1/ppp2pbp/3p1np1/3Pp3/2P1P3/2N1BP2/PP4PP/R2QKBNR b 2717
rnbq1rk1/pp3pbp/2pp1np1/3Pp3/2P1P3/2N1BP2/PP4PP/R2QKBNR w 2717
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N1BN2/PP3PPP/R2QKB1R b 2718
rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b 2719
rnbq1rk1/ppp1ppbp/3p1np1/6B1/2PPP3/2N2N2/PP3PPP/R2QKB1R b 2720
r1bq1rk1/ppp1ppbp/n2p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R w 2721
rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b 2722
rnbq1rk1/ppp2pbp/3p1np1/4P3/2P1P3/2N2N2/PP2BPPP/R1BQK2R b 2723
rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w 2722
rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N1BN2/PP2BPPP/R2QK2R b 2724
rnbq1rk1/ppp2pbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQK2R b 2725
rnbq1rk1/1pp2pbp/3p1np1/p2Pp3/2P1P3/2N2N2/PP2BPPP/R1BQK2R w 2726
r1bq1rk1/pppn1pbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQK2R w 2727
rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 b 2722
rnbq1rk1/pp3pbp/2pp1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w 2728
r1bq1rk1/ppp2pbp/n2p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w 2729
r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w 2730
rnbq1rk1/1pp2pbp/3p1np1/p3p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w 2731
r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w 2732
`;

const byPosition = new Map(POSITIONS.trim().split('\n').map((line) => {
  const [board, turn, name] = line.split(' ');
  return [`${board} ${turn}`, NAMES[name]];
}));

// De naam van de laatste bekende stelling in de partij, of null. fens: alle stellingen op volgorde.
export function openingName(fens) {
  for (const fen of fens.slice(0, 16).reverse()) {
    const name = byPosition.get(fen.split(' ').slice(0, 2).join(' '));
    if (name) return name;
  }
  return null;
}

// Hoeveel zetten van het begin nog bekende openingszetten zijn: tot de laatste stelling met een naam.
export const bookMoves = (fens) => fens.findLastIndex((fen) => byPosition.has(fen.split(' ').slice(0, 2).join(' ')));
