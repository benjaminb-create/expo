# Fem huller mellem de gamle Homes og kontrolrummet: forslag (11. dec.)

Dette er kun et forslag. Alt er læst direkte i Floot-projektet. Jeg har ikke ændret kode og ikke kørt tests. Hvert punkt kræver ejerens ja.

Tre fund ændrer billedet i forhold til kortet i `old-home-spec-map-11dec.md`:
- **markDeviceAccount er allerede lukket.** `ControlRoomHome.tsx` kalder nu `markDeviceAccount()` for et logget-ind medlem (kommentar "Owner 11 Dec 2026"). Det er derfor ikke et hul længere.
- **Det stille minut ligger kun på `ClassicHome`** (`pages/_index.tsx`). Det ligger ikke på `WithinUniverseHome`. Produktionen har begge flag slået til, så ingen bruger har set det på Home siden universet kom. Ejeren flyttede det med vilje til Observatoriet den 6. dec. (kommentar i `pages/programmes.tsx`).
- **"My card collection" bruges ikke nogen steder i appen.** `WithinDailyCardStack collection` renderes kun i `helpers/withinCardExperiences.spec.tsx`. Begge gamle Homes viser den almindelige bunke med gem-knap, ikke samlingen.

---

## A. Det stille minut

### 1. Hvad den gamle Home gør i dag
- **Komponent:** `ClassicHome` i `pages/_index.tsx` (kun uden universe-flag). Nederst på siden står teksten `c.needMoment` og en ghost-knap med `c.quietMoment` og en pil. Knappen åbner `WithinQuietMinute` i en dialog.
- **Tekster** (`helpers/withinHomeCopy.tsx`, alle fire sprog findes):
  - EN: "Just need a moment?" / "Take a quiet moment"
  - DA: "Har du brug for et øjeblik?" / "Tag en stille pause"
  - ES: "¿Solo necesitas un momento?" / "Haz una pausa tranquila"
  - DE: "Brauchst du nur einen Moment?" / "Nimm dir eine ruhige Pause"
- **Selve minuttet** (`components/WithinQuietMinute.tsx`, `quietMinuteCopy`): titel "A quiet minute", intro "60 seconds. Let your breathing stay natural.", knapper "Begin", "Pause", "Continue", "Stop and close", "Return to WITHIN", "Sound off", og "This pause is silent." Standardøvelsen er "Look outward".
- **Data:** Minuttet gemmer ingen svar. Det pauser, når appen går i baggrunden, og lukker ved kontoskift (`origin-auth-change`). Når et minut er færdigt, under universet og for et logget-ind medlem, tænder det ét lys på himlen (`recordLight(owner,"quiet-minute")`, højst ét om dagen). En gæst skriver intet.
- **Privatliv/konto/betaling:** Intet betalingsaspekt. Det eneste, der skrives, er det ene himmellys på enheden.

### 2. Hvor man kan nå det i kontrolrummet i dag
- `/observatoriet` har knappen "A quiet minute". Siden virker hele døgnet, og `/observatoriet?breathe=1` åbner minuttet direkte. Men linket fra My Journey (`[data-cr-places]`) vises kun om aftenen (20–06).
- `/programmes?section=practices&activity=quiet` åbner minuttet. **Bemærk:** et bart `/programmes?activity=quiet` åbner det sandsynligvis ikke i kontrolrummet. Uden `section` bliver afsnittet "programmes", og øvelsesafsnittet med minuttet renderes ikke. Det bør bekræftes med en test.
- Glaskuglen B, "Breathe with the orb", er en beslægtet åndedrætsbonus, men den er ikke det stille minut og kan kun åbnes én gang pr. besøg.
- "Always open" i My Journey har allerede "Box breathing", "Five senses" og "Sleep wind-down".

### 3. Placeringsmuligheder
1. **En flise i "Always open" i My Journey.** En femte flise med titlen "A quiet minute", som åbner `WithinQuietMinute` i en dialog på stedet. *Ændring:* `JOURNEY_ALWAYS_OPEN` og en dialog i `ControlRoomJourney`. *Risiko:* lav. Flisen skal have et billede, og vi har ingen godkendt flise-tegning til den. Fliserne viser "N min", og minuttet varer 60 sekunder, så det skal vises som "1 min" eller uden tid.
2. **En linje i Today-arket (tabletten).** Under `DailyRhythmHome`, som det valgfri Energy-punkt. Genbrug "Just need a moment?" og "Take a quiet moment". *Risiko:* middel. Arket er en tjekliste med låst rækkefølge og egne tests. En ekstra linje kan læses som en opgave.
3. **I bonusarket for glaskugle B.** En knap "A quiet minute" under "Breathe with the orb". *Risiko:* lav i kode. Men minuttet bliver skjult bag en kugle, som hviler resten af besøget.
4. **Fjern aftenkravet på Observatorie-linket i My Journey.** *Risiko:* strider mod ejerens beslutning af 6. dec. ("the Observatory keeps its evening hours").

### 4. Anbefaling
**Mulighed 1 (flise i "Always open")**, plus en lille rettelse, så `/programmes?activity=quiet` også åbner minuttet i kontrolrummet. "Always open" er netop stedet for korte øvelser, som altid kan bruges. Det rører ikke Home-skærmen og ikke ejerens aftenregel for Observatoriet. Komponenten og teksterne findes allerede. Hvis ejeren synes, at "Box breathing" er nok, er det også et rimeligt valg at gøre ingenting og lade de fem gamle sprogtests dø.

### 5. Ny tekst, der kræver godkendelse
Ingen, hvis flisen hedder "A quiet minute" (godkendt titel, `quietMinuteCopy.en.title`). Flisebilledet er nyt og kræver godkendelse. Hvis flisen skal vise en længde, skal "1 min" godkendes.

---

## B. Orions navnespørgsmål, besøgshukommelse og "welcome back"

### 1. Hvad den gamle Home gør i dag
- **Komponenter:** `WithinUniverseHome` pakker siden ind i `OrionBuddyProvider` (uden `quiet`). `OrionBuddyRow` viser navnespørgsmålet. Orions replik står i himlen i `WithinHomeSky` (`buddy.line`).
- **Hvornår spørges der om navnet:** kun logget ind, når der findes en Orion-hukommelse, når navnet ikke er spurgt om før, når mindst ét lys er tændt, når der ikke er nye lys eller himmel-øjeblikke på besøget, og når Orion ikke er i "calm"-stilling (`decide()` i `OrionBuddyProvider.tsx`).
- **Tekster** (`helpers/orionBuddyLinesEn.tsx`; DA findes, ES/DE er tavse og falder tilbage til engelsk):
  - Orions replik: "What should I call you? You can skip this."
  - Formular `[data-orion-name-ask]`: "Your name (optional)", "Save", "Skip"; fejl: "Use letters only, up to 24."
  - Efter gem: "Nice to meet you, {name}." Efter spring over: "That's fine. I'll just say hello."
- **Besøgshukommelse:** Efter 1,2 sekunder med siden synlig gemmer udbyderen `lastVisitDay` (`orionBuddyMemory.apply`) og hvad himlen viste (`commitSeen`). Kun logget ind, kun under universet og kun hvis det stadig er samme konto.
- **"Welcome back":** Hvis sidste besøg eller aktivitet er mindst 2 dage gammel, siger Orion en af: "You're here. Your sky kept everything." / "Hello! I was resting by my little fire." / "Everything is just as you left it." / "Oh, hello. Good timing, the stars are bright." Med et navn bruges replikker som "Morning, {name}. I saved you a quiet spot."
- **Data:** Alt ligger i `orionBuddyMemory` på enheden, pr. konto (`{name,nameAsked,lastWord,lastVisitDay}`). Intet sendes til en server. En gæst skriver intet. Et kontoskift genmonterer udbyderen, så intet fra den forrige person bliver vist.

### 2. Hvor man kan nå det i kontrolrummet i dag
- Profile → "About Orion" (`ControlRoomProfileOrion`) åbner `OrionBuddySheet` med navnefeltet, "Remove my name", "What Orion remembers" og "Forget these". Den bruger `OrionBuddyProvider quiet`, så det at åbne Profile ikke gemmer et besøg.
- Kontrolrummet viser ingen Orion-replikker. Hologrammet åbner kun menuen Write/Call. Derfor skrives `lastVisitDay` aldrig i produktion, og "welcome back" vises aldrig.
- Hilsenen "Good evening, [first name]" kommer fra kontoens tilmeldingsnavn (`useControlRoomFirstName` → `withinSignupDetails`). Den bruger ikke Orions navn. **Orions navn bliver i dag ikke vist nogen steder i kontrolrummet, kun i arket selv.**

### 3. Placeringsmuligheder
1. **Lad være (anbefales).** Navnet kan stadig sættes i Profile. Navnespørgsmålet, besøgshukommelsen og "welcome back" dør sammen med den gamle Home. *Risiko:* ingen for privatliv. Appen gemmer mindre. Funktionen går tabt, men den er allerede usynlig i produktion.
2. **Spørg én gang i kolonnen under hilsenen** (`[data-cr-under]`, sammen med First Light og brevlinjen). Genbrug `OrionBuddyRow` og de godkendte tekster, og læg den i `OrionBuddyProvider quiet`, så Home ikke gemmer besøg. *Risiko:* middel. Der bliver trangt under hilsenen. Vi spørger om et navn, som ikke bruges nogen steder i kontrolrummet. Det strider mod dataminimering.
3. **Lad hologrammet tale, før menuen åbner.** En talebobbel med Orions replik ("welcome back" eller navnespørgsmålet) og fuld besøgshukommelse (udbyder uden `quiet`). *Risiko:* høj. Det er en ny adfærd i Orion-menuen, Home bliver igen et sted, der skriver Orion-hukommelse, og det kræver nye tests af gæst og kontoskift.
4. **Brug Orions navn i hilsenen i stedet for tilmeldingsnavnet.** *Risiko:* middel. Der bliver to navne, som kan modsige hinanden, og det ændrer en hilsen, ejeren har godkendt.

### 4. Anbefaling
**Mulighed 1.** Ejeren har allerede besluttet, at Profile har "About Orion" med navnefeltet, og at Profile er `quiet`. Hilsenen er allerede personlig via tilmeldingsnavnet. At spørge om et navn, som ingen ser, er unødvendig dataindsamling. Testene "asks for a name once", "remembers a signed-in visit" og "welcomes back" bør dø med en kort note. Testen "account switch shows nothing of the previous person" bør flyttes til Profile-arket (den mangler i dag).

### 5. Ny tekst, der kræver godkendelse
Ingen ved mulighed 1 og 2 (alle tekster findes og er godkendt). Mulighed 3 kræver godkendelse af placering og eventuelle nye replikker.

---

## C. Medlemskab, betalt fortsættelse og adgangstjek (`WithinNextStep`)

*Betaling er sat på pause af ejeren. Her beskrives kun. Ingen af forslagene ændrer pris, checkout eller betalingskode, og `withinTestBillingStore`/`withinTestBillingSnapshot` røres ikke.*

### 1. Hvad den gamle Home gør i dag
- **Komponent:** `components/WithinNextStep.tsx`, nøglet på konto (`owner.identity:generation`), så et kontoskift genmonterer alt.
- **Uden universe (`ClassicHome`):** Komponenten læser gemte steder (`readWithinPracticeResumes`). For hver gemt sti, der ikke er gratis (RESET, Stories og Family & Relationships er gratis), spørger den serveren om adgang (`withinMembershipClient.read` → endpoint `within-access`). Kvitteringen gælder i 60 sekunder. Den tjekkes igen ved fokus, når appen bliver synlig, og når kvitteringen udløber. Den viser kun et kort for et sted, der er gratis eller har en gyldig "eligible"-kvittering. Hvis intet kan genoptages, vises RESET som første handling.
- **Tekster (EN):** "Welcome back. Continue where you left off?", "Continue" / "Open practice", "Choose something else", "Saved on this device" / "Saved to your account", "Getting your saved practices…", "Some of your saved practices didn't load. Nothing is lost.", "Try again". Velkomstlinjen findes på DA/ES/DE.
- **Under universe (`WithinUniverseHome`):** Kun Stage 1-kortet vises ("New · Stage 1" / "Open Stage 1" / "Continue · {lesson} · {title}"). **Men adgangstjekkene kører stadig i baggrunden** for gemte betalte stier, selvom deres kort aldrig vises.
- **Privatliv/konto/betaling:** Ingen betaling. Komponenten læser medlemskab (adgang), ikke betaling. Kvitteringen bindes til bruger-id og sti, og den afvises ved kontoskift eller hvis den er for gammel.

### 2. Hvor man kan nå det i kontrolrummet i dag
- My Journey `[data-cr-continue]` dækker kun Stage 1. "In progress" viser kun lydbogens plads.
- Selve adgangskontrollen ligger på destinationen, ikke på Home: `WithinMembershipAccess` tjekker igen ved åbning ("Already an ORIGIN member?" / "Your access is confirmed."). Programsider som Return to Yourself viser selv deres gemte plads (`WithinReturnParts`).
- Settings (kontokortene i kontrolrummet) har linket "Membership" → `/membership`.
- Produktionen har vist den universe-variant uden betalte fortsættelser siden 8. dec. Der er altså ingen ny regression for brugerne.

### 3. Placeringsmuligheder
1. **Gør ingenting nu (anbefales).** `WithinNextStep` fjernes med de gamle Homes. Adgangen tjekkes fortsat på destinationen. *Risiko:* lav. Et medlem med en betalt plads har ikke ét tryk fra Home. Det har medlemmet heller ikke i produktion i dag. Plus: de usynlige adgangskald fra den gamle universe-Home forsvinder.
2. **Gemte steder som rene links i "In progress" i My Journey**, uden adgangstjek på Journey. Linket fører til destinationen, som tjekker adgang. Genbrug "Saved on this device" / "Saved to your account" og "Continue". *Risiko:* middel. Et medlem uden adgang kan se titlen på et betalt program og lande på medlemskabsskærmen. Det er en salgsflade, og betaling er på pause.
3. **Som 2, men med `WithinNextStep`s tjek** (vis kun steder med gyldig kvittering, tjek igen ved fokus og efter 60 sek.). *Risiko:* høj. Det kopierer kompleks adgangslogik ind i My Journey og flytter fire følsomme tests (`withinDailyAction`) med. Det rører medlemskab, mens betaling er på pause.
4. **Kun et link "Membership" fra Profile/My Journey til `/membership`.** *Risiko:* lav, men det er ikke en fortsættelse. Og linket findes allerede i Settings.

### 4. Anbefaling
**Mulighed 1.** Ingen ændring i adgang, pris eller checkout. Tag beslutningen om betalte fortsættelser op igen, når ejeren åbner for betaling, og så er mulighed 2 det enkleste næste skridt. Testene for destinationens adgangstjek (`WithinMembershipAccess`, `/origin90`) skal blive stående. De fire tests i `withinDailyAction` og de to i `withinFreeWithAccountA05`, der kun tester Home-kortet, dør med en note om, at kontrollen ligger på destinationen.

### 5. Ny tekst, der kræver godkendelse
Ingen ved mulighed 1. Mulighed 2 kan klare sig med eksisterende tekster, men placeringen kræver godkendelse.

---

## D. Gemte kort ("My card collection") og skjul ved kontoskift

### 1. Hvad den gamle Home gør i dag
- **Komponent:** `components/WithinDailyCardStack.tsx`. Begge gamle Homes viser den almindelige bunke (ikke samlingen). Bunken har pile frem/tilbage, swipe, piletaster, fuld skærm, vend kortet, del og en bogmærke-knap til at gemme eller fjerne. Komponenten er nøglet på konto, så et kontoskift genmonterer den og intet fra den forrige person bliver vist.
- **Samlingen (`collection`)** viser kun gemte kort i samme bunke, med "Choose a card"-vælger, tom tilstand og fejl. **Den bruges ikke nogen steder i appen, kun i specs.** Tekster: "My card collection", "Save a card from Today.", "Go to the cards" (link til `/#daily-card-stack`), "Loading cards…", "Choose a card", "Saved on this device.", "Cards could not be saved or loaded. Try again.", "Retry", "Sign in to save cards", "Card saved", "Card removed". DA findes ("Min kortsamling" osv.).
- **Data:** `withinCardCollection` i IndexedDB på enheden, pr. konto. Kun logget ind (gæster kan ikke gemme). Hver handling tjekker, at kontoen stadig er den samme, og afbryder ved kontoskift. Samlingen er med i kontoeksporten og slettes ved sletning af kontoen.

### 2. Hvor man kan nå det i kontrolrummet i dag
- **Home:** Kortbunken `[data-cr-deck]` kan gemme og fjerne kort (`toggleSave`) og viser "Card saved", "Card removed" og "The card could not be saved. Try again." Gæster ser "Sign in to save cards". Den følger kontoen (effekten genindlæser ved nyt `owner`).
- **My Journey `[data-cr-saved]`:** chips All/Thoughts/Cards, søgefeltet "Search saved" og listen med kortets citat. Det dækker "se mine gemte kort" og "søg". Det dækker ikke:
  - at se kortets billede, vende det eller dele det,
  - at fjerne et kort (det kan kun gøres i bunken på Home),
  - en tom tilstand: afsnittet skjules helt, når intet er gemt,
  - en synlig fejl: en læsefejl giver bare en tom liste.
- **Mulig privatlivsfejl:** `useSavedThings` i `ControlRoomJourney.tsx` fanger kontoen én gang (`useState(captureLocalOwner)`), og `/arrive` er ikke nøglet på konto. Ved et kontoskift, mens man står på My Journey, bliver den forrige persons kort og tanker sandsynligvis stående, indtil siden genmonteres. Det er ikke testet. Det bør bekræftes med en test, uanset hvad der vælges.

### 3. Placeringsmuligheder
1. **Lad My Journey "Saved" være samlingen, og ret kontoskiftet (anbefales).** Nøgl `ControlRoomJourney` (eller `useSavedThings`) på konto, ligesom `WithinDailyCardStack`, og flyt testen "account switch hides the private collection" hertil. *Risiko:* lav. Det lukker et privatlivshul.
2. **Som 1, plus "Remove card" på hvert kort i listen.** Genbrug "Remove card" og "Card removed". *Risiko:* lav til middel. En ny handling i en liste, der i dag kun viser tekst.
3. **Tryk på et gemt kort åbner `WithinDailyCardStack collection` i en dialog** (billede, vend, del, fjern, "Choose a card"). *Risiko:* middel. Det genbruger færdig og testet kode, men det gamle udseende skal passe til kontrolrummets mørke ark, og det tomme link "Go to the cards" peger på en ankerplads, som kontrolrummet ikke har.
4. **Et fjerde kort i karrusellen på Home, "My card collection".** *Risiko:* høj. Karrusellen er godkendt med præcis tre kort.

### 4. Anbefaling
**Mulighed 1 først, og mulighed 2, hvis ejeren vil kunne fjerne kort fra listen.** Kontoskift-rettelsen er det vigtige, fordi den beskytter privatlivet. Visning og søgning findes allerede. Lad `collection`-tilstanden og dens specs (browse, focus empty, catalogue order, choose by quote) dø, fordi appen aldrig viser den. Testen "failed persistence alert" flyttes til kontrolrummets toast "The card could not be saved. Try again.".

### 5. Ny tekst, der kræver godkendelse
Ingen ved mulighed 1 og 2 ("Remove card" og "Card removed" findes allerede i `COPY` i `ControlRoomHome.tsx`). Hvis listen skal vise en fejl i stedet for at være tom, skal en ny fejltekst godkendes (fx efter mønstret hvad/hvorfor/hvad nu).

---

## E. Sprog

### 1. Hvad den gamle Home gør i dag
- `ClassicHome` (ingen flag) er på fire sprog. `withinHomeLanguage.spec.tsx` tester det stille minut på EN/DA/ES/DE og sprogskift midt i et minut. `withinUniverseHomeCopy` har EN og DA. ES og DE bruger engelsk med `lang="en"` ("until the translator pass").
- **Under universet er appen engelsk for alle.** `helpers/originLanguage.tsx`: `WithinLanguageGate` og `/start` kalder `englishOnly()`/`markEnglishOnly()`. Derefter giver `read()` engelsk, uanset telefonens sprog, et gemt valg eller `?lang=`. Telefonens sprog bliver ikke længere brugt (`adoptDeviceLanguage` er bare et gammelt navn for `englishOnly`). Intet slettes, så et gemt valg bevares til senere. Kun `choose()` slår engelsk-only fra, og ingen skærm under universet tilbyder det (A8, 8. dec.).

### 2. Hvor man kan nå det i kontrolrummet i dag
- Kontrolrummet kræver universe-flaget. Derfor er det altid engelsk i praksis. DA/ES/DE-versionerne af Home kan ikke nås i produktion i dag.
- `ControlRoomHome` og `ControlRoomJourney` har hårdkodet engelsk (`COPY`, `STAGES`, "My Journey", "Saved" osv.) og `lang="en"`.
- Tekster, kontrolrummet genbruger, findes på andre sprog:
  - `withinUniverseHomeCopy`: brevlinjen, "More to explore", "Check in with the Compass" på DA (ES/DE = EN). NB: DA-teksten "Åbn i Min rejse" passer ikke til det engelske navn "My Journey".
  - `quietMinuteCopy` og `withinHomeCopy`: alle fire sprog.
  - `orionBuddy`-tekster: EN og DA; ES/DE falder tilbage til engelsk.
  - `withinDailyPathCopy`, `withinPlainCopy`: alle fire sprog.
  - Kontrolrummets egne tekster (hilsen, karrusel, kugler, tablet, Orion-menu, Journey-sektioner, stadier): **kun engelsk.** Der findes ingen DA/ES/DE-objekter.

### 3. Placeringsmuligheder
1. **Accepter engelsk-only nu (anbefales).** Lad sprogtestene for den gamle Home dø, og skriv én kontrolrums-test, der sikrer, at Home er engelsk, også når telefonen eller et gemt valg siger dansk (det er produktionens regel). *Risiko:* lav.
2. **Gør kontrolrummets tekster klar til oversættelse, men kun med EN.** Flyt `COPY` ind i et objekt pr. sprog, hvor DA/ES/DE peger på EN, ligesom `withinUniverseHomeCopy`. *Risiko:* lav. Ingen synlig ændring, men det er arbejde uden gevinst, før der kommer et sprogvalg.
3. **Fuld DA-oversættelse af kontrolrummet.** *Risiko:* høj. Al tekst skal godkendes, og den kan ikke ses, før engelsk-only fjernes.
4. **Bevar sprogtestene ved at køre dem mod `/programmes` og `/observatoriet`, hvor det stille minut lever videre.** *Risiko:* lav, men `/observatoriet` er også engelsk-only (`lang="en"`), så kun `/programmes` giver mening.

### 4. Anbefaling
**Mulighed 1**, plus at minuttets sprogtest flyttes til `components/WithinQuietMinute` direkte (komponenttest), så de fire sprog i `quietMinuteCopy` fortsat er dækket. Sprog i kontrolrummet er en ejerbeslutning for senere, når universet får et sprogvalg igen.

### 5. Ny tekst, der kræver godkendelse
Ingen ved mulighed 1 og 2. Mulighed 3 kræver godkendelse af alle oversættelser. DA-teksten "Åbn i Min rejse" bør afstemmes med navnet "My Journey", før dansk bliver synligt.

---

## Oversigt

| Hul | Anbefaling | Ny tekst? | Rører privatliv/konto/betaling? |
|---|---|---|---|
| A. Stille minut | Flise "A quiet minute" i "Always open" i My Journey, der åbner minuttet på stedet; ret `/programmes?activity=quiet` i kontrolrummet | Nej for titlen; flisebillede (og evt. "1 min") skal godkendes | Lidt: et færdigt minut tænder ét himmellys på enheden (logget ind). Ingen konto- eller betalingsændring |
| B. Orions navnespørgsmål, besøg, "welcome back" | Lad det dø; navnet bliver i Profile → "About Orion" (`quiet`). Flyt testen for kontoskift til Profile-arket | Nej | Ja (privatliv): mindre data gemmes. Navnet bruges ikke nogen steder i kontrolrummet |
| C. Betalt fortsættelse og adgangstjek | Gør ingenting nu; adgang tjekkes på destinationen; tag det op, når betaling åbner | Nej | Ja (medlemskab/konto), men ingen ændring i pris, checkout eller betalingskode |
| D. Gemte kort | My Journey "Saved" er samlingen; nøgl den på konto (mulig lækage ved kontoskift); evt. "Remove card" i listen | Nej ("Remove card"/"Card removed" findes) | Ja (privatliv/konto): kontoskift-rettelsen |
| E. Sprog | Accepter engelsk-only; test at Home er engelsk; flyt minuttets sprogtest til komponenten | Nej | Nej |
