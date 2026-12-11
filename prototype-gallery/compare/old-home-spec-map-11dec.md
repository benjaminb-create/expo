# Gamle Home-specs → kontrolrum (kortlægning, 11. dec.)

Kortet viser hver test, der renderer `WithinUniverseHome`, `ClassicHome` eller komponenter, der kun bruges der (WithinNextStep, WithinWaitingForYou, OrionBuddyRow, WithinHomeSky, WithinDailyCardStack, de gamle 4/5-fanebjælker i WithinShell), og hvad der skal ske med testen, når de gamle Homes fjernes. Alt er læst direkte i Floot-projektet (kun læsning, ingen tests kørt). Klasser: MOVE (flyt til kontrolrummet), DUPLICATE (findes allerede i en CR-spec), DIES (kun gammel Home), GAP (bør findes, men har intet sted i CR), NOT-HOME (testen rører ikke Home).

**Vigtig flag-regel:** `useControlRoomFlag` returnerer `universe&&on`, så kontrolrummet gælder kun, når universe-flaget også er slået til. Specs uden flag renderer `ClassicHome` (`[data-woodland-home]`); specs med kun universe slået til renderer `WithinUniverseHome` (`[data-universe-home]`, `[data-home-block]`).

CR-selectors, der henvises til nedenfor (fra `ControlRoomHome.tsx`, `ControlRoomJourney.tsx`, `ControlRoomProfileOrion`):
- Home: `[data-control-room-home][data-cr-no-bar]`, `button[data-cr-tablet]` (aria "Today") → dialog `[data-cr-today-sheet]` med `DailyRhythmHome` (`[data-daily-rhythm]`), `[data-cr-carousel]` (thought-slide h2 "Thought for today" + knappen "Reflect" → dialog med `<WithinDailyThought compact/>`; `[data-cr-deck]`/`[data-cr-deck-card]`; `[data-cr-lib-item]`), `[data-cr-under]` (`<WithinFirstLightAdopt/>` + ReadyLetters `[data-cr-letter-ready]` → `/arrive#letters`), `[data-cr-key]`, `[data-cr-hello]`, profillink `/account` aria "Profile".
- Journey (`/arrive`): `[data-cr-continue]` (Start / Continue / Pick up where you left off · Stage 1 · Week N), `nav[data-cr-places]` aria "Places" (`/sky` kun logget ind, `/kompasset`, `/observatoriet` kun om aftenen, `/programmes`), `[data-cr-saved]`, `#letters [data-cr-letters]`.
- Profil: `[data-cr-profile-orion]` → knappen "About Orion" åbner `OrionBuddySheet`.

---

## Del A – specs der renderer Home direkte

### helpers/withinJourney.spec.tsx (ingen flag → ClassicHome)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| offers a free pause and a separate programme destination | ingen | DIES + GAP | Knappen `c.quietMoment` → `WithinQuietMinute` findes kun i ClassicHome. CR Home har intet stille minut (kun `/observatoriet` om aftenen og `/programmes?activity=quiet`). Linket "Choose something else" → `/programmes` svarer til Journey `[data-cr-places] a[href="/programmes"]`. |
| keeps the pause explicit, restarts … preserves no answers | ingen | DIES + GAP | Samme `WithinQuietMinute`; komponenttesten kan flyttes til `/programmes?activity=quiet`. |
| øvrige 4 (Programmes, Account retry, learning boundary, private notes on account change) | ingen | NOT-HOME | Rører ikke Home. |

### helpers/withinJourneyNavigation.spec.tsx (ingen flag)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| opens full reading without credit and confirms once | ingen | MOVE | CR: `[data-cr-carousel]` knappen "Reflect" → dialog med `WithinDailyThought compact` (har "Explore this thought" og "I've read today's thought"). Tjek at `activity.read().reads` kun stiger én gang. De gamle header-asserts (links My Journey/Orion AI, `a[href="/account"]` "Your account") skal over på `[data-cr-key]` og profillinket aria "Profile". |
| keeps the reading control retryable when storage rejects | ingen | MOVE | Samme Reflect-dialog. |

### helpers/withinPersonalProfile.spec.tsx
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| places the real practice action before the daily thought without an Orion promotion | ingen | DIES (følsom: profil/privatliv) | "Begin RESET" `/reset-day?day=1` via WithinNextStep findes kun i ClassicHome. Testen sikrer også, at der *ikke* vises en profil-invitation; der findes ingen CR-test af det. |
| øvrige | – | NOT-HOME | |

### helpers/withinFirstLightAdopt.spec.tsx (universe til)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| sits on Home after the three blocks and before Orion | universe | DIES | Ordnes efter `[data-home-block]`/`[data-orion-buddy]`. Dækkes allerede af testen "sits on the control-room Home right under the greeting and works there" i samme fil (`[data-cr-adopt]`). |
| øvrige (adopt-flow, kontodata) | – | NOT-HOME / allerede CR | |

### helpers/withinHomeLanguage.spec.tsx (ingen flag)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| Begin RESET first action | ingen | DIES | Kun ClassicHome/WithinNextStep. |
| quiet minute per language ×4 (en/da/es/de) | ingen | DIES + GAP | Det stille minut findes ikke på CR Home, og CR Home er kun på engelsk. |
| changes language during a quiet minute | ingen | DIES + GAP | Samme. |
| WithinSituationPicker ×4, language-change picker, Dialog close localisation | – | NOT-HOME | |

### helpers/withinP1Bundle.spec.tsx
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| opens Practice Studio … no ORIGIN 90 href anywhere on Home | ingen, logget ind, en/da | MOVE | Lav samme assert ("ingen ORIGIN 90-href") på `ControlRoomHome` + `ControlRoomJourney`. |
| øvrige | – | NOT-HOME | |

### helpers/withinUniverseHome.spec.tsx
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| flag off → classic (`[data-woodland-home]`, `[data-home-reflection-cards]`) | universe fra | DIES | |
| three blocks `['sky','one-thing','waiting']` | universe | DIES | |
| sky band: Orion `[data-orion-scene="character"]` / h1 | universe | DIES | |
| M0 sky clears header (`data-sky-clears="home-header"`) | universe | DIES | |
| today's line EN/DA (homeSkyLine) | universe | DIES | CR-hilsen dækkes af controlRoomHome-testen "greeting". Den rene `homeSkyLine`-del kan blive som helper-test. |
| M3 floor two lines | universe | DIES | |
| Open Stage 1 is the first action | universe | MOVE | → Journey `[data-cr-continue]` (verbet "Start"). Næsten samme som controlRoomJourney "a new member … 0/36 … Start". |
| M3 glass card (`data-home-glass-card="today"`) | universe | DIES | |
| M4 Check in with the Compass | universe | DUPLICATE | controlRoomJourney places-tests (`/kompasset`). |
| other modules left / More to explore | universe | DUPLICATE | controlRoomJourney places (`/programmes`). |
| Thoughts for today + cards | universe | DUPLICATE | controlRoomHome "three cards …". |
| Orion companion `button[data-home-orion-companion]` opens sheet for guest (`data-orion-talk="sign-in"`) | universe, gæst | MOVE (følsom: login/samtykke) | → `[data-cr-profile-orion]` "About Orion". Gæstens sign-in-sti testes ikke i controlRoomAboutOrion. |
| flag off: no companion | universe fra | DIES | |
| guest: no request / no write | universe, gæst | MOVE (følsom: privatliv) | Tjek at ControlRoomHome for en gæst hverken laver fetch eller skriver til localStorage. |
| marks device account (`markDeviceAccount`) | universe, logget ind | **GAP (konto/login)** | Kun WithinUniverseHome kalder `useEffect(()=>{if(isUniverseOn()&&readOriginAuthSession())markDeviceAccount()},[])`. ControlRoomHome gør det ikke, så First Light/`/start`-routingen for en logget-ud besøgende på en brugt enhed mister sin markering. |
| reduced motion | universe | DIES | |
| no streak language EN/DA | universe | DUPLICATE (EN) / DIES (DA) | controlRoomHome "greeting" tjekker allerede, at der ikke er streak-sprog. CR er kun på engelsk. |

### helpers/orionBuddyHome.spec.tsx (universe til)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| guest hello writes nothing | universe, gæst | DIES (følsom: privatliv) | OrionBuddyRow kun på gammel Home. |
| remembers a signed-in visit (`lastVisitDay`) | universe, logget ind | DIES (følsom: privatliv) | CR Profile skriver med vilje intet (controlRoomAboutOrion "opening Profile writes nothing"). |
| welcomes back | universe | DIES | |
| no hidden Orion button | universe | DIES | |
| no pause/hide control, incl. sheet | universe | MOVE | Sheet-delen → Profile "About Orion". |
| honest about AI chat (sheetIntro, gæst → `/account?next=%2Forion`, logget ind → `/orion`) | universe | MOVE (følsom: samtykke/AI-oplysning, login) | → `[data-cr-profile-orion]`-sheet. |
| asks for a name once (`data-orion-name-ask`) | universe, logget ind | **GAP (kontodata)** | Navnet spørges kun om på gammel Home. CR har kun navnefeltet i Profile-sheetet. |
| does not ask a guest's name | universe, gæst | DIES (følsom: privatliv) | |
| forgets memory, keeps sky | universe | DUPLICATE | controlRoomAboutOrion "forgets what Orion remembers and keeps the sky". |
| account switch shows nothing of the previous person | universe | MOVE (følsom: privatliv/konto) | → Profile-sheet. Ingen CR-test i dag. |
| growth glow | universe | DIES | |
| reduced motion / night / unreviewed languages (3) | universe | DIES | |

### helpers/withinSkyHome.spec.tsx (universe til)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| ambient sky for a guest; own stars; first line; fresh light reveal; five newest (5) | universe | DIES | Himmelstriben (`[data-home-block="sky"]`) findes kun på gammel Home. `/sky`-siden findes fortsat. |
| links a signed-in person to their whole sky (`[data-home-sky-link]`) | universe, logget ind | DUPLICATE | controlRoomJourney "signed in, by day" (`/sky`). Rækkefølgen for buddy-row/one-thing i samme test dør. |
| shows no sky link to a guest | universe, gæst | DUPLICATE | controlRoomJourney "a guest has no sky …". |
| classic without flag | ingen | DIES | |

### helpers/withinObservatoryHome.spec.tsx (universe til)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| alle 5 (observatorie-scene og Orion-stilling i `main [data-home-block="sky"]`, `[data-home-orion-companion]`) | universe | DIES | CR har sit eget malede rum. |

### helpers/universeObservatoryEvening.spec.tsx (universe, logget ind)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| Today offers the way up in the evening, and not by day | universe, logget ind | DUPLICATE | controlRoomJourney places "evening adds /observatoriet". NB: CR viser linket uden krav om login, mens den gamle Home krævede login. |
| evening hours, todayLightLine, Observatory page, Programmes | – | NOT-HOME | |

### helpers/homeReflectionCards.spec.tsx
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| reflection cards after the daily thought | universe fra | DIES | |
| Home (universe off/on) has no Living Tree / Lantern Halls | fra/til | DIES | Kan genskabes trivielt som assert på ControlRoomHome. |
| Explore ×2, resonates deep link | – | NOT-HOME | |

### helpers/dailyRhythmScreens.spec.tsx (universe til medmindre andet er nævnt)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| flag off: Home has no rhythm block and the page goes back to Home (`[data-woodland-home]`) | rytme fra | DIES | |
| Home: guest gets a quiet invitation | universe, gæst | MOVE | → `button[data-cr-tablet]` → `[data-cr-today-sheet] [data-daily-rhythm]` (c.guest). |
| signed-in checklist order (thought, card, intention, daily3, evening; energy optional `/energy-compass`) | universe, logget ind | MOVE | → tablet-sheet. Kun rækkefølgen flyttes; delene "Open Stage 1 first" og kortets placering dør. |
| no days count / milestone | universe | MOVE | tablet-sheet. |
| after a break: no "Welcome back" | universe | MOVE | tablet-sheet. |
| mark-as-read receipt | universe | MOVE | tablet-sheet. |
| morning/Daily3/evening (inkl. sikkerhed: tre svære aftener → `/support?level=support_route` og `/orion`), Settings, Compass | – | NOT-HOME | Bliver, da det er sider og ikke Home. Sikkerhedstesten er ikke berørt. |

### helpers/energyCompass.spec.tsx
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| the Today checklist offers it as an optional item (`[data-daily-rhythm] [data-rhythm-optional="energy"]`) | universe | MOVE | → tablet-sheet `[data-cr-today-sheet]`. |
| copy/store/screens, flag-off address | – | NOT-HOME | |

### helpers/packageABatch2.spec.tsx (universe, logget ind)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| A4 Home checklist has no chip | universe | MOVE | tablet-sheet. |
| brand-new member: no "Your first day starts here" | universe | MOVE | tablet-sheet/Journey. |
| A5 "New · Stage 1" / "Open Stage 1" (`[data-stage1-home]`) | universe | MOVE | → `[data-cr-continue]` (Start). Næsten samme som controlRoomJourney' første test. |
| started lesson: "Continue · Lesson 1 · Start where you are" → `/arrive?lesson=S1-W01-L1` | universe | MOVE | → `[data-cr-continue]` ("Pick up where you left off"). |
| finished lesson → Lesson 2 | universe | MOVE | `[data-cr-continue]`. |
| A6 Home has one About Orion companion (`data-home-orion-companion`) | universe | DIES | Flyttet til Profile, dækkes af controlRoomAboutOrion' første test. |
| About sheet: one-line AI intro | universe | MOVE (følsom: AI-oplysning/samtykke) | → Profile "About Orion". |
| header has no Orion pill (kompasset), Orion menu tests | – | NOT-HOME | |

### helpers/packageABatch4.spec.tsx (universe til)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| the arrows on Home keep their space ("More to explore →") | universe | MOVE | → JourneyPlaces (`<span aria-hidden> →</span>`). |
| lesson length "About 35 minutes" (WithinNextStep) | universe | DUPLICATE | controlRoomJourney "about ${STAGE1_LESSON_MINUTES} min". |
| card posters load only once the deck is on screen | universe | DIES | WithinDailyCardStack. |
| card deck shows previous and next arrows | universe | DIES | WithinDailyCardStack. |
| DailyRhythmHome checklist commas, WithinDailyThought compact dark sheet, øvrige | – | NOT-HOME | Komponenterne lever videre i CR-sheets. |

### helpers/controlRoomHome.spec.tsx (kun den ene test, der rammer gammel Home)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| '/' shows the control room Home only when the flag is on | universe+room, derefter room fra | MOVE (omskriv) | Behold grenen, hvor flaget er slået til. Grenen med room fra renderer WithinUniverseHome og skal ændres eller fjernes, når den gamle Home fjernes. |

---

## Del B – specs for komponenter, der kun bruges af de gamle Homes / de gamle fanebjælker

### WithinNextStep
| Spec / test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| withinSavedPlacesEntry: free start RESET; healthy continuation beside a corrupt record (2) | – | DIES | |
| withinDailyAction: paid resume expiry recheck; recheck paid access on focus; free practice with overview failure; delayed paid access after account change (4) | – | DIES + GAP (følsom: BETALING/KONTO) | CR Journey continue dækker kun Stage 1. |
| withinDailyAction: keeps account reading metadata | – | NOT-HOME | Ren helper. |
| withinFreeWithAccountA05: free account Stories continue (no membership check); paid track checked / not shown (2) | – | DIES + GAP (følsom: BETALING/medlemskab) | |
| withinFreeWithAccountA05: øvrige 4 | – | NOT-HOME | |
| withinHiddenResumeA06: "(2) Today web/ios" | – | DIES | Øvrige er NOT-HOME. |
| withinResetEntryG1: 2 Home-tests | – | DIES | Welcome/guest/copy er NOT-HOME. |
| withinPlainCopyScreens: 2 next-step-tests | – | DIES | Thought note er NOT-HOME. |
| obsNextStepSuckIn: alle 6 | – | DIES | |
| stage1ReplacesReset: Home Stage 1 | universe | MOVE | `[data-cr-continue]`, næsten samme som controlRoomJourney. |
| stage1ReplacesReset: flag off; Waiting mirror (2) | – | DIES | Redirects og library er NOT-HOME. |
| deadComponentsRemoved: 1 test | – | DIES | |

### WithinWaitingForYou (helpers/withinWaitingForYou.spec.tsx)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| 3 selector-tests (`waitingItems`) | – | DIES | |
| never shows the words of a ready letter | – | DUPLICATE (følsom: privatliv) | controlRoomLetters Home ready line (viser kun antal). |
| guest: thought, no letter storage | gæst | DUPLICATE | controlRoomLetters "guest … list not called". |
| stays quiet when storage fails | – | MOVE (følsom: privatliv) | → ReadyLetters `[data-cr-letter-ready]` (er stille ved fejl). Ingen CR-test i dag. |
| refreshes when a letter changes | – | MOVE | ReadyLetters abonnerer på `withinSelfLetters`. |
| Danish | – | DIES | CR er kun på engelsk. |
| quiet empty state on/off | – | DIES | |

### WithinDailyCardStack (helpers/withinDailyCardStack.spec.tsx)
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| shuffles every card | – | DIES | De rene deck-dele kan blive som NOT-HOME. |
| wraps by button/keyboard; horizontal swipe; full-screen position; universe look on/off; tilt (5) | – | DIES | |
| share choices with an unavailable image | – | MOVE | CR-decket bruger `ShareCard` fra WithinDailyCardStack. controlRoomHome tjekker kun, at dialogen åbner. |

### helpers/withinCardExperiences.spec.tsx
| Test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| 210 identities | – | NOT-HOME | Ren helper. |
| turn card ID 3/announce; Danish labels; animation midpoint; cancel pending turn (4) | – | DIES | Flip dækkes delvist af controlRoomHome' flip-test. |
| fullscreen share | – | DIES | |
| save stable ID / remove / collection ("My card collection") | – | **GAP (kontodata)** | Kortsamlingen findes kun i WithinDailyCardStack collection mode. CR Journey `[data-cr-saved]` viser kun tekst. |
| focus empty collection | – | GAP | |
| catalogue order change | – | GAP | |
| account switch hides the private collection | – | **GAP (følsom: PRIVATLIV/KONTO)** | |
| observes collection | – | GAP | |
| choose saved card by quote | – | GAP | |
| failed persistence alert | – | MOVE | CR `toggleSave` viser toast `COPY.saveError` "The card could not be saved. Try again." Ingen test i dag. |

### Gamle fanebjælker (WithinShell ~133–149)
| Spec / test | Flags | Klasse | Hvor/hvorfor |
|---|---|---|---|
| withinTabBar: floating player offset | flag fra (4-fane classic) | MOVE | → 3-steds-bjælken `nav[data-tabbar] a[data-tab]`. |
| withinTabBar: pure motion helpers (snap, slide, velocity) | – | NOT-HOME | |
| withinTabBar: four routes / lens | fra | DIES | Dækkes af withinControlRoomShell "three places". |
| withinTabBar: touch/mouse scrub (≥2) | fra | DIES | |
| withinTabBar: host stays mounted / hides on chat | fra | DIES | Modsiges af CR, der beholder docken i chat (withinControlRoomShell). |
| withinTabBar: lesson keeps tab (Today/Explore RESET) | fra | DIES | |
| withinTabBar: two-row tests | fra | MOVE (usikker) | |
| withinProgrammeNavigation: maps the four navigation destinations | fra | DIES + GAP | Der findes ingen CR-test af aria-current pr. sti for de tre steder (ud over `/arrive`). Øvrige 3 er NOT-HOME. |
| withinOriginalVisuals: brand mark + four icons | fra | DIES | Brand-mark-delen kan flyttes (MOVE). |
| withinOriginalVisuals: "marks one destination at path" (5) | fra | DIES | Graphics/status art er NOT-HOME. |
| withinTabBarUnsaved, universeIcon | – | NOT-HOME | Renderer WithinTabBar direkte med egne faner. |
| withinControlRoomShell: "flag off: universe dock as today" (5 links) | room fra | DIES | |

---

## Totaler (antal tests; NOT-HOME er grupperede rækker og ikke talt præcist)

| Klasse | Del A (Home-specs) | Del B (komponenter/fanebjælker) | I alt |
|---|---|---|---|
| MOVE | 23 | 7 | **30** |
| DUPLICATE | 9 | 2 | **11** |
| DIES | 45 | 51 | **96** |
| GAP (primær) | 2 | 6 | **8** |
| NOT-HOME | ~15 grupper | ~12 grupper | – |

Desuden har DIES-rækker et sekundært GAP-flag: withinJourney ×2, withinHomeLanguage stille minut ×5, withinDailyAction ×4, withinFreeWithAccountA05 ×2 og withinProgrammeNavigation ×1.

## GAPs
1. **markDeviceAccount** (KONTO/LOGIN): ControlRoomHome kalder den ikke. Kun WithinUniverseHome gør. Det påvirker First Light- og `/start`-routingen på en brugt enhed.
2. **Stille minut** ("Take a quiet moment") kan ikke nås fra CR Home om dagen. Det findes kun på `/observatoriet` (aften) og `/programmes?activity=quiet`.
3. **Orions navnespørgsmål én gang** (`data-orion-name-ask`), besøgshukommelse og welcome-back har ikke noget sted i CR (KONTODATA/PRIVATLIV). Navnet kan kun redigeres i Profile-sheetet.
4. **Betalt/medlemskab-fortsættelse** (WithinNextStep: rechecks af betalt adgang, "Continue" for saved places): CR Journey continue dækker kun Stage 1 (BETALING/KONTO).
5. **Kortsamling** ("My card collection": gem/fjern/browse, og at samlingen skjules ved kontoskift): findes kun i WithinDailyCardStack (PRIVATLIV/KONTO).
6. **Sprog**: CR Home er kun på engelsk. DA/ES/DE-Home-tests dør uden afløser.
7. **3-steds-bjælken**: der findes ingen spec for aria-current pr. sti (afløser for withinProgrammeNavigation "four destinations").

## DIES/MOVE, der rører privatliv/sikkerhed/samtykke/betaling/konto/login
- **Betaling/konto (DIES):** withinDailyAction ×4 (rechecks af betalt adgang, kontoskift); withinFreeWithAccountA05 ×2 (medlemskabstjek).
- **Privatliv (DIES):** orionBuddyHome "guest hello writes nothing", "remembers a signed-in visit", "does not ask a guest's name"; withinPersonalProfile (der må ikke vises en profil-invitation).
- **Privatliv/konto (GAP):** withinCardExperiences "account switch hides the private collection"; orionBuddyHome "asks for a name once".
- **Skal flyttes, ellers tabes dækningen:** orionBuddyHome "honest about AI chat" og packageABatch2 "one-line AI intro" (samtykke/AI-oplysning) samt withinUniverseHome-companion for gæst (sign-in) → Profile "About Orion"; orionBuddyHome "account switch shows nothing of the previous person" → Profile-sheet; withinUniverseHome "guest: no request/no write" → ControlRoomHome; withinWaitingForYou "stays quiet when storage fails" → ReadyLetters.
- **Sikkerhed:** dailyRhythmScreens' route ved tre svære aftener (`/support?level=support_route`) er NOT-HOME og bliver stående.
