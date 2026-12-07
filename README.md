# Portefeuillewaardering

Webtool voor de waardering van assurantiekantoren en -portefeuilles. Eén HTML-bestand, geen build-stap, geen server.

**Live:** https://jeroen-o.github.io/portefeuillewaardering/

## Functies

1. **Kantoor & invoer** – doorlopende provisie per branche, relaties/polissen (particulier/zakelijk), onverdiende provisie met stornorisico, directe beloning (serviceabonnementen, fees), volmachtaandeel, losse portefeuille vs. BV.
2. **Import overzichten** – maatschappij-portefeuilleoverzichten (.xls/.xlsx/.csv) inlezen; automatische kolomherkenning (provisie, premie, branche, naam, polis, termijn), omrekening termijn- naar jaarbedragen, indeling in branches, ontdubbeling relaties, maatschappijconcentratie. Koppeling per blad aanpasbaar.
3. **Waardering** – factormethode en rendementswaarde (DCF met verval, indexatie, kosten, disconto), gewogen eindwaarde met bandbreedte.
4. **Waardefactoren** – waardeverhogende/-verlagende elementen (polisdichtheid, concentratie, dossierkwaliteit, zorgplichtrisico, relatiebeding …) met voorstel op basis van de cijfers.
5. **Koopprijs & betaling** – ineens, termijnen met rente, of winstrecht/earn-out met scenario's; contante waarde voor de verkoper.
6. **Juridisch & fiscaal** – checklist overdracht (zorgplicht, concurrentie-/relatiebeding, toestemming verzekeraars, activatransactie, AVG, fiscale aandachtspunten).

Rapport afdrukken opent via `window.open()` (werkt ook in een iframe/Google Sites). Scenario's worden als JSON-bestand opgeslagen/geladen; er wordt geen browseropslag gebruikt.

## Privacy

Bestanden worden uitsluitend lokaal in de browser verwerkt. Alleen de Excel-lezer (SheetJS) wordt van cdnjs geladen. Commit nooit portefeuilleoverzichten in deze repo (zie `.gitignore`).

## Disclaimer

Indicatieve waardering; standaardfactoren en vervalpercentages zijn voorbeeldwaarden die per dossier onderbouwd moeten worden. Geen juridisch of fiscaal advies.
