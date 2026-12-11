# Hvad lever kun på den gamle forside? (11. dec.)

Ejerens valg: "Map old-Home-only parts (Recommended)". Det her er kun en kortlægning. Der er ingen kodeændringer.

## Udgangspunkt
- `pages/_index.tsx`: kontrolrum til → `ControlRoomHome`. Kontrolrum fra og univers til → `WithinUniverseHome` (den gamle forside). Begge fra → den klassiske forside.
- `helpers/withinControlRoomFlag.tsx`: på produktionsadressen er kontrolrummet **altid** til (`CONTROL_ROOM_PRODUCTION=true`). Den gamle forside kan altså ikke ses i produktion.
- Kontrolrummets fanebjælke har tre steder: Home Screen, Orion AI og My Journey (`components/WithinShell.tsx:133-136`). Den gamle bjælke havde fem: Home, Sky, Orion, Explore og Me.

## Dele, der kun findes på den gamle forside
| Del | Fil | Findes i kontrolrummet? | Hvordan man ellers kommer derhen |
|---|---|---|---|
| Næste skridt / Stage 1-kort ("Continue · Lesson N") | `WithinNextStep` | Ja, via My Journey (`/arrive`), som har sit eget fortsæt-kort | Dækket |
| Tanke for i dag og refleksionskort | `WithinDailyThought`, `WithinDailyCardStack` | Ja, i karrusellen | Dækket |
| **Dagens rytme / Today-tjeklisten** (morgenintention, Daily 3, aftentjek, Energy compass) | `DailyRhythmHome` → `/daily-rhythm`, `/energy-compass` | Nej | `/daily-rhythm` har intet andet link. Energy compass ligger dybt i Explore |
| **Din himmel** (Stage 2: himlen, lysninger, quest-verdener) | `HomeSkyLink` → `/sky` | Nej | Intet link. Siden kan kun åbnes ved at skrive adressen |
| **Kompas-tjek ind** | link i dagens kort → `/kompasset` | Nej | Kun via Orion-chattens "Check in"-knap |
| **Observatoriet** (aftenstedet) | `HomeObservatoryLink` → `/observatoriet` | Nej | Kun fra Sound studio, som ligger dybt i Explore |
| **Explore** (`/programmes`, med Wins, Energy compass, Sound studio og kortpakker) | "More to explore"-linket og den gamle fane | Nej, ingen fane | Kun via Indstillinger → privatlivskortet → "programmes". Wins kan også nås fra My Journey |
| Waiting for you (breve til dig selv er klar) | `WithinWaitingForYou` | Nej | Brevet linker til `/arrive`; det er ikke tjekket, om My Journey selv viser "brev klar" |
| First Light-tilbud | `WithinFirstLightAdopt` | Nej | Ikke tjekket |
| Orion som følgesvend og buddy-række | `HomeOrionCompanion`, `OrionBuddyRow` | Delvist: Orion-hologrammet åbner Write/Call | Buddy-arket (om Orion) ikke andre steder |

## Hvad det betyder for dagens arbejde
- L4 (Himlen venter med drivende stjerner): virker, men `/sky` kan ikke nås fra kontrolrummet.
- L5 (ingen "Getting your saved practices…"-linje): kun på den gamle forside, så det ses ikke i produktion.
- T3 ("Waiting for you" med svag stjerne): kun på den gamle forside, så det ses ikke i produktion.

## Det vigtigste
Hvis kontrolrummet udgives, som det er nu, mister brugerne den direkte vej til Dagens rytme, Himlen, Kompasset, Observatoriet og Explore. Det er funktioner, du allerede har godkendt. Det er en beslutning for ejeren, før der udgives.
