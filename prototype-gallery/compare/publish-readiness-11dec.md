# ORION WITHIN: udgivelsesklar-liste (11. dec. 2026)

**Til ejeren.** Listen viser, hvad der er klar, og hvad der mangler, før den nye version kan udgives. Den bygger kun på projektets egne filer: `plan-10dec.md`, `owner-decisions.md`, `terms-review-11dec.md`, `orion-device-checklist-11dec.md`, `dead-code-sweep-11dec.md`, `test-only-code-review-11dec.md` og kvalitetsrapporterne i `gates/`. Hvor kilderne ikke siger noget, står der "Ukendt – skal tjekkes".

**Det vigtigste:** intet bliver udgivet, og intet kommer på TestFlight, uden dit udtrykkelige ja. Betalingen er parkeret og røres ikke.

## Kort fortalt

### Det er gjort (fase 1–7 i koden, kun i preview)

| Fase | Indhold | Status |
|---|---|---|
| 1 | Login og opkald i preview | Færdig |
| 2 | Før login: kun fire valg, nyt design på start, log ind og opret konto | Færdig |
| 3 | Sikkerhed og læsbarhed (krisekort, tekst på flader, ingen sidescroll) | Færdig |
| 4 | Ens udseende, blindgyder sendes til Udforsk, appen lover kun WITHIN | Færdig |
| 5 | Ydeevne (mindre billeder, færre elementer, mindre hukommelse) | Færdig |
| 6 | Fuld testsuite og nyt kvalitetstjek | Færdig |
| 7 | Oprydning: OpenAI-broen, den gamle Min rejse, reserve-ruten og speech-engine-vejen i opkaldet, 43 ubrugte filer. Vilkår v9. | Koden er færdig |

Live-appen er ikke ændret. Alt ovenfor ligger kun i preview, indtil du siger ja til at udgive.

### Det mangler

1. Orion (Grok) kører tjeklisten på en rigtig iPhone (31 punkter).
2. En advokat læser vilkår v9.
3. Dit ja til TestFlight og dit ja til udgivelse.
4. Dine beslutninger om nogle få åbne punkter (se tabellen og afsnittet "Åbne beslutninger").

## Tjekliste

| Punkt | Status | Hvem | Bemærkning |
|---|---|---|---|
| Kvalitetstjek (13 nøglesider) | Klar | Claude | Seneste kørsel (`run-11dec-tap`): PASS på 13 sider. 0 tilgængelighedsfejl (axe), ingen sidescroll og 0 trykflader under 44 px. Det er første gang, tjekket er helt rent. Den største visuelle forskel fra baseline er 2,1 % på Hjem, som i alle dagens kørsler. |
| Hele testsuiten | Klar | Claude | Seneste fulde kørsel: 777 af 777 testfiler grønne efter oprydningen i opkaldskoden. Efter den kørsel blev 43 ubrugte filer slettet, og "Help & support"-linket blev rettet. Bagefter er de berørte tests kørt (8 testfiler grønne) sammen med kvalitetstjekket, men hele suiten er ikke kørt igen. Anbefaling: én fuld kørsel lige før udgivelse. |
| Typecheck | Klar | Claude | Ren efter alle dagens ændringer, også efter sletningen af de 43 filer. |
| Vilkår v9 (dansk og engelsk) | Venter på advokat | Advokat | v9 er lavet i preview med rettelserne A1–A3 (ingen "First light", medlemskabet dækker kun WITHIN, ingen CONNECT). Kvitteringen og bekræftelsesmailen peger på v9. Ingen jurist har læst v9 endnu. |
| Bekræftelsesmailens generator (uden for Floot) | Mangler | Orion | Generatoren skal have samme rettelse som v9. Ellers kommer den gamle tekst tilbage ved næste generering. |
| Gamle vilkår og privatlivspolitikker (v1, v2, v6, v7) | Venter på advokat | Advokat | De er beholdt som bevis for, hvad tidligere brugere har sagt ja til. Om de må slettes, er et spørgsmål til advokaten. |
| "Saving your sky" i vilkårenes §4 | Venter på ejer | Ejer | Er bevidst ikke ændret i v9. Du skal afgøre, om teksten stadig passer til appen. |
| Fortrydelsesknap (A4) | Parkeret | – | Knappen og siden `/account-withdraw` er bygget, men slået fra, indtil betalingen åbner. Server-delen (gem erklæringen og send kvittering) bygges sammen med betalingen. |
| Samtykke | Klar | Claude | Orions samtykketekst er uændret (juridisk godkendt) og står nu i et læsbart glaskort. Samtykkerne på Opret konto er uændrede. Cookie-banneret med "Afvis" er en del af Orions iPhone-test (punkt 1). Kompasset sender aldrig brugsstatistik og viser ikke samtykke-spørgsmålet (din beslutning). |
| Betaling (priser, checkout, App Store-køb) | Parkeret | – | Ikke rørt. Vilkårenes betalingsafsnit (B1–B3) tages op, når betalingen tages op. Betaling må ikke åbnes uden fortrydelsesknappen. |
| iPhone-tjek (31 punkter i 10 afsnit) | Venter på Orion | Orion | Tjeklisten ligger i `orion-device-checklist-11dec.md`. Den skal køres i preview på en rigtig iPhone, helst i tre størrelser. Rapporten går til dig og derefter til Claude. |
| TestFlight | Venter på ejer | Ejer | Kræver dit ja. Sidste kendte TestFlight er fra 9. dec. (den gamle version). Om der skal laves en ny TestFlight-version før udgivelse: Ukendt – skal tjekkes. |
| Udgivelse | Venter på ejer | Ejer | Kræver dit udtrykkelige ja. Bør først ske efter Orions iPhone-tjek og advokatens læsning af v9. |
| Krise- og sikkerhedslinks | Klar | Claude | Krisekortet på `/support` er mørkt og står øverst. Alle numre (112, Livslinien, 911, 999, 000, 988 m.fl.) er knapper på mindst 44 px. "Help & support"-linket i stop-linjen er understreget og nu 44 px højt på alle 6 skærme, der bruger det. Orions iPhone-test dækker det i punkt 20–23. |
| 18+ aldersgrænse | Klar | Claude | Vilkårsgennemgangen 11. dec. siger, at 18+ håndhæves på serveren (opgave #39). Det er ikke testet på ny i dag og er ikke med i Orions tjekliste. |
| Supabase: `within-orion-speech-socket` og `within-orion-speech-turn` | Venter på ejer | Orion | Appen bruger dem ikke længere. Orion må først slette dem, når du siger ja. |
| Supabase: databasefunktionerne `within_orion_call_create_engine`, `_prepare_engine`, `_start_latest` og `_lookup_recovery` | Venter på ejer | Orion | Ikke længere i brug. Der skal laves en eksport først, og Orion må kun slette efter eksporten og dit ja. |
| Ældre Supabase-oprydning fra planen (OpenAI- og CONNECT-funktioner, eksport af gamle `orion-*`-data, jobbet `maintainWithinTestCatalogue`) | Ukendt – skal tjekkes | Orion | Står i planen som Orions opgaver. Kilderne siger ikke, om de er udført. |
| Fejlen `call_response_unavailable` i live-opkald (R8) | Ukendt – skal tjekkes | Orion | Står i planen som Orions opgave. Kilderne siger ikke, om årsagen er fundet. |
| Endpointet `orion-speech-engine` på live | Mangler | Ejer (ja til udgivelse) | Er fjernet i preview, men forsvinder først fra live ved næste udgivelse. |
| F3: funktioner, der er bygget og testet, men aldrig koblet på | Venter på ejer | Ejer | De fire universe-tilstande (tom side, fejl, indlæser og fremdrift), Orions rundvisning, oplæsning på telefonen, skærmen "brev til dig selv" og nogle små regler. Anbefaling: kobl de fire universe-tilstande på, for de er en del af den godkendte prototype. Resten tages ét ad gangen. Intet må slettes uden dit ja. Det er ikke et krav for udgivelse. |
| F4: gamle rester, som kun bruges af tests (ca. 30 filer) | Parkeret | Claude (senere) | Anbefales slettet i en senere, omhyggelig runde, fordi testfiler også skal rettes. Det er ikke et krav for udgivelse. |

## Åbne beslutninger til dig

1. **Ja til, at Orion sletter** de to Supabase-funktioner og (efter eksport) de fire databasefunktioner.
2. **"Saving your sky"** i vilkårenes §4: skal teksten blive eller ændres?
3. **F3:** skal de fire universe-tilstande kobles på nu eller senere?
4. **TestFlight og udgivelse:** begge kræver dit udtrykkelige ja, og helst først når Orions rapport og advokatens svar er kommet.

## Rækkefølge, jeg foreslår

1. Orion kører iPhone-tjeklisten, og du giver rapporten til Claude.
2. Claude retter eventuelle fejl (test først) og kører hele testsuiten og kvalitetstjekket én gang til.
3. Advokaten læser vilkår v9. Orion retter generatoren til bekræftelsesmailen.
4. Du siger ja eller nej til TestFlight og derefter til udgivelse.
5. Efter udgivelsen og dit ja: Orion eksporterer og sletter de ubrugte Supabase-funktioner.

Betalingen forbliver parkeret gennem hele forløbet.
