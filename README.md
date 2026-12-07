# Portefeuillewaardering

Webtool voor de waardering van assurantiekantoren en -portefeuilles. De tool is één HTML-bestand (`tool.html`), geen build-stap, geen server.

**Live:** https://jeroen-o.github.io/portefeuillewaardering/ (homepage) · [Tool](https://jeroen-o.github.io/portefeuillewaardering/tool.html) · [Handleiding](https://jeroen-o.github.io/portefeuillewaardering/handleiding.html)

## Functies

1. **Kantoor & invoer** – doorlopende provisie per branche, relaties/polissen, onverdiende provisie met stornorisico, directe beloning, volmachtaandeel, losse portefeuille vs. BV (aandelenwaarde = ondernemingswaarde ± liquide middelen/schulden).
2. **Import & analyse** – maatschappij-overzichten (.xls/.xlsx/.csv) inlezen met automatische kolomherkenning, termijn→jaarbedragen, branche-indeling, ontdubbeling op postcode + huisnummer, en klantanalyse: leeftijdsopbouw, regio (incl. aandeel in werkgebied koper), top-10-klantconcentratie, maatschappijspreiding.
   Kolomkoppelingen die u handmatig corrigeert worden per overzichtsindeling onthouden (kolomprofielen, alleen tijdens de sessie). Uit ingangsdata volgt een vervalschatting op basis van gemiddelde polisduur; uit renteherzieningsdata van hypotheken de verwachte vervolgadviezen per jaar.
3. **Historie & verval** – provisie over 5 jaar + royementen → berekend verval per branche, over te nemen in de parameters; vervalschatting uit polisduur.
4. **Waardering** – factormethode, rendementswaarde (DCF) en rentabiliteitswaarde, gewogen; parameterprofielen (standaard/conservatief/ruim) en bronvermelding per branche. Waarde van hypotheek-vervolgadvies (renteherzieningen × kans × fee). Gevoeligheidsanalyse (tornadografiek ±20% per aanname) en matrix verval × disconteringsvoet.
5. **Rentabiliteit** – genormaliseerde resultatenrekening (marktconforme ondernemersbeloning, eenmalige posten), rentabiliteitswaarde en EBITDA-multiple.
6. **Waardefactoren** – 12 waardeverhogende/-verlagende elementen met voorstellen uit cijfers, historie en import.
7. **Koopprijs & koper** – ineens, termijnen of winstrecht/earn-out (staffel, plafond/bodem, grondslag incl./excl. nieuwe productie, scenario's); koperperspectief met terugverdientijd, IRR, financiering en DSCR.
8. **Fiscaal** – indicatieve netto-opbrengst verkoper (IB met stakingsaftrek/MKB-vrijstelling/stakingslijfrente, BV met Vpb + box 2, of aandelenverkoop box 2), liquiditeitstekort, fiscaal voordeel goodwill-afschrijving koper. Alle tarieven aanpasbaar.
9. **Juridisch** – checklist overdracht (zorgplicht, concurrentie-/relatiebeding, art. 4:103 lid 4 Wft, HR 6-12-2019, HR Kolkman/Cornelisse, art. 6:159 en 7:662 BW, AVG).
10. **Vergelijken** – varianten vastleggen of scenariobestanden inladen en naast elkaar zetten (waarde, koopprijs, netto opbrengst, IRR koper).
11. **Documenten** – conceptbrief aan klanten en uitgangspunten (term sheet) koopovereenkomst, printbaar.

Elk tabblad heeft een uitklapbare uitleg; de juridische tab bevat ook veelgemaakte fouten bij overdrachten. Grafieken (provisieopbouw, kasstroom koper, leeftijdsopbouw, gevoeligheid) zijn inline SVG met tooltips.

**Demo:** de knop *Demo laden* vult de tool met een volledig fictieve, willekeurig gegenereerde portefeuille (geen echte klanten, kantoren of verzekeraars).

Rapport, brief en term sheet openen via `window.open()` (werkt ook in een iframe/Google Sites). Downloads (Excel, scenario) lopen in een ingebedde iframe via een nieuw venster, omdat de iframe-sandbox downloads vaak blokkeert. Excel-export met alle tabellen. Scenario's worden als JSON-bestand opgeslagen/geladen; er wordt geen browseropslag gebruikt. SheetJS is ingebouwd: de tool werkt volledig offline.

## Fiscale uitgangspunten

Standaardwaarden 2026: IB-toptarief 49,5%, MKB-winstvrijstelling 12,7%, stakingsaftrek € 3.630, Vpb 19% tot € 200.000 en daarboven 25,8%, box 2 24,5% tot € 68.843 en daarboven 31%. Controleer deze jaarlijks; alles is aanpasbaar in het tabblad Fiscaal.

## Tests

```bash
npm ci
npx playwright install chromium
npm test
```

De Playwright-tests (`tests/app.spec.js`) controleren: geen fouten en geen netwerkverzoeken, geen browseropslag, demo-waardering, Nederlandse getalnotatie, import van een in de test gegenereerd fictief overzicht, Excel-export en rapport, telefoonbreedte, en werking in een sandboxed iframe zoals bij Google Sites. GitHub Actions draait ze bij elke push naar `main`.

## Privacy

Bestanden worden uitsluitend lokaal in de browser verwerkt. Er worden geen externe bronnen geladen. Scenario's, rapport en Excel-export bevatten alleen geaggregeerde cijfers, geen klantnamen. Commit nooit portefeuilleoverzichten in deze repo (zie `.gitignore`).

## Disclaimer

Indicatieve waardering; standaardfactoren en vervalpercentages zijn voorbeeldwaarden die per dossier onderbouwd moeten worden. Geen juridisch of fiscaal advies.
