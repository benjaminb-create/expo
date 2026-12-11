# ORION WITHIN: samlet plan (10. dec. 2026)

Bygger på `analyse-10dec.md`. Tre spor: **ret det, der ikke virker**, **fjern det, der ikke skal være der**, og **gør appen bedre** i både funktion og oplevelse. Alt bygges i Floot-preview. Live-appen røres ikke, og intet publiceres uden ejerens ja.

## Fase 1 er færdig (10. dec.)

| Punkt | Resultat |
|---|---|
| Login lander forkert | **Ingen fejl i appens kode.** Floot-preview'et åbner altid den side, der er valgt i editoren. Ved testen var det `pages/account`, som viser Profil, når man er logget ind. Den nye spec `withinSignInLanding` gengiver login inde i kontogrænsen med livscyklus-tjekket slået til, og begge veje (`/account` og `?next=`) lander rigtigt. Specen bliver som værn mod fejlen. Analysens afsnit A2 var forkert. |
| Opkald i preview | **Rettet.** Preview henter nu samme opkaldstoken som live-appen (`/_api/orion-call-token`). ElevenLabs går dermed til Claude-vejen (`orion-call-llm` → `within-orion-call-turn-stream`), der allerede besvarer live-opkald. Status-kaldet fra preview svarer `available:true`. Spec: `orionCallPreviewRoute` (rød → grøn). |
| Opkald dækker baren | **Ingen fejl.** Opkaldet ligger i lag 400 og baren i lag 40, og baggrunden er uigennemsigtig. Baren er skjult under opkaldet, som prototypen siger. Det tidligere "overlap" var en ren boks-måling uden lag. |

Floot-checkpoint: "Phase 1: preview call on Claude route + sign-in landing guard". 11 relaterede specs er grønne.

**Næste skridt for ejeren:** Ring til Orion i preview og tal med ham i 2-3 minutter. Hvis det ikke virker, så skriv, hvad der skete, og hvornår.

---

## Spor 1: Ret det, der ikke virker

| # | Problem | Løsning | Fase |
|---|---|---|---|
| R1 | Krisenumre på `/support` er 36 px høje og står på det malede bord | Fast, uigennemsigtig flade. Trykflader på mindst 44 px. Test af kontrast og størrelse. | 3 |
| R2 | Tekst står direkte på bordet og de pulserende orber (8 sider) | Ét fælles slør i `ControlRoomBackdrop` på alle sider undtagen Hjem. Reglen bliver, at brødtekst altid ligger på en flade. | 3 |
| R3 | Udforsk scroller sidelæns (877 px) | Kortet erstattes af prototypens Udforsk. Indtil da: `overflow:clip`. | 3 (clip), 4 (nyt) |
| R4 | Lektion: Fortsæt dækker svarchips. Sky-historik ligger under baren. Søvn-radioer står skævt. "Start Lesson 2" ligger op ad baren. | Fælles bundafstand (`--within-floating-player-bottom` findes allerede) og rettelser pr. side | 3 |
| R5 | Hjem mangler H1, og kortknapper er 40×40 | H1 til skærmlæsere og knapper på 44×44 | 3 |
| R6 | `/orion`-feltet har ingen label | `aria-label` | 3 |
| R7 | `/within-practice` og `/origin90-session` uden parametre viser "not found" | Sendes videre til Udforsk | 4 |
| R8 | `call_response_unavailable` live (4 gange på 8 dage) | Orion finder årsagen i `within-orion-call-turn-stream` | Orion |

## Spor 2: Fjern det, der ikke skal være der

**I appen (Claude gør det, test først):**
1. Før login kun fire ting: Log ind, Opret konto, Privatliv og Support. `isWithinEntryPublicPath` skæres ned, og resten sendes til `/start`.
2. Fjern First Light, velkomstfilmen (`/welcome`), introen i 3 trin, "Begin RESET" og "Sound off".
3. Fjern "Welcome film – Watch again" fra Indstillinger.
4. Fjern BREATH, PERFORMANCE og CONNECT fra Profil, `/membership`, `/guided-practices` og `/account-history`. Appen må ikke love noget, den ikke kan holde (Nævnet for Sundhedsapps).
5. Send den udgåede `/guided-practices` videre til Udforsk.
6. `/membership` kun efter login.
7. Fjern den parkerede OpenAI-bro i koden: `orionRegionalVoiceBridge`, `orion-speech-direct`, `orion-speech-http` og `__dev/orion-call-preview-token`. Efter fase 1 bruger ingen af dem. Det samme gælder `endpoints/__dev/orion-openai-*`.
8. Slet `/my-journey` ved cutover.

**I Supabase (Orion gør det, Claude sletter ikke):** se listen nederst.

## Spor 3: Gør appen bedre

### Funktion
- **Hurtigere og stabilere på iPhone.** Billeder kommer under 200 KB (i dag 2,9 og 2,2 MB). Karrusellen renderer kun synlige kort (663 knapper i DOM i dag). Sprite-arket caches. Målet er en heap under 300 MB efter 10 minutter, mod 688 MB i dag.
- **Kvalitetsporte før hver publicering.** Skærmbillede pr. nøgleside (visuel regression), axe-scanning og hele specsuiten. Specs i jsdom kan ikke se CSS, og derfor slap R2, R3 og R4 igennem.
- **Opkald, der kan testes.** Preview og live bruger nu samme vej, så det, du tester, er det, der går live.

### Brugeroplevelse
- **Én dør ind.** Fire valg før login og ingen omveje. Efter oprettelsen følger tre korte skærme (navn, sprog, tilladelse til notifikationer), og derefter står man direkte på Hjem.
- **Hjem viser "I dag" øverst.** Ét næste skridt (dagens lektion eller "Fortsæt hvor du slap"), ét check-in og Orion. Alt andet ligger længere nede. Det giver færre valg og mindre støj.
- **Ét visuelt sprog.** Alle sider får prototypens malede rum, glasflader og typografi. Det gamle tåge-look og `WithinEntryFrame` forsvinder helt.
- **Læsbarhed før stemning.** Tekst står altid på en flade. Maleriet er baggrund, ikke underlag.
- **Tryghed.** Krisesiden kan læses og rammes i et hast og står samme sted hver gang. Orion siger tydeligt, at han er en AI, og det gør han allerede.
- **Fremadrettet:** Når kernen står, foreslår jeg et ugentligt "tilbageblik" på 30 sekunder: hvad du gjorde, hvad Orion lagde mærke til, og ét forslag til næste uge. Det binder lektioner, check-ins og samtaler sammen og er den stærkeste fastholdelse i forskningen om selvhjælpsapps (se kvalitetsstandarden fra opgave #54).

## Rækkefølge

| Fase | Indhold | Status |
|---|---|---|
| 1 | Login og opkald | **Færdig** |
| 2 | Før login (spor 2, punkt 1-3 og 6) plus nyt design på `/start`, `/account` og `/account-create` | **Færdig** |
| 3 | Sikkerhed og læsbarhed (R1, R2, R3-clip, R4, R5, R6) | **Færdig** |
| 4 | Visuel ensretning: Udforsk, Kompasset, `/clarity-preview`, redirects, fjern løfter (spor 2, punkt 4-5) | **Færdig** |
| 5 | Ydeevne | **Færdig** |
| 6 | Kvalitetsporte og fuld specsuite | **Færdig** |
| 7 | Oprydning (spor 2, punkt 7-8), Orions enhedstjekliste, publicering med ejerens ja | **Kode færdig 11. dec.** Tilbage: Orions enhedstjekliste, advokatens gennemlæsning af vilkår v9 og publicering (kun med ejerens ja). Betaling er parkeret. |

Hver fase: test først (rød/grøn), checkpoint, log i `owner-decisions.md` og skærmbilleder før og efter.

## Det Orion (Grok) skal gøre

1. **Nu, hvor fase 1 er færdig:** deaktiver og slet `within-orion-openai-turn`, `within-orion-openai-capabilities`, `within-orion-speech-turn` og `within-orion-speech-socket` i Supabase. Preview bruger dem ikke længere.
2. Deaktiver og slet CONNECT-funktionerne: `origin-connect-chat`, `-video`, `-notify`, `-profile-image` og `-video-maintenance`.
3. Plan for den gamle `orion-*`-generation: først dataeksport af `orion-sessions` og `orion-messages` (arkivet), derefter sletning.
4. Slå jobbet `maintainWithinTestCatalogue` fra, mens betaling er parkeret.
5. Find årsagen til `call_response_unavailable` i `within-orion-call-turn-stream`.
6. Kør enhedstjeklisten efter fase 3.
