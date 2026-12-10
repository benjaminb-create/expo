# ORION WITHIN – samlet faglig analyse (10. dec. 2026)

Grundlag: gennemgang i ejerens egen Chrome-fane (preview, iPhone 393×852), ca. 60 sider med skærmbilleder top og bund, kodelæsning af de berørte filer, målinger i browseren, den publicerede apps serverlogs (90 dage), backendens funktionsliste (Supabase) og en sammenligning mellem preview og den publicerede version. Kun læsning: der er ikke ændret noget i appen.

## 0. Status i ét billede

| | Publiceret app (9. dec. 08:25, TestFlight live 08:41) | Preview (rettet til 9. dec. 21:06) |
|---|---|---|
| Kode | 2.749 filer | 2.771 filer: 22 nye og 44 ændrede (kontrolrums-genopbygningen) |
| Orion-opkald | Virker: 10 svar `ok` 8. dec., 2 `call_response_unavailable`, 3 afbrudt af brugeren | Svarer aldrig: talevejen er **bevidst parkeret** (503) |
| Login | Samme fejl (se A2) | Samme fejl |

Vigtigt: Det, ejeren oplevede som "man kan ikke tale ordentligt med ham", var testen i **preview**. Den publicerede app taler, men ca. 1 ud af 6 svar fejler.

## A. Funktion og kode: årsager fundet

### A1. Opkaldet i preview svarer 503 (bevidst, ikke en fejl)
- `helpers/orionRegionalVoiceBridge.tsx` linje 5-10: `ORION_REGIONAL_VOICE_BRIDGE_ENABLED=false`. Kommentaren siger: "Package B batch 1 (8 Dec): PARKED. within-orion-speech-turn is still an OpenAI-only build".
- Preview bruger `orionRecoverablePreview` med callback `…sandbox.floot.app/_api/orion-speech-direct`. Det rammer broen, som altid svarer 503.
- Den publicerede app bruger `within.originwithin.me/_api/orion-call-llm`, som går til `within-orion-call-turn-stream`. Den er "switched to Claude in place" (`helpers/orionLiveCall.tsx` linje 79-81).
- **Løsning:** Lad preview bruge samme Claude-vej som den publicerede app (`orion-call-llm`), så vi kan teste opkald før publicering. Den gamle OpenAI-bro kan slettes, ikke bare parkeres.
- **I den publicerede app:** `call_response_unavailable` forekom 2/12 og 2/8 (4 gange i 8 dage). Årsagen i `within-orion-call-turn-stream` skal findes. Funktionen er 226 KB, så det kræver en målrettet læsning.

### A2. Login lander på Profil i stedet for Hjem
> **Rettet 10. dec. (fase 1):** Hypotesen nedenfor holdt ikke. En spec med kontogrænse og livscyklus slået til lander korrekt. Årsagen var, at Floot-preview'et åbner den side, der er valgt i editoren (`pages/account`). Se `plan-10dec.md`.

1. `components/WithinAccountBoundary.tsx` linje 30 sætter `key={owner.identity+":"+owner.generation}` på hele sidetræet.
2. Ved login udsender `signInOrigin` hændelsen `origin-auth-change`. Ejeren skifter fra gæst til konto, og hele siden, også `/account`, **monteres forfra**.
3. Ved nedlukningen kører `pages/account.tsx` linje 38: `signInRequest.current?.abort()`.
4. Når login-kaldet vender tilbage, er `current()` falsk (linje 67-68), så `navigate(returnPath)` kører aldrig.
5. Den genmonterede `/account` ser, at brugeren er logget ind, og viser Profil.

Løsning (test først): Gem returstien, før login starter, for eksempel i sessionStorage. Når `/account` monteres med session og en gemt retur, navigeres der dit, og returen ryddes. Specen gengiver Account inde i `WithinAccountBoundary` med mocket fetch og forventer `/`.

### A3. Udforsk scroller sidelæns (877 px på en 393 px skærm)
- Årsagen er `components/UniverseWorldMap.tsx`, som `pages/programmes.tsx` linje 79 viser, når `universe&&!all`.
- Kortets baggrundsbillede er 440 px bredt, og de absolut placerede planeter (`_world`) stikker ud til x=477-540.
- Kortets container klipper ikke, og min tidligere rettelse ramte en anden række.
- Det er samtidig **den gamle universvisning** med ‹ ›-pile, som ejeren har fravalgt.
- **Løsning:** Erstat kortet med prototypens Udforsk. Indtil da: `overflow:clip` på kortets container.

### A4. Medlemskab og `/clarity-preview` er gammelt look uden bar
Begge er offentlige stier i `helpers/withinEntryVisit.tsx` linje 8 og bruger `WithinEntryFrame`. `/membership` står på listen over offentlige sider, så den kan nås før login. Det er stik imod ejerens beslutning.

### A5. Hvad gæster kan nå før login
`isWithinEntryPublicPath` åbner også disse for gæster:
- `/welcome` og `/first-light`
- check-in-siderne
- `/guided-practices`, `/practice`, `/shift`, `/clarity-preview`
- `/observatoriet` og `/kompasset`

Ejerens beslutning (kun Log ind, Opret, Privatliv og Support) kræver, at listen skæres ned. Det er én linje plus redirects og specs.

## B. Læsbarhed og visuelt design

### B1. Tekst oven på det malede bord: én fælles årsag
- `components/ControlRoomBackdrop.module.css` linje 1: maleriet ligger `position:fixed` bag alle sider.
- Indholdet (`main`) er gennemsigtigt og scroller hen over det.
- Tekst, der ikke ligger i et glaskort, står direkte på bordet og de pulserende orber (animation `crPulse`), så kontrasten skifter hele tiden.
- Ramt: `/support` (krisetal), `/settings`, `/programmes`, `/sky`, `/within-sleep`, `/within-return-to-yourself`, `/family-relationships` og `/within-daily`.
- **Løsning ét sted:** et mørkt slør i bunden af baggrunden på alle sider undtagen Hjem, plus en regel om, at brødtekst altid ligger på en flade. Krisesiden får en fast, uigennemsigtig flade og en kontrastmålt test.

### B2. Det gamle look, der stadig er tilbage
- Udforsk (A3)
- Kompasset (tåge-look)
- `/membership`, `/clarity-preview`, `/start`, `/account` (logget ud), `/account-create`
- `/first-light` og `/welcome` (skal fjernes ifølge ejerens beslutning)

### B3. Layoutfejl
- **Lektion:** Fortsæt dækker svarchips.
- **Sky:** historikken ligger under baren.
- **`/within-sleep`:** radiovalgene står skævt.
- **Return to Yourself:** "Start Lesson 2" ligger op ad baren.
- ~~**Opkaldsoverlay:** dækker baren~~ Rettet 10. dec.: opkaldet ligger i lag 400 over baren (lag 40), så baren er skjult som i prototypen. Målingen var en ren boks-måling.

## C. Tilgængelighed (målt i browseren)

| Side | Fund |
|---|---|
| Hjem | **Ingen H1** (1 overskrift i alt). 663 knapper og links i DOM (karrusellen renderer alt), 631 under 44×44. Kortknapperne er 40×40, under Apples minimum på 44. 260 tekstelementer under 12 px. |
| `/support` | **Krisenumrene (112, 911, 999, 988 …) er kun 36 px høje som trykflader**, under 44, på den side, hvor et fejltryk koster mest. Der er 1 link og 1 knap uden tilgængeligt navn. |
| `/orion` | Tekstfeltet har ingen synlig label eller aria-label (skal bekræftes, pladsholder er ikke nok). |
| Alle | `lang` er sat. `prefers-reduced-motion` er understøttet. 0 billeder uden alt. |

Ikke testet: VoiceOver på enhed, Dynamic Type i største størrelse, lys dagstilstand og farveblindhed.

## D. Ydeevne (målt i ejerens fane, Hjem)
- Fanen havde hentet 250 ressourcer, ca. 23 MB i alt for hele sessionen. Det er ikke én sideindlæsning, men det viser vægten.
- Enkeltbilleder på **2,9 MB** (relations-kort) og **2,2 MB** (refleksionskort) er alt for store til mobil. Målet er under 200 KB pr. billede.
- Orions sprite-ark (822 KB) refereres fra CSS 5 gange. Tjek, om det caches, eller om det hentes igen.
- JS-heap var 688 MB. Det er højt: iOS lukker faner og WebViews ved ca. 1-1,5 GB, og lange sessioner risikerer at crashe.
- DOM er 4.609 elementer, 224 billeder (210 lazy), 92 billedforespørgsler.
- DOMContentLoaded 0,8 s i preview på en desktop-forbindelse. Ikke målt på en rigtig telefon over 4G.

## E. Backend, sikkerhed og drift

### E1. Rester i Supabase, som stadig er aktive
- **OpenAI:** `within-orion-openai-turn` (v51, ændret 8. dec.), `within-orion-openai-capabilities`, `within-orion-speech-turn` (OpenAI-only), `within-orion-speech-socket`. Ejerens beslutning var OpenAI-fjernelse (pakke B), men funktionerne kører stadig.
- **CONNECT:** `origin-connect-chat`, `origin-connect-video`, `origin-connect-notify`, `origin-connect-profile-image`, `origin-connect-video-maintenance`. Ejeren har besluttet at fjerne CONNECT, men funktionerne er stadig aktive.
- **Gammel Orion-generation:** `orion-turn`, `orion-sessions`, `orion-messages`, `orion-capabilities`, `orion-privacy`, `orion-feedback`, `orion-turn-status`, `orion-turn-cancel`. Appen bruger kun `orion-sessions` og `orion-messages` til det gamle arkiv.
- **Udviklingsendepunkter:** `endpoints/__dev/orion-openai-*` findes stadig i Floot-koden.
- Hver aktiv funktion er en angrebsflade og en mulig udgift. 22 af dem har `verify_jwt:false`, så sikkerheden afhænger af deres egen kontrol i koden.
- **Sletning udføres af Orion (Grok), ikke af Claude.** Se afsnit H.

### E2. Fejl i drift (publicerede logs)
- `maintainWithinTestCatalogue` fejlede 3. dec. (`monthly:price_count`). Det er betalingskataloget, som er parkeret. Jobbet bør slås fra, mens betaling er parkeret, så det ikke skaber falske alarmer.
- Native push: Android er bygget uden push, og Google Play er ikke forbundet. iOS-push skal bekræftes på enhed.

## F. Indhold og ærlighed
- BREATH, PERFORMANCE og CONNECT nævnes på Profil, `/membership`, `/guided-practices` og `/account-history`. Appen lover noget, den ikke kan holde. Det er relevant for Nævnet for Sundhedsapps.
- `/guided-practices` er en udgået side, der stadig kan nås.
- `/within-practice` og `/origin90-session` uden parametre viser "not found". Links skal altid have parametre, eller siden skal sende videre.
- `/privacy` er 27.000 px uden indholdsfortegnelse.

## G. Kvalitetssikring
- Der er ca. 700 specs i jsdom, men de kan ikke se CSS. Derfor slap B1, A3 og B3 igennem.
- **Anbefaling:** en lille visuel regressionstest (skærmbillede pr. nøgleside med Playwright i preview) og en tilgængelighedsscanning (axe) som port før publicering.
- Login-fejlen (A2) slap igennem, fordi ingen spec gengiver login inde i `WithinAccountBoundary`. Specen skal tilføjes.

## H. Plan

Hver fase: test først (rød/grøn), checkpoint, log i `owner-decisions.md`, skærmbilleder før og efter. **Intet publiceres uden ejerens ja.**

| Fase | Indhold | Hvorfor først |
|---|---|---|
| **1. Login og opkald** | A2 login-landing (spec og rettelse). A1: preview bruger Claude-vejen, så opkald kan testes. Opkaldsoverlay og bar. | Det er det første og det vigtigste, man rører. |
| **2. Før login** | Skær de offentlige sider ned (A5). Fjern First Light, film og intro. Nyt design på `/start`, `/account` og `/account-create`. Skjul baren for gæster. `/membership` kun efter login, i nyt design, uden BREATH/PERFORMANCE/CONNECT. Fjern "Welcome film" fra Settings. | Ejerens beslutninger, mest sletning. |
| **3. Sikkerhed og læsbarhed** | `/support`: fast flade og trykflader på 44 px. Fælles slør (B1). Lektion, Sky og radio (B3). H1 på Hjem og 44 px på kortknapper (C). | Krisesiden må aldrig være svær at læse eller ramme. |
| **4. Visuel ensretning** | Udforsk i prototypens look (løser også A3). Kompasset. `/clarity-preview`. Udgåede sider sendes videre. | Ét sprog i hele appen. |
| **5. Ydeevne** | Billeder ned til under 200 KB (A: 2,9 og 2,2 MB). Karrusellen renderer kun synlige kort. Tjek sprite-caching. Mål heap før og efter. | Undgå crash på ældre iPhones. |
| **6. Kvalitetsporte** | Visuel regressionstest, axe-scanning, login-spec og hele specsuiten (ca. 700). | Så fejlene ikke kommer tilbage. |
| **7. Cutover** | Slet `/my-journey`. Orion kører enhedstjeklisten (rigtigt opkald, to-vejs tale, VoiceOver, lys tilstand, genstart). Derefter publicering, men kun med ejerens ja. | |

### Det Orion (Grok) skal gøre (Claude sletter ikke)
1. Deaktiver og slet OpenAI-funktionerne i Supabase: `within-orion-openai-turn`, `within-orion-openai-capabilities`, `within-orion-speech-turn` og `within-orion-speech-socket`. Først efter Fase 1, når preview bruger Claude-vejen.
2. Deaktiver og slet CONNECT-funktionerne: `origin-connect-chat`, `origin-connect-video`, `origin-connect-notify`, `origin-connect-profile-image` og `origin-connect-video-maintenance`.
3. Beslut og ryd den gamle `orion-*`-generation. Arkivet bruger stadig `orion-sessions` og `orion-messages`, så de kræver en plan for dataeksport først.
4. Slå jobbet `maintainWithinTestCatalogue` fra, mens betaling er parkeret.
5. Find årsagen til `call_response_unavailable` i `within-orion-call-turn-stream` (4 gange på 8 dage).
6. Kør enhedstjeklisten (`orion-device-checklist-9dec.md`) efter Fase 3.
