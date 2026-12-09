# Masterplan: fra prototype til TestFlight med Lektion 1

**Mål:** Den godkendte prototype (Dag og nat, med kontrolrummet, ikonbjælken, Hjem-karusellen, Journey og Lektion 1 med tegneserie og lyd) bygges ind i den rigtige WITHIN-app i Floot. Den publiceres, kommer i TestFlight, og du kan tage første lektion på din iPhone.

**Kilde til sandheden:** Prototypen https://claude.ai/artifact/5mZe24Q4ALB9NFPEpSowKF (version 1796781277-5f00), dens 204 tests og `prototype-gallery/owner-decisions.md`.

---

## Faste regler (gælder hele vejen)

- Én Floot-agent ad gangen. Floot opfinder intet. Manglende tekst bliver til `[[MISSING: id]]`.
- Beskyttede filer røres ikke:
  - Universe*, universe*, WithinEntryBoundary*, WithinHomeSky*, WithinShell*
  - pages/observatoriet*, WithinSignupAgreement, OrionAvatar*
  - helpers/originBundleBillingPolicy.tsx
- runBundleCheckoutGate køres aldrig.
- Prod er Supabase tdkh, aldrig scrwheg. Hemmeligheder printes aldrig.
- Medlemmer ser aldrig "Day N", "tomorrow", "today's lesson" eller streaks. Ingen Apple-varemærker.
- Red/green: testen skrives først og skal fejle, så bygges der.
- Er jeg i tvivl, træffer jeg en beslutning og logger den i owner-decisions.md, så du kan ændre den. Kun ting der ikke kan gøres om, stopper med ét spørgsmål.
- Før hver gated handling (publish, native build, ændring i prod-databasen) laves et checkpoint, og rollback logges først.
- Stage 3 (#70) er stadig sat på pause.

---

## Fase 0: Kortlægning (ændrer intet)

1. Læs Floot-projektet WITHIN (81f79ce9…): fillisten, ruter, flag og hvordan Hjem vises i dag.
2. Find hvor de beskyttede filer bruges, og find et sted vi må ændre (router, flag, ny side), hvor den nye oplevelse kan sættes ind uden at røre dem.
3. Find ud af, hvordan TestFlight blev lavet sidst (#63): workflow, EAS eller wrapper, build-nummer og hvem der trykker.
4. Find den eksisterende tabel for lektionsfremskridt i tdkh (kun læsning).
5. Lav et checkpoint "før Dag og nat" og log rollback.

**Leverance:** en kort kortlægning i owner-decisions.md. Den viser hvor vi sætter ind, hvad vi genbruger og hvad der mangler.

## Fase 1: Arkitektur (besluttes og logges)

- Alt nyt bygges som **nye filer** med præfikset `Dn` (Dag og nat), fx `components/DnRoom`, `DnBar`, `DnHome`, `DnJourney`, `DnLesson`, `DnCall`, `DnChat`.
- Den nye oplevelse ligger bag flaget `dagognat`. Det er slået til i TestFlight og kan slås fra med det samme (rollback uden kodeændring).
- Orions logik (chat, opkald, sikkerhed, krise-rute, samtykke) genbruges uændret. Vi skifter kun udseendet.
- Hvis det **kun** kan lade sig gøre ved at ændre en beskyttet fil, stopper jeg og stiller dig ét spørgsmål med en anbefaling.

## Fase 2: Aktiver

Disse filer uploades til `static/`:
- 4 himmelbilleder, kontrolrummet, Orion og 3 ikoner
- 18 billeder til Lektion 1
- 3 mp3-filer og cues.json

Alle filer tjekkes for størrelse og indlæsning, og der må ikke være nogen 404'er.

## Fase 3: Byggeriet

Hver del er én Floot-agent-runde. Testen skrives først og skal fejle, før der bygges. Du kan følge med i preview undervejs.

| # | Del | Godkendt når |
|---|---|---|
| a | **DnRoom**: kontrolrummet som baggrund på alle sider | Himlen bevæger sig altid. Aktive kugler lyser på alle sider, og indholdet i kuglerne bevæger sig altid. Lyset er dæmpet i chat. Rummet ses fra præcis samme vinkel og højde overalt. |
| b | **DnBar**: ikonbjælken (Hjem, Journey, Orion) | Den vises på alle sider, også under opkaldet, men ikke på selve Hjem. |
| c | **DnHome**: karusel | Zonen går fra ca. 8,6 % til 51 % af skærmen, med midten og et kig ind til hver side. Dagens tanke og Biblioteket har deres nuværende størrelse, og kortbunken er høj med swipe op/ned. |
| d | **DnJourney** | Et nyt medlem ser "0 of 36", "Lesson 1 · about 30 min" og Start, og resten er låst. |
| e | **DnLesson**: Lektion 1 | Lektionen har 4 trin og 16 tegneseriesider, med Liquid Glass over rummet. Velkomsten spiller 32 sekunder. Historien spiller 10 minutter med undertekster og kapitelmarkering, og "heard" sættes ved slut. Øvelse b har Orion-guidet lyd i 5 minutter. Fremskridt gemmes. Til sidst sendes man tilbage til Journey. |
| f | **DnChat / DnCall**: nyt udseende over den eksisterende Orion | Orion vises 2,1 gange større i opkaldet, og rummet står stille. Knapperne går fri af bjælken. Alle eksisterende Orion-tests skal stadig bestå. |
| g | Profil, kort og bibliotek | De har samme glas og samme rum som prototypen. |

## Fase 4: Data

- Fremskridt for Lektion 1 gemmes i den **eksisterende** tabel.
- Kræver det en ny tabel eller kolonne i tdkh, er det gated. Så stopper jeg med ét spørgsmål og har migration og rollback klar.

## Fase 4b: Gennemgang af hele appen fra start til slut

Når alle dele er bygget, går jeg hele appen igennem som et nyt medlem på iPhone.
- **Rejsen:** åbning → login → Hjem → Journey → Lektion 1 helt til ende → tilbage til Journey → Orion-chat → opkald → profil, kort og bibliotek.
- **Hvad jeg tjekker:**
  - Hver knap, hvert link og hvert swipe gør det, den siger.
  - Ingen blindgyder og ingen tomme skærme.
  - Tilbage-knapper og bjælken fører altid hjem.
  - Lyd stopper, når man forlader siden, og to lydspor spiller aldrig samtidig.
  - Fremskridt overlever genstart af appen.
  - Ingen fejl i konsol eller logs.
  - Tekster er de godkendte.
  - Kriseruten virker stadig i chat og opkald.
- Hver fejl rettes med det samme, test først, og så tages rejsen forfra.

**Godkendt når:** hele rejsen kan gennemføres 2 gange i træk på hver af de 3 telefonstørrelser, uden en eneste fejl.

## Fase 5: QA (skal være grønt før publish)

- Den fulde testpakke kører i Floot med typecheck, og alt er grønt.
- Preview tjekkes i 3 iPhone-størrelser, og der laves skærmbilleder side om side med prototypen.
- Der søges efter `[[MISSING`, "Day ", "tomorrow", "today's lesson" og "streak": der må være 0 fund, eller de står på en liste til dig.
- Lyd afspilles kun efter et tryk (iOS). Lyden skal også kunne afspilles med lydløs-knappen slået til.
- Ydelsen tjekkes på en ældre iPhone-størrelse, og blur (backdrop-filter) gøres lettere, hvis det hakker.

## Fase 6: Publish og TestFlight (gated, din ja er givet 9. dec.)

1. Lav et checkpoint og log rollback (forrige published version og flaget fra).
2. Publicér Floot-appen.
3. Lav et nyt TestFlight-build på samme måde som i #63. Hvis et trin kræver din telefon, din konto eller dit tryk, skriver jeg præcist hvad du (eller Orion) skal gøre.
4. Røgtest efter publish: login → Journey → Lektion 1 → lyd → tilbage.

## Fase 7: Rapport til dig

Den indeholder:
- TestFlight-buildnummer, og hvad du skal teste (tjekliste)
- Kendte begrænsninger: testlyden og kun Lektion 1
- Rollback i én linje
- Næste skridt

---

## Risici og hvad jeg gør ved dem

- **Beskyttede filer blokerer Hjem:** flag og ny rute. Ellers stiller jeg ét spørgsmål.
- **Lydfilerne er store (ca. 15 MB):** de streames med `preload=metadata` og hentes ikke på forhånd.
- **Liquid Glass hakker på ældre iPhones:** mindre blur og færre lag.
- **TestFlight kræver adgang, jeg ikke har:** jeg skriver præcise trin til dig eller Orion.
