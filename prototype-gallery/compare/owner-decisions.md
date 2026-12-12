
## Lesson (#80 step 3) — 9 Dec 2026
- Built in preview only (control room flag): Floot checkpoint "Lesson in prototype look (preview only)".
- Side-by-side: `cmp-02-lesson.png` (Arrive 0.108, Listen 0.205, The story 0.196 diff).
- Kept on purpose: the AI-voice label ("AI voice · Orion") stays visible — AI disclosure is required.
- Breathing ring: see below (owner B).
- Owner approved, then changed to B (9 Dec): lesson approved + breathing ring. Owner approved the prototype wording; ring built for Lesson 1 (Floot checkpoint "Lesson 1 breathing ring (preview only)"), Arrive diff 0.104. Waits for the combined publish. Owner approved the ring (9 Dec): "det er godkendt". Next: Journey.

## My Journey (#80 step 4) — 9 Dec 2026
Owner answers (all four recommendations):
1. **Wins card without a streak:** keep the card, count wins in total and show the constellations. No days and no empty stars.
2. **Dock tab "My Journey"** opens the My Journey list in the control room (not the old sky). The sky still exists.
3. **Sections under Stages** ("Always open", "In progress", "Saved") built from real app data only. A section with nothing in it is hidden. Nothing invented.
4. **Top:** hide the logo bar on My Journey and show the first-letter circle to the profile, as on Home.
5. **"Always open"** = the Compass practices: Box breathing 3 min, 5-4-3-2-1 senses 3 min, Sleep wind-down 10 min, plus Evening check-in.
Built in preview only (Floot checkpoint "Journey in prototype look (preview only)"). Comparison: `cmp-05-my-journey.png`, lower part `app-05-my-journey-lower.png`.
6. **Tile pictures (9 Dec):** owner asked for pictures now. Higgsfield (1 credit) and Floot AI credits were both empty, so the owner chose Claude-drawn flat style B SVGs. Sources in `journey-art/`. Can be swapped for painted images later.
**9 Dec: owner APPROVED My Journey (with the drawn tile pictures). Next: Chat.**
Built in preview only. Publish waits for the owner's yes.

## Chat (#80 step 5) — 9 Dec 2026
Owner answers:
1. **Call:** as the prototype. A small gold "Call" in the top pill; one tap starts the call. The big "Call Orion" button and "Hold to call" are removed.
2. **⋯ menu:** removed. History and settings live in Profile only (anything that exists only in the menu must be moved to Profile first, nothing lost).
3. **Empty chat:** keep the big Orion in the middle with "What's on your mind?" (owner chose the app's way, not the prototype's dim Orion).
4. **Consent screen:** same wording (legally approved), set in a clear glass card, left-aligned, buttons at the bottom.
Bugs fixed without a question: message field hidden behind the bottom bar; AI disclaimer line hidden behind the bar.

### Chat — ⋯ menu follow-up (owner, 9 Dec 2026)
- Add an "Orion AI" group in Profile now with: Conversations, Memory & privacy, Report a problem. "Conversations" opens the chat with the history panel open; rename/delete stays on each conversation row there. Then remove ⋯ in the same Chat round.
- "New conversation" becomes the first row of the Conversations list. The existing "Start new" button still shows in chat when a conversation ends.

## 9 Dec — Profile (preview only)
- Light setting (Automatic / Always day / Always evening) drives the sky and Home.
- ORIGIN apps list, owner's final order: BREATH, PERFORMANCE, WITHIN, CONNECT, each with his own logo. WITHIN reads "You are here", the others "Coming soon".
- CONNECT is back on the Profile list only; this supersedes #71 for that list.
- Owner 9 Dec: the old account cards (Account & preferences, notifications, sign-up details, privacy/export/deletion) moved from Profile into Settings (control room only). Profile keeps header, Light, rows, ORIGIN apps, Orion AI group and Sign out.
- Owner 9 Dec: "Universe: on" badge removed in the control room. Bottom bar is three equal places, labels My Journey / Home Screen / Orion AI in that order, one line. Sign out is a readable pill above the bar.

## 9 Dec — Library (preview only)
- Owner: Library is not a separate page. It is the third card in Home's swipe row, next to Thought for today. Once it is in focus you swipe up through the content.
- Content is only the app's real material: audiobook Return to Yourself, e-book Return to Yourself, then every ORIGIN Sleep Series 01 recording (22 cards). Nothing invented; the prototype's "The quiet hour" and "Coming home to yourself" are placeholders and are not used.

## 9 Dec: room fit + web access
- Room painting is never cropped: full 768x1344 fitted to phone width (all four orbs visible at 360-430 px), anchored to the floor, ceiling continued above on taller phones. Same geometry in ControlRoomBackdrop and ControlRoomHome. Preview only, not published.
- Owner wants the app available only as an app, not on the website. Chosen: unpublish web. NOT executed: the iOS app is served by the same published deployment (originwithin.floot.app, within.originwithin.me), so unpublishing may break the app. Needs explicit yes after dependency check; rollback = republish release 17968047529364b28e8cc-67a8-4414-8e2e-86c3193ab66d.

## 9 Dec: Thought/Cards
- Thought for today stays a glass card over the room (owner: "Behold glaskortet"). Cards stay as the swipe-up deck on Home (owner: "Behold bunken på Home"). No separate Thought or Cards page.
- Web "app only" (unpublish/blocker page) postponed by owner to a later time. Nothing changed on the live site.

## 9 Dec: painted cards
- Owner: the prototype's plain dark cards are too ugly. Chosen direction: painted cards. The app already owns 210 painted cards (withinCardDeck, origin-card-N.webp, 360x562); Home's deck now shows them instead of plain text. No image-tool credits spent. Quote kept as screen-reader text. Preview only.
- Ceiling edge on tall phones softened (no visible seam).

## 9 Dec: card back, share, save
- Owner: the painted cards have a back, can be shared (SMS etc.) and favourites can be saved. Home deck now has three round buttons on each card (right side): turn over (shows the card's action, plus the practice link where one exists), save (guests see "Sign in to save cards"), share (the app's existing share sheet: image + app link). Reuses withinCardBacks, withinCardCollection and ShareCard. Preview only; tests green.
- Owner 9 Dec: card turned over becomes clear glass (painting hidden, room shows through), buttons move to a row at the bottom; the painted front gets a glass rim. Preview only.
- Owner chose "make the call 1:1 with the prototype first" (text buttons Mute / End / Chat, Listening pill). Next task.

## 9 Dec: call 1:1 with the prototype (preview only)
- Control-room call now: title "Orion AI", gold "Listening" pill under it, glass card with Orion's latest line, round text buttons Mute / End / Chat (Chat = write instead). AI-voice label stays. Captions toggle removed in this look only; the non-control-room call is unchanged.
- Specs green: controlRoomCall, orionCallUniverse, orionCallServiceEnd, orionLoops, controlRoomChat. Typecheck clean.
- NOT verified on a real call (needs mic/WebRTC): the owner or Orion must check on a device that no nav bar shows during the call.

## 9 Dec: audiobook and e-book pages (preview only)
- Owner chose "prototype frame + our player". Control-room look: round glass back button, gold eyebrow, swipeable chapter pills (the app's real 20 chapters), player in a glass card. E-book page: same head with the title. Nothing invented; prototype chapter text is not used.
- Specs green: controlRoomReaderHead (new), originAudiobook, originAudiobookProgress. Typecheck clean.
- NOT verified: e-book reader body (mock has no book access, shows Sign in), and a real audio play. Reader card (WithinBookReader) not restyled yet.

## 9 Dec: e-book reader card (preview only)
- Control room look: chapter pills replace the dropdown, the dark reading theme is a glass card with cream text; the paper theme and A-/A+/theme/bookmark tools stay. Flag off: unchanged (spec proves both).
- Specs green: controlRoomBookReader (new), controlRoomReaderHead, withinEpubReader. Typecheck clean.
- NOT seen on screen: the mock account has no book access. Needs a check with a real member account. Open nit: audiobook head has an empty row beside the back button.

## 9 Dec: Phase 4b v2 in preview (3 sizes 375/393/430 x 2 runs)
- ALL STEPS GREEN, NO PAGE ERRORS: Home, card flip/back, Library, Journey, Lesson 1, Orion chat (dock), Profile, audiobook page (head + pills), e-book page (head), banned-word scan on 6 routes (Day N, streak, tomorrow, today's lesson, [[MISSING), dock has 3 keys. Script: compare/walk-preview-9dec.js.
- NOT covered (needs a device or real account): lesson played to the end, real audio, real call/mic, nav bar during call, e-book with real book access, progress surviving an app restart, crisis route in chat/call, side-by-side images for every screen.
- So 4b is NOT approved as the plan defines it. It is a green smoke test, not the full pass.

## 9 Dec: audit fix 1, old /my-journey (owner: "Slet det")
- Owner was warned that the old page holds saved reflections, letters to self, check-in, history and Orion's week review, and that /arrive does not show them. Answer: "Slet det".
- Done as the reversible reading: with the control room on, /my-journey redirects to /arrive (all old links land in the new look). No file deleted and no stored data touched. The old page still renders with the control room off. Full file deletion is NOT done (many specs and the non-room app use it); needs a separate explicit yes.
- Rollback: Floot checkpoint 4731ae28 "[preview] E-book reader: chapter pills and glass card" (state before this change).

## 9 Dec: audit fix 2, Orion consent screen (preview only)
- Problem: first-time consent text ran up under the header (card centred itself out of view), body type was large, list bullets missing.
- Fix (control room only): the card is a named region (role=region, aria-label = consent title, tabindex 0 so the keyboard can scroll it), starts directly under the header, scrolls inside itself (max-height fits above the composer at 375x667, 390x844, 430x932), compact type, bullets back, small Orion. Text unchanged. Flag off: unchanged.
- Specs green: controlRoomChat (new test, red first), orionConsentV3, orionConsentV3EsDe, orionReadiness, orionHistory, packageBBatch1. Typecheck clean. Images: audit-fix2-consent-before.png / -after.png.
- Not changed: the disabled composer under the card (it is the existing pre-consent state; prototype 03 shows only the normal chat).
- Rollback: checkpoint e507031e (audit fix 1).

## 9 Dec: audit fix 3, dark column behind Journey and Profile (preview only)
- Cause: the page wrapper of ControlRoomJourney and ControlRoomProfile carried a dark vertical gradient and rounded bottom corners (a legibility aid added earlier). The prototype has none.
- Fix: removed that background from both wrappers. Cards keep their own glass. Room look only (these components render only with the control room on).
- Check: jsdom cannot see CSS, so the red/green was the browser probe (compare/probe-column-9dec.js): before, a gradient element sat between the cards and the shell; after, only the glass cards are there. Specs green: controlRoomJourney, controlRoomProfile, controlRoomChat, controlRoomMyJourneyRedirect. Images: audit-fix3-*-after.png.
- Watch on device: gold section labels ("Stages", "ORIGIN apps") now sit straight on the room image; fine on the mock, check on a bright day-mode phone.
- Rollback: checkpoint 02a3e75a (audit fix 2).

## 9 Dec: audit fix 3 addendum + fix 4 + fix 5 (preview only)
- Fix 3 addendum: the prototype has a full-bleed shade on Journey (not a column) that darkens toward the floor. Added the same idea as one fixed full-screen layer, with stops tuned to our room (the room is never cropped, so its window sits lower than in the prototype). Diff to prototype 0.101 -> 0.087. Profile has no such shade in the prototype and gets none.
- Fix 4 (Home dock icons and Orion figure): NOT changed, on purpose. Cause found: the prototype draws the painted room at about 1.5x the phone width, top-anchored and cropped at the sides (world = 768/508 of the stage). Our room follows the 9 Dec owner decision "never cropped, fitted to phone width, all four orbs visible" (ControlRoomBackdrop, ControlRoomHome), so the figure is about 65% of prototype height and the dock keys about 2/3 size. This is a consequence of that decision, not a bug. Needs one owner choice (see the message to the owner). No file touched.
- Fix 5: audiobook head is now the prototype's band: back button and "Return to Yourself" on one row, gold eyebrow under it (no empty row). The page keeps exactly one h1 (card title steps down to h2 and is visually hidden in the room look, still its accessible name). Flag off: unchanged.
- Specs green: controlRoomAudiobookHead (new, red first), controlRoomReaderHead, universeArchive, originAudiobook, originAudiobookProgress, controlRoomBookReader, controlRoomJourney, controlRoomProfile. Typecheck clean. Image: audit-fix5-audiobook-after.png.
- Rollback: checkpoint 3642e984 (audit fix 3), before that 02a3e75a (fix 2), e507031e (fix 1).

## Audit fix 4 — Home icons / Orion figure size (9 Dec)
Owner choice: **keep the no-crop decision.** Room painting is never cropped, fitted to phone width, all four orbs visible.
Consequence accepted: Orion figure ≈65 % and icons ≈⅔ of the prototype's size. No geometry change made. Audit findings 1–5 closed (fix 1 = redirect, deletion of old /my-journey still needs a separate explicit yes).

## Menu bar on every page (9 Dec)
Owner: "Jeg vil gerne have at menubaren er på alle siderne."
- Control room on: bar (My Journey, Home Screen, Orion AI) is no longer hidden during a lesson/practice or when signed out (WithinShell `barHidden`). Home keeps its keys in the room's table edge (they are the bar). Flag off: unchanged.
- Spec: helpers/controlRoomTabBarEverywhere.spec.tsx (red first, then green). Checkpoint 7777be14.
- Open: Explore (/programmes) is still the old universe look; in my emulated phone its layout viewport was 1883 px tall, so the fixed bar sat below the visible area. Pre-existing, device check for Orion.
## Old /my-journey deletion (9 Dec)
Owner: "Slet" (delete without moving saved items). NOT executed yet: the file is also the flag-off (live) app and 11 specs import it. Delete at cutover, when the control room flag becomes permanent; until then every link already lands on /arrive.

## Old /my-journey: deletion at cutover APPROVED (9 Dec)
Owner: "Ja, gør det i overgangen." Delete pages/my-journey.tsx (+ my-journey.module.css, the 11 importing specs, links to /my-journey) in the same change that makes the control room permanent. Saved reflections/letters/week review disappear from the UI with it (owner accepted). Not before cutover; no publish without a separate explicit yes.

## 10. dec. 2026: fase 1 (login og opkald) færdig, samlet plan
- **Login:** ingen fejl i appens kode. Floot-preview åbner den side, der er valgt i editoren. Værn-spec `withinSignInLanding` er tilføjet (grøn).
- **Opkald i preview:** bruger nu live-appens Claude-vej (`/_api/orion-call-token`). Spec `orionCallPreviewRoute` gik fra rød til grøn. Status fra preview: `available:true`.
- **Opkald og bar:** ingen fejl. Baren ligger under opkaldet, som prototypen siger.
- Floot-checkpoint "Phase 1: preview call on Claude route + sign-in landing guard".
- Samlet plan med tre spor (ret, fjern, forbedr): `plan-10dec.md`. Fase 2 (før login) er startet.
- Til Orion: OpenAI-funktionerne i Supabase kan nu deaktiveres og slettes (se planen).

## 10. dec. 2026: fase 2b (fjern film og intro)
- **Indstillinger:** "Welcome film – Watch again" er fjernet. Spec `settingsNoWelcomeFilm` var rød og er nu grøn.
- **Support:** linket "How WITHIN works" (/welcome) er fjernet. /welcome kræver nu login, så linket var en blindgyde for gæster. Spec `supportNoWelcomeLink` var rød og er nu grøn.
- **Film ved første åbning:** var allerede slået fra (`WELCOME_FILM_GATE_ENABLED = false`). Ingen ændring.
- **Intro i 3 trin (/welcome):** nye konti lander på Hjem (next=/) og ser ikke introen. Siden findes stadig og kræver login. Den slettes ved overgangen sammen med de andre gamle sider.
- **Bar for gæster:** IKKE skjult. Ejerens beslutning fra 9. dec. ("menubaren er på alle siderne") gælder, også når man er logget ud.
- Floot-checkpoint "Phase 2b: no welcome film in Settings, no intro link on Support" (3e651f85).

## 10. dec. 2026: arbejdsregel
Ejer: "husk aldrig at tage beslutninger selv, spørg altid." Claude spørger om hvert valg, der ikke er udtrykkeligt godkendt, ét spørgsmål ad gangen.

## 10. dec. 2026: ingen data skal bevares
Ejer: der er ingen gæster og ingen gemte brugerdata, kun testkonti. Ingen bevarings-mekanismer skal holdes. (Omfanget af oprydningen aftales før der slettes noget.)

## 10. dec. 2026: fase 2c (CONNECT-sessionslinjen)
- Ejer: "ja" til at beholde de fire apps som "kommer senere" og fjerne sætningen om CONNECT-sessioner. Vilkår og betingelser rettes bagefter ("det retter vi").
- Fjernet fra appen på EN/DA/ES/DE: slide 3, medlemskabssiden, FAQ-svaret og trin 2 i købet. Linjen om de fire apps er bevaret.
- IKKE ændret (rettes bagefter): vilkår v7/v8 (`withinLegalTextTermsEn7`, `withinLegalTextTermsEn8`) og bekræftelsesmailen (`withinConfirmationEmailText`).
- Ny spec `noConnectSessionsLine` (rød, så grøn). Fem ældre specs er opdateret fra 5. dec.-beslutningen til den nye.
- Floot-checkpoint "Phase 2c: CONNECT sessions line removed from the app" (3d7dcaaf).

## 10. dec. 2026: fase 2d (gamle gæstesider)
- Ejer: "ja gør det" (slet de gamle gæstesider). Ny arbejdsregel: spørgsmål stilles med klikbare valg, Claudes anbefaling først.
- **Slettet (5 sider):** /guided-return-claim, /account-save, /guided-practices, /practice, /shift, plus hjælpefilen `legacyGuidedGuestClaim` og dens spec.
- **Lukket for gæster (alle 9 adresser):** en gæst sendes til /start. Spec `withinGuestEntryFour` var rød og er nu grøn.
- **Rettelse:** de 4 /check-in-*-sider er IKKE kun gæstebroer. Med universet slået til viser de Kompasset for medlemmer, og Orions "Check in"-knap peger på /check-in-state. Derfor er de ikke slettet, og ejeren bliver spurgt.
- Specs tilpasset: `legacyGuidedFlowInteraction` (broen testes nu på check-in-siderne), `legacyGuidedOwnership` (to claim-tests fjernet). 12 specs er grønne, typecheck er ren.
- Floot-checkpoint "Phase 2d: 5 old guest bridge pages deleted, 9 addresses closed to guests".

## 10. dec. 2026: fase 2e (Kompasset samlet på /kompasset)
- Ejer: "Flyt til /kompasset". /kompasset fandtes allerede, og Hjem linkede allerede dertil.
- Ejer: "Drop reglen". Den gamle sikkerhedsregel (tidligere støttevalg → støtteside i stedet for Kompasset) følger ikke med. Kompassets resultat linker allerede til støtte.
- Ejer: "Ja, undtag /kompasset". /kompasset sender aldrig brugsstatistik, og samtykke-spørgsmålet vises ikke der. Det følger beslutningen fra 26. nov. om check-in-sider.
- **Ændret:** Orions "Check in"-knap åbner nu /kompasset (`helpers/orionProtocol.tsx`).
- **Slettet:** de 4 /check-in-*-sider, `CompassCheckInRoute`, den gamle bro-side `WithinPreviousPracticeBridge` (den linkede stadig til den slettede /guided-return-claim), `withinPreviousDeviceRecord` (gæste-download) og to specs, der kun testede dem.
- Kamerakortet har ikke længere indgange for de 9 slettede adresser (63 → 54 sider). Gæster på de gamle adresser sendes stadig til /start.
- Test: `kompassetMove` (ny) og `withinAnalytics` var røde og er nu grønne. 14 specs er grønne, typecheck er ren.
- **Til Orion:** `orionProtocol.tsx` er genereret fra serverens `supabase/functions/_shared/orion/contracts.ts`. Sæt `today_check_in.path` til `/kompasset` dér også, så næste sync ikke skriver den gamle sti tilbage. Appen bruger kun knappens id, så det haster ikke for at knappen virker.
- Floot-checkpoint "Phase 2e: Compass only at /kompasset; check-in pages and old bridge deleted".

## 10. dec. 2026: fase 2, /start i det malede kontrolrum (kun preview)
- Ejer valgte "Nyt design til /start". /start står nu i prototypens malede rum med ét glaskort: titel, "Create an account" som eneste hovedknap, en rigtig "Sign in"-knap under den og kontolinjen nederst i kortet. Privacy og Support står i bunden.
- Orion-portalen er udeladt i rum-versionen, så rummet bærer skærmen. **Ejeren skal tage stilling til det.**
- Kun /start bruger rummet. /account, /account-create og /membership er uændrede, indtil ejeren vælger.
- Med kontrolrums-flaget slået fra vises det tidligere /start uændret.
- Test: `startControlRoom` (ny) var rød og er nu grøn. 14 start- og indgangs-specs er grønne, typecheck er ren.
- Skærmbillede (393×852): `start-rum-10dec.png`. Set: der er et fladt mørkt bånd bag logoet øverst, hvor rummet ikke når op. Det skal rettes eller godkendes.
- Floot-checkpoint "Phase 2: /start in the painted control room (preview)". Intet er publiceret.
- Ejer: "Orion tilbage, ret båndet". Orion vinker nu i vinduet over glaskortet. Det malede rum fylder skærmen fra top til bund på /start (`ControlRoomBackdrop fit="cover"`), så det flade bånd bag logoet er væk. På smalle telefoner skæres lidt af side-væggene. Hjem er uændret: rummet vises helt og beskæres aldrig (ejer 9. dec.).
- Test: `startControlRoom` var rød og er nu grøn. 13 relaterede specs er grønne, typecheck er ren. Set i 393×852 og 375×667: alt kan ses, også Privacy og Support. Skærmbillede: `start-rum-orion-10dec.png`.
- Floot-checkpoint "Phase 2: /start room with Orion waving, painting fills the screen". Intet er publiceret.

## 10. dec. 2026: fase 2, /account (logget ud) i det malede rum (kun preview)
- Ejer valgte "/account i samme design". Log ind står i det samme rum som /start, og rummet fylder hele skærmen. Overskrift, tekst, e-mail, kodeord, Sign in og de to links (Glemt kodeord, Opret konto) står på ét mørkere glaskort. Privacy og Support står i bunden.
- Ingen Orion på log ind-siden, så formularen har plads. Det kan ejeren ændre.
- Logget ind er /account uændret. Med kontrolrums-flaget slået fra er siden også uændret.
- Test: `accountControlRoom` (ny) var rød (2 af 4 fejlede) og er nu grøn. 12 konto- og indgangs-specs er grønne, typecheck er ren. Skærmbillede: `account-rum-10dec.png`. På 375×667 skal man scrolle lidt for at se Privacy og Support.
- Floot-checkpoint "Phase 2: signed-out /account in the painted control room". Intet er publiceret.

## 10. dec. 2026: fase 2, /account-create i det malede rum (kun preview)
- Ejer valgte "/account-create i rummet". Opret konto står i det samme rum. Følgende står på ét mørkt glaskort: overskrift, tekst, de 3 trin, alle felter, samtykkerne, kodeordsreglerne, aftale-boksen, knappen og "Already have an account? Sign in". Felter, tekster, samtykker og validering er uændrede.
- **Fejl fundet og rettet (min egen):** Da /start og /account fik `data-entry-look="room"`, mistede de reglerne for universet, nemlig ravfarvede fejl og den animation, man kommer ind på siden med. Rum-siderne har nu `data-entry-look="universe room"`, og CSS'en matcher `~="universe"` (base.css, account-create, ClarityPreview, FirstLight). Opret konto beholder også den grønne hovedknap i rummet.
- Test: `accountCreateControlRoom` (ny) var rød og er nu grøn. De tre rum-specs blev rettet til "universe room": først røde, så grønne. 23 relaterede specs er grønne, typecheck er ren.
- Set i 393×852, øverst og nederst: `account-create-rum-10dec-top.png` og `-bottom.png`. Nederst over konsollen er glasset lidt gennemsigtigt i den hovedløse browser. Det skal tjekkes på simulatoren.
- Floot-checkpoint "Phase 2: /account-create in the painted room; room keeps universe rules". Intet er publiceret.

## 10. dec. 2026: fase 2, /membership i det malede rum (kun preview)
- Ejer valgte "/membership i rummet". Medlemskabssiden står i det samme rum. Hele tilbuddet står på ét mørkt glaskort: overskrift, tekst, "What you get today", "What's free, and what's paid", Continue, Questions og Details. Luk-knappen (×) står i toppen uden for kortet. Tekst, priser og knapper er uændrede.
- Med kontrolrums-flaget slået fra er siden uændret.
- Test: `membershipControlRoom` (ny) var rød (2 fejlede) og er nu grøn. 20 medlemskabs- og checkout-specs er grønne, typecheck er ren.
- Skærmbilleder i 393×852: `membership-rum-10dec-top.png` og `-bottom.png`. Siden kræver login, så de er taget med en falsk lokal session og mockede konto-tjek i den hovedløse browser. Derfor står "We could not verify your membership" på billedet; det er mocken, ikke appen. Der blev ikke gemt data på serveren.
- Bemærket: teksten nævner stadig CONNECT ("all four ORIGIN apps"). Det hører under de åbne tekstrettelser (vilkår og CONNECT), ikke under dette skridt.
- Floot-checkpoint "Phase 2: /membership in the painted room (preview)". Intet er publiceret.

## 10. dec. 2026: /membership, Continue gjort tydeligere (kun preview)
- Ejer valgte "Gør Continue tydeligere". I rummet er Continue nu en glas-pille i fuld bredde (52 px høj) inde på kortet, i stedet for en knap uden baggrund, der forsvandt oven på konsollen. Teksten og hvad knappen gør er uændret. Uden for rummet er knappen som før.
- Test: `membershipControlRoom` fik en ny test, der var rød og nu er grøn. 21 medlemskabs- og checkout-specs er grønne, typecheck er ren.
- Skærmbillede: `membership-continue-10dec-bottom.png` (samme falske session og mock som før).
- Floot-checkpoint "Phase 2: /membership Continue as a glass pill in the room". Intet er publiceret.

## 10. dec. 2026: fase 2 set på iPhone-simulator (iPhone 17, iOS 27.2, Safari)
- Ejer valgte "iPhone-simulator". /start, /account og /account-create er åbnet i ægte iOS Safari mod preview.
- /start: rummet fylder skærmen, Orion vinker, kortet med Create an account og Sign in er læseligt. Cookie-arket dækker bunden, indtil man vælger, som forventet.
- /account: hele formularen og begge links står på glaskortet, og intet rører hinanden.
- /account-create: glasset er tæt og læseligt i ægte Safari. Den lille gennemsigtighed fra den hovedløse browser ses ikke her.
- /membership kunne ikke ses i simulatoren, fordi siden kræver login, og der er ingen testkonto i preview. Den er kun set i den hovedløse browser med en mock.
- Jeg kunne ikke scrolle eller trykke i simulatoren (intet tryk-værktøj installeret), så kun den øverste skærm af hver side er set.
- Billederne ligger på ejerens Mac: Skrivebord/ORIGIN-simulator-10dec (start-, account- og account-create-iphone17.png). Simulatoren er lukket igen.

## 10. dec. 2026: tryk-værktøj til simulatoren installeret
- Ejer valgte "Tryk-værktøj til simulatoren". Homebrew kræver administrator-kodeord, så det blev ikke brugt. I stedet, alt i brugermappen og uden kodeord:
  - `idb_companion` 1.8.0 (Meta, arm64, SHA-256 tjekket) i `~/tools/idb`
  - `uv` 0.13.14 i `~/.local/bin`, uden at shell-profilen blev ændret
  - `idb`-klienten via uv med Python 3.12 (Macens egen Python 3.9 er for gammel)
- Brug: start `~/tools/idb/idb_companion --udid <UDID> --grpc-port 10882`, kør `~/.local/bin/idb connect localhost 10882`, og brug derefter `idb ui swipe` og `idb ui tap`.
- Testet på /account-create på iPhone 17: scroll gennem hele siden og tryk på Reject på cookie-arket. Begge dele virker. Hele kortet er læseligt helt ned til "Sign in to WITHIN", og konsollen med glaskuglerne ses nederst.
- Set undervejs: ved et hurtigt svirp tegner iOS Safari et øjeblik den nederste del af kortet som tomt, sløret glas. Når siden står stille, er alt tegnet. Det er normal opførsel for backdrop-filter i Safari, ikke en fejl i siden.
- Billederne ligger på Skrivebord/ORIGIN-simulator-10dec (account-create-1 til 4). Companion og simulator er lukket igen.

## 10. dec. 2026: testkonto til preview oprettet (delt brugerdatabase)
- Ejer valgte "Opret direkte, uden mail", efter at have fået at vide, at preview deler Supabase-projekt (tdkh) med den rigtige app.
- Oprettet: én bruger, `within-preview-test@example.com`, id `3963d40c-385e-411c-b119-592b422c751a`. Den er allerede bekræftet, mærket `origin_test_account: true` i app-metadata, med fødselsår 1990, navnet "Preview test" og nej til analyse og marketing. Kontoen er lavet direkte i databasen, så Supabase sendte ingen bekræftelsesmail.
- Adgangskoden står kun i sessionens kladdemappe og ikke i repoet. Ejeren kan få den på forespørgsel.
- Triggerne ved oprettelse lavede en "member_created"-hændelse med 4 leverancer i kø (posthog, onesignal, resend, hubspot), alle med status `pending`. Der kører intet, der sender den kø: alle 40 tidligere leverancer har stået som `pending` siden 8. dec. Adressen er på example.com, et reserveret domæne, der aldrig modtager mail.
- **Til Orion, når kontoen skal væk:** slet brugeren `3963d40c-385e-411c-b119-592b422c751a` i Supabase Auth (tdkh), og fjern dens rækker i `origin_events` og `origin_event_deliveries` samt `origin_external_identities`, `origin_profile_private.signup_attributes` og `profiles`. Claude sletter ikke selv.
- Kontrol: login i preview virker. /membership vises med en rigtig session uden mock: priser (USD 24.99 / 179.99), Subscribe og "Continue with my free account" står på glaskortet i rummet. Der blev ikke trykket på Subscribe. Bemærk: betaling ser ud til at være åben på serveren i preview. Det hører under det parkerede betalingspunkt.
- Skærmbilleder: `membership-real-10dec-top.png` og `-bottom.png`.

## 10. dec. 2026: fase 3 R1, fast krisekort på /support

- Ejerens valg: "Fast krisekort (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 3 R1: /support crisis card"):
  - Krisehjælpen på /support står i ét mørkt, helt uigennemsigtigt kort øverst, på alle niveauer (standard, support_route, urgent_route, practice_stop).
  - Hvert nummer er en knap på mindst 48 px. Hele linjer (Livslinien, Samaritans og de danske 112 og Livslinien) er knapper i fuld bredde. Korte numre inde i sætningen (112, 911, 999, 000, call, text, 988) er runde knapper på 48 px.
  - Teksten er uforandret: B-13-blokken står ord for ord, og den danske tekst er uændret. Hvert nummer findes kun én gang som link.
  - Orions dialoger er ikke ændret; kortet gælder kun /support.
- Afvigelse fra forslaget: der kom ikke nye etiketter som "Ring 112". Det ville have ændret den godkendte tekst og givet 112 to gange. De eksisterende links er i stedet gjort til knapper.
- Test: helpers/supportCrisisCard.spec.tsx (først rød, så grøn). De 8 andre support- og krisetests er grønne, og typecheck er ren.
- Skærmbilleder: support-before-10dec-top/-bottom.png og support-after-10dec-top/-bottom.png.
- Ikke løst endnu: "Return to WITHIN" og overskriften står stadig på maleriet. Det hører til R2 (fælles slør).

## 10. dec. 2026: fuld testkørsel efter R1

- Alle 759 spec-filer er kørt i preview (758 eksisterende og den nye R1-test). 759 bestod, 0 fejlede.

## 10. dec. 2026: fase 3 R2, fælles slør

- Ejerens valg: "R2 fælles slør (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 3 R2: shared veil over the control room"):
  - `ControlRoomBackdrop` har fået et fælles mørkt slør, der ligger over rummet og orberne.
  - Sløret er slået til på alle sider med appens skal, også Orion-chatten. Hjem (`/`) er undtaget og viser rummet uden slør.
  - Ved reduceret gennemsigtighed eller høj kontrast er sløret næsten helt tæt. I tvungne farver bruges systemets baggrund.
- Ikke ændret: siderne før login (`/start`, `/account` og `/membership` i `WithinEntryFrame`) fik deres glaskort i fase 2 og har ikke fået sløret.
- Test: helpers/controlRoomVeil.spec.tsx (først rød, så grøn). Otte andre kontrolrum- og support-specs er grønne, og typecheck er ren.
- Skærmbilleder: r2-support-10dec-top/-bottom.png og r2-privacy-10dec-top/-bottom.png.

## 10. dec. 2026: R1 og R2 tjekket på iPhone-simulatoren

- Ejerens valg: "Tjek R1+R2 på iPhone-simulatoren".
- Testet på iPhone 17 med iOS 27.2 i Safari, via Floots preview-link i fuldskærm. Agent-linket blev hængende på "loading the app".
- /support:
  - Krisekortet er mørkt og uigennemsigtigt.
  - 112, 911, 999 og 000 er runde knapper.
  - "Denmark: Livslinien 70 201 201" og "UK & Ireland: Samaritans 116 123 (free)" er knapper i fuld bredde.
  - Telefonen står på dansk region, så Livslinien kommer først.
  - Bunden af siden ligger på sløret, og orberne er dæmpede.
- Skærmbilleder på ejerens Mac i Desktop/ORIGIN-simulator-10dec: r12-support-1.png, r12-support-3.png, r12-support-4.png og r12-support-fs.png.
- Bagefter blev tryk-værktøjet og simulatoren lukket ned.

## 10. dec. 2026: fase 3 R4, bundafstand

- Ejerens valg: "R4 bundafstand (Recommended)".
- Målt med testkontoen i en browser på 393×852:
  - I bunden af /sky, /within-sleep, /within-return-to-yourself og /arrive ligger intet under fanebaren. De fire andre punkter fra analysen (Sky-historik, søvn-radioer, "Start Lesson 2") kunne ikke genskabes i bunden af siderne.
  - Det egentlige problem lå i en åben lektion (/arrive?lesson=…): den klæbende "Next page"/"Continue" (`.crDock`, sticky ved hårdkodede 124px) svævede over svarknapperne. Det gjaldt Good/Very good og Skip i check-in, Fog/Patchy, Verdict/Weather report og "Go to Take with you".
- Bygget i preview (Floot-checkpoint "Phase 3 R4: lesson Continue no longer covers answers"):
  - Knappen ligger nu i lektionens flow, efter indholdet og Back/Pause, og ikke længere fast på skærmen.
  - Skallens fælles bundafstand holder knappen fri af fanebaren.
- Konsekvens: på lange sider (for eksempel Read) skal man scrolle til bunden for at nå Continue.
- Test: helpers/stage1LessonDockFlow.spec.tsx går lektion 1 igennem og kræver, at knappen er sidste kontrol og ikke sticky (først rød, så grøn). 12 andre lektions- og fanebar-specs er grønne, og typecheck er ren.
- Efter rettelsen fandt målingen ingen overlap i lektionens trin.
- Skærmbilleder: r4-lesson-before-10dec.png og r4-lesson-after-10dec.png.

## 10. dec. 2026: R4 på iPhone-simulatoren, ikke gennemført

- Ejerens valg: "Tjek R4 på iPhone-simulatoren".
- Preview'et åbnede på iPhone 17 og nåede frem til login-siden.
- Lektionen kræver login. Ejerens Mac afviste, at testkontoens adgangskode blev kopieret derover (sikkerhedsregel mod lækage af adgangsoplysninger). Det blev respekteret, og der blev ikke gået uden om reglen.
- Simulatoren og tryk-værktøjet er lukket ned.
- R4 er kun verificeret i en Chromium-browser på 393×852 (se r4-lesson-after-10dec.png).

## 10. dec. 2026: fase 3 R5 og R6, tilgængelighed

- Ejerens valg: "Videre til R5+R6 (Recommended)".
- R5 er bygget i preview (Floot-checkpoint "Phase 3 R5: Home H1 + 44px card buttons"):
  - Hjem har fået én H1, "Home". Den er skjult for øjet, så rummet ser ud som i prototypen, men skærmlæsere kan finde den.
  - Kortenes knapper til at vende, gemme og dele er nu 44×44 i stedet for 40×40.
  - Målt i browseren: før var 630 kortknapper under 44 px, efter er der 0.
- Fundet, men ikke rettet (uden for R5): Orion-figuren er en knap på 42×116, og tabletten er en knap på 80×0 med højden 0. Det afventer ejerens valg.
- R6 er tjekket uden ændring: tekstfeltet på `/orion` har allerede en skjult `<label for="orion-message">` ("Your message"). Analysens "skal bekræftes" er nu bekræftet.
- Test: helpers/controlRoomHomeA11y.spec.tsx (først rød, så grøn). Fire andre kontrolrum-specs er grønne, og typecheck er ren.
- Størrelsen på 44 px er CSS og kan ikke testes i jsdom, som ikke beregner layout. Den er derfor målt i browseren.
- Skærmbillede: r5-home-after-10dec.png. Hjem ser uændret ud.

## 10. dec. 2026: fase 3 R3, Udforsk scroller ikke sidelæns

- Ejerens valg: "R3 Udforsk-klip (Recommended)".
- Målt med testkontoen på 393×852: `/programmes` var 878 px bred, og siden kunne scrolles 300 px til siden.
- Årsagen var ikke verdenskortet, som analysen gættede. Kortet klipper allerede med `overflow:hidden`.
- Den egentlige årsag var programbibliotekets vandrette kortrække:
  - Hvert kort har et usynligt 0×0-`<svg>` med farvedefinitioner fra `UniverseIcon` (`position:absolute`).
  - Svg'et forankres langt oppe i siden og slipper derfor uden om rækkens egen scroll-boks.
  - Det tredje kort skubbede derfor siden ud til 878 px.
- Bygget i preview (Floot-checkpoint "Phase 3 R3: Explore no longer scrolls sideways"): `.library` i `WithinProgrammeLibrary.module.css` har fået `position:relative` og `overflow-x:clip`. Med `clip` opstår der ingen ny scroll-boks, så sticky virker stadig.
- Efter rettelsen er siden 393 px bred og kan ikke scrolles sidelæns. Kortrækken scroller stadig selv, og det næste kort titter frem som før.
- Fundet, ikke rettet: det samme usynlige defs-svg kan skubbe andre sider ud, hvor `UniverseIcon` bruges i en vandret række. Den grundige rettelse hører hjemme i `UniverseIcon` og afventer ejerens valg.
- Test: jsdom kan ikke måle bredde, så rettelsen er målt i browseren, rød før og grøn efter. Der er kun ændret CSS.
- Skærmbilleder: r3-explore-before-10dec.png og r3-explore-after-10dec.png.
- Fase 3 (R1-R6) er dermed færdig.

## 10. dec. 2026: fuld test-kørsel efter fase 3

- Ejerens valg: "Fuld test-kørsel (Recommended)".
- Alle 762 spec-filer i preview (`helpers/*.spec.tsx`, inkl. 13 hook-specs) kørt i 39 batches: **762 bestod, 0 fejlede**, ingen ustabile.
- 5 arkiverede `.txt`-kopier under `static/__dev/parked/` er bevidst ikke kørt (ikke kørbare specs).
- Ingen filer ændret, intet checkpoint, intet publiceret.

## 10. dec. 2026: de 3 fund efter fase 3

- Ejerens valg: "Ret de 3 fund (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 3 findings: Orion 44px, tablet tappable, icon defs fixed"):
  1. Orion-knappen på Hjem: `min-width:44px`. Før var den 42×116, nu er den 44×121. Figuren er stadig centreret.
  2. Tabletten på Hjem: højden i procent af en forælder uden fast højde blev til 0. Den bruger nu `aspect-ratio:156/118`, prototypens mål. Før var den 80×0 og kunne ikke trykkes. Nu er den 80×60 og ligger over den malede tablet.
  3. `UniverseIcon`: det usynlige 0×0-defs-svg står nu `position:fixed` i 0,0 i stedet for `absolute`. Faste bokse giver ikke ekstra scroll-bredde, så ikonet kan ikke længere gøre en side bredere nogen steder. Rettelsen fra R3 på `.library` bliver liggende som ekstra sikring.
- Målt på 393×852 med testkontoen: `/`, `/programmes`, `/sky`, `/arrive`, `/my-journey`, `/support`, `/account`, `/orion`, `/settings`, `/within-sleep` og `/membership` er alle 393 px brede.
- Hjem og Udforsk ser uændrede ud, og ikonerne vises stadig.
- Test: rettelserne er ren CSS og kan ikke testes i jsdom, så de er målt i browseren. Fem relaterede specs er grønne (universeIcon, controlRoomHome, controlRoomHomeA11y, withinTabBar og withinExploreDailyPath).
- Skærmbillede: fund-home-after-10dec.png.

## 10. dec. 2026: fase 4, blindgyder sendes til Udforsk

- Ejerens valg: "Fjern løfter + omdirigeringer (Recommended)". Denne post dækker omdirigeringerne. Løfte-teksterne (BREATH, PERFORMANCE og CONNECT) kolliderer med tidligere godkendelser og afventer ejerens svar.
- Bygget i preview (Floot-checkpoint "Phase 4: dead routes go to Explore"):
  - `/guided-practices` viste 404-siden "Let's find your way back." Det er en ny side, der sender videre til `/programmes` (Udforsk).
  - `/within-practice` uden `practice` og `/origin90-session` uden `day` viste "Practice not found." De sender nu også til Udforsk.
  - Et ukendt id (fx `?day=999`) viser stadig "Practice not found." med et link tilbage, så eksisterende specs og forklaringen bevares.
- Test først: `helpers/phase4DeadRoutes.spec.tsx` (4 tests) fejlede (siden fandtes ikke) og er nu grøn. Desuden grønne: withinPracticeJourney, withinNinetyJourney, withinGuestEntryFour, kompassetMove, universeCameraMap, orionSceneLibrary, withinMoonSessionRead, withinMoonIgnite og withinSkyPage. Typecheck ren.
- Målt i preview med testkontoen: alle tre stier lander på `/programmes` med overskriften "Explore". `?day=999` viser stadig "Practice not found."
- Skærmbilleder: p4-guided-before-10dec.png (404) og p4-guided-after-10dec.png (Udforsk).

## 10. dec. 2026: fase 4, medlemsteksten lover kun WITHIN

- Ejerens valg: først "Membership + history only", derefter "Use the existing WITHIN-only line (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 4: membership copy promises only WITHIN"):
  - `/membership`, velkomstslide 3 og `/start` viser nu den eksisterende linje "Membership unlocks additional content in ORIGIN WITHIN." Den er allerede oversat til DA, ES og DE. Den gamle tekst "all four ORIGIN apps…" vises ikke længere.
  - FAQ-spørgsmålet "Do I get BREATH, PERFORMANCE and CONNECT?" er fjernet i alle sprog.
  - `/account-history` siger nu "…account returns from your ORIGIN programmes and practices…" i stedet for at nævne RESET, BREATH og PERFORMANCE.
- Ikke ændret, efter ejerens valg eller fordi det følger vilkårene:
  - Profilens app-liste (godkendt 9. dec.).
  - Kvitteringsteksten i checkout ("unfinished-apps-ack-v2"). Den hører til vilkårene, og betaling er parkeret.
  - Vilkårene lover stadig fire apps. Appen og vilkårene er altså ude af trit, indtil vilkårene rettes.
- Test først: `helpers/phase4NoAppPromises.spec.tsx` fejlede i alle 4 sprog og er nu grøn.
- Tre ældre specs låste den gamle tekst og er opdateret med henvisning til ejerens beslutning: checkoutHelpCriteria3o, membershipPageCut og withinEntryReleaseClaims.
- 17 relaterede spec-filer er grønne, og typecheck er ren.
- Målt i preview med testkontoen: `/membership` og `/account-history` nævner ikke længere BREATH, PERFORMANCE eller CONNECT.
- Skærmbilleder: p4-membership-before/after-10dec.png og p4-history-before/after-10dec.png.

- Ejeren 10. dec.: "Vilkårene kigger vi på til sidst." Forskellen mellem app og vilkår (fire apps) og kvitteringsteksten i checkout tages op i fase 7, før publicering.

- Fuld test-kørsel efter ændringen: 764 spec-filer, 762 grønne og 2 røde. Begge røde specs låste den gamle tekst om fire apps (membershipPageFixes28 og noConnectSessionsLine). De er opdateret til ejerens beslutning og nu grønne, så alle 764 består. Floot-checkpoint "Phase 4: full suite green after membership copy".

## 10. dec. 2026: fase 4, Udforsk i "Listen & read"-looket

- Ejerens valg: "Explore: Library look (Recommended)", derefter "Prototype look + Programmes chip (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 4: Explore in the Listen & read look"), kun i kontrolrummet:
  - Siden følger prototype 09-library. Øverst sidder en rund glas-tilbageknap (til Hjem) og titlen "Explore" med serif.
  - Chips: All, Listen, Read, Sleep og Programmes. All er valgt fra start, og den valgte chip har guldkant.
  - Hver hylde har en guld overskrift og høje glaskort, og der vises kun ting, der findes i appen:
    - Listen: Return to Yourself som lydbog.
    - Read: Return to Yourself som e-bog.
    - Sleep: ORIGIN Sleep Series 01.
    - Programmes: verdenerne fra verdenskortet (Arrive, ORIGIN 90, Return to Yourself og de andre) med deres måne- og planetbilleder.
  - Verdenskortet tegnes ikke længere på Udforsk. Dets forløb ligger nu på Programmes-hylden sammen med Wins, Energy compass, Sound studio, Reflection cards og "Full catalogue", der rummer hele det gamle katalog. Intet er fjernet fra Udforsk.
  - Gamle links med `?section`, `?need`, `?full`, `?time` eller `?activity` åbner Programmes-hylden med kataloget foldet ud.
  - Brand-headeren skjules på `/programmes` i kontrolrummet, ligesom på Hjem, Journey og Profil, for prototypen har sin egen titel.
  - Korttitler står i samme serif som bibliotekskortene på Hjem.
- Uden kontrolrummet er Udforsk uændret.
- Test først: `helpers/controlRoomExplore.spec.tsx` (7 tests) fejlede, før komponenten fandtes, og er nu grøn. Alle 24 specs, der renderer Udforsk, er grønne, og typecheck er ren.
- controlRoomHome-testen løb én gang tør for tid, mens maskinen var travl, men bestod, da den kørte alene.
- Målt i preview på 390×844 med testkontoen: siden er 390 px bred uden sidescroll. Alle chips er 48 px høje, og der vises 31 kort på 4 hylder.
- Skærmbilleder: r3-explore-after-10dec.png (før) og p4-explore-after-top/programmes/sleep-10dec.png (efter).

## 10. dec. 2026: fase 4, menu-ikonerne i guld og ny rækkefølge

- Ejeren 10. dec.: "Ikonerne i menuen skal være skåret ud, sådan så det kun er figuren, der er der, og så skal de være større." Derefter: "Lav dem i samme farve og vælg en farve som gør de passe godt ind i appen." Og til sidst: "Byt lige om på rækkefølgen, sådan så det først er home screen, Orion AI og My Journey."
- Bygget i preview (Floot-checkpoint "Phase 4: gold cut-out menu icons, Home - Orion - Journey order"), kun i kontrolrummet:
  - De tre figurer er skåret ud af deres mørke firkanter. Kun figuren er tilbage, uden kant-rester.
  - Alle tre står i samme varme guld som appens øvrige guld (chips, overskrifter og kanter). Guldet har lys og skygge, så figurerne beholder deres dybde.
  - I bjælken er figurerne 44 px (før 28 px), og glasbrikken bag dem er fjernet. Fanen, man står på, gløder svagt i guld, og de andre er lidt dæmpede.
  - Rækkefølgen er nu Home Screen, Orion AI og My Journey, både i bjælken og på bordkanten på Hjem.
- Test først: `helpers/controlRoomTabKeys.spec.tsx` (3 tests) fejlede først og er nu grøn. withinControlRoomShell og controlRoomHome er opdateret til den nye rækkefølge og var røde, før koden blev ændret. universeIcon og withinUniverseDock er også grønne, og typecheck er ren.
- Målt i preview på 390×844: alle tre figurer i bjælken er 44×44 px på Explore, Journey og Hjem.
- Skærmbilleder: p4-menu-keys-before-10dec.png (ejerens eget, før), p4-menu-keys-gold-sheet-10dec.png og p4-menu-keys-after-10dec.png (efter).
- Kompasset er sat på pause, mens dette blev lavet. Før-billederne er taget: p4-compass-before-arrive/result-10dec.png.

## 10. dec. 2026: fase 4, guld på den aktive fane

- Ejerens valg: "Gold active tab (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 4: gold active tab in the control room"), kun i kontrolrummet: den fane, man står på, har fået mørkt glas med guldglød og guldkant i stedet for den grønne kerne. Uden for kontrolrummet er den grøn som før.
- Ændringen er ren CSS, og jsdom kan ikke se CSS, så den er målt i browseren før og efter:
  - Før: grøn glød (168, 214, 140) og grøn kant.
  - Efter: guldglød (240, 200, 120) og guldkant.
- Bjælkens fire specs er stadig grønne.
- Skærmbilleder: p4-active-tab-before-10dec.png og p4-active-tab-after-10dec.png.

## 10. dec. 2026: fase 4, Kompasset i kontrolrummets look

- Ejerens valg: "Compass in the room look (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 4: Compass in the control-room look"), kun i kontrolrummet:
  - Brand-headeren er skjult på `/kompasset`, ligesom på Udforsk.
  - Øverst sidder en rund glas-tilbageknap til Hjem og titlen "The Compass" i serif. Titlen er sidens eneste H1.
  - Svarknapperne, prikkerne til "hvor meget plads har du" og øvelseskortene har fået guldkant. "1 of 3" og "Practices for right now" står i guld.
  - Lysrosen, Orion, glaspanelet og selve check-in'en er uændrede.
- Uden kontrolrummet er Kompasset præcis som før.
- Test først: `helpers/controlRoomCompass.spec.tsx` (4 tests) fejlede først og er nu grøn. De 8 specs, der renderer Kompasset eller kontrolrummets ramme, er grønne, og typecheck er ren.
- Målt i preview på 390×844 med testkontoen:
  - Siden er 390 px bred uden sidescroll, og der er én H1 i serif.
  - Tilbageknappen går til `/`, og der er ingen synlig brand-header.
  - Check-in'en kører helt igennem til resultatet med øvelser.
- Skærmbilleder: p4-compass-before-arrive-10dec.png (før) og p4-compass-after-arrive/result-10dec.png (efter).

## 10. dec. 2026: fase 4, Clarity preview i kontrolrummets look

- Ejerens valg: "Clarity preview room look (Recommended)".
- Bygget i preview (Floot-checkpoint "Phase 4: Clarity preview in the control-room look"), kun i kontrolrummet:
  - Det malede kontrolrum ligger bag siden, og brand-headeren er væk. Indgangsrammen har fået en ny indstilling, `brandHeader`, der gør det muligt.
  - Øverst sidder en rund glas-tilbageknap til Hjem, ligesom på Kompasset og Udforsk. Titlen er stadig sidens eneste H1.
  - Teksten på forsiden ligger nu på et mørkt glaspanel med guldkant, så den kan læses oven på det malede rum. Uden panelet var den svær at læse, især over konsollen.
  - Små labels ("On this device", "Question 1 of 3", plan-overskrifter) står i guld, og spørgsmålskortene har guldkant.
  - De tre spørgsmål, planen og den ugentlige refleksion virker som før.
- Uden kontrolrummet er siden præcis som før, med brand-header og universet bag.
- Test først: `helpers/controlRoomClarity.spec.tsx` (3 tests) fejlede først og er nu grøn. De 13 andre specs, der rører Clarity preview og indgangsrammen, er grønne, og typecheck er ren.
- Målt i preview på 390×844 med testkontoen:
  - Siden er 390 px bred uden sidescroll, og der er én H1 i serif.
  - Der er ingen brand-header, og tilbageknappen er 48 px og går til `/`.
  - "Begin a Clarity Session" åbner spørgsmål 1.
- Opdaget under arbejdet, men ikke ændret: titlen får en synlig fokusramme, når siden åbner. Det er en eksisterende tilgængelighedsfunktion, som gælder både før og efter. Den venter på ejerens beslutning.
- Skærmbilleder: p4-clarity-before/after-entry-10dec.png og p4-clarity-before/after-session-10dec.png.

## 10. dec. 2026: fase 4, titlens fokusramme i Clarity preview

- Ejerens valg: "Fix title focus frame (Recommended)".
- Ændret i preview (Floot-checkpoint "Phase 4: Clarity preview title frame only for keyboard"): titlen får stadig fokus ved hvert trin, så skærmlæsere lander på den. Rammen vises nu kun ved tastaturbrug (`:focus-visible`), ligesom på First Light. Et tryk tegner den aldrig.
- Målt i browseren, fordi jsdom ikke kan se CSS:
  - Før, efter et tryk på "Begin": titlen har fokus, `:focus-visible` er falsk, men rammen vises alligevel som `solid 2px`. Det var den røde test.
  - Efter, ved tryk: titlen har fokus, og der er ingen ramme.
  - Efter, ved tastatur (Enter): titlen har fokus, og rammen er `solid 2px`.
- De 3 Clarity-specs er grønne.
- Skærmbilleder: p4-focus-before-tap-10dec.png og p4-focus-after-tap-10dec.png.

## 10. dec. 2026: fase 4, fuld testkørsel

- Ejerens valg: "Re-run the full suite (Recommended)".
- Alle 767 spec-filer er kørt i preview i 39 bundter af 20, hook-specs inklusive. Resultat: 766 grønne og 1 rød.
- Den røde fil, `helpers/controlRoomHome.spec.tsx`, fejlede på en timeout på 2000 ms. Det skete, mens maskinen var fuldt optaget af de parallelle bundter. Filen er kørt alene to gange bagefter, og begge gange var den grøn. Vurdering: en ustabil test under belastning, ikke en fejl i koden.
- Ingen kode er ændret i dette trin.

## 10. dec. 2026: fase 4, medlemskab i kontrolrummets guld (kun visuelt)

- Ejerens valg: "Membership room look, visual only (Recommended)".
- Udgangspunkt: siden havde allerede det malede rum, ét mørkt glaskort og en rund luk-knap fra fase 2.
- Ændret i preview (Floot-checkpoint "Phase 4: Membership gold room look (visual only)"), kun i kontrolrummet:
  - Kortet og de to indre paneler har fået guldkant.
  - "Your ORIGIN membership", "Free" og "Included in membership" står i guld i stedet for grøn.
- Bevidst ikke ændret:
  - Luk-knappen er stadig en luk-knap og ikke en tilbageknap, fordi den lukker tilbudet.
  - Brand-headeren er beholdt.
  - Priser, planvalg, Subscribe, "Continue with my free account", tekster og betaling er uændrede, så betalingen forbliver parkeret.
- Test først: en ny test i `helpers/membershipControlRoom.spec.tsx` fejlede først og er nu grøn. Den tjekker guld-markøren i rummet og fraværet af den uden rummet. De 5 medlemskabs-specs er grønne.
- Målt i browseren: kortkanten er rgba(240,200,120,.45), panelkanten er rgba(240,200,120,.35), og labels er rgb(233,194,122). Siden er 390 px bred uden sidescroll.
- Skærmbilleder: p4-membership-before-10dec.png og p4-membership-after-10dec.png.

## 10. dec. 2026: fase 4, "Back to the start" fjernet fra Clarity preview i rummet

- Ejerens valg: "Remove 'Back to the start' link".
- Ændret i preview (Floot-checkpoint "Phase 4: Clarity preview without the guest start link in the room"): linket "Back to the start" er fjernet fra forsiden og fra den ugentlige refleksion uden plan. Begge steder pegede det på `/start`, som er gæsternes velkomstside, og siden er kun for medlemmer. Den runde knap øverst går til Hjem.
- Uden kontrolrummet er linket der stadig, uændret.
- Test først: 2 tests i `helpers/controlRoomClarity.spec.tsx` (forsiden og den ugentlige refleksion uden plan) fejlede først og er nu grønne. Flag-off-testen tjekker, at linket stadig findes uden rummet. De 3 Clarity-specs er grønne, og typecheck er ren.
- Browser: forsiden er 390 px bred uden sidescroll, og panelet slutter efter "Begin a Clarity Session".
- Skærmbilleder: p4-startlink-before-10dec.png og p4-startlink-after-10dec.png.

## 10. dec. 2026: fase 5, redaktionelle billeder som WebP under 200 KB

- Ejerens valg: "Start phase 5 (performance)".
- Problem: de 10 redaktionelle billeder (hænder, gåtur, støtte, fællesskab, frø, blomst, tærskel, dagbog, bjerg, glas) var PNG-filer på 1,9–3,3 MB hver. De bruges på programforsider, i familie-værktøjet og i billedrotationen.
- Ændret i preview (Floot-checkpoint "Phase 5: editorial pictures as WebP under 200 KB"): alle 10 er konverteret til WebP i samme størrelse og uploadet som nye filer på 119–194 KB hver, omkring 93 % mindre. Kun stierne i `helpers/withinEditorialImages.tsx` er ændret. De gamle PNG-filer ligger der stadig og er ikke slettet.
- Visuelt: en direkte sammenligning af gåtur-billedet før og efter viser praktisk talt ingen forskel. Filen er p5-images-before-after-walk-10dec.png.
- Test først: den nye `helpers/editorialImageWeight.spec.tsx` (alle billeder er .webp, ingen er .png, og de 10 er forskellige) fejlede først og er nu grøn. Testen af akademiets forsider peger nu på de nye filnavne. Sammen med 9 andre relaterede specs er der 11 grønne. Typecheck er ren.
- Browser: alle 10 filer svarer 200 som image/webp. På `/family-relationships` indlæses hænder-billedet i 1536×1024 med 163 KB, hvor det før var ~2–3 MB.
- Skærmbillede: p5-images-after-10dec-family-relationships.png.

## 10. dec. 2026: fase 5, Hjem-kortbunken tegner kun knapper ved kortet i syne

- Ejerens valg: "Home carousel: render visible cards only (Recommended)".
- Målt først: 630 af Hjems 669 knapper og links var vend, gem og del på alle 210 refleksionskort på én gang.
- Ændret i preview (Floot-checkpoint "Phase 5: Home card stack renders buttons only near the card in view"): alle 210 kort ligger stadig i bunken med billede, citat til skærmlæsere og nummer "x / 210". Knapperne til vend, gem og del findes kun på kortet i syne og dets to naboer og flytter med, når man swiper. Udseende og funktion er uændrede.
- Test først: den nye `helpers/controlRoomDeckWindow.spec.tsx` (knapper kun ved kortet i syne, de flytter med ved swipe, alle kort er der stadig) fejlede først og er nu grøn. I `helpers/controlRoomHome.spec.tsx` swiper vende-testen nu hen til kortet først. Alle 3 Hjem-specs er grønne, og typecheck er ren.
- Målt i browseren på Hjem:
  - Knapper og links: fra 669 til 45.
  - Elementer på siden: fra ca. 4.600 til ca. 1.460.
  - JS-hukommelse: fra 179–186 MB til 156 MB.
  - Efter swipe til kort 21 har kortet alle tre knapper synlige, og "Del" åbner delearket.
- Skærmbilleder: p5-deck-after-10dec-card1.png og p5-deck-after-10dec-card21.png. Udseendet er det samme som før.

## 10. dec. 2026: fase 5, Orion-sprite tjekket og tre billeder under 200 KB

- Ejerens valg: "All of them" (sprite, de tre billeder, 10-minutters måling og telefonpause, i den rækkefølge).
- **Orion-sprite (822 KB):** målt i browseren og ingen ændring. Den hentes én gang, første gang Orion vises, og derefter kommer den fra browserens cache med 0 bytes, både når man skifter side og efter genindlæsning. CDN'et sender ingen `cache-control`, kun ETag og Last-Modified. Browseren cacher alligevel, men at sætte `cache-control` er en Floot-hostingindstilling og ikke noget i vores kode. Spriten hentes kun på Orions sider, ikke på Hjem.
- **Tre billeder (ændret i preview, Floot-checkpoint "Phase 5: compass rose and two universe plates under 200 KB"):**
  - Kompasrosen er gået fra 265 til 177 KB.
  - Udforsk-pladen til telefon er gået fra 261 til 181 KB.
  - Min rejse-pladen til telefon er gået fra 230 til 184 KB.
  - Pixelstørrelsen er den samme. Rosen kan ikke skelnes fra originalen. I Udforsk-pladen er der lidt færre af de svageste småstjerner, men det ses kun ved 1:1 nærbillede.
  - De gamle filer er ikke slettet.
- Test først: den nye `helpers/universeImageWeight.spec.tsx` fejlede først og er nu grøn. Sammen med 4 andre relevante specs er der 5 grønne. Typecheck er ren.
- Browser: Kompasset henter de nye filer, og de gamle bliver ikke hentet. Det gælder både med og uden kontrolrummet.
- Fundet undervejs (ikke ændret): Kompasset henter alle fire universplader på én gang, ca. 625 KB, selvom det kun viser én. Det er et muligt næste punkt.
- Skærmbilleder: p5-rose-after-10dec.png og før/efter-nærbillederne p5-rose-before-after-10dec.png, p5-plate-explore-before-after-10dec.png og p5-plate-journey-before-after-10dec.png.

## 10.–11. dec. 2026: fase 5, hukommelse efter 10 minutters brug

- Målt i preview som iPhone med testkontoen i 10 minutter. Turen gik rundt mellem Hjem (med swipes i kortbunken), Orion, Min rejse, Kompasset og Programmer. Hukommelsen blev målt hvert minut, både før og efter oprydning (garbage collection).
- Resultat: efter oprydning startede den på 138 MB og sluttede på 141 MB. Den er flad, så der er ingen læk. Det højeste var 179 MB før oprydning.
- Målet var under 300 MB, og det er nået. Den tidligere analyse målte 688 MB.
- Antallet af elementer og event listeners vender tilbage til samme niveau, hver gang man er på Hjem: 3.025 elementer og 798 listeners. Der var 0 sidefejl.
- Ingen kode er ændret i dette trin. Rådata: p5-heap-10min-10dec.txt.

## 11. dec. 2026: fase 5, univershimlen henter kun den plade, den viser

- Ejerens valg: "Compass: load one plate only (Recommended)".
- Årsag: det var ikke kun Kompasset. Univershimlen (`helpers/universeStarfield.tsx`) hentede bevidst alle fire universplader 1,5 sekund efter den første, så rejser mellem områderne aldrig skulle vente. På en telefon er det ca. 625 KB.
- Ændret i preview (Floot-checkpoint "Phase 5: universe sky loads only the plate it shows"):
  - Kun pladen på skærmen hentes ved start, og den næste hentes, når man rejser dertil.
  - Hvis den ankommer efter warp-skiftet, toner den blødt ind over 0,6 sekund i stedet for at skifte brat.
  - Ingen billeder eller farver er ændret.
- Test først: den nye `helpers/universePlateLoading.spec.tsx` fejlede først, fordi funktionerne ikke fandtes, og er nu grøn. Sammen med 5 relaterede universe-specs er der 6 grønne. Typecheck er ren.
- Browser: en frisk indlæsning af Kompasset henter nu kun én plade (181 KB) i stedet for fire (ca. 625 KB). Orions plade hentes først, når man går til Orion. Under rejsen ses himlen og ikke en tom skærm. Der var 0 sidefejl.
- Skærmbilleder: p5-oneplate-after-11dec-kompasset.png og p5-oneplate-after-11dec-travel.png.

## 11. dec. 2026: fase 6, fuld specsuite og nyt kvalitetstjek

- Ejerens valg: "Start phase 6: full suite + quality gates (Recommended)".
- **Fuld specsuite:**
  - Alle 771 spec-filer bestod i 39 kørsler af 20: 771 grønne, 0 røde og 0 ustabile. To kørsler meldte først "VM busy", men gav 20/20 grønne, da de var færdige.
  - Typecheck er ren.
- **Nyt kvalitetstjek:** `prototype-gallery/compare/gates/quality-gate.js` åbner 13 nøglesider som iPhone med reduceret bevægelse: 3 før login og 10 efter. Per side:
  - tager det et skærmbillede og sammenligner det med en baseline,
  - kører axe (WCAG 2.1 A/AA),
  - tjekker for sidescroll,
  - lister trykflader under 44 px.
  - Adgangskoden læses kun fra miljøet og ligger ikke i filen.
  - Første baseline ligger i `gates/baseline-11dec`.
- **Resultat af første kørsel:**
  - 12 af 13 sider er rene i axe, og ingen sider har sidescroll.
  - Fund 1 (blokerende): på `/clarity-preview` kan linket "Help & support" kun skelnes fra teksten på farven (axe `link-in-text-block`, serious).
  - Fund 2: på `/support` er nummerknapperne i teksten (112, 911, 999, 000, call, text, 988) 36 px høje. Planens mål (R1) er mindst 44 px på krisesiden. WCAG-minimum er 24 px.
  - Fund 3: på `/arrive` er knappen "Stage 1 · Arrive" 30 px høj.
- Ingen kode er ændret i dette trin. Rettelserne afventer ejerens valg.

## 11. dec. 2026: fase 6, de tre fund er rettet

- Ejerens valg: "Fix all three (Recommended)".
- **Test først:** den nye `helpers/phase6GateFixes.spec.tsx` fejlede først, fordi linket ikke havde nogen understregning. Nu er den grøn. Den kører sammen med 3 relaterede specs for krisesiden og Arrive, så 4 er grønne. Typecheck er ren. Højden på knapperne kan jsdom ikke se, så den er målt i browseren med kvalitetstjekket.
- **Rettelse 1:** i stop-linjen (`components/WithinStopLine.tsx`) er linket "Help & support" nu altid understreget. Understregningen er sat direkte på linket, så ingen fælles stil kan fjerne den. Teksten er uændret.
- **Rettelse 2:** på `/support` er nummerknapperne inde i teksten (112, 911, 999, 000, call, text, 988) nu mindst 44 px høje i stedet for 36 px (`components/WithinHumanSupport.module.css`). Teksterne er uændrede.
- **Rettelse 3:** knappen "Stage 1 · Arrive" i Min rejse er nu mindst 44 px høj i stedet for 30 px (`components/ControlRoomJourney.module.css`). Udseendet er det samme.
- Floot-checkpoint: "Phase 6: three quality-gate fixes".
- **Kvalitetstjek efter rettelserne:** GATE: PASS. Alle 13 sider er rene i axe, og ingen har sidescroll. /support og /arrive har nu 0 trykflader under 44 px. De afviger 2,2 % og 2 % fra baseline, fordi knapperne er blevet højere. Alle andre sider er uændrede (0 %).
  - Tilbage står kun linket "Help & support" midt i sætningen på /clarity-preview (20 px højt). Det er et link inde i løbende tekst, og den slags er undtaget fra WCAG's krav om trykflader. Derfor blokerer det ikke.
- Baseline er opdateret med den nye kørsel (`gates/baseline-11dec`).
- Skærmbilleder: p6-fix-before/after-11dec-support, -arrive og -clarity-preview.

## 11. dec. 2026: fase 7, oprydning og tjekliste til Orion

- Ejerens valg: "Start phase 7: cleanup + device checklist (Recommended)". Derefter skrev ejeren "Ja til dem alle sammen".
- **Oprydning, spor 2 punkt 7:** den parkerede OpenAI-bro er slettet fra preview. Det drejer sig om disse 7 filer:
  - `helpers/orionRegionalVoiceBridge`
  - `endpoints/orion-speech-http`
  - `endpoints/orion-speech-direct/chat/completions`
  - `endpoints/__dev/orion-call-preview-token`
  - `endpoints/__dev/orion-openai-readiness`
  - `endpoints/__dev/orion-openai-smoke`
  - `endpoints/__dev/orion-openai-provider-smoke` (74 KB)
- **Hvorfor det er sikkert:** ingen side eller komponent kaldte filerne. Broen svarede altid 503. Opkald i preview går via `/_api/orion-call-token` ligesom live (fase 1b).
- **Test:** en jsdom-test kan ikke bevise, at en fil er væk. Derfor er sletningen kontrolleret på andre måder:
  - en søgning finder ingen henvisninger tilbage,
  - typecheck er ren,
  - `packageBBatch1.spec` er opdateret og grøn, og den sidste udfasede rute (transcription) svarer stadig "retired" uden netværk,
  - de to opkalds-specs (`orionCallFirstOpening` og `orionLiveCallGiveUp`) er grønne.
- **Bevidst ikke rørt:** `recoverableHttp`-sporet i `orionLiveCall` og `orionRecoverablePreview`. De bruges af `__dev/orion-audio-qa` og er dækket af tests, og de er en del af selve opkaldskoden. Det kan fjernes senere i en separat runde.
- **Punkt 8 (slet `/my-journey` ved cutover):** venter på ejerens beslutning. Siden bruges stadig 40+ steder, og det gamle kort-uden-kontrolrum-flow bruger den.
- **Tjekliste til Orion:** `orion-device-checklist-11dec.md` har 31 punkter i 10 afsnit til en rigtig iPhone. Hverken preview-link eller adgangskode står i filen.
- Floot-checkpoint: "Phase 7: remove the parked OpenAI bridge and dev routes".
- **Kvalitetstjek efter oprydningen:** GATE: PASS. Alle 13 sider er rene i axe, ingen har sidescroll, og alle afviger 0 % fra baseline. Oprydningen har altså ikke ændret noget synligt.
- Skærmbilleder: p7-cleanup-before/after-11dec-orion.png.

## 11. dec. 2026: fase 7, punkt 8: gamle Min rejse slettet

- Ejerens valg: "Delete it now".
- **Hvad er ændret:** `pages/my-journey.tsx` sender nu bare videre til `/arrive` (ny Journey). Den gamle side og dens CSS er væk. Alle links i appen, som pegede på `/my-journey`, peger nu på `/arrive`: fanebjælken, Orions "Fortsæt WITHIN", Daily, Indstillinger, konto-sider, dag 28 i RESET, breve og login-tilbagehop. Gamle links og deep links virker stadig, fordi de sendes videre.
- **Test først:** `myJourneyRemoved.spec` fejlede først og er nu grøn. Den tjekker, at `/my-journey` lander på `/arrive` med og uden kontrolrum, og at Orions handling peger på `/arrive`.
- **Specs:** 44 spec-filer nævnte `/my-journey`, og alle er grønne nu. Forventede links er ændret til `/arrive`.
  - 10 tests, der kun tjekkede den gamle sides indhold, er slettet. Det samme gælder filen `withinRecentDestinations.spec`.
  - Adfærd, som stadig findes, er testet direkte på komponenten: G1b-næste skridt, WHO-5-kortet og gemte øvelser.
  - Der blev ikke fundet nogen fejl i selve appen.
- **Bemærk:** `UniverseJourney`, `Who5TrendCard` og journey-tilstanden i `WithinNextStep` bruges ikke længere af nogen side. De kan fjernes i en senere oprydning.
- **Kvalitetstjek:** GATE: PASS. Alle 13 sider er rene i axe, ingen har sidescroll, og alle afviger 0 % fra baseline.
  - En tidligere kørsel viste 16 % afvigelse på /membership. Det skyldtes, at billedet blev taget, mens siden stadig indlæste ("Opening your ORIGIN account..."). Det var altså ikke en fejl i appen.
- Floot-checkpoints:
  - "Phase 7: old My Journey page removed, links point to /arrive"
  - "Phase 7: specs updated after old My Journey removal (all green)"
- Skærmbilleder: p7-mj-before-11dec-old-my-journey.png og p7-mj-after-11dec-arrive.png.

## 11. dec. 2026: Vilkår version 9 (A1–A3) og fortrydelsesknap (A4, slået fra)

**Ejerens valg:** "Terms v9 fixes A1–A4 (Recommended)". Til A4 valgte ejeren "Build button + page now, off until payment (Recommended)".

- **Version 9 af vilkårene** (EN og DA) er lavet ud fra v8 med en synlig liste over præcise rettelser.
  - A1: "First light" er fjernet.
  - A2: medlemskabet dækker kun WITHIN, og vilkårene lover ikke flere apps.
  - A3: CONNECT/coach-sessioner er fjernet.
  - Kvitteringen og bekræftelsesmailen peger nu på v9.
- **A2/A3 er bekræftet af ejerens beslutning fra 10. dec.:** appen lover ikke længere BREATH, PERFORMANCE eller CONNECT. Profilskærmens "Coming soon" fra 9. dec. er den ældre beslutning.
- **App-teksten følger vilkårene:** "First light" er fjernet fra medlemssiden, FAQ'en, velkomstsliden og listen over gratis indhold.
- **A4:** knappen "Fortryd aftale" og siden `/account-withdraw` er bygget. Siden har erklæring, bekræftelse og kvittering med dato og tidspunkt.
  - Begge er slået fra (`WITHIN_WITHDRAWAL_ENABLED=false`).
  - Mens de er slået fra, viser siden e-mail og modelblanket.
  - Server-delen (gemme erklæringen og sende kvitteringsmail) bygges sammen med betalingen.
- **Ikke rørt:** betaling, priser, checkout og databasen.
- **Til Orion, før udgivelse:**
  - få en jurist til at læse v9,
  - giv generatoren til bekræftelsesmailen samme rettelse.
- **Rettelse efter test i preview:** `/account-withdraw` viste "siden findes ikke" for besøgende uden login. Siden er nu registreret, så de sendes til log-ind (test først: rød → grøn). For et medlem viser den e-mail og modelblanket.
- **Kvalitetskontrol run-11dec-v9:** PASS, 13 sider. /terms viser v9 og hverken "First light" eller "CONNECT".

## 11. dec. 2026: Døde dele fra den gamle Min rejse fjernet

**Ejerens valg:** "Remove dead components".

- **Slettet:** `UniverseJourney` (med eksempel og CSS) og `Who5TrendCard`. Ingen side brugte dem efter, at Min rejse blev fjernet.
  - WHO-5-spørgsmålene efter aftentjekket er urørte.
- **WithinNextStep:** har nu kun én tilstand, Hjems næste skridt. Journey-tilstanden er fjernet.
- **Tests:**
  - Ny test `deadComponentsRemoved` (rød → grøn).
  - To tests, der kun prøvede journey-tilstanden, er slettet.
  - Journey-delene er fjernet fra 7 andre tests. Kontrollen af, at gemte øvelser holdes adskilt mellem konti, er bevaret.
- **Kontrol:** typecheck er ren, alle berørte tests er grønne, og kvalitetskontrollen run-11dec-dead bestod (PASS, 13 sider). Hjem ser ud som før.

## 11. dec. 2026: Skjulte løfter om BREATH, PERFORMANCE og CONNECT fjernet + fuld testkørsel

**Ejerens valg:** "Remove hidden promises + full suite (Recommended)".

- **Hvad var problemet:** appen viste allerede kun WITHIN-linjen, men den gamle tekst "alle fire ORIGIN-apps" lå stadig i kildeteksten på 4 sprog. Den blev kun overskrevet, når appen startede.
- **Rettet i `withinEntryCopy` (da/en/es/de):**
  - `offerBody` med fire-app-løftet er slettet. Den blev ikke brugt nogen steder.
  - Velkomstslide 3 og `details4App` har nu WITHIN-linjen direkte i kilden.
  - FAQ-spørgsmålet "Får jeg BREATH, PERFORMANCE og CONNECT?" er tømt.
- **Tests:**
  - Ny test `noOtherAppsPromise` gennemgår al medlemskabstekst på 4 sprog (rød → grøn).
  - 3 tests, der pegede på den slettede tekst, er rettet.
- **Kontrol:**
  - Hele testsuiten: 775 af 775 testfiler grønne.
  - Typecheck er ren.
  - Kvalitetskontrollen run-11dec-promise bestod (PASS, 13 sider). /membership er uændret (diff 0), som forventet.
- **Ikke rørt, kræver ejerens beslutning:** Profilens APPS-række viser BREATH, PERFORMANCE og CONNECT som "Coming soon" (ejerens valg 9. dec.). Orion-velkomsten nævner også BREATH og PERFORMANCE.

## 11. dec. 2026: Orions velkomst nævner kun WITHIN

**Ejerens valg:** "Keep 'Coming soon' row". Profilens APPS-række (BREATH, PERFORMANCE og CONNECT som "Coming soon") bliver, og kun Orions velkomst rettes.

- **Før:** "Rolig vejledning til mønstre, næste skridt og valg mellem WITHIN, BREATH, PERFORMANCE og RESET — aldrig diagnose eller akut hjælp."
- **Efter:** "Rolig vejledning til mønstre og næste skridt i WITHIN — aldrig diagnose eller akut hjælp." Rettet på alle 4 sprog.
- **RESET:** forsvinder også fra sætningen, fordi den var en del af samme opremsning. Det følger beslutningen fra 8. dec. om, at Stage 1 erstatter RESET.
- **Test:** ny test i `withinOrionWelcome` (rød → grøn). 20 relaterede testfiler er grønne, og typecheck er ren.
- **Screenshot:** `p7-welcome-after-11dec-profile.png`, logget ind som testkontoen. Der er intet før-billede; før-teksten står ovenfor.
- **Fundet, ikke rørt (kræver ejerens beslutning):** Orions øvrige tekster i `helpers/orionCopy.tsx` nævner stadig "WITHIN, BREATH, PERFORMANCE og RESET". Det drejer sig om 3 tekster på hvert af de 4 sprog.

## 11. dec. 2026: Orions chattekster nævner kun WITHIN

**Ejerens valg:** "Fix all three (Recommended)".

- **Rettet i `helpers/orionCopy.tsx`:** de 3 tekster er rettet på alle 4 sprog (da/en/es/de). Knappernes navne er uændrede.
- **Den tomme chats undertekst:**
  - **Før:** "… og valg mellem WITHIN, BREATH, PERFORMANCE og RESET …"
  - **Efter:** "Rolig vejledning til mønstre og næste skridt i WITHIN — aldrig diagnose eller akut hjælp."
- **Startknappen "Vælg hvor du skal hen", den tekst Orion får:**
  - **Før:** "Hjælp mig med at vælge mellem WITHIN, BREATH, PERFORMANCE og RESET …"
  - **Efter:** "Hjælp mig med at finde, hvor i WITHIN jeg skal hen med det, jeg har brug for lige nu. …"
- **Teksten for ikke-loggede:** slutter nu med "… ét klart næste skridt i WITHIN."
- **Test:**
  - Ny test `orionCopyWithinOnly` gennemgår ALLE Orions tekster på 4 sprog for BREATH, PERFORMANCE, CONNECT og RESET (rød → grøn).
  - 25 relaterede testfiler er grønne, og typecheck er ren.
- **Preview-tjek:**
  - Testkontoen er ikke medlem. /orion viser derfor kortet "Orion AI is part of membership" i stedet for den tomme chat, og de 3 tekster kan ikke ses live med den konto.
  - Siden nævner ingen andre apps. Se `p7-orion-after-11dec-empty.png`.
- **Fundet, ikke rørt:** på medlemskortet står samme sætning to gange, både som overskrift og som brødtekst ("Orion AI is part of membership").

## 11. dec. 2026: Medlemskortet på /orion siger sin sætning én gang

**Ejerens valg:** "Title becomes "Orion AI" (Recommended)".

- **Før:** overskriften "Orion AI er en del af medlemskabet" og brødteksten "Orion AI er en del af medlemskabet." stod lige under hinanden.
- **Efter:** overskriften er bare "Orion AI".
  - Brødteksten er uændret, så din låste sætning fra 8. dec. (Package A1) gælder stadig.
  - Knappen er også uændret.
  - Det gælder alle 4 sprog, både med åben og med lukket checkout.
- **Test:** ny test `orionMembershipCardTitle` (rød → grøn). 16 relaterede testfiler er grønne, og typecheck er ren.
- **Preview-tjek:** testkontoen ser nu kortet med sætningen én gang. Se `p7-orion-card-after-11dec.png`. Før-billedet er `p7-orion-after-11dec-empty.png`.

## 11. dec. 2026: Fuld testkørsel og kvalitetskontrol før Orions iPhone-test

**Ejerens valg:** "Full suite + quality gate (Recommended)".

- **Specsuiten:** 777 af 777 testfiler er grønne, kørt i 39 batches.
  - 2 testfiler (`withinResetMigration` og `withinReturnOriginalAudio`) ramte tidsgrænsen på 2 sekunder, mens 9 batches og kvalitetskontrollen kørte samtidig på maskinen.
  - Kørt alene bestod begge. Ingen kode er ændret.
- **Kvalitetskontrol `run-11dec-final`:** PASS, 13 sider og 0 blokerende fejl.
  - axe fandt 0 tilgængelighedsfejl.
  - Ingen side scroller sidelæns.
  - Forskellen er størst på Hjem (2.1) som før og 0.3 på /orion, hvilket svarer til dagens rettelse af medlemskortet.
  - Rapporten ligger i `gates/run-11dec-final-report.json`.
- **Plan-10dec:** fasetabellen er opdateret. Fase 1-6 er færdige, og koden til fase 7 er færdig.
- **Tilbage i fase 7 (kan ikke bygges af Claude):**
  - Orion (Grok) kører enhedstjeklisten på iPhone.
  - Advokaten læser vilkår v9.
  - Publicering sker kun med ejerens udtrykkelige ja.
  - Betaling er stadig parkeret.

## 11. dec. 2026: Den gamle reserve-rute i opkaldskoden er fjernet

**Ejerens valg:** "Remove old call fallback".

- **Hvad var det:** en parkeret reserve-rute til Orion-opkald (`recoverableHttp`) fra preview-forsøgene.
  - Den pegede på `orion-speech-direct`, som blev slettet tidligere i dag, og på Supabase-funktionen `within-orion-speech-socket`, som Orion skal slette.
  - Den lå 7 steder i koden, men ingen rigtige opkald brugte den.
- **Hvad er fjernet:**
  - Filen `orionRecoverablePreview` er slettet.
  - Alle grene for reserve-ruten er fjernet fra opkaldskoden, fra tjekket af ElevenLabs-agenten og fra test-endpointet `__dev/orion-audio-qa`.
  - Den almindelige opkaldsvej er uændret: samme agenter, samme callback (`within.originwithin.me/_api/orion-call-llm`), samme farvel efter to fejl i træk.
  - Speech-engine-vejen er ikke rørt.
- **Test:** testen "(j)" i `orionLiveCallGiveUp` er skrevet om, så den kræver, at et gammelt flag ikke ændrer noget. Den var rød før ændringen og er grøn nu.
  - Alle 27 opkalds- og tale-testfiler er grønne, plus `deadComponentsRemoved`.
  - Typecheck er ren, også for de ændrede testfiler.
- **Preview-tjek (læser kun, starter intet opkald):**
  - Begge produktionsagenter godkendes af den nye kode.
  - Opkalds-backenden melder `ready: true`.
- **Til Orion (ikke Claude):** Supabase-funktionen `within-orion-speech-socket` bruges nu slet ikke af appen og kan slettes sammen med de andre på listen.
- **Bemærk:** `orionSpeechPreview` peger stadig på `within-orion-speech-socket/orion-preview`. Den er ikke en del af denne oprydning.

## 11. dec. 2026: Tjek af `orionSpeechPreview` (speech-engine-vejen)

**Ejerens valg:** "Check speech preview". Jeg har kun undersøgt og ikke ændret noget.

- **Fund:** speech-engine-vejen er aldrig blevet sat op.
  - `orionSpeechPreview` har id `'pending'`. Koden kræver et rigtigt id (`seng_…`), så denne vej afviser altid.
  - Supabase-tabellen `within_orion_calls` har 0 opkald med transport `speech_engine`.
    - Der er 24 `agents_http`-opkald (det er den rigtige vej, senest 8. dec.).
    - Der er 68 `recoverable_http`-opkald (preview-forsøgene, senest 9. dec.).
  - Ingen skærm i appen bruger den.
- **Hvor den ligger:**
  - `helpers/orionSpeechPreview`.
  - Det offentlige endpoint `orion-speech-engine` (`flootPublic`). Det afviser uden ElevenLabs' og vores egen signatur.
  - Dev-endpointet `__dev/orion-speech-preview`, hvis adgang allerede er udløbet.
  - `engine()` og `speechEngine`-grenene i `orionLiveCall`.
  - `orionSpeechEngineSecurity`.
- **Risiko i dag:** lav. Endpointet afviser alle kald uden gyldige signaturer, men det er stadig en åben dør til kode, der ikke bruges.
- **Supabase-funktionen `within-orion-speech-socket`:** appen bruger den ikke til noget, der virker. Den kan slettes af Orion, når ejeren siger ja.

## 11. dec. 2026: Speech-engine-vejen er fjernet

**Ejerens valg:** "Remove speech engine path (Recommended)".

- **Slettet:**
  - `helpers/orionSpeechPreview`
  - `helpers/orionSpeechEngineSecurity`
  - Det offentlige endpoint `orion-speech-engine`
  - Dev-endpointet `__dev/orion-speech-preview`, hvis adgang allerede var udløbet
- **Fjernet fra opkaldskoden (`orionLiveCall`):**
  - Hele `engine()`-delen.
  - Alle `speechEngine`-grene.
  - Ruten til `within-orion-speech-turn`.
  - De tre database-kald, som kun speech-engine-vejen brugte: `create_engine`, `prepare_engine` og `start_latest`.
- **Uændret:** den rigtige opkaldsvej, altså samme agenter, samme callback, samme afsløring ved første opkald og samme farvel efter to fejl.
- **Test først:** 2 nye tests i `orionCallFirstOpening`.
  - Den første kræver, at en gammel `speechEngine`-indstilling ikke ændrer noget.
  - Den anden kræver, at `engine` ikke findes længere.
  - Begge var røde før ændringen og er grønne nu.
- **Tjek:**
  - Alle 27 opkalds- og tale-testfiler er grønne, plus `deadComponentsRemoved`.
  - Typecheck er ren, både for den kode, der sendes ud, og for de ændrede testfiler.
  - Preview: begge produktionsagenter godkendes, backenden melder `ready: true`, og `orion-speech-engine` svarer nu 404.
- **Live:** endpointet forsvinder først fra live ved næste publicering, og den kræver ejerens ja.
- **Til Orion (Grok), først når ejeren siger ja:**
  - Appen bruger ikke længere Supabase-funktionerne `within-orion-speech-socket` og `within-orion-speech-turn` og kan slettes.
  - Det samme gælder database-funktionerne `within_orion_call_create_engine`, `within_orion_call_prepare_engine`, `within_orion_call_start_latest` og `within_orion_call_lookup_recovery`.
  - Tag en eksport først.

## 11. dec: Hele testsuiten og kvalitetskontrollen efter oprydningen i opkaldskoden

- **Hvorfor:** ejeren sagde "Gå videre imens". Efter to oprydninger i opkaldskoden samme dag skulle hele appen tjekkes igen.
- **Testsuiten:** alle 777 testfiler er kørt, og alle er grønne. Ingen fejl.
- **Kvalitetskontrol på preview:**
  - Resultat: PASS på 13 sider, 0 blokerende fejl.
  - Tilgængelighed (axe): 0 fejl på alle sider.
  - Ingen sider kan scrolles sidelæns.
  - Største visuelle afvigelse fra baseline er 2,1 % på `/`.
  - Én lille trykflade på `/clarity-preview` er stadig kendt og ikke blokerende.
- **Rapport:** `gates/run-11dec-cleanup-report.json`. Den er tjekket for tokens og koder, og der er 0 fund.
- **Live:** intet er ændret på live.

## 11. dec: Tjek af ubrugt kode, kun en liste

- **Hvorfor:** ejeren valgte "Dead code sweep" og sagde "Gå videre imens".
- **Hvad er gjort:** hele preview-projektet er scannet for filer, som intet i appen bruger. Hver kandidat er bagefter tjekket for skjulte henvisninger.
- **Liste og anbefalinger:** se `dead-code-sweep-11dec.md`.
  - Gruppe A (det gamle RESET-forløb, 11 filer) og gruppe B (7 egne komponenter): anbefaling er at slette dem.
  - Gruppe C (standard-UI), D (gamle juridiske tekster) og E (betaling): anbefaling er at beholde dem.
- **Intet er slettet.** Det venter på ejerens ja.
- **Oprydning:** den midlertidige scanner er slettet igen fra preview.
- **Live:** intet er ændret på live.

## 11. dec: Ubrugt kode slettet (A + B + C)

- **Ejerens valg:** "Delete A + B + C", efter at ejeren havde fået forklaret, hvad gruppe C er.
- **Slettet i preview, 43 filer i alt:**
  - A: 11 dele fra det gamle RESET-forløb.
  - B: 7 ubrugte egne komponenter.
  - C: 25 ubrugte standard-byggeklodser fra Floot.
  - Floot sletter de tilhørende CSS-, eksempel- og testfiler sammen med dem.
- **Beholdt:**
  - De gamle versioner af vilkår og privatlivspolitik, som dokumentation for hvad tidligere brugere har sagt ja til. Det er advokatens beslutning.
  - `withinTestBillingStore`, fordi betaling er parkeret.
- **Checkpoints:**
  - Før: "Before removing unused code (A+B+C)".
  - Efter: "Removed 43 unused files".
- **Test først:** en test, der skulle kræve, at filerne var væk, var rød før sletningen, som den skulle være. Den kunne bare aldrig blive grøn.
  - Årsagen er, at Floots testmiljø har en kopi af kildekoden, som får nye og ændrede filer, men aldrig ser sletninger.
  - En test baseret på filer kan derfor ikke bevise en sletning. Testen er fjernet igen i stedet for at efterlade en test, der altid er rød.
- **Tjek i stedet:**
  - Floots filliste bekræfter, at alle 43 filer er væk, og at de beholdte filer stadig findes.
  - Typecheck af den kode, der sendes ud, er ren.
  - Scanningen viste i forvejen, at ingen testfil importerede de slettede filer.
  - Kvalitetstjekket på preview, som bygges ud fra den aktuelle kode, er PASS på 13 sider med 0 blokerende fejl. Tallene er de samme som før sletningen.
  - Rapport: `gates/run-11dec-deadcode-report.json`. Den er tjekket for tokens og koder, og der er 0 fund.
- **Live:** intet er ændret på live. Det sker først ved næste publicering, og den kræver ejerens ja.

## 11. dec: Sikkerhedslinket "Help & support" er nu let at ramme

- **Ejerens valg:** "Fix clarity tap target".
- **Hvad var galt:** linket "Help & support" i linjen "stop her, hvis det bliver tungere" var kun 20 px højt. Det er for lille at ramme med en finger. Det var den sidste fejl i kvalitetstjekket.
- **Rettelse:** linket fylder nu mindst 44 px i højden. Negative marginer tager den ekstra højde tilbage, så sætningen og linjeafstanden ikke flytter sig.
  - Linjen findes ét sted i koden (`WithinStopLine`), så rettelsen virker på alle 6 skærme, der bruger den: Klarhed, Return to Yourself, workshops, Academy og et Moment.
- **Test først:** en ny test i `phase6GateFixes` kræver et trykfelt på 44 px og uændret linjeafstand. Den var rød før rettelsen og er grøn nu.
- **Tjek:**
  - De 8 testfiler, der bruger linket, er grønne.
  - Typecheck er ren.
  - Kvalitetstjekket på preview er PASS på 13 sider med 0 blokerende fejl og 0 små trykflader på alle sider. Det er første gang, kvalitetstjekket er helt rent.
  - Klarhedssiden har 0 % visuel forskel, så intet synligt har flyttet sig, og der er ikke noget nyt skærmbillede at gemme.
  - Rapport: `gates/run-11dec-tap-report.json`. Den er tjekket for tokens og koder, og der er 0 fund.
- **Live:** intet er ændret på live.

## 11. dec: Gennemgang af kode, der kun bruges af tests (gruppe F)

- **Hvorfor:** ejeren valgte "Review test-only code".
- **Hvad er gjort:** ca. 62 filer er sorteret i fire grupper. Se `test-only-code-review-11dec.md`.
  - F1, med vilje (8): behold.
  - F2, hjælpefiler til tests (14): behold.
  - F3, bygget, men aldrig koblet på (ca. 10): ejeren skal beslutte.
  - F4, gamle rester (ca. 30): slet i en senere, omhyggelig omgang.
- **Vigtigste fund:**
  - De fire universe-tilstande (tom side, fejl, indlæser og fremdrift) fra den godkendte prototype er bygget og testet, men appen bruger dem ikke.
  - Det samme gælder Orions rundvisning og skærmen til "brev til dig selv".
- **Intet er slettet eller ændret.** Live er ikke rørt.

## 11. dec 2026 – F4: gamle rester slettet (ejer: "Delete old leftovers (F4)")

- **Hvad:** 32 gamle filer, som appen ikke brugte, er slettet i preview: 18 skærmdele og 14 hjælpefiler (bl.a. gamle RESET dag 1-rester, gammel "Min rejse", gammel check-in og ugevisning, gamle programkort og "fortsæt"-bokse, gamle woodland-værktøjer, gammel stjernehimmel-beregning og ubrugte salgstekster).
- **Tjek før sletning:** for hver fil viste Floot, at kun testfiler eller andre gamle rester brugte den. F1, F2 og F3 er ikke rørt.
- **Testfiler:** 28 testfiler blev gennemgået. 23 blev rettet, så kun testene af de slettede filer er fjernet. Alle andre tests er bevaret. 5 testfiler, der kun testede slettede filer, er slettet. Én test (biblioteket på flere sprog) fik en lille opsætningsrettelse, fordi den før lænede sig op ad en fjernet test.
- **Kontrol:**
  - Ingen fil i projektet peger på de slettede filer (søgning: 0 fund).
  - Floots filliste viser, at alle 32 er væk, og at de filer, vi beholder, stadig er der.
  - Typecheck af koden, der kører i appen: ren.
  - Typecheck af alle 23 rettede testfiler: ren. Testkørsel af dem: grøn.
  - Kvalitetstjek: BESTÅET på 13 sider, 0 blokerende, 0 axe-fejl, 0 for små tryk-flader (rapport: gates/run-11dec-f4-report.json).
- **Checkpoint:** "Removed 32 old leftover files (F4) and their tests".
- **Samtidig lavet (kun dokumenter, ingen kode):** publish-readiness-11dec.md (hvad mangler før udgivelse) og universe-states-plan-11dec.md (plan for at koble de fire universe-tilstande på).
- Live er ikke rørt. Intet er udgivet.

## 11. dec — Universets tilstande, del 1 (indlæsning og tom tilstand)

- Ejerens valg: "Wire in universe states (Recommended)".
- Bygget i preview (ikke live), bag universe-flaget:
  - Indlæsning med universets stjernehimmel: programsiden (L1), dagens tanke (L2), åbning af profil (L3).
  - Tom tilstand i biblioteket (T1), med den eksisterende "Clear filters"-knap. Søgningen ligger i skuffen "Full catalogue" på /programmes (lukket som standard, fra fase 4). Først troede jeg, den var skjult, men det var mit testscript, der klikkede forkert. Den virker live. Billede: universe-states-11dec-library-empty.png.
  - Tom himmel (T2): én sætning og knappen "Find today's practice". Billede: universe-states-11dec-sky-empty.png.
- Test skrevet først (rød, derefter grøn): helpers/universeStatesWiring.spec.tsx + withinSkyPage. 26 relaterede testfiler grønne, typecheck rent, kvalitetstjek PASS (gates/run-11dec-us1-report.json).
- Ikke rørt: krise/sikkerhed, Orion-chat, support, betaling.
- Venter på ejeren: tekster til fejl-tilstande (E1–E5) på 4 sprog, himlens ventetilstand (L4), fremskridt med mange trin (P1/P3), boks i boks (T3), tekst til profil-hub (T4).
- Floot-checkpoint: "Universe states slice 1: loading and empty states".

## 11. dec — Fejl-tekster godkendt

- Ejerens valg: "Approve, match page language (Recommended)".
- Teksterne i universe-error-texts-11dec.md (E1–E5) er godkendt.
- Hver fejl taler samme sprog som siden omkring den: E1 (programsiden), E3 (Arrive) og E4 (profilen) bruger engelsk, ligesom siderne gør i dag. E2 og E5 bruger alle 4 sprog. DA/ES/DE til E1/E3/E4 ligger klar til senere.
- E5 beholder sin rolige rolle for skærmlæsere (status, ikke alarm).

## 11. dec — Fejl-tilstande E1–E4 bygget

- Bygget i preview (ikke live), bag universe-flaget, med de godkendte tekster:
  - E1 programsiden (engelsk), E2 dagens tanke (4 sprog), E3 Arrive-oversigten (engelsk), E4 profilen (engelsk).
- E3: brugeren ser aldrig længere en rå teknisk fejltekst, når et svar ikke kan gemmes. Lektionsafspilleren er ikke ændret.
- E4: siden beholder én skjult overskrift ("Your profile"), så skærmlæsere ikke hører fejlen to gange. "Use for this visit only" er stadig der.
- Komponenten fik: rolig rolle (status), id på første linje, knap der kan være optaget, og plads til én ekstra knap.
- Test først (rød, derefter grøn). 20 relaterede testfiler er grønne, typecheck er rent, og kvalitetstjekket bestod (gates/run-11dec-us2-report.json).
- Krise, Orion, support og betaling er ikke rørt (tjekket med søgning).
- E5 er IKKE bygget: Claude fandt en fejl i sit eget forslag. Forsidens rigtige tekst i dag er en anden end den, der stod i dokumentet. Det kræver ejerens svar.
- Floot-checkpoint: "Universe error states E1–E4 with approved texts".

## 11. dec — E5 tekst valgt

- Ejerens valg: "Keep today's words (Recommended)".
- Hvad: "Some of your saved practices didn't load." Hvorfor: "The connection most likely dropped. Nothing is lost." Nu: "Try again." På 4 sprog (DA: "Noget af det, du har gemt, blev ikke hentet." / "Forbindelsen faldt sandsynligvis ud. Intet er gået tabt." / "Prøv igen.").
- Rolig rolle for skærmlæsere (status, ikke alarm).

## 11. dec — Fejl-tilstand E5 bygget

- Næste skridt på forsiden: "Some of your saved practices didn't load." / "The connection most likely dropped. Nothing is lost." / "Try again." på 4 sprog, som rolig status (ikke alarm). Bygget i preview bag universe-flaget.
- Den eksisterende test (withinPlainCopyScreens) blev opdateret til den nye form først, og den fejlede, før koden blev ændret.
- 28 relaterede testfiler er grønne, typecheck er rent, og kvalitetstjekket bestod (gates/run-11dec-us3-report.json).
- Alle fem fejl-tilstande (E1–E5) er nu bygget.
- Floot-checkpoint: "Universe error state E5: next step on Home".

## 11. dec — Hele testsuiten kørt

- Ejerens valg: "Run full test suite (Recommended)".
- Alle 766 testfiler i preview er kørt i 39 hold, inklusive de 21 hook-tests, som normalt springes over.
- Resultat: 766 bestået, 0 fejlet, 0 ikke kørt. Ingen tilfældige fejl.
- Dækker oprydningen (F4) og alle universets tilstande fra i dag. Intet blev ændret under kørslen.

## 11. dec · Fremskridt med mange trin: ugens stjerner (mulighed B)
- Ejerens valg: "B: this week's stars (Recommended)". Forslaget med A–D ligger i universe-progress-options-11dec.png.
- Rettelse til planen: Stage 1 har 36 lektioner (6 uger × 6), ikke 42.
- Bygget i preview: forsæt-kortet på "Min rejse" viser 6 stjerner for den uge, man er i. Der tændes én stjerne pr. lektion, man har lavet, og under står "Week N · x of 6". Ringen med "0/36" er fjernet.
- Skærmlæsere hører: "Week 1: 0 of 6 lessons done. 0 of 36 in Stage 1." Stage 1-kortet viser stadig "x of 36 done".
- Test først (rød, så grøn). 10 relaterede testfiler består, og typecheck er ren. Kvalitetstjek run-11dec-ws1: PASS (13 sider, 0 blokerende).
- Floot-checkpoint: "My Journey: this week's stars replace the 0/36 ring". Skærmbillede: universe-progress-week-stars-11dec.png.

## 11. dec · Stjerne-fremskridt i profilen og læringsvisningen
- Ejerens valg: "Build both as shown (Recommended)". Forslaget ligger i universe-progress-p3-p5-11dec.png.
- Én fælles komponent (UniverseStepStars) bruges nu tre steder: ugens stjerner på "Min rejse", profilens spørgsmål og læringsvisningen.
- Profil, kort udgave: 6 stjerner og "Question x of 6".
- Profil, fuld udgave: stjerner for kapitlet man er i (3–10), 7 prikker for kapitlerne og "Question x of y in this chapter". Skærmlæsere hører også det samlede tal ("Question 1 of 41. Chapter 1 of 7, question 1 of 3.").
- Læringsvisning: én stjerne pr. session, tændt når den er markeret som læst, når der er højst 12 sessioner. Ellers bliver bjælken. Teksten bliver stående.
- Quest-verdenen er uændret, fordi den allerede er en sti med ét sted pr. session.
- Kun med universet slået til. Med det slået fra er bjælkerne som før.
- Kendt problem (fandtes også før): i den korte profil ruller siden ned til overskriften, så stjernerne over den gemmer sig under topbjælken.
- Test først (rød, så grøn). 20 relaterede testfiler består, og typecheck er ren. Kvalitetstjek run-11dec-ws2: PASS (13 sider, 0 blokerende).
- Floot-checkpoint: "Star progress in profile questions and learning view". Skærmbilleder: universe-progress-profile-full-11dec.png og universe-progress-profile-quick-11dec.png.

## 11. dec · Profilens stjerner bliver synlige
- Ejerens valg: "Fix the hidden stars (Recommended)".
- Med universet slået til ruller spørgsmålsvisningen nu til toppen af kortet, med plads til topbjælken, i stedet for til overskriften. Stjernerne kan derfor ses. Fokus til skærmlæsere er stadig på spørgsmålet.
- Test først (rød, så grøn). 5 relaterede testfiler består, og typecheck er ren. Kvalitetstjek run-11dec-ws3: PASS (13 sider, 0 blokerende).
- Floot-checkpoint: "Profile questions keep their stars in view". Skærmbilledet universe-progress-profile-quick-11dec.png er opdateret.

## 11. dec · Himlen venter med drivende stjerner, og Hjem viser ikke en linje om noget skjult
- Ejerens valg: "Drifting stars + hide L5 (Recommended)".
- L4: Mens Himlen henter, vises den fælles indlæsning med drivende stjerner i stedet for et tomt felt. Skærmlæsere hører appens godkendte "Loading…" på alle sprog. Orion står stadig på jorden.
- L5: Med universet slået til vises linjen "Getting your saved practices…" ikke længere på Hjem. Hjem viser kun Stage 1, så linjen handlede om noget, man ikke kan se. Med universet slået fra er den der stadig.
- Rører ikke krise/sikkerhed, Orion-chatten, support eller betaling.
- Test først (rød, så grøn). 16 relaterede testfiler består, og typecheck er ren. Kvalitetstjek run-11dec-ws4: PASS (13 sider, 0 blokerende).
- Intet skærmbillede: ventetilstanden varer højst 1,2 sekunder og er kun tjekket med test.
- Floot-checkpoint: "Sky waits with drifting stars; Home drops the saved-places line under the universe".

## 11. dec · "Waiting for you": stille linje med en svag stjerne, ingen boks i boksen (T3)
- Ejerens valg: "T3: remove box-in-box (Recommended)" og derefter "Small faint star instead".
- Når intet venter, viser kortet nu den fælles tomme tilstand i en ny "inline"-udgave, uden egen baggrund, kant eller luft. Glaskortet får derfor ingen boks indeni.
- Linjen er markeret med en lille, svag guldstjerne i stedet for Orion, så Hjem fortsat kun har én Orion (ejerens regel fra 8. dec.). Stjernen er pynt og bliver ikke læst op.
- Ingen knap: der mangler ikke noget, så der er intet trin at foreslå.
- Kun med universet slået til. Med det slået fra er linjen som før.
- Vigtigt: kortet findes kun på den ældre universe-forside. I produktion er kontrolrummet altid slået til, så ændringen ses kun i preview med kontrolrummet slået fra. Skærmbilledet er taget sådan.
- Test først (rød, så grøn). 16 relaterede testfiler består, inklusive testen "kun én Orion på Hjem", og typecheck er ren. Kvalitetstjek run-11dec-ws5: PASS (13 sider, 0 blokerende).
- Floot-checkpoint: "Waiting for you: quiet line with a faint star, no box in a box". Skærmbillede: universe-waiting-quiet-star-11dec.png.

## 11. dec · Kortlægning: hvad lever kun på den gamle forside?
- Ejerens valg: "Map old-Home-only parts (Recommended)". Ingen kodeændringer.
- Fund: i produktion er kontrolrummet altid slået til, og dets bjælke har kun Home Screen, Orion AI og My Journey. Dagens rytme (Today-tjeklisten), Himlen, Kompas-tjek ind, Observatoriet og Explore har derfor ingen direkte vej fra kontrolrummet.
- L5 og T3 fra i dag ses kun på den gamle forside. L4 virker, men Himlen kan ikke nås.
- Detaljer: old-home-only-map-11dec.md. Venter på ejerens beslutning, før der udgives.

## 11. dec · Tabletten åbner Today, og My Journey får links til de steder, bjælken ikke når
- Ejerens valg: "Tablet + Journey links (Recommended)".
- Tabletten i kontrolrummet hed før "Tablet" og viste kun en toast ("your day opens here"). Nu hedder den "Today" for skærmlæsere og åbner dagens tjekliste (den samme Today-liste som på den gamle forside) i et ark. Den gamle toast-tekst er fjernet.
- My Journey har fået en stille liste med tekstlinks lige under "Always open". Teksterne er allerede godkendte:
  - "Your sky" fører til Himlen (kun for loggede ind, da en gæst ikke har nogen himmel endnu).
  - "Check in with the Compass" fører til Kompasset.
  - "Go up to the Observatory" fører til Observatoriet. Linket vises kun om aftenen fra 20 til 06 og følger dermed aftenreglen fra 6. dec.
  - "More to explore" fører til Explore (/programmes).
- NY TEKST til godkendelse: listen hedder "Places" for skærmlæsere. Det ord ses ikke på skærmen.
- Linkene ligger i rækker på 44 px. Første version lå under sidens mørke skygge og var for svag, så den er rettet, før skærmbilledet blev taget.
- Test først (rød, så grøn). 10 relaterede testfiler består (kontrolrum, Journey, chrome, pakke A, universe-tilstande, kildelæk, Observatoriet, én Orion, P1), og typecheck er ren. Kvalitetstjek run-11dec-ws6: PASS (13 sider, 0 blokerende).
- Floot-checkpoint: "Tablet opens Today; My Journey links to Sky, Compass, Observatory (evening) and Explore". Skærmbilleder: control-room-tablet-today-11dec.png og journey-places-links-11dec.png (taget kl. 14, så Observatoriet vises ikke).

## 11. dec · Hele testsamlingen kørt igen
- Ejerens valg: "Full test suite rerun (Recommended)". Ingen kodeændringer.
- Alle 767 testfiler består (39 omgange med 20 filer ad gangen). 0 fejl, og ingen ustabile tests.
- Kørt mod preview efter dagens ændringer (L4/L5, T3, tablet og Journey-links). Seneste kvalitetstjek er run-11dec-ws6: PASS.
- Live er ikke rørt. Der udgives ikke uden ejerens ja.

## 11. dec · Plan for oprydning af den gamle forside
- Ejerens valg: "Plan old-Home cleanup (Recommended)". Det er kun en plan. Ingen kodeændringer, intet slettet.
- Ca. 21 filer og ca. 950 linjer bruges kun af de gamle forsider, som aldrig vises i produktion.
- Vigtige fund: knappen "få Orion til at glemme" (privatliv) og flytningen af gæstelys fra First Light ind på kontoen findes kun på den gamle forside og kan ikke nås i produktion.
- Detaljer og forslag til rækkefølgen: old-home-cleanup-plan-11dec.md. Hvert trin venter på ejerens ja.

## 11. dec · "About Orion" med navn og "Forget these" ligger nu i Profilen
- Ejerens valg: "Move About Orion + forget (Recommended)" og "Profile, by privacy (Recommended)".
- Profilens gruppe "Orion AI" har fået rækken "About Orion" mellem "Memory & privacy" og "Report a problem". Den åbner det samme ark som på den gamle forside, med samme tekster: åbn chatten, dit navn (valgfrit), hvad Orion husker og "Forget these".
- Ingen ny tekst. "About Orion" er det godkendte navn fra arket.
- Privatliv: når man åbner Profilen eller arket, gemmes der intet om besøget og intet om, hvad himlen viste. Det sker stadig kun på forsiden. Kun det, man selv trykker på (gem navn, fjern navn, glem), bliver gemt.
- "Forget these" sletter navn og seneste ord og lader himlen være som den er. Det er testet.
- Til senere (ikke rettet): arkets indhold går helt ud til kanten uden luft i siderne. Sådan var det også på den gamle forside.
- Test først (rød, så grøn). 13 relaterede testfiler består (ny: controlRoomAboutOrion), og typecheck er ren. Kvalitetstjek run-11dec-ws7: PASS (13 sider, 0 blokerende).
- Floot-checkpoints: "Profile: About Orion (name and Forget these) reachable from the control room" og "About Orion row matches the links beside it". Skærmbilleder: profile-about-orion-row-11dec.png og profile-about-orion-sheet-11dec.png.

## 11. dec · Gæstelys fra First Light flyttes nu også ind på kontoen i kontrolrummet
- Ejerens valg: "Move guest-lights adopt (Recommended)" og "Home, under greeting (Recommended)".
- Kontrolrummets Home viser nu det samme tilbud som den gamle forside, lige under hilsenen: "Your lights from before you signed in are on this device." med knapperne "Add to my sky" og "Not now". Ingen ny tekst.
- Samme regler som før: tilbuddet vises kun med en gyldig overdragelse fra First Light (højst 7 dage gammel), kun for loggede ind og kun når der er gæstelys på enheden. Det forsvinder efter begge knapper. "Add to my sky" flytter lysene og dagens behov, hvis det er fra i dag. "Not now" flytter intet.
- Tilbuddet ligger som et glaskort hen over toppen af kortene, indtil man har trykket.
- Test først (rød, så grøn). 11 relaterede testfiler består, og typecheck er ren. Kvalitetstjek run-11dec-ws8: PASS (13 sider, 0 blokerende).
- Skærmbilledet er taget i preview med et gæstelys lagt ind i den midlertidige browser. Der er ikke trykket på knapperne, og intet er gemt på testkontoen.
- Floot-checkpoint: "Control-room Home offers once to add First Light guest lights". Skærmbillede: control-room-first-light-adopt-11dec.png.

## 11. dec · Breve til mig selv kan nu skrives og åbnes igen (My Journey), og Home siger til, når et brev er klar
- Ejerens valg: "Move letters notice (Recommended)", "Letters in My Journey (Recommended)", "Card at the end (Recommended)" og "Home, under greeting (Recommended)".
- Fundet: brevskærmen ("A letter to myself") fandtes, men lå ikke på nogen side. Brevene kunne derfor hverken skrives eller åbnes i appen.
- My Journey slutter nu med et glaskort, som indeholder den eksisterende brevskærm (efter "Saved"). Kortet har id "letters".
- Home viser en stille linje under hilsenen, når et brev er klar og ikke åbnet: "A letter from you is ready to open." / "{n} letters from you are ready to open." + "Open in My Journey →". Linjen fører til /arrive#letters.
  - Linjen tæller kun. Den viser aldrig brevets ord eller dato.
  - Den vises kun for loggede ind og er tavs ved fejl.
  - Teksten er den godkendte fra den gamle forside. Der er ingen ny tekst.
- Gæstelys-tilbuddet og brevlinjen deler nu én kolonne under hilsenen, så de aldrig ligger oven i hinanden.
- Test først (rød, så grøn): ny controlRoomLetters (3 tests). 16 relaterede testfiler består, og typecheck er ren.
- Skærmbillede: journey-letters-card-11dec.png. Brevlinjen på Home er ikke fotograferet, fordi testkontoen ikke har et klar brev, og jeg gemmer ikke data på den. Den er dækket af testen.
- Floot-checkpoint: "Letters to myself: card at the end of My Journey; quiet ready-letter line on Home".

## 11. dec · About Orion: luft i siderne (ekstra opgave)
- Ejerens valg: "About Orion side padding".
- Alt under overskriften i About Orion-arket gik helt ud til kanten. Nu har hver del samme margen som overskriften (24 px), og der er luft i bunden. Det gælder også arket på den gamle forside.
- Rød/grøn: Test-runneren indlæser ikke CSS, så margenen er målt i den rigtige preview-browser (measure-about.js). Før: overskrift 25 px, delene 1 px (rød). Efter: alle 25 px i begge sider (grøn). 4 relaterede testfiler består.
- Floot-checkpoint: "About Orion sheet keeps the header's 24px side margin". Skærmbillede: profile-about-orion-sheet-margin-11dec.png.
- Kvalitetstjek run-11dec-ws9 (efter begge ændringer): PASS (13 sider, 0 blokerende).

## 11. dec · Gamle forsiders tests: kort, og enhedsmærket ved login rettet
- Ejerens valg: "Move old-Home specs (Recommended)" og bagefter "Move tests + fix device mark (Recommended)".
- Kortet (old-home-spec-map-11dec.md) viser, hvad der sker med hver test af de gamle forsider:
  - 30 flyttes til kontrolrummet.
  - 11 er allerede dækket.
  - 96 forsvinder sammen med de gamle forsider.
  - Der er 8 huller (funktioner uden plads i kontrolrummet).
- Hul 1 er rettet nu, fordi det var en fejl. Den gamle forside markerede enheden som "brugt med login", men kontrolrummet gjorde det ikke. Derfor kunne en udlogget besøgende på en brugt enhed blive sendt til First Light i stedet for /start. Nu markerer kontrolrummets Home enheden for loggede ind, og en gæst markerer intet. Ingen synlig ændring og ingen ny tekst.
- Test først: controlRoomDeviceMark var rød (null i stedet for "1") og er nu grøn. 7 relaterede testfiler består.
- Floot-checkpoint: "Control-room Home marks the device as used signed in (as the old Home did)".
- Hullet "ingen test af den nye fanebjælke" lukkes med de flyttede tests.
- De andre 5 huller tages med ejeren ét ad gangen:
  1. Stille minut på Home
  2. Orions navnespørgsmål og "velkommen tilbage"
  3. Medlemskabs-fortsættelse
  4. Gemte kort
  5. Sprog på Home
- De flyttede tests skrives som nye kontrolrums-testfiler. De gamle tests bliver stående, indtil de gamle forsider fjernes.

## 11. dec · De gamle forsiders tests er flyttet til kontrolrummet
- 29 tests ligger nu i fem kontrolrums-testfiler:
  - controlRoomTodaySheet (8)
  - controlRoomHomeMoved (8)
  - controlRoomContinue (5)
  - controlRoomTabBar (3)
  - controlRoomAboutOrion (4 nye)
- Testene dækker bl.a.:
  - tavlens Today-ark (rækkefølge, ingen dagstæller, intet "Welcome back")
  - at en læsning kun tælles én gang
  - at en gæst hverken sender eller gemmer noget
  - at brevlinjen er tavs ved fejl og aldrig viser brevets ord
  - fejlbeskeden når et kort ikke kan gemmes
  - Fortsæt-knappen
  - hvilken fane der er markeret på hver side
  - About Orion: én AI-linje, ingen pause-knap, gæstens vej til login og intet fra den forrige person efter kontoskift
- Testene beskriver adfærd, der allerede findes. De bestod derfor med det samme, og der blev ikke fundet nye huller.
- Ingen app-kode er ændret i dette trin. De gamle tests bliver stående, indtil de gamle forsider fjernes.
- Tjekket af mig selv: 10 kontrolrums-testfiler består, og typecheck er ren.
- Floot-checkpoint: "Old-Home tests moved to the control room (29 tests, 5 spec files)".
- Ekstra: et referencebillede af Orion v3 (hel figur og ansigt) er gemt som orion-v3-full-body-and-face.png. Det er klippet fra appens egen figurside.

## 11. dec. – Hul A: stille minut som flise i My Journey
- **Ejerens valg:** "Tile in My Journey (Recommended)".
- **Bygget (kun preview):** "A quiet minute" er nu den sidste flise under "Always open" i My Journey. Flisen åbner minuttet på stedet i en dialog. Den viser ingen længde, fordi minuttet varer 60 sekunder. Tal på flisen er derfor ikke ny tekst.
- **Rettet fejl:** et gammelt link `/programmes?activity=quiet` åbnede ikke minuttet i kontrolrummet. Det gør det nu.
- **Ny grafik, godkendt af ejeren 11. dec. ("Approve the picture"):** flisebilledet `journey-quiet-minute.svg` er tegnet af Claude i stil B. Det viser et rundt vindue med én stjerne og en guldbue, der står for minuttet. Se `journey-quiet-minute-tile-11dec.png`.
- **Test:** `controlRoomQuietMinute.spec.tsx` har 4 tests. Den var rød før ændringen og grøn efter. 14 relaterede spec-filer er grønne, og typecheck er ren. Quality gate ws10: PASS (13 sider, 0 blokerende).
- **Rører ikke:** krise/sikkerhed, Orion-chat, support og betaling. Observatoriets aftenregel (6. dec.) er uændret.

## 11. dec. – Hul B: Orion spørger om dit navn i Write-menuen
- **Ejerens valg:** "Name ask in the Write menu".
- **Bygget (kun preview):** Når du trykker på Orion-hologrammet, åbner menuen med Write og Call. Hvis du er logget ind og Orion ikke har spurgt før, viser menuen nu også Orions godkendte spørgsmål "What should I call you? You can skip this." med feltet "Your name (optional)" og knapperne "Save" og "Skip".
- **Svar:** "Save" gemmer navnet. Orion svarer med den godkendte linje "Nice to meet you, {name}.". "Skip" giver den godkendte linje "That's fine. I'll just say hello." Begge dele afslutter spørgsmålet for altid. Et ugyldigt navn giver den godkendte fejltekst, og der gemmes intet.
- **Data/privatliv:** Navnet gemmes kun på enheden og kun for den konto, der er logget ind, i den samme Orion-hukommelse, som Profile → About Orion bruger. Det sendes ingen steder hen. Det skriver intet bare at åbne menuen. En gæst bliver aldrig spurgt. Ved kontoskift starter den næste person forfra.
- **Ingen ny tekst.** Ingen "welcome back" og ingen besøgshukommelse, da det ikke var valgt.
- **Test:** `controlRoomNameAsk.spec.tsx` har 6 tests. Den var rød før ændringen og grøn efter. 12 relaterede spec-filer er grønne, og typecheck er ren. Quality gate ws11: PASS (13 sider, 0 blokerende).
- **Rettet under vejs:** formularen stak ud over menuens kant på en telefon. Det er rettet og tjekket i preview. Se `home-orion-name-ask-11dec.png`.
- **Rører ikke:** krise/sikkerhed, Orion-chat, support og betaling.

## 11. dec. – Privatlivsfejl: gemte ting i My Journey følger kontoen
- **Ejerens valg:** "Fix privacy bug first" (før hul C).
- **Fejlen:** My Journey (/arrive) huskede, hvem der var logget ind, da siden åbnede. Hvis man skiftede konto eller loggede ud uden at forlade siden, blev den forrige persons gemte tanker og kort stående under "Saved". Lydbogens "In progress" havde samme fejl.
- **Rettet (kun preview):** "Saved" og "In progress" følger nu den konto, der er logget ind. Ved kontoskift eller log ud forsvinder den forrige persons ting med det samme, og kun den nye persons egne ting vises.
- **Ingen ny tekst og intet nyt design.** Intet slettes; dataene ligger stadig på enheden under den rigtige konto.
- **Test:** `controlRoomJourneySwitch.spec.tsx` har 2 tests (kontoskift og log ud). Den var rød før ændringen og grøn efter. 15 relaterede spec-filer er grønne, og typecheck er ren. Quality gate ws12: PASS (13 sider, 0 blokerende).
- **Rører ikke:** krise/sikkerhed, Orion-chat, support og betaling.

## 11. dec. – Hul C: betalt fortsættelse fra det gamle Hjem
- **Ejerens svar:** "Lad payment now", rettet af ejeren til **"Lav payment nu"**. Claude læste først svaret som "lad betalingen ligge"; det var forkert.
- **Betyder:** Betaling er ikke længere parkeret for hul C. Ejeren vælger, hvordan det skal bygges (se næste punkt). Intet er bygget endnu.
- **Hul D, mulighed 1** (gemte kort følger kontoen i My Journey) er dermed allerede bygget med privatlivsrettelsen ovenfor.

## 11. dec. – Betaling: plan og statuskontrol
- **Ejerens valg:** "Full payment (task 35)" – plan først, intet bygges og ingen penge flyttes uden ejerens ja. Derefter "Read-only status check".
- **Plan-udkast:** `payment-plan-draft-11dec.md` (kun læsning af kode og noter).
- **Status (kun læsning):** checkout er slået til med live Stripe-nøgle. Den udgivne medlemskabsside viser priser og "Subscribe". Siden lover stadig "all four ORIGIN apps … CONNECT", som ikke passer med vilkår v9. Se planens afsnit 6.
- **Intet ændret.** Ingen Stripe-kald, der skriver, og ingen ændring i flag, pris eller checkout.

## 11. dec. – Betaling: checkout lukket, tekster rettes
- **Ejerens valg:** "Close + fix texts".
- **Gjort (live, kun ét flag):** `origin_bundle_private.settings.checkout_enabled` sat fra `true` til `false` i tdkh. Intet andet er ændret: ingen priser, ingen Stripe-ændringer, ingen kunder eller abonnementer rørt. Eksisterende medlemmer beholder adgang; webhook og portal (opsig/administrér) virker stadig.
- **Bekræftet:** `inspectOriginBundleReadiness` viser `checkoutEnabled: false`. Den udgivne /membership viser ikke længere priser eller "Subscribe".
- **Genåbning:** samme flag sættes til `true` igen, når ejeren har godkendt de nye tekster og sagt ja.
- **Næste:** medlemskabstekst og købskvittering rettes til vilkår v9 (kun WITHIN) i preview, test-først.

## 11. dec. – Hul D: et gemt kort åbner i en dialog
- **Ejerens valg:** "Open card in a dialog".
- **Bygget (kun preview):** Et gemt kort under "Saved" i My Journey er nu en knap. Et tryk åbner det store malede kort med kontrolrummets egne kortværktøjer: vend kortet ("Turn card over" / "Back to front") og del. Luk med krydset eller Escape. Gemte tanker er stadig ren tekst.
- **Ingen ny tekst.** Samme ord og samme runde glasknapper som kortbunken på Home. Ingen "fjern"-knap, fordi den ikke var en del af valget.
- **Privatliv:** Skifter kontoen, mens kortet er åbent, lukker det med det samme.
- **Test:** `controlRoomJourneyCardOpen.spec.tsx` har 3 tests. Den var rød før ændringen og grøn efter. 15 relaterede spec-filer er grønne, og typecheck er ren. Quality gate ws13: PASS (13 sider, 0 blokerende). Se `journey-saved-card-open-11dec.png` og `journey-saved-card-back-11dec.png`.
- **Kendt lille ting:** en tynd guldlinje omkring kortet ses stadig. Den er kun kosmetisk.
- **Rører ikke:** krise/sikkerhed, Orion-chat, support og betaling.

## 11. dec. – Betaling: boksen om "ufærdige apps" fjernet fra købet
- **Ejerens valg:** "Remove the box entirely".
- **Bygget (kun preview):** Købstrinnet har ikke længere afkrydsningen om, at BREATH, PERFORMANCE og CONNECT ikke er med. Tilbage er 18+-bekræftelsen og de to bekræftelser om straks levering (fortrydelsesret). Bestil-knappen åbner, når de tre er sat. Ingen anden ORIGIN-app nævnes ved købet, på alle fire sprog.
- **Server og samtykke:** Serveren tager ikke længere imod de gamle felter. Det gemte samtykke får versionen `checkout-disclosures-4.3-20261126`. Databasen krævede aldrig boksen, så købet virker uden den. Kvitteringsmailen godtager stadig samtykker gemt før i dag.
- **Medlemskabssiden i preview** nævner allerede kun WITHIN (vilkår v9). Den udgivne app er ældre og ændres først ved udgivelse.
- **Uændret:** et internt teknisk id hedder stadig `origin-four-apps-20261108-v1`. Det ses ikke af brugeren; at ændre det kræver en ændring på serveren og hører til et senere trin.
- **Test:** ny `withinCheckoutNoAppsBox.spec.tsx` med 5 tests. Den var rød før ændringen og grøn efter. 6 ældre spec-filer er rettet til den nye regel: withinCheckoutDisclosures, withinCheckoutConsentNb, originBundleBillingServer, originBundleWebhookDahlia, withinCheckoutGateBatch og membershipPageCut. I alt 15 betalings-spec-filer er grønne, og typecheck er ren. Quality gate ws14: PASS (13 sider, 0 blokerende).
- **Intet live ændret:** checkout er stadig lukket. Ingen Stripe-kald, ingen priser rørt.
- **Rører ikke:** krise/sikkerhed, Orion-chat og support.

## 11. dec. – Betaling: fortrydelsesknappen får sin serverdel (stadig slukket)
- **Ejerens valg:** "Withdrawal button" (A4, lovkrav i EU siden 19. juni 2026).
- **Bygget (kun preview, slukket):** Når kunden trykker "Bekræft fortrydelse", gør serveren tre ting. Den gemmer erklæringen med kunde-id, databasens tid, sprog og tekstversion. Den sender en kvittering pr. e-mail med erklæringen og dato/tid (Europe/Copenhagen). Og den skriver en ALERT-linje i loggen, så tilbagebetaling og opsigelse behandles manuelt.
- **Ingen Stripe:** serveren hverken refunderer eller opsiger noget automatisk. Det kræver din beslutning og dit ja senere.
- **Ingen ny juridisk tekst:** kvitteringen bruger kun de godkendte fortrydelsesord (EN/DA; ES/DE læser EN som vilkårene).
- **Slukket:** `WITHIN_WITHDRAWAL_ENABLED` er stadig `false`. Indtil den tændes, svarer serveren 503 uden at kontakte noget, og siden viser e-mail-vejen og standardformularen.
- **Database:** tabel og funktion ligger kun som udkast i `withdrawal-migration-draft-11dec.sql`. Udkastet er ikke kørt, fordi preview deler den live database. Det kører først efter dit ja.
- **Test:** ny `withinWithdrawalServer.spec.tsx` med 8 tests. Den var rød før ændringen (modulet fandtes ikke) og grøn efter. 5 relaterede spec-filer er grønne, og typecheck er ren. Quality gate ws15: PASS (13 sider, 0 blokerende).
- **Rører ikke:** krise/sikkerhed, Orion-chat og support. Checkout er stadig lukket.

## 11. dec. – Fortrydelse: tabellen er oprettet
- **Ejerens valg:** "Create the table".
- **Gjort (live database, kun tilføjet):** Migrationen `within_withdrawals` er kørt på tdkh. Den har oprettet én ny, tom, privat tabel (`origin_billing_private.within_withdrawals`) og én funktion (`within_record_withdrawal`). Eksisterende data er ikke rørt.
- **Tjekket:** tabellen er tom (0 rækker) og har rækkesikkerhed slået til. Hverken anonyme eller loggede brugere kan læse den eller kalde funktionen; kun serveren kan. Et testkald gav et id og databasens tid i det rigtige format. Kaldet blev rullet tilbage, så der ikke ligger nogen testdata.
- **Stadig slukket:** `WITHIN_WITHDRAWAL_ENABLED` er `false`. Ingen brugere ser en ændring, og checkout er stadig lukket.

## 11. dec. – Betaling: påmindelse før årsfornyelse (slukket, tekst er udkast)
- **Ejerens valg:** "Renewal reminder email".
- **Hvorfor:** vilkår v9 lover en påmindelse pr. e-mail mindst 14 dage før en årsplan fornyes. Den manglede.
- **Bygget (kun preview, slukket):** et dagligt job, der finder aktive årsplaner, der fornyes om 14–17 dage. De tre ekstra dage betyder, at et par mistede kørsler stadig giver mailen mindst 14 dage før. Hver kunde får én mail pr. periode, takket være et "claim" i databasen og en idempotensnøgle hos Resend. Fejler en afsendelse, frigives den, så næste dag prøver igen.
- **Afgrænsning:** månedsplaner, opsagte planer og planer med betalingsproblemer får ingen mail. Stripe læses kun (ét opslag pr. abonnement), og intet skrives. E-mailadresser kommer aldrig i loggen.
- **To låse:** `WITHIN_RENEWAL_REMINDER_ENABLED = false`, og teksten er markeret som udkast. Selv tændt sender jobbet intet, før du har godkendt teksten.
- **Ikke registreret som planlagt job.** Det er dit valg, og jobs kører kun i den udgivne app.
- **Tekstudkast:** `renewal-reminder-text-draft-11dec.md` (DA + EN; ES/DE læser EN).
- **Database:** udkast i `renewal-reminder-migration-draft-11dec.sql`, ikke kørt (kræver dit ja). Der findes i dag 0 abonnementer i databasen.
- **Fundet undervejs:** Stripe kan selv sende fornyelsespåmindelser ("Send emails about upcoming renewals"). Vælger du den, skal vores egen mail ikke tændes, ellers får kunden to.
- **Test:** `withinRenewalReminder.spec.tsx` (13 tests) og `renewalReminderJob.spec.tsx` (5 tests). Begge var røde før koden (modulet fandtes ikke) og er grønne efter. Kvitterings- og fortrydelsestestene er stadig grønne, og typecheck er ren. Quality gate ws16: PASS (13 sider, 0 blokerende).
- **Rører ikke:** krise/sikkerhed, Orion-chat og support. Checkout er stadig lukket.

## 11. dec. – Påmindelse før årsfornyelse: teksten er godkendt
- **Ejerens valg:** "Approve our text".
- **Gjort (kun preview):** teksten er markeret som godkendt i koden (`RENEWAL_REMINDER_COPY_STATUS = "approved"`). Ændres ordlyden senere, skal den godkendes igen.
- **Stadig slukket:** `WITHIN_RENEWAL_REMINDER_ENABLED = false`. Jobbet er ikke registreret som planlagt job, og databasen (`renewal-reminder-migration-draft-11dec.sql`) er ikke oprettet. Der sendes ingen mails.
- **Test:** testen blev først ændret til at kræve "approved" og var rød. Efter ændringen i koden er den grøn. 3 spec-filer er grønne, og typecheck er ren. Stripes egen påmindelse skal derfor IKKE tændes.

## 11. dec. – Påmindelse før årsfornyelse: databasen er oprettet
- **Ejerens valg:** "Create the reminder tables".
- **Gjort (live database, kun tilføjelser):** migrationen `within_renewal_reminders` er kørt på tdkh. Den har oprettet én ny, tom, privat tabel (`origin_billing_private.within_renewal_reminders`) og tre funktioner: find de abonnementer, der snart fornyes, "claim" og "release". Eksisterende data er ikke rørt.
- **Tjekket:** tabellen er tom (0 rækker) og har rækkesikkerhed slået til. Hverken anonyme eller loggede brugere har adgang; kun serveren har. Et testkald inde i en blok, der blev rullet tilbage, viste det rigtige: første claim gav ja, andet claim gav nej (ingen dobbeltmail), og efter release gav et nyt claim ja igen. Bagefter var der stadig 0 rækker. Der er 0 abonnementer i dag.
- **Stadig slukket:** `WITHIN_RENEWAL_REMINDER_ENABLED = false`, og jobbet er ikke registreret som planlagt job. Der sendes ingen mails. Tilbage før påmindelsen kan gå live: din tænding og en udgivelse.

## 11. dec. – Testkataloget i Stripe: virker, og fejlsøgning er forbedret
- **Ejerens valg:** "Fix the catalogue job".
- **Fundet:** fejlen `monthly:price_count` stammer fra en note fra starten af december. I dag melder både preview og den udgivne app, at testkataloget er klar: månedspris USD 24.99 og årspris USD 179.99, moms inkluderet. Begge tjek var rene læsninger, og intet blev ændret.
- **Forbedret (kun preview):** fejlbeskeden siger nu, hvor mange priser der passer, fx `monthly:price_count:0` eller `:2`. Ved fejl skriver serveren et sikkert resumé af testkataloget i loggen: beløb, valuta, interval, entitlement, moms og tilstand. Den skriver aldrig pris-id'er, nøgler eller kundedata. Næste fejl kan derfor findes med det samme.
- **Test:** 2 nye tests var røde først (manglende funktion) og er grønne nu. `withinStripeTestCatalog` og `flootAppExports` er grønne, og typecheck er ren.
- **Ingen live Stripe:** ingen skrivning og ingen live-nøgle er brugt. Den udgivne app får forbedringen først ved næste udgivelse.

### 11. dec 2026: Skærmbilleder af købstrinnet og fortrydelsessiden

- **Ejerens valg:** "Show me screenshots". Intet er ændret.
- **Mappe:** `screens/payment-11dec/` med 4 billeder og en README med fund og de danske tekster.
- **Sådan:** Købstrinnet blev vist åbent ved, at testbrowseren lokalt fik svaret "køb er åbent". Alle kald til betaling og fortrydelse var blokeret, og der gik ingen af sted.
- **Fund 1:** Dansk vises ikke i appen. Det skyldes A8 (8. dec): appen er engelsk for alle. De danske tekster ligger klar i koden.
- **Fund 2:** Afkrydsningsfelterne er små standardfelter (under 44 px), og teksten står under feltet i stedet for ved siden af det.
- **Fund 3:** Fortrydelse "slået til" kan kun vises med en kodeændring, fordi den styres af en fast værdi i koden.

### 11. dec 2026: Købstrinnets 3 afkrydsninger er rettet (kun preview, køb stadig lukket)

- **Ejerens valg:** "Fix the checkboxes".
- **Bygget:** Hver afkrydsning (18+, digitalt indhold, ydelsen starter nu) er nu én række, hvor feltet står ved siden af teksten. Feltet er 24 px, og rækken er mindst 44 px høj. Et tryk hvor som helst i rækken sætter eller fjerner krydset, og rækken bliver guldfarvet, når der er sat kryds. Teksterne er uændrede.
- **Test:** Den nye test `withinCheckoutTickRows` var rød først (0 rækker) og er grøn nu. De 12 andre test af købstrinnet er grønne, og typecheck er ren. Billederne `screens/payment-11dec/5-…` og `6-…` viser resultatet.
- **Uændret:** `checkout_enabled` er stadig false. Intet er udgivet, og Stripe er ikke rørt.
- **Nyt fund (ikke rettet):** Bestillingsknappen er lidt bredere end kortet og stikker ca. 15 px ud til højre. Det har også været sådan før.

### 11. dec 2026: Fuld testkørsel (sideopgave, kun læsning)

- 782 testfiler i alt: 780 er grønne og 2 fejler. Rapporten ligger i `gates/full-suite-11dec.md`.
- `withinUniverseHome`: testen "intet streak- eller fraværssprog" fanger ordet "missed" i refleksionskortet "I can tell a friend I missed them." Det ligner en falsk alarm, men det er din beslutning, om kortteksten eller testen skal ændres.
- `withinInstructionFilm`: en afspillertest ("Expected 0 to be greater than 0"). Den skal undersøges.
- 5 gamle kopier i `static/__dev/parked/` kan ikke køres af testmotoren. Det er forventet.

### 11. dec 2026: Bestillingsknappen holder sig inden for kortet (kun preview)

- **Ejerens valg:** "Fix the order button".
- **Årsag:** Knappens tekst stod altid på én linje. Derfor blev knappen 331 px bred i et kort med 300 px plads på en 390 px telefon.
- **Rettet:** Knappen er nu højst lige så bred som kortet, teksten deler sig pænt på to linjer, og knappen er mindst 48 px høj. Teksten er uændret.
- **Test:** Den nye test `withinCheckoutPayFit` var rød først og er grøn nu. 13 andre test af købstrinnet er grønne, og typecheck er ren. Målt i en rigtig browser passer knappen på 320, 375, 390 og 430 px. Billedet er `screens/payment-11dec/7-order-button-fits-390.png`.
- **Uændret:** Køb er stadig lukket. Intet er udgivet, og Stripe er ikke rørt.
- **Lille ting set:** Knappen står tæt op ad linjen "See Terms." over den. Den er ikke rettet.

### 11. dec 2026: De 2 røde test er stabile igen (kun testfiler, ingen app-kode)

- **Ejerens valg:** "Fix the 2 red tests" og "Keep card, fix the test".
- **Forsidetesten (`withinUniverseHome`):** Kortene blandes tilfældigt, og når kort 32 ("I can tell a friend I missed them.") lå øverst, slog forbuddet mod "missed" alarm. Testen kører nu altid med kort 32 øverst. Det gav rødt hver gang, før testen blev rettet. Forbuddet mod fraværssprog som "streak", "missed" og "we miss you" gælder nu appens egne tekster og ikke kortenes citater. Kortteksten er uændret. Testen er grøn.
- **Filmtesten (`withinInstructionFilm`):** Testen startede anden lyd, før videoen var klar til at reagere. Den venter nu på det, ligesom en anden test i samme fil allerede gjorde. Fejlen kunne ikke genskabes på kommando, fordi den kun opstod af og til. Testen er grøn.
- Typecheck er ren, og der er lavet checkpoint. Der er ikke ændret noget i appens kode.

### 11. dec 2026: Plan for refusion ved fortrydelse (kun en plan)

- **Ejerens ønske:** "lav refund imens".
- **Fil:** `refund-plan-draft-11dec.md`. Intet er ændret i kode, vilkår, Stripe eller database.
- **Vigtigste fund:**
  1. Fortrydelsesknappen er lovpligtig fra 19. juni 2026, og vilkårene lover den. Den er slået fra i koden og skal være slået til, før køb åbner.
  2. Afkaldet for "digitalt indhold" holder måske ikke, fordi medlemskabet ligner en tjeneste.
  3. "Rimeligt vederlag" nævner hverken beløb eller beregning, så måske må vi intet trække fra.
  4. Koden kan ikke refundere i dag.
  5. En delvis refusion lukker ikke adgangen.
- **Anbefaling i planen:** Mulighed D. Fuld refusion ved første køb, pro rata ved senere køb og ved årsfornyelse, og ingen refusion ved månedsfornyelse. Venter på ejerens valg.
- **Ejerens valg (11. dec):** "D: Mix". Ved første køb pr. konto giver vi fuld refusion inden for 14 dage. Ved senere køb og ved årsfornyelse refunderer vi pro rata pr. brugt dag, når man fortryder inden for 14 dage. Ved månedsfornyelse refunderer vi ikke, men man kan opsige til periodens udløb. Valget gælder planen og vilkår v9. Der er ingen kode endnu: advokaten skal se det først, og koden kræver et nyt ja.

### 11. dec 2026: Tjek af kontosletning og Stripe (kun et tjek)

- **Ejerens ønske:** "lav en opgave mere ved siden af".
- **Fil:** `account-deletion-stripe-check-11dec.md`. Intet er ændret i kode, Stripe eller database. Claude har kun læst koden og kørt SELECT på tdkh.
- **Vigtigste fund:**
  1. Når en bruger sletter sin konto, lægger databasen en ordre om at opsige straks (`cancel_now`) i en kø. Intet job læser køen, så Stripe får aldrig besked.
  2. Oprydningen efter 14 dage sletter kontoen uden at tjekke Stripe.
  3. Webhooken ignorerer stille betalinger for en slettet bruger. En slettet bruger kan derfor blive trukket uden at nogen opdager det.
  4. Fornyelsesmailen kan ramme en bruger, der er i 14-dages fristen.
  5. Vilkårene lover, at abonnementet opsiges straks.
- **Ramt i dag:** Ingen. Der er 0 abonnementer og 0 konti i sletning, og kassen er lukket.
- **Anbefaling:** A (opsig i Stripe i samme trin som sletningen, og stop sletningen med ALERT, hvis Stripe fejler). Senere C (webhooken opsiger og alarmerer, hvis en slettet bruger trækkes). Venter på ejerens valg.

### 11. dec 2026: Kontosletning opsiger web-medlemskabet i Stripe først (kun preview)

- **Ejerens valg:** "A: Cancel at deletion (Recommended)".
- **Bygget:** Når man trykker "Schedule deletion in 14 days", opsiger appen først brugerens egne web-abonnementer i Stripe gennem den nye server-del `/_api/within-deletion-billing`. Først når Stripe har bekræftet det, sendes sletteanmodningen.
- **Sikkerhed:** Serveren kræver login og ordet DELETE, før den kalder noget. Den opsiger kun abonnementer, der er live og tilhører netop denne bruger. Den bruger en fast nøgle, så et nyt forsøg ikke opsiger to gange. Der trækkes ikke penge, og der laves ingen refusion.
- **Hvis Stripe fejler:** Sletningen stopper, serveren skriver en ALERT, og brugeren får at vide, at intet er slettet, og hvad de kan gøre (prøv igen eller skriv til mail@originwithin.me). Billedet er `screens/payment-11dec/8-deletion-billing-failed-en.png`.
- **Test:** 2 nye testfiler var røde først og er grønne nu. 4 gamle testfiler har fået et svar på det nye kald. Fuld kørsel: 786 af 786 grønne. Typecheck er ren, og der er lavet checkpoint.
- **Uændret:** Intet er udgivet. Stripe er kun kaldt af falske test. Databasen er ikke ændret. Køen og triggeren fra tjekket står stadig.
- **Næste i rækken (venter på ejerens valg):** C (webhook-sikkerhedsnet), fortrydelsesknappen, App Store-trinet for web-medlemmer og fornyelsesmailen i 14-dages fristen.

### 11. dec 2026: Sikkerhedsnet i Stripe-webhooken for slettede konti (kun preview)

- **Ejerens valg:** "C: Webhook safety net (Recommended)".
- **Bygget:** Webhooken plejede at ignorere hændelser for en slettet konto uden at sige noget. Nu gør den 3 ting. Den spørger først Supabase Auth, om kontoen virkelig er slettet. Er den det, opsiger den et WITHIN-medlemskab, der stadig er åbent, med det samme. Og den skriver en ALERT.
- **Penge:** Er der trukket penge, kommer der en ekstra ALERT om, at refusionen skal besluttes i hånden. Der refunderes aldrig automatisk.
- **Sikkerhed:**
  - Findes kontoen stadig, opsiges intet.
  - Er svaret uklart, beder webhooken Stripe om at prøve igen senere.
  - Kun live WITHIN-abonnementer, der tilhører netop den slettede bruger, kan opsiges.
  - Nøglen er den samme som i A, så intet opsiges to gange.
  - Betalingsregistret får intet skrevet.
- **Test:** Den nye testfil var rød først og er grøn nu. 19 relaterede testfiler er grønne. Fuld kørsel: 787 af 787 grønne (`gates/full-suite-11dec-safety-net.md`). Typecheck er ren, kvalitetstjekket (ws20) er bestået på 13 sider, og der er lavet checkpoint.
- **Uændret:** Intet er udgivet. Stripe og Supabase er kun kaldt af falske test. Databasen er ikke ændret. Intet er synligt for brugerne, så der er ikke taget billeder.
- **Vigtigt hul:** ALERT-linjerne havner kun i serverloggen. Ingen får besked automatisk, før der er valgt en måde at blive varslet på.

### 11. dec 2026: Plan for, hvordan ALERT-linjer når frem til ejeren (kun en plan)

- **Ejerens valg:** "Plan ALERT routing (Recommended)".
- **Fil:** `alert-routing-plan-11dec.md`. Intet er ændret i kode, database, Supabase-funktioner eller mail. Claude har kun læst koden og kørt SELECT på tdkh.
- **Vigtigste fund:**
  1. 18 ALERT-linjer fra 5 kilder ender kun i serverloggen.
  2. Fortrydelsesknappen bruger en ALERT-linje som eneste signal om, at en kunde har fortrudt. Den må derfor ikke slås til, før ALERT-linjerne når frem.
  3. Orions sundhedstjek mailer allerede ejeren hvert 10. minut ved fejl. Den kanal virker og sendte senest en mail 8. dec.
- **Anbefaling i planen:** Mulighed 1. En privat tabel og en ny, separat funktion, der mailer nye ALERT-linjer på samme måde som Orion. Indtil da kan Claude læse loggen, når ejeren spørger. Det kræver ja til DDL, deploy, cron-job og en første prøvemail. Venter på ejerens valg.

### 11. dec 2026: Slettetrinet fortæller sandheden om Stripe-medlemskabet på iPhone (kun preview)

- **Ejerens valg:** "Fix iOS deletion step (Recommended)".
- **Problemet (rapportens §2.6):** På iPhone kaldte slettesiden medlemskabet et "App Store"-abonnement, sagde at det fortsætter, og krævede et flueben. Teksten om Stripe blev ikke vist. Men WITHIN sælger intet i App Store eller Google Play. Alle medlemskaber er web-medlemskaber i Stripe, og siden A opsiges de, før sletningen planlægges.
- **Rettet:**
  - Et medlemskab tæller nu som web-medlemskab på iPhone, Android og web. Alle medlemmer ser den samme tekst: "Your web (Stripe) membership is cancelled immediately when you delete your account. …". Teksten er A07 FINAL og er ikke ændret.
  - Advarslen om App Store og Google Play og fluebenet er væk, fordi de ikke var sande.
  - Hvis medlemskabet ikke kan hentes, vises kun Stripe-teksten. Der er intet flueben.
  - Ingen medlemskab: trinet viser intet, som før.
  - Butiksgrenen er gemt bag en ny kontakt, `WITHIN_STORE_PURCHASES_ENABLED`, som står på `false`. Den slås kun til, hvis der en dag sælges i App Store.
  - Alle 4 sprog (en, da, es, de) bruger de eksisterende tekster.
- **Filer:** `helpers/withinDeletionSubscription.tsx`, `components/WithinDeletionSubscriptionStep.tsx`, `helpers/withinDeletionSubscription.spec.tsx` og `helpers/withinAccountData.spec.tsx`.
- **Test:**
  - Testfilen var rød først (3 forventede fejl) og er grøn nu.
  - `helpers/withinAccountData.spec.tsx` forventede stadig det gamle flueben og fejlede. Claude har rettet testen, så den nu forventer, at der ikke er noget flueben, og at DELETE er nok til at bruge knappen. Nu er 11 relaterede testfiler grønne.
  - Typecheck er ren.
- **Billede:** `screens/payment-11dec/9-deletion-step-ios-en.png`. Siden kørte som iOS og viste kun Stripe-teksten. Testkontoen blev vist som medlem kun i browseren. Knappen "Schedule deletion in 14 days" blev aldrig trykket, og der gik ingen sletteanmodning eller Stripe-kald afsted.
- **Samlet kontrol af de 4 sideopgaver:** Fuld kørsel: 788 af 788 grønne (`gates/full-suite-11dec-side-tasks.md`). Kvalitetstjekket ws21 er bestået på 13 sider, og der er lavet checkpoint i Floot.
- **Uændret:** Intet er udgivet. Stripe, Supabase og databasen er ikke rørt.
- **Lille unøjagtighed:** Gamle WITHIN-adgange (legacy) uden Stripe-abonnement ser også Stripe-teksten. Det er ufarligt, fordi adgangen alligevel ender med kontoen.

### 11. dec 2026: Fornyelsesmailen springer konti over, der er ved at blive slettet (kun preview)

- **Ejerens valg:** "Renewal skips deletions (Recommended)".
- **Rettet:** Fornyelsesmailen kunne i teorien ramme et medlem, der har bedt om at få sin konto slettet. Det er nu lukket to steder.
  1. Sletningen opsiger web-medlemskabet i Stripe først (valg A). Mailen læser abonnementet i Stripe igen før afsendelse og sender intet til et opsagt abonnement. Det er nu låst fast med en test.
  2. Der er også en ekstra kontrol. Før mailen sendes, læser serveren kontoens status i tabellen `origin_account_lifecycle` med en ren læsning. Står kontoen som "venter på sletning", "slettes" eller "sletning ikke færdig", sendes intet. Loggen får en linje uden bruger-id.
- **Ved tvivl sendes intet:** Kan status ikke læses, eller er den ukendt, sendes der ingen mail. Det tælles som en fejl med den sædvanlige ALERT. Kontrollen sker, før perioden reserveres, så en konto, der bliver gendannet, får mailen ved næste daglige kørsel.
- **Test:** Der er 8 nye test i fornyelsesmailens testfil. 7 af dem var røde først. Testen for valg A var grøn fra starten, fordi den låser noget fast, der allerede virker. Jobbets testfil har 4 nye test, som alle var røde først. Nu er begge testfiler grønne, og typecheck er ren for de 4 filer. Claude har kørt testene og typecheck igen og tjekket i databasen, at tabellen kun kan indeholde de 3 slettestatusser. Ingen række betyder derfor en aktiv konto.
- **Samlet kontrol af de 4 sideopgaver:** Fuld kørsel: 788 af 788 grønne (`gates/full-suite-11dec-side-tasks.md`). Kvalitetstjekket ws21 er bestået på 13 sider, og der er lavet checkpoint i Floot.
- **Uændret:** Fornyelsesmailen er stadig slået fra, og jobbet er stadig ikke registreret. Databasen er ikke ændret: ingen ny tabel og ingen ny funktion. Stripe, Supabase og mail er kun kaldt af falske test. Intet er udgivet, og intet er synligt for brugerne, så der er ikke taget billeder.
- **Åbent punkt:** Fejl-ALERT'en for fornyelsesmailen viser stadig bruger-id'et, ligesom de gamle fejl gjorde. Den nye linje for en overspringning har intet bruger-id.

### 11. dec 2026: Mailen "medlemskab afsluttet" når aldrig en konto, der er ved at blive slettet (kun preview)

- **Ejerens valg:** "Fix 'membership ended' mail text".
- **Problemet:** Mailen siger "Din konto, dine noter og RESET er der stadig". Efter valg A opsiger en kontosletning web-medlemskabet i Stripe. Stripe sender så `customer.subscription.deleted`, mens kontoen er i sine 14 dage, og webhooken ville sende netop den mail. Mailens afsender er slået fra, så ingen har fået den.
- **Rettet:** Teksten er ikke ændret. Det er 03's tekst på alle 4 sprog. I stedet går mailen nu kun til en konto, der er bekræftet aktiv. Det sikres af to kontroller:
  1. Stripe-hændelsen bærer nøglen fra det kald, der opsagde medlemskabet. Sletning bruger `within-deletion-cancel-…` (valg A og C) eller `origin-lifecycle-…-cancel_now` (outboxen). Ser serveren en af dem, sendes intet, og der laves ikke flere opslag.
  2. Ellers læser serveren kontoens status i tabellen `origin_account_lifecycle`. Det er en ren læsning af én bruger. Kun "ingen række" betyder en aktiv konto og giver mail. "Venter på sletning", "slettes" og "sletning ikke færdig" giver ingen mail.
- **Ved tvivl sendes intet:** Kan status ikke læses, sendes der ingen mail, og loggen får linjen `account_state_unknown` uden bruger-id. Mailen ændrer aldrig adgangen eller webhookens svar.
- **Filer:** `helpers/originLifecycleEmail.tsx` (to nye funktioner), `helpers/originBundleBillingServer.tsx` (nøglen sendes videre, kontrollen i `notifyLifecycle` og en ren læsning af kontostatus) og den nye testfil `helpers/withinMembershipEndedDeletion.spec.tsx`.
- **Test:**
  - Den nye testfil var rød først. Først kunne den ikke bygges, fordi funktionerne ikke fandtes. Da funktionerne fandtes, var de 4 webhook-test røde: mailen nåede frem til afsenderen ("disabled" i stedet for "account_deletion").
  - Nu er de 7 test grønne. 18 relaterede testfiler er grønne, og typecheck er ren.
  - Claude har tjekket i databasen med en ren læsning, at tabellen kun kan indeholde de 3 slettestatusser.
- **Samlet kontrol af de 4 sideopgaver:** Fuld kørsel: 788 af 788 grønne (`gates/full-suite-11dec-side-tasks.md`). Kvalitetstjekket ws21 er bestået på 13 sider, og der er lavet checkpoint i Floot.
- **Uændret:**
  - Afsenderen er stadig slået fra (`LIFECYCLE_EMAIL_SENDER_ENABLED = false`).
  - Stripe-kaldet i valg A er ikke ændret: samme parametre og samme nøgle.
  - Ingen ændring i databasen (ingen DDL).
  - Stripe, Supabase og mail er kun kaldt af falske test. Intet er udgivet.
- **Lille konsekvens:** Hvis kontostatus ikke kan læses, får et medlem med en helt normal afslutning heller ingen mail. Det står i loggen.

### 11. dec 2026: Forældede kommentarer om betaling er rettet (kun preview)

- **Ejerens valg:** "Clean stale billing comments".
- **Rettet:** Kun kommentarer er ændret. Hver kommentar er tjekket mod koden først.
  - `helpers/originLifecycleBillingProcessor.tsx` l. 2-5. Kommentaren sagde "behind LIFECYCLE_BILLING_OUTBOX_ENABLED=false", men kontakten står på `true`. Nu står der:
    - Kontakten er `true` og slår slettetekst for `cancel_now` til.
    - Intet job eller endpoint kalder endnu `runLifecycleBillingBatch`, så intet behandler outboxen i dag.
    - Den forældede linjehenvisning (`:27`) er erstattet af "stripe() i originBundleBillingServer.tsx".
  - `helpers/withinCheckoutDisclosures.tsx`:
    - l. 8 og 11-13. "Checkout stays OFF" og "shipped default is OFF" er erstattet. Nu står der, at `CHECKOUT_UI_ENABLED` er `true`, og at serverens `checkout_enabled` holder købet lukket. Indstillingen var `false` den 11. dec, læst i databasen.
    - Linjen om testenes `checkoutUi` siger nu, at den bruges til både TIL og FRA.
  - Samme fil, l. 15-16. En kort note siger, at tokenet `origin-four-apps-20261108-v1` er internt, at navnet er historisk, og at en omdøbning er et senere servertrin. Selve tokenet er ikke ændret.
  - Samme fil, l. 46. Bekræftelsesmailen stod som "OFF". Nu står der, at dens kontakt er TIL, og at afsendelse kræver `RESEND_API_KEY`.
  - `helpers/withinConfirmationEmail.tsx` l. 10-12. "OFF: WITHIN_CONFIRMATION_EMAIL_ENABLED=false …" er erstattet. Nu står der:
    - Kontakten er `true`.
    - Mailen kører kun efter et gennemført køb.
    - Uden `RESEND_API_KEY` sendes intet. Der logges en ALERT, og Stripe beder om et nyt forsøg.
    - Afsendertilstanden er "fallback".
  - `helpers/withinDeletionSubscription.tsx` l. 5-9 (rettet af Claude bagefter). Kommentaren sagde, at sletning sætter `cancel_at_period_end`, og at serverændringen "NOT deployed". Nu står der, at slettetrinet viser teksten om straks-opsigelse, fordi serveren opsiger Stripe-medlemskabet, før sletningen planlægges (valg A). Butiksadvarslen vises kun, hvis `WITHIN_STORE_PURCHASES_ENABLED` slås til.
  - `helpers/originBundleBillingServer.tsx` l. 267. "OFF until WITHIN_CONFIRMATION_EMAIL_ENABLED" er erstattet af "while … (true in this candidate)". Linjen nævner nu også, at en manglende nøgle beder Stripe om at prøve igen.
- **Test:** Ingen kode er ændret. De 18 relaterede testfiler er grønne, og typecheck er ren.
- **Samlet kontrol af de 4 sideopgaver:** Fuld kørsel: 788 af 788 grønne (`gates/full-suite-11dec-side-tasks.md`). Kvalitetstjekket ws21 er bestået på 13 sider, og der er lavet checkpoint i Floot.
- **Uændret:** Alle kontakter har samme værdi som før. Tokenet er uændret. Intet er udgivet.

### 12. dec 2026: ALERT-linjer når nu frem til ejeren pr. mail (database, ny funktion, job hvert 10. minut og én testmail)

- **Ejerens valg:** "Build ALERT routing (Recommended)". Mulighed 1 fra `alert-routing-plan-11dec.md`. Ja'et dækker 1 privat tabel med tilhørende databasefunktioner, 1 ny edge-funktion (`within-billing-alerts`), 1 fast job hvert 10. minut og 1 testmail til samme adresse som Orions sundhedsmails. Kritiske alarmer sendes straks, og der er 3 timers pause mellem gentagelser. Orions funktion er ikke rørt.
- **Svar på plan-spørgsmål 1 og 2:** Samme adresse som Orion (`ORION_ALERT_EMAIL`). Kritiske alarmer mailes straks. Advarsler samles og mailes højst hver 3. time.
- **Database (tdkh, migration `within_billing_alerts`):**
  - Ny privat tabel `origin_billing_private.billing_alerts` med RLS slået til. Kun service_role kan kalde funktionerne. anon og authenticated har ingen adgang (tjekket).
  - En række har en fast kode, en reference og en kort årsag. Referencen er et Stripe-id (evt_/sub_/cs_) eller et fortrydelses-id. Der er aldrig bruger-id eller e-mailadresse i tabellen. Databasen afviser andre formater.
  - Samme kode og reference giver kun én række, så Stripes gentagne forsøg ikke laver dubletter. Alarmer uden reference tælles op på én række.
  - 4 funktioner: `within_record_billing_alert`, `within_billing_alerts_pending`, `within_billing_alerts_mark_sent` og `within_billing_alerts_authorized`.
  - De 13 koder og deres alvor er de samme i databasen og i appen (tjekket én for én).
  - En ny Vault-hemmelighed (`billing_alerts_secret`, 64 tegn) er lavet inde i databasen. Værdien har aldrig forladt den.
  - Funktionernes opførsel er testet i transaktioner, der blev rullet tilbage: dubletter, optælling, ukendt kode (afvist), forkert reference (droppes), markering som sendt og adgangstjek.
- **Edge-funktion `within-billing-alerts` (version 1, verify_jwt fra):**
  - Den tjekker hemmeligheden via databasen, læser de usendte rækker og sender én samlet mail. Mailen er på engelsk og har for hver kode: hvad, hvorfor, hvad du skal gøre, og referencerne.
  - Rækkerne markeres først som sendt, når Resend har taget imod mailen.
  - Mailen bruger samme Resend-nøgle, modtager og afsenderdomæne som Orion. Afsenderen er "ORIGIN billing".
  - Kildekoden og en kopi af SQL'en ligger i `edge-functions/within-billing-alerts/`. 8 lokale test er grønne (`node --test`). Testene blev skrevet lige efter koden, ikke før.
  - Et kald med forkert nøgle gav 401 (tjekket).
- **Testmailen:** Én række `routing_test` blev sendt kl. 01:50 dansk tid. Funktionen svarede 200 og "sent", og rækken blev markeret som sendt. Emne: "[Warning] ORIGIN billing: Test of the billing alert route". Der er ikke sendt andre mails.
- **Modtaget (bekræftet af ejeren 12. dec):** Ejeren sendte et skærmbillede fra telefonen. Mailen fra "ORIGIN billing" kom kl. 01:50 og ligger i indbakken, ikke i spam. Teksten er som planlagt: hvad, hvorfor, hvad du skal gøre, og "no reference, reason setup". Hele vejen virker altså: tabel, funktion, Resend og din indbakke.
- **Job:** `within-billing-alerts` kører hvert 10. minut (migration `within_billing_alerts_cron`). Det ligger ved siden af Orions job, som er uændret. Første kørsel kl. 02:00 dansk tid svarede 200: 0 ventende og ingen mail. Orions job kørte normalt i samme minut.
- **Kvalitetstjek:** Gate ws22 bestod med 13 sider og 0 blokerende fejl (`gates/run-12dec-ws22`). Der er ingen nye skærmbilleder, for intet synligt er ændret.
- **Appen (Floot preview), test først:**
  - Ny `helpers/withinBillingAlerts.tsx`. Den skriver alarmen til tabellen og kaster aldrig fejl. Fejler skrivningen, logges kun koden. Det kunden ser, ændres aldrig.
  - Koblet på de 5 kilder, og hver kilde venter på skrivningen, før den svarer:
    - sletning (valg A) og sikkerhedsnettet i webhooken (valg C)
    - fortrydelse
    - ordrebekræftelse
    - fornyelsespåmindelse
    - betalingsserverens egne ALERT-linjer
  - De gamle ALERT-linjer i loggen er uændrede.
  - Den nye testfil `withinBillingAlerts.spec.tsx` var rød først: 7 test om tilkoblingen fejlede. Nu er alle 12 grønne. Det er de 16 relaterede testfiler og typecheck også.
  - To ældre testfiler talte alarm-skrivningen som en "ukendt skrivning". Nu tæller de den for sig og tjekker også koderne: `withinDeletedOwnerSafetyNet.spec` og `originBundleWebhookDahlia.spec`.
- **Vigtigt:** Kun preview skriver til tabellen i dag. Den udgivne app gør det først, når den bliver udgivet igen, og det kræver dit ja.
- **Sikkerhed:** Supabases sikkerhedsråd viser ingen nye advarsler for de nye funktioner.
- **Stadig åbent fra planen:** Spørgsmål 3 (hvem tager over, når du er væk? Fortrydelsen har en frist på 14 dage) og spørgsmål 4 (ejersiden til senere).
- **Hele testpakken (12. dec):** 789 af 789 testfiler er grønne (`gates/full-suite-12dec-alert-routing.md`).

### 12. dec 2026: Fortrydelsesknappen er tændt i preview

- **Ejerens valg:** "Turn on withdrawal button (Recommended)". Knappen ventede på, at alarmer kunne nå frem til dig, og det kan de nu.
- **Hvad er ændret:** Ét flag i appen, `WITHIN_WITHDRAWAL_ENABLED`, står nu til `true` i `helpers/withinWithdrawal.tsx`. Ellers er intet ændret: server, tabel, mail og alarm var bygget og testet før.
  - Knappen "Withdraw from contract here" / "Fortryd aftale" vises nu på medlemssiden for et nuværende webmedlem.
  - Siden `/account-withdraw` viser erklæringen og knappen "Confirm withdrawal" / "Bekræft fortrydelse".
- **Hvad sker der ved en fortrydelse:**
  - Erklæringen gemmes i den private tabel med databasens tidspunkt.
  - Kunden får en kvittering pr. mail.
  - Der skrives en kritisk alarm (`withdrawal_received`), som du får pr. mail inden for 10 minutter.
  - Du behandler opsigelse og eventuel refusion i hånden. Der er intet Stripe-kald.
- **Test først:**
  - Testene blev rettet, så de forventer flaget tændt, og de var røde først (4 fejl).
  - Testene for det slukkede flag består stadig, nu med flaget sat eksplicit.
  - Ny test: et kald uden login bliver afvist (401), før der gemmes eller sendes noget.
  - Bagefter var de 2 fortrydelses-testfiler grønne, og det var 21 andre relaterede testfiler også (medlemssiden, ordrebekræftelse, alarmer). Typecheck er rent.
- **Skærmbilleder** (`screens/withdraw-on-12dec/`), alle uden fejl i tilgængelighedstjekket:
  - Logget ud: man bliver sendt til log ind.
  - Logget ind: erklæringen og knappen vises.
  - Medlemssiden for testkontoen, som ikke er medlem: ingen knap, som forventet.
  - Knappen blev aldrig trykket, og der blev ikke sendt nogen fortrydelse eller mail.
- **Kun preview:** Den udgivne app er uændret. Ved næste udgivelse følger flaget med, og det kræver dit ja.
- **Hul, der er fundet (ikke rettet, kræver din beslutning):**
  - Serveren tjekker kun, at man er logget ind, ikke at man har et medlemskab.
  - Siden `/account-withdraw` kan åbnes af alle, der er logget ind, også uden medlemskab.
  - Fristen på 14 dage tjekkes heller ikke automatisk.
  - Hver forkert fortrydelse giver dig en kritisk mail, som du så må afvise i hånden.
- **Kvalitetstjek:** Gate ws23 bestod med 13 sider og 0 blokerende fejl (`gates/run-12dec-ws23`).
- **Fortryd:** Sæt flaget til `false` igen, eller gendan Floot-checkpointet før "Withdrawal button turned on (preview)".
- **Stadig åbent:** Hvem tager over, når du er væk? En fortrydelse skal behandles, og en refusion skal ske inden for 14 dage.

### 12. dec 2026: Luft over bestillingsknappen (kun preview)

- **Ejerens valg:** "Fix spacing above order button". Dette er den lille ting, der blev set 11. dec.
- **Årsag:** Knappen stod lige under linjen "See Terms.". Linkets trykflade er 44 pt høj og rækker 14 px ned under teksten, så den gik ind over knappen. Det gav risiko for at trykke forkert.
- **Rettet:**
  - Der er nu 20 px luft over bestillingsknappen, og trykfladen slutter 6 px før knappen.
  - Når to bestillingsknapper står under hinanden, er der 12 px mellem dem.
  - Teksten er uændret, og der er ikke ændret i farver eller i knappens størrelse.
  - Fil: `components/WithinCheckoutDisclosure.tsx`.
- **Test:**
  - Den nye test i `withinCheckoutPayFit` var rød først (forventede 20 px, fik ingen) og er grøn nu.
  - 15 andre testfiler for købstrinnet og medlemssiden er grønne, og typecheck er ren.
  - Målt i en rigtig browser: 20 px fra tekst til knap ved både 390 og 320 px. Knappen er inden for kortet, og tilgængelighedstjekket fandt ingen fejl.
- **Skærmbilleder:** `screens/order-spacing-12dec/` med før og efter. Køb blev kun åbnet i testbrowseren, og alle betalingskald var blokeret. Der blev ikke trykket på knappen.
- **Uændret:** Køb er stadig lukket for kunderne. Intet er udgivet, og Stripe er ikke rørt.
- **Kvalitetstjek:** Gate ws24 bestod med 13 sider og 0 blokerende fejl (`gates/run-12dec-ws24`). Floot-checkpoint: "Room above the order button".

### 12. dec 2026: Plan for, hvem der må fortryde

- **Ejerens valg:** "Plan: only buyers withdraw (Recommended)".
- **Fil:** `withdrawal-eligibility-plan-12dec.md`. Kun en plan. Der er intet ændret i kode, database, Stripe eller vilkår.
- **Fund (kun læst):**
  - Serveren tjekker kun login.
  - `within_withdrawals` har ingen regel mod dubletter og har 0 rækker.
  - Et gennemført webkøb kan ses i `within_confirmation_emails` (2 test-rækker).
- **Valgmuligheder:**
  - A: som i dag.
  - B: kun konti med et webkøb, og du bedømmer fristen.
  - C: B plus automatisk frist på 14 dage.
  - D: højst én fortrydelse pr. køb.
- **Anbefaling:** B + D. Fejler tjekket, tager serveren imod alligevel, så en lovlig fortrydelse aldrig bliver blokeret. C frarådes, indtil advokaten har set det (§ 20 a).
- **Kræver:** Dit ja til at bygge, dit ja til 1 databasefunktion og 1 kolonne med en regel mod dubletter, og godkendelse af én ny tekst på EN og DA.

### 12. dec 2026: Fornyelsespåmindelsens alarm skriver ikke længere bruger-id i loggen (kun preview)

- **Ejerens valg:** "Remove user id from log".
- **Rettet:** Linjen `ALERT within_renewal_reminder_failed` skriver nu kun abonnementets id (`sub_…`) og årsagen. Bruger-id er fjernet. Med abonnementets id kan du stadig finde medlemmet i Stripe. Fil: `helpers/withinRenewalReminder.tsx`.
- **Test:**
  - Den nye test i `withinRenewalReminder.spec` var rød først (fandt `user` i linjen) og er grøn nu.
  - Testen dækker 3 fejl: mailen kunne ikke sendes, der mangler en mailadresse, og kontoens status kunne ikke læses.
  - `renewalReminderJob.spec` og `withinBillingAlerts.spec` er også grønne, og typecheck er ren.
- **Uændret:** Påmindelsen er stadig slukket. Alarmen til din alarm-tabel havde aldrig bruger-id med. Intet synligt er ændret, så der er ingen skærmbilleder.
- **Nyt fund (ikke rettet, kræver din beslutning):** De 2 alarm-linjer for fortrydelse skriver også bruger-id i loggen: `within_withdrawal_received` og `within_withdrawal_store_failed`. Det er med vilje i dag, fordi du skal kunne finde kunden og behandle fortrydelsen i hånden. Ved `store_failed` findes der ingen række i tabellen, så bruger-id er det eneste spor. Hvis det skal ændres, skal der først findes et andet spor.
- **Floot-checkpoint:** "Renewal ALERT log without user id".
- **Kvalitetstjek:** Gate ws25 bestod med 13 sider og 0 blokerende fejl (`gates/run-12dec-ws25`).

### 12. dec 2026: Kun købere kan fortryde online, højst én gang pr. køb (B + D, database og preview)

- **Ejerens valg:** "Build B + D (Recommended)" og derefter "Finish B + D (Recommended)". Databaseændringen blev godkendt i godkendelsesboksen.
- **Database (fælles Supabase, kørt 12. dec):**
  - Én ny kolonne `checkout_session_id` på `within_withdrawals` med en regel om, at et køb kun kan stå én gang pr. konto.
  - Én ny funktion `within_withdrawal_purchase`, der finder kontoens seneste webkøb.
  - `within_record_withdrawal` gemmer nu købet og siger til, hvis købet allerede har en fortrydelse.
  - Kun serveren (service_role) må kalde de 2 funktioner. Sikkerhedstjekket fandt ingen nye fejl.
  - Testet i en transaktion, der altid blev rullet tilbage: køber findes, anden fortrydelse giver samme række, ikke-køber har intet køb. Tabellen har stadig 0 rækker. Orions job 8 og `within-orion-health` er ikke rørt.
  - SQL: `edge-functions/within-withdrawals/migration-within_withdrawal_eligibility.sql`.
- **Server (kun preview):**
  - Er der intet webkøb på kontoen, bliver fortrydelsen ikke gemt, og der sendes hverken mail eller alarm. Brugeren får den nye tekst.
  - Kan købet ikke tjekkes (database eller Stripe svarer ikke), tager serveren imod alligevel, så en lovlig fortrydelse aldrig bliver blokeret. Alarmen siger så `purchase_unverified`.
  - Anden fortrydelse på samme køb: brugeren får kvitteringen igen, men der sendes ingen ny mail og ingen ny alarm.
  - Findes købet kun i Stripe (ikke i databasen), læser serveren det fra Stripe. Den læser kun og skriver intet.
  - Alarmen `withdrawal_received` har nu købsdatoen med (fx `purchased_2026.12.11`), så du kan bedømme fristen på 14 dage i hånden.
- **Ny tekst (godkendt i planen):**
  - EN: "We can't find a web membership purchase on this account. If you bought with another account, write to mail@originwithin.me or use the model withdrawal form in the terms."
  - DA: "Vi kan ikke finde et køb af webmedlemskab på denne konto. Har du købt med en anden konto, så skriv til mail@originwithin.me, eller brug standardfortrydelsesformularen i vilkårene."
- **Test:**
  - Ny testfil `withinWithdrawalEligibility.spec` med 16 tests var rød først og er grøn nu.
  - 34 testfiler for betaling, medlemskab og fortrydelse er grønne, og typecheck er ren. Hele samlingen på 773 filer er ikke kørt.
- **Skærmbilleder:** `screens/withdraw-no-purchase-12dec/` (390 og 320 px). Teksten er præcis, tilgængelighedstjekket fandt ingen fejl, og knappen "Confirm withdrawal" er væk. Svaret blev lavet lokalt i testbrowseren, så intet nåede serveren. På dansk viser appen den engelske tekst, fordi appen er engelsk for alle med universet tændt (A8). Den danske tekst er tjekket i testen.
- **Kendte grænser:**
  - Reglen om én gang pr. køb gælder i databasen kun for køb, der står i `within_confirmation_emails`. Findes købet kun i Stripe, kan en ny fortrydelse give en ny række og en ny mail.
  - Alarmens reference er stadig fortrydelsens id, ikke købets `cs_…`. At skifte den kræver en ny udgave af alarm-funktionen (live), og det kræver dit ja.
- **Uændret:** Knappen er kun tændt i preview. Intet er udgivet, Stripe har kun fået læsekald, og der er ikke sendt mails.
- **Floot-checkpoint:** "Withdrawal: only buyers, once per purchase (B + D)".
- **Kvalitetstjek:** Gate ws26 bestod med 13 sider og 0 blokerende fejl (`gates/run-12dec-ws26`).
- **Hele testpakken (12. dec):** 790 af 790 testfiler er grønne (`gates/full-suite-12dec-b-plus-d.md`).
