# Gennemgang af kode, der kun bruges af tests (gruppe F), 11. dec.

**Intet er slettet.** Det her er kun en liste.

## Hvad gruppe F er

Gruppe F er filer, som ingen side eller endpoint i appen bruger, men som testene stadig importerer. Der er ca. 62 filer.

Hver fil er sorteret ud fra filens egen beskrivelse og ud fra, hvem der bruger den.

## F1. Behold: de er der med vilje (8 filer)

| Fil | Hvorfor den skal blive |
|---|---|
| `flootAppExports` | Floot indlæser den selv: det er ejer-funktionerne (testpriser, Wins-moderering). Det den importerer, er altså i brug. |
| `orionTransientRetry` | Kilden til "ét nyt forsøg" i Orion. En kopi kører i Supabase-funktionen `within-orion-call-turn-stream`. |
| `originResetDay28Email` | Skabelon til RESET-mailen på dag 28. Den er bevidst ikke koblet på, før planlægningen af den er bygget. |
| `withinResetDailyAudioMaintenance` | Server-værktøj til at vedligeholde lydfiler. |
| `withinTestBillingSnapshot` | Hører til betaling, som er parkeret. |
| `orionSceneLibrary` | "Gemt, ikke vist" efter beslutning 5. dec. |
| `Or017Placeholder` | Markerer, hvor en lækket kildetekst blev fjernet. Den venter på den færdige tekst. |
| `winsModeration` | Bruges af `flootAppExports`. |

## F2. Behold: hjælpefiler til tests (14 filer)

Det er test-data og regler, som testene bruger. Det er sådan, det skal være.

stage1ComicFixture, stage1ContentFixture, withinAcademyOpeningEditionFixture, withinCardCollectionTestPlatform, withinHostedFixture, withinMomentFixture, withinNinetyFixture, withinPathwayFixture, withinSelfLetterCompletionTestDatabase, withinSelfLetterTestDatabase, stage1Rhythm (læse-reglen på 225 ord), universeArchive (kontrast-tjek), useMediaQuery, Calendar/Popover (standard-UI)

## F3. Bygget og testet, men aldrig koblet på appen (ca. 10 filer). Her skal du beslutte

Det her er det vigtigste fund. Det er rigtige funktioner, som virker i testene, men som brugerne aldrig ser.

- **UniverseEmptyState, UniverseErrorState, UniverseLoading, UniverseProgress:** de fire tilstande fra designplanen, altså "tom side", "noget gik galt", "indlæser" og "fremdrift som stjernebillede". Appen bruger dem ikke, så de skærme viser i dag noget andet.
- **WithinOrionGuide + withinOrionGuide:** Orions rundvisning, "lad os finde dit næste skridt", på 4 sprog. Den er ikke koblet på.
- **OrionDeviceSpeech:** oplæsning på selve telefonen (pause, afspil, stop).
- **WithinSelfLetters:** skærmen til "brev til dig selv". Funktionen bag er testet, men skærmen vises ingen steder.
- **withinOrionPlacement, originTypography, useWithinDepth:** små regler og effekter, som ikke bruges.

**Anbefaling:** kobl de fire universe-tilstande på, for de er en del af den godkendte prototype. Resten skal du tage stilling til én ad gangen. De må ikke slettes uden et ja.

## F4. Sandsynligvis gamle rester (ca. 30 filer). Anbefaling: slet dem i en senere omgang

- **Det gamle RESET-forløb:** ResetDayOne, resetDayOneJourney, useResetPartCursor
- **Den gamle "guidede" indgang:** legacyGuidedGuestContract, legacyGuidedProgress
- **Den gamle Min rejse-side (fjernet i fase 7):** MyJourneyProgress, myJourneyCopy, myJourneyProgress, WithinJourneyCheckin, withinCheckinCopy, withinCheckinUpdates, WithinOrionWeek
- **Gamle forløbs- og forside-dele:** WithinAcademyContinue, withinAcademyContinueCopy, WithinAvailableProgrammes, WithinHomeDiscovery, WithinLearningContinuations, WithinPathwayContinuations, WithinProgrammeCard, WithinProgrammeResume, WithinAwarenessEntry
- **Det gamle Woodland-look:** WithinEverydayApplication, WithinFavouritePractices, WithinReflectionComparison, WithinTakeaway, withinWoodlandDailyAdapter, withinPrivateReflections
- **Andet:** WithinWelcomeFilmReplay, withinSkyDeepField, withinSavedStateCopy, withinSalesCopy, WinsModerationView

**Vigtigt:** de her filer er spredt ud over mange testfiler, som også tester ting, der bruges i appen. For eksempel er `WithinAvailableProgrammes` med i 7 testfiler. At slette dem betyder altså, at testfilerne også skal rettes, ikke kun slettes. Det er et større stykke arbejde, og det skal gøres omhyggeligt.

Floots testmiljø ser desuden ikke sletninger. Derfor skal hver sletning bevises med typecheck af testfilerne og med kvalitetstjekket på preview.
