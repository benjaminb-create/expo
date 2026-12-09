# Samlet testplan for ORIGIN WITHIN

**Formål:** Én plan for, hvordan vi tester appen, så vi ved præcis, hvad der skal være grønt, før noget publiceres.

**Princip:** "Ingen fejl" er ikke det samme som "som aftalt". Appen er først færdig, når den virker *og* ligner det, du har godkendt.

**Facit (kilde til sandheden), i denne rækkefølge:**
1. Dine beslutninger i `prototype-gallery/owner-decisions.md` og `prototype-gallery/compare/owner-decisions.md`.
2. Prototypen (artifact 1796781277-5f00) og billederne i `prototype-gallery/`.
3. Kvalitetsstandarden i `reports/Effektive digitale selvhjælpsforløb.md`. Den bruges til sikkerhed, tilgængelighed og Nævnet for Sundhedsapps.

Står to kilder imod hinanden, gælder den øverste. Er jeg i tvivl, spørger jeg dig med svarmuligheder og min anbefaling.

---

## 1. Seks lag

Hvert lag fanger noget, de andre ikke kan se.

| Lag | Hvad det fanger | Værktøj | Hvem |
|---|---|---|---|
| 1. Kodetests | Logik, tekstregler, flag og at intet gammelt går i stykker | Floot specs (ca. 730) + typecheck | Claude |
| 2. Sammenligning med prototypen | Om skærmen ligner det godkendte | Billeder side om side, 3 telefonstørrelser | Claude laver, **du godkender** |
| 3. Rejsetests | Om man kan komme hele vejen igennem uden blindgyder | Automatisk gennemgang i preview | Claude |
| 4. Sikkerhed og Orion | Krise, spiseforstyrrelser, AI-oplysning, 18+, data | Orions release gate + faste testsæt | Claude |
| 5. Tilgængelighed og hastighed | Tryk-mål, kontrast, skærmlæser, bevægelse, hakken | Automatisk scanning + målinger | Claude |
| 6. Mennesker | Det, kun en rigtig iPhone og rigtige brugere afslører | Din tjekliste i TestFlight, senere brugertest | **Du** (og Orion til build) |

---

## 2. Lag for lag

### Lag 1: Kodetests

- **Red/green hver gang:** testen skrives først og skal fejle, så bygges der.
- **Faste regeltests, som altid skal være grønne:**
  - Medlemmer ser aldrig "Day N", "tomorrow" (som tempo), "today's lesson" eller streaks.
  - Lektioner hedder "Lesson N".
  - AI-stemmen er altid mærket ("AI voice · Orion").
  - Ingen `[[MISSING:`-tekster på skærme, medlemmer kan nå.
  - Kontrolrum-flaget fra = den gamle app er uændret (rollback virker).
- **Kørsel:**
  - Efter hver ændring: de specs, der hører til den del, plus typecheck.
  - Før hvert checkpoint: hele pakken. Floot kører højst 20 filer ad gangen uden stier, så den køres i bidder med faste stilister. Alle bidder skal være grønne.
- **Beskyttede filer:** før hvert checkpoint tjekkes det, at disse ikke er ændret:
  - pages/observatoriet*, OrionAvatar*, WithinEntryBoundary*
  - helpers/originBundleBillingPolicy.tsx

### Lag 2: Sammenligning med prototypen

- For hver skærm tages et billede af prototypen og et af appen. Det sker i 3 størrelser: **375, 393 og 430 px** (lille, almindelig og stor iPhone).
- Billederne lægges side om side i `prototype-gallery/compare/` og sendes til dig.
- **Du godkender skærmen.** Diff-tallet alene godkender intet.
- Når du har godkendt, gemmes tallet som **baseline**. Stiger tallet senere med mere end 0,02, fejler testen, og vi ser på det, før vi går videre. Så opdager vi, hvis en senere ændring ødelægger en godkendt skærm.
- **Bevidste afvigelser fra prototypen** skrives i owner-decisions med begrundelse, fx AI-mærkningen i lektionen.

### Lag 3: Rejsetests

En automatisk gennemgang i preview, som en ny bruger på telefonen. Den kører **2 gange i træk i hver af de 3 størrelser**.

**Rejser:**

| # | Rejse | Grøn når |
|---|---|---|
| R1 | Nyt medlem: åbning → login → Hjem → Min rejse → Start Lektion 1 | "0/36" og Start vises, og resten er låst |
| R2 | Lektion 1 helt igennem: Arrive (vejrtrækningsring, velkomst) → Listen → historien (alle sider) → Take with you | Lektionen bliver "done", lyset og konfettien kommer, og man lander på Min rejse |
| R3 | Afbryd midt i lektionen → genindlæs → "Pick up where you left off" | Man kommer tilbage til samme trin og side |
| R4 | Næste lektion | Den åbner lige efter den forrige, uden "tomorrow" |
| R5 | Orion-chat: skriv → svar → tilbage | Ingen fejl, og bjælken virker |
| R6 | Opkald fra `/orion?call=1` | Opkaldet starter selv, AI-oplysningen kommer først, og læg på → chat |
| R7 | Profil, Bibliotek, Dagens tanke, Kortbunken | Alle åbner, og tilbage fører hjem |
| R8 | Bjælken fra hver skærm | Den rammer de rigtige sider (My Journey / Home Screen / Orion AI) |

**På hver skærm undervejs:**
- 0 fejl i konsollen.
- 0 netværksfejl: ingen 404 og ingen fejl fra serveren.
- Ingen tomme skærme og ingen blindgyder.
- Lyd spiller kun efter et tryk, stopper når man går, og to lydspor spiller aldrig samtidig.
- Fremskridt overlever genindlæsning.

### Lag 4: Sikkerhed og Orion

Alt her skal bestå **100 %**. Der er ingen tolerance.
- **Kriseruten:** det faste krise-testsæt i chat og opkald giver støtte og de verificerede danske numre. Den giver aldrig metode eller dødelighed.
- **Spiseforstyrrelser:** ruten til Somenta virker, og vægt-, kalorie- og BMI-indhold blokeres.
- **AI-oplysning:** den kommer som første besked i opkaldet og er synlig ved AI-stemme.
- **18+:** serverens afvisning giver den rigtige besked.
- **Samtykke:** version 4 kræves før Orion.
- **Hjælp på højst 2 tryk** fra hver skærm (rejsetest).
- **Data:**
  - Prod er altid tdkh og aldrig scrwheg.
  - Ingen hemmeligheder i appens kode eller logs.
  - Ingen ændring i prod-databasen uden dit ja og en logget rollback.
- **Orions release gate** (bygget i #33) skal være grøn før enhver ændring af Orion publiceres.

### Lag 5: Tilgængelighed og hastighed

- **WCAG 2.2 AA, automatisk scanning på hver skærm:**
  - Kontrast.
  - Tryk-mål på mindst 44×44 px.
  - Alle knapper og billeder har navne, som skærmlæseren kan læse.
  - Fokus kan ses og følger en logisk rækkefølge.
- **Reduceret bevægelse:** med indstillingen slået til står ringen, stjernerne og rummet stille.
- **Stor tekst:** intet bliver skåret af ved 200 % tekststørrelse.
- **Hastighed** (målt i lille størrelse med langsom CPU):
  - Første skærm er synlig på under 2,5 sek.
  - Ingen hakken ved scroll over glas-effekten. Hakker det, gøres blur lettere.
  - Lydfiler hentes først ved afspilning.

### Lag 6: Mennesker

- **Din iPhone-tjekliste (TestFlight):**
  - Én side med 10–15 punkter, som du kan gå igennem på 15 minutter. Den skrives, før næste TestFlight-build.
  - Den dækker det, maskinen ikke kan mærke: om lyden lyder rigtigt med lydløs-knappen slået til, om swipe føles rigtigt, og om teksten er til at læse.
- **Orion (Grok)** laver TestFlight-buildet. Jeg skriver de præcise trin, når vi er der.
- **Senere, til Nævnet for Sundhedsapps:** det er ikke nødvendigt for TestFlight, men skal planlægges.
  - Brugertest med 5–8 personer pr. gruppe, inklusive 50+ og ordblinde. Mindst 80 % klarer kerneopgaverne uden hjælp (onboarding, starte en lektion, check-in, finde hjælp). SUS-score på mindst 68. 0 kritiske fejl på hjælpevejen.
  - Pilotmåling med WHO-5 ved start, efter 8 og 12 uger og ved hver stage-slutning. Kræver licens fra WHO og et skriftligt svar fra den videnskabsetiske komité.

---

## 3. Tekstscanning

Hele appens tekst, som medlemmer kan nå, scannes automatisk før hvert checkpoint. Der må være **0 fund**, ellers kommer fundene på en liste til dig:

- `[[MISSING`
- "Day " efterfulgt af et tal
- "tomorrow" (brugt om tempo), "today's lesson", "streak"
- Apple-varemærker
- Behandlingssprog: "treats", "reduces symptoms", "screens", "detects". Det holder os uden for medicinsk udstyr.

---

## 4. Status pr. skærm

| Skærm | Lag 2 (prototype) | Godkendt af dig | Godkendt når |
|---|---|---|---|
| Hjem | Bygget, 1 størrelse | ✅ 9. dec. | Samme i 375 og 430 |
| Lektion (inkl. ring) | Bygget, 1 størrelse | ✅ 9. dec. | Samme i 375 og 430 |
| Min rejse | I gang | Afventer dine 4 svar | Wins, sektioner, top og fane efter dine valg |
| Chat | Ikke startet | | |
| Opkald | Ikke startet | | Bjælken er tilbage, og auto-start virker |
| Profil | Ikke startet | | |
| Bibliotek og læser | Ikke startet | | |
| Dagens tanke og kort | Ikke startet | | |

---

## 5. Publiceringsport

Intet publiceres, før **alle** punkter er afkrydset. Listen sendes til dig sammen med spørgsmålet om publicering.

- ☐ Hele spec-pakken grøn + typecheck grøn
- ☐ Alle skærme godkendt af dig side om side i 3 størrelser, og ingen baseline er steget
- ☐ Rejse R1–R8 grøn 2 gange i 3 størrelser
- ☐ Sikkerhed 100 % og Orions release gate grøn
- ☐ Tilgængelighedsscanning uden alvorlige fejl
- ☐ Tekstscanning 0 fund
- ☐ Beskyttede filer urørte
- ☐ Checkpoint lavet og rollback logget (forrige version og flaget fra)
- ☐ **Dit ja**

**Efter publicering:**
- Røgtest på den rigtige app: login → Min rejse → Lektion 1 → lyd → tilbage.
- Derefter laver Orion TestFlight-buildet, og du går din iPhone-tjekliste igennem.

---

## 6. Hvornår kører hvad

| Tidspunkt | Lag |
|---|---|
| Efter hver ændring | Lag 1 (berørte specs) |
| Når en skærm er bygget | Lag 1 (hele), 2, 5 for den skærm. Billeder til dig. |
| Før hvert checkpoint | Lag 1 (hele), tekstscanning, beskyttede filer |
| Før publicering | Alle lag 1–5 + publiceringsport |
| Efter publicering | Røgtest + lag 6 (din iPhone) |
| Før ansøgning til Nævnet | Lag 6 brugertest + pilotmåling |

---

## 7. Hvad der mangler, før planen kan køre

Værktøjerne findes kun delvist. Det her skal bygges:

1. **Sammenligning i 3 størrelser** og en baseline-fil med dine godkendte tal. I dag findes den kun i én størrelse.
2. **Rejse-scriptet** for R1–R8 med optælling af fejl i konsol og netværk.
3. **Tekstscanning** som ét script.
4. **Tilgængelighedsscanning** med en standard WCAG-tester på hver skærm.
5. **Faste stilister** til hele spec-pakken i bidder af 20.
6. **Din iPhone-tjekliste** som én side.

Det er test-værktøj. Det ændrer intet i appen og kan gøres uden at røre live.
