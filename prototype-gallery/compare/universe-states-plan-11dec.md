# Byggeplan: tilslut de fire "universe state"-komponenter (11. dec. 2026)

Floot-projekt: 81f79ce9-2b7c-433a-9c3e-bc27361741cc. Planen er skrevet ud fra en gennemlæsning. Der er ikke ændret, gemt eller testet noget i projektet.

## Kort fortalt

Appen har fire færdige byggeklodser til "universet", men ingen side bruger dem endnu:

- **Tom tilstand** (`UniverseEmptyState`): et mørkt stykke himmel med Orion, én rolig sætning og højst én knap.
- **Fejl** (`UniverseErrorState`): Orion fortæller, hvad der skete, hvorfor, og hvad du kan gøre nu. Den vises på glas med en ravgul kant og bruger aldrig rød.
- **Indlæser** (`UniverseLoading`): stjerner, der driver langsomt forbi. Den har hverken spinner eller procent.
- **Fremskridt** (`UniverseProgress`): et stjernebillede, der lyser op, efterhånden som du bliver færdig med trin. Den har hverken procentbjælke eller tal.

I dag viser siderne disse tilstande hver på sin måde: grå bjælker, "Opening your profile…", `<progress>`-bjælker og teksten "3 of 42 lessons done". Planen udskifter dem ét sted ad gangen. Udskiftningen sker **kun når universe-flaget er slået til**, så den klassiske app ikke ændrer sig.

Det må ikke røres:

- Orion-chatten (`pages/orion.tsx`). Den har samtykke-, grænse- og krisebeskeder, og krisesætningen skal blive, hvor den er.
- `pages/support.tsx` og alt andet med krise eller sikkerhed.
- Alt med betaling: membership, checkout og `withinTestBilling*`. Det er parkeret.

Hver ændring starter med en test, der fejler (rød). Først derefter bygges ændringen, så testen bliver grøn.

---

## 1. Komponenterne (API)

| Komponent | Props | Rolle/a11y | Bemærk |
|---|---|---|---|
| `components/UniverseEmptyState.tsx` | `sentence: string`, `action?: {label,to} \| {label,onClick}`, `className?` | ingen rolle; `data-universe-empty` | Har ingen egen tekst. Orion er dekorativ (`aria-hidden`). Højst én primær knap/link. |
| `components/UniverseErrorState.tsx` | `what`, `why`, `now`: string, `onRetry?`, `retryLabel?`, `className?` | `role="alert"`, `data-universe-edge="amber"` | Retry-knappens standardtekst er `withinLearningEntryCopy[lang].retry` ("Prøv igen"). |
| `components/UniverseLoading.tsx` | `label?`, `variant?: "block" \| "inline"`, `className?` | `role="status"`, `aria-live="polite"`, tekst i sr-only | Standardnavnet er `originCopy[lang].loading` ("Indlæser…"). Stjernerne står stille ved reduced motion. |
| `components/UniverseProgress.tsx` | `total`, `done`, `label`: string, `newest?: number`, `className?` | `<svg role="img" aria-label={label}>` | Tegner ingen tal, så **label skal bære tallet** ("3 af 42 lektioner færdige"). |

Alle fire har allerede specs i `helpers/universe{EmptyState,ErrorState,Loading,Progress}.spec.tsx`. Ifølge `include_references` er specs'ene de eneste steder, der henviser til komponenterne. Ingen side importerer dem.

Gatingen sker med `useUniverseFlag()` fra `helpers/withinUniverseFlag`. Flag off betyder, at den nuværende markup bevares uændret.

---

## 2. Steder der skal udskiftes

### A. UniverseLoading (indlæser)

| # | Fil | Nuværende kode (kort) | Erstatning (universe on) |
|---|---|---|---|
| L1 | `pages/within-academy.tsx:47` (bibliotek → program) | `<div className={styles.loading} role="status" aria-busy="true"><span className={styles.loadingBar}/>…<p>{ui.loadingProgramme}</p></div>` | `<UniverseLoading label={ui.loadingProgramme}/>` |
| L2 | `components/WithinDailyThought.tsx:81` (forside, "Tanker for i dag") | `<div className={styles.skeleton} role="status" aria-busy="true" aria-label={c.loading} data-thought-skeleton=""><span/><span/><span/></div>` | `<UniverseLoading label={c.loading}/>`. Behold `data-thought-skeleton` på en wrapper, hvis andre tests bruger den. |
| L3 | `pages/personal-profile.tsx:43` (profil) | `<p role="status">Opening your profile…</p>` | `<UniverseLoading label="Opening your profile…"/>` |
| L4 | `pages/sky.tsx:80-82` (Himlen, venter på konto) | `<div className={styles.waiting} data-sky-waiting="" aria-hidden="true"><div className={styles.emptySky}/>…` | `<UniverseLoading/>` (block) over Orion-scenen. Sæt `aria-busy` på siden som i dag. Bemærk: i dag er ventetilstanden `aria-hidden`. Hvis vi vil beholde, at den er tavs for skærmlæsere, skal den nye status gøres `aria-hidden` eller udelades. Det skal besluttes. |
| L5 | `components/WithinNextStep.tsx:83` (forsiden, "Næste skridt") | `{checking?<p className={styles.local} role="status">{d.checking}</p>:null}` | `<UniverseLoading variant="inline" label={d.checking}/>`, kun når `universe`. |

Under universe-flaget viser `WithinNextStep` dog altid `Stage1Card`, så L5 har lav værdi. Tag den sidst.

### B. UniverseErrorState (fejl)

| # | Fil | Nuværende kode (kort) | Erstatning |
|---|---|---|---|
| E1 | `pages/within-academy.tsx:39` | `<GlassCard><h2>{ui.loadErrorHeading}</h2><p role="alert">{ui.loadErrorBody}</p><Button onClick={()=>void query.refetch()}>{ui.loadErrorRetry}</Button></GlassCard>` | `<UniverseErrorState what={ui.loadErrorHeading} why={…} now={ui.loadErrorBody} onRetry={()=>void query.refetch()} retryLabel={ui.loadErrorRetry}/>`. Kræver en ny `why`-tekst i `withinUiCopy` på 4 sprog. |
| E2 | `components/WithinDailyThought.tsx:81` (pending-grenen) | `<div className={styles.pending}><Heading id="today-thought-title">{c.loadTitle}</Heading><p>{c.loadAdvice}</p><Button onClick={state.retry} …>{c.retry}</Button></div>` | `UniverseErrorState` med `what=c.loadTitle`, `now=c.loadAdvice`, `onRetry=state.retry`. **Risiko:** `id="today-thought-title"` er mål for `aria-labelledby` på forsiden og skal bevares, fx som en skjult heading eller ved at give `what` et id. `disabled={state.refreshing}` findes ikke på komponenten, så der skal enten tilføjes en prop, eller også accepterer vi dobbeltklik. |
| E3 | `pages/arrive.tsx:33` (Rejsen/Stage 1) | `const errorBox=error?<div className={styles.error} role="alert">{error}</div>:null;` | `UniverseErrorState what={error} why={…} now={…}`. `error` er i dag en fri streng fra `useStage1`, så why/now-tekster skal tilføjes der. **Undtag lektionsafspilleren** (linje 48), så en fejl ikke afbryder en igangværende øvelse visuelt. Brug den kun på oversigten (linje 55 og 64). |
| E4 | `pages/personal-profile.tsx:42-43` | `<h1>Your saved profile could not be opened.</h1><p>You can retry, or answer privately for this visit.</p><button …>Try again</button><button …>Use for this visit only</button>` | `UniverseErrorState` med `onRetry`. Den anden handling ("Use for this visit only") ligger uden for komponenten som sekundær knap, fordi komponenten kun har én retry. `<h1>` skal bevares for sidestrukturen, eventuelt som en visuelt skjult heading. |
| E5 | `components/WithinNextStep.tsx:84` | `<div className={styles.issue}><p role="status">{d.failed}</p><Button variant="outline" …>{d.retry}</Button></div>` | `UniverseErrorState` (universe on). **Risiko:** i dag er det `role="status"`, men komponenten er `role="alert"`, så den bliver mere påtrængende. Overvej at lade den blive som den er. |

Sky's "kontoen kunne ikke læses"-linje (`pages/sky.tsx:76-79`) er bevidst én rolig linje med `role="status"`. Den foreslås **ikke** ændret til alert.

### C. UniverseEmptyState (tom tilstand)

| # | Fil | Nuværende kode (kort) | Erstatning |
|---|---|---|---|
| T1 | `components/WithinProgrammeLibrary.tsx:115` (bibliotek, ingen resultater) | `<div className={styles.empty}><p>{libraryCopy.empty}</p></div>` | `<UniverseEmptyState sentence={libraryCopy.empty} action={{label:facet.clear,onClick:resetFilters}}/>` |
| T2 | `pages/sky.tsx:88-92` (Himlen uden stjerner) | `<div className={styles.empty} data-sky-empty=""><div className={styles.emptySky} aria-hidden="true"/><p>{skyText(language,"empty")}</p><Link … to="/">{skyText(language,"emptyLink")}</Link></div>` | `<UniverseEmptyState sentence={skyText(language,"empty")} action={{label:skyText(language,"emptyLink"),to:"/"}} className={…}/>`. Behold `data-sky-empty` på en wrapper. Sky er altid universe, så her er der ingen flag-gren. |
| T3 | `components/WithinWaitingForYou.tsx:36` ("Venter på dig", intet venter) | `<p className={styles.detail} data-waiting-quiet="" lang={h.lang}>{h.waitingQuiet}</p>` | `<UniverseEmptyState sentence={h.waitingQuiet}/>` uden handling. **Risiko:** kortet ligger allerede i en glasramme, så den mørke flade bliver en boks i en boks. Måske skal der en `compact`-className til. Tjek visuelt. |
| T4 | `pages/personal-profile.tsx:103-109` (profil-hub uden gemte profiler) | Sektionen "Your saved profiles" vises bare ikke, når der ikke er data | Valgfri: `<UniverseEmptyState sentence="No saved profile yet." action={{label:"Start",to:"/personal-profile?view=quick"}}/>`. Det kræver ny tekst og en beslutning fra ejeren, så den er lav prioritet. |

Orion-chattens tomme tilstand (`pages/orion.tsx:569-570`) bliver **ikke** ændret. Den har sin egen helt-figur, og den klassiske variant bærer krisesætningen (`data-orion-crisis-line`).

### D. UniverseProgress (fremskridt)

| # | Fil | Nuværende kode (kort) | Erstatning |
|---|---|---|---|
| P1 | `pages/arrive.tsx:61` (Rejsen, oversigt) | `<p className={styles.meta}>{overview.doneCount} of {overview.lessons.length} lessons done</p>` | `<UniverseProgress total={overview.lessons.length} done={overview.doneCount} label={`${doneCount} of ${n} lessons done`}/>`. **Risiko:** 42 lektioner giver et bredt SVG (cirka 1700 viewBox-enheder), men `max-width:28rem` skalerer det ned, så punkterne bliver meget små. Overvej i stedet at vise en uge (7 stjerner) eller den aktuelle uge. |
| P2 | `components/ControlRoomJourney.tsx:96` (control room-rejsen) | `<span>{done} of {total} done</span>` | `UniverseProgress` med samme label. Den gælder kun under control room-flaget, så den skal koordineres med det spor. |
| P3 | `pages/personal-profile.tsx:124-125` (profil-spørgsmål) | `<small>… · {index+1} OF {qs.length}</small><progress aria-label="Profile progress" max={qs.length} value={index+1}/>` | Erstat `<progress>` med `<UniverseProgress total={qs.length} done={index} newest={index-1} label={`Question ${index+1} of ${qs.length}`}/>`. Behold `<small>`-teksten. |
| P4 | `components/WithinQuestWorld.tsx:60` (keepsake efter lektion) | `<p>{progress.count} of {programme.lessons.length} places reviewed in {…}.</p>` | Tilføj `UniverseProgress` over teksten med `newest` = den netop gennemgåede lektion. Det passer til "en ny stjerne tændes". Teksten beholdes. |
| P5 | `components/WithinLearningView.tsx:177` | `<progress className={styles.r…}>` + `{summary.readCount} of {p.sessions.length}` | `UniverseProgress` under universe-flaget. |

---

## 3. Risici og afgrænsning

1. **Krise og sikkerhed:** rør ikke `pages/orion.tsx` (fejl-, samtykke-, grænse-, offline- og tom-tilstande), `pages/support.tsx`, `WithinStopLine`, safety-route eller noget med `crisis` i navnet.
2. **Betaling er parkeret:** udelad `pages/membership.tsx`, `pages/checkout-success.tsx`, `WithinMembershipInvitation`, alt `withinTestBilling*` og adgangskortene i `within-academy.tsx:37-38` (free/membership).
3. **Flag:** hver udskiftning sker kun under `useUniverseFlag()`. Flag off skal give byte-identisk markup. Lav en test for begge grene.
4. **Rolle-skift:** `status` → `alert` (E2, E5) gør skærmlæsere mere højlydte. Brug kun ErrorState, hvor der er tale om en egentlig fejl.
5. **Bevarede ankre:** `id="today-thought-title"`, `data-thought-skeleton`, `data-sky-empty`, `data-sky-waiting`, `data-waiting-quiet` og `data-route-focus` kan bruges af andre specs. Søg i `helpers/*.spec.tsx`, før ankrene fjernes.
6. **Sprog:** komponenterne har ingen egen tekst bortset fra "Indlæser…" og "Prøv igen". Nye `why`/`now`-linjer skal skrives på EN/DA/ES/DE i de eksisterende copy-helpers, og ejeren skal godkende teksten.
7. **Progress-bredde:** med mange trin (42 i Stage 1) bliver stjernerne små. Vælg en uge ad gangen, eller bed om en kompakt variant.
8. **Dobbelt glas:** EmptyState og ErrorState har egen baggrund. Inde i `GlassCard` eller glaskort skal de muligvis have en className uden baggrund.

---

## 4. Rød/grøn: tests der skrives først

Testene følger samme stil som de eksisterende specs (`@testing-library/react` og jasmine-spies, i `helpers/`). Hver test skal fejle, før ændringen laves.

| Spec | Hvad den asserter |
|---|---|
| `helpers/withinAcademyUniverseStates.spec.tsx` | Universe on og query pending: `[data-universe-loading-sky]` findes, og `role=status` har teksten `ui.loadingProgramme`. Query error: `role=alert` med `data-universe-edge=amber`, og et klik på retry kalder `refetch`. Flag off: de gamle `.loadingBar`-elementer findes, og `data-universe-edge` findes ikke. |
| `helpers/withinDailyThoughtUniverseStates.spec.tsx` | Loading under universe giver `UniverseLoading` med navnet `c.loading`. Fejl giver `role=alert`, `#today-thought-title` findes stadig, og retry kalder `state.retry`. Flag off: `[data-thought-skeleton]` som i dag. |
| `helpers/libraryUniverseEmpty.spec.tsx` | Med en søgning uden match vises `[data-universe-empty]` med præcis sætningen `libraryCopy.empty` (EN og DA), og der er én primær knap. Et klik nulstiller filtrene, så kortene vises igen. Flag off: den gamle `.empty`-div. |
| `helpers/skyUniverseStates.spec.tsx` | En sky med 0 stjerner giver `[data-universe-empty]` med link til `/` og `data-sky-empty` bevaret. Før kontoen svarer, findes `[data-universe-loading-sky]`. |
| `helpers/arriveUniverseProgress.spec.tsx` | En oversigt med `doneCount=3` giver `role=img` med label "3 of N lessons done" og præcis 3 `[data-universe-star=lit]`. Der findes intet `<progress>`. En `useStage1`-fejl på oversigten giver `role=alert` amber. I lektionsvisning (`?lesson=`) er der ingen ErrorState. |
| `helpers/personalProfileUniverseStates.spec.tsx` | Mens profilen åbner, vises `UniverseLoading` med navnet "Opening your profile…". Når den ikke kan åbnes, vises en alert med retry plus knappen "Use for this visit only". I spørgsmål 2 af N findes der intet `<progress>`, og `role=img` har labelen "Question 2 of N". |
| `helpers/universeStatesNotInSafety.spec.tsx` (vagt) | En statisk test: kildeteksten for `pages/orion.tsx`, `pages/support.tsx` og `pages/membership.tsx` indeholder ikke `UniverseErrorState`, `UniverseEmptyState`, `UniverseLoading` eller `UniverseProgress`. Det forhindrer, at de bliver koblet på ved et uheld. |

Rækkefølge: L1+E1 (academy) → T1 (bibliotek) → L2+E2 (forside-tanke) → T2+L4 (Himlen) → P1+E3 (Arrive) → L3+E4+P3 (profil) → resten (P4, P5, T3, E5, L5) efter et visuelt tjek.
