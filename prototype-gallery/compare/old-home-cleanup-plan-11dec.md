# Plan: oprydning af den gamle forside (11. dec.)

Ejerens valg: "Plan old-Home cleanup (Recommended)". Dette er kun en plan. Der er ingen kodeændringer, og intet slettes uden ejerens ja.

## Udgangspunkt
- `pages/_index.tsx` viser kontrolrummet, hvis det er slået til. Ellers vises universe-forsiden (`WithinUniverseHome`), hvis universet er slået til, og ellers den klassiske forside (`ClassicHome`). I produktion er begge flag altid slået til, så brugerne ser kun kontrolrummet.
- I testkørslen er begge flag slået fra som standard. Derfor tester ca. 16 testfiler stadig de gamle forsider.

## Kode, der kun bruges af de gamle forsider
I alt ca. 21 filer og ca. 950 linjer. Dertil kommer ca. 20 linjer `ClassicHome` og 25–30 linjer gammel fanebjælke i `WithinShell.tsx`.

| Del | Fil(er) | Når kontrolrummet den? | Risiko |
|---|---|---|---|
| Universe-forsiden og dens links til Himlen, Observatoriet, Kompasset og Explore | `WithinUniverseHome` (+css, example) | Ja. My Journey har linkene nu | Ingen |
| Klassisk forside | `ClassicHome` i `pages/_index.tsx`, `_index.module.css` | Ikke relevant | Ingen |
| Næste skridt-kort (Stage 1 / RESET-genoptag) | `WithinNextStep` (+css) | Stage 1: ja (My Journey). Gammelt RESET-genoptag-kort: nej | Læser medlemskab (kun adgang, ikke betaling) |
| Observatorie-scene og stjernestribe på forsiden | `WithinHomeSky`, `WithinSkyStrip` (+css) | Delvist (/observatoriet om aftenen) | Ingen |
| "Waiting for you" (breve til dig selv er klar) | `WithinWaitingForYou` (+css) | **Nej** | Ingen |
| Orion spørger om sit navn | `OrionBuddyRow` (+css) | **Nej** | Ingen |
| "Om Orion"-ark: skift navn og **"få Orion til at glemme"** | `OrionBuddySheet`, `HomeOrionCompanion`, `OrionBuddyProvider`, `orionBuddyProgress`, `orionBuddyTalk` | **Nej** | **Privatliv**: den eneste knap i appen, der sletter Orions hukommelse. Ellers sker det kun ved at eksportere eller slette kontoen |
| Flyt gæstelys ind på kontoen efter First Light | `WithinFirstLightAdopt` (+css) | **Nej** | **Kontodata**: den eneste kode i appen, der flytter gæstedata ind på kontoen |

Hverken krise/sikkerhed, samtykke, betaling (`withinTestBillingStore`/`withinTestBillingSnapshot`), login eller Orion-chatten ligger i disse filer.

## Vigtigt fund (bør løses før udgivelse, uanset oprydning)
1. **"Få Orion til at glemme" kan ikke nås i produktion.** Det er en privatlivsknap. Den bør have en vej fra kontrolrummet, fx i Profil eller i Orion-fanen.
2. **Gæstelys fra First Light flyttes ikke ind på kontoen i produktion**, fordi det kun sker på den gamle forside. Et nyt medlem, der har prøvet First Light som gæst, mister derfor sine lys.
3. "Waiting for you"-beskeden om breve og Orions navnespørgsmål ses ikke i produktion.

## Forslag til rækkefølge (hvert trin kræver ejerens ja)
1. **Flyt det, der mangler**: "Om Orion" med navn og glem-knap, flytning af gæstelys og brev-beskeden. Det sker med test først, og der kommer ingen ny tekst uden godkendelse.
2. **Flyt testene**: de ca. 16 testfiler skal teste kontrolrummet i stedet for de gamle forsider.
3. **Fjern** derefter de gamle forsider, de gamle fanebjælker i `WithinShell` (fem og fire faner) og deres CSS, i én checkpoint, så det kan rulles tilbage.
4. Kør hele testsamlingen og kvalitetstjekket igen.
