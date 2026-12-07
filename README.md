# Portefeuillewaardering

Webtool voor de waardering van assurantiekantoren en -portefeuilles. Eén HTML-bestand, geen build-stap, geen server.

**Live:** https://jeroen-o.github.io/portefeuillewaardering/

## Functies

1. **Kantoor & invoer** – doorlopende provisie per branche, relaties/polissen, onverdiende provisie met stornorisico, directe beloning, volmachtaandeel, losse portefeuille vs. BV (aandelenwaarde = ondernemingswaarde ± liquide middelen/schulden).
2. **Import & analyse** – maatschappij-overzichten (.xls/.xlsx/.csv) inlezen met automatische kolomherkenning, termijn→jaarbedragen, branche-indeling, ontdubbeling op postcode + huisnummer, en klantanalyse: leeftijdsopbouw, regio (incl. aandeel in werkgebied koper), top-10-klantconcentratie, maatschappijspreiding.
3. **Historie & verval** – provisie over 5 jaar + royementen → berekend verval per branche, over te nemen in de parameters.
4. **Waardering** – factormethode, rendementswaarde (DCF) en rentabiliteitswaarde, gewogen; parameterprofielen (standaard/conservatief/ruim) en bronvermelding per branche.
5. **Rentabiliteit** – genormaliseerde resultatenrekening (marktconforme ondernemersbeloning, eenmalige posten), rentabiliteitswaarde en EBITDA-multiple.
6. **Waardefactoren** – 12 waardeverhogende/-verlagende elementen met voorstellen uit cijfers, historie en import.
7. **Koopprijs & koper** – ineens, termijnen of winstrecht/earn-out (staffel, plafond/bodem, grondslag incl./excl. nieuwe productie, scenario's); koperperspectief met terugverdientijd, IRR, financiering en DSCR.
8. **Fiscaal** – indicatieve netto-opbrengst verkoper (IB met stakingsaftrek/MKB-vrijstelling/stakingslijfrente, BV met Vpb + box 2, of aandelenverkoop box 2), liquiditeitstekort, fiscaal voordeel goodwill-afschrijving koper. Alle tarieven aanpasbaar.
9. **Juridisch** – checklist overdracht (zorgplicht, concurrentie-/relatiebeding, art. 4:103 lid 4 Wft, HR 6-12-2019, HR Kolkman/Cornelisse, art. 6:159 en 7:662 BW, AVG).
10. **Documenten** – conceptbrief aan klanten en uitgangspunten (term sheet) koopovereenkomst, printbaar.

**Demo:** de knop *Demo laden* vult de tool met een volledig fictieve, willekeurig gegenereerde portefeuille (geen echte klanten, kantoren of verzekeraars).

Rapport, brief en term sheet openen via `window.open()` (werkt ook in een iframe/Google Sites). Excel-export met alle tabellen. Scenario's worden als JSON-bestand opgeslagen/geladen; er wordt geen browseropslag gebruikt. SheetJS is ingebouwd: de tool werkt volledig offline.

## Privacy

Bestanden worden uitsluitend lokaal in de browser verwerkt. Er worden geen externe bronnen geladen. Scenario's, rapport en Excel-export bevatten alleen geaggregeerde cijfers, geen klantnamen. Commit nooit portefeuilleoverzichten in deze repo (zie `.gitignore`).

## Disclaimer

Indicatieve waardering; standaardfactoren en vervalpercentages zijn voorbeeldwaarden die per dossier onderbouwd moeten worden. Geen juridisch of fiscaal advies.
