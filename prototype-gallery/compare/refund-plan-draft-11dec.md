# Plan: regel for tilbagebetaling ved fortrydelse — ORIGIN WITHIN-medlemskab

**Status:** Ejeren valgte **Mulighed D** den 11. december 2026. Det er stadig kun en plan. Intet er ændret i kode, vilkår, Stripe, database eller e-mail. Advokaten skal se det sammen med vilkår v9, og koden bygges først efter et nyt ja.
**Dato:** 11. december 2026.
**Til:** ejeren (beslutning) og advokaten (gennemgang af vilkår v9).
**Er ikke juridisk rådgivning.** Hvor vi er usikre, står det.

---

## 1. Kort resumé

1. Loven giver 14 dages fortrydelsesret. For en tjenesteydelse må vi kun beholde et beløb, der svarer til den brugte tid (pr. dag).
2. Afkaldet for "digitalt indhold" er skrøbeligt for os. Medlemskabet ligner mest en digital tjeneste (konto, gemte fremskridt, ORION-chat), og ved tvivl gælder reglerne for tjenesteydelser.
3. Vores vilkår lover allerede en "Fortryd aftale"-knap og en påmindelse før årsfornyelse. Begge er slået FRA i koden. De skal være TIL, før kassen åbner.
4. Anbefaling: **Mulighed D**. Fuld refusion ved fortrydelse inden for 14 dage ved første køb. Pro rata pr. dag ved senere køb. Særlig 14-dages pro rata-regel ved årsfornyelse.
5. Forskellen i penge mellem "fuld refusion" og "lovens pro rata" er lille (få dollars pr. sag). Den juridiske risiko og arbejdet bliver til gengæld mindre.

---

## 2. Hvad loven kræver (med kilder)

Hovedkilde: **Forbrugeraftaleloven, LBK nr. 1184 af 28/09/2025** (gældende), læst på
https://www.retsinformation.dk/api/pdf/232299 . Paragrafferne nedenfor er læst i den tekst.

### 2.1 Grundreglen

- Ved fjernsalg har forbrugeren 14 dages fortrydelsesret (§ 18, stk. 1, og § 19, stk. 1).
- Fristen løber fra aftalens indgåelse for en tjenesteydelse og for digitalt indhold uden fysisk medium (§ 19, stk. 2, nr. 1 og 3).
- Får forbrugeren ikke oplysningerne om fortrydelsesret på et varigt medium, forlænges fristen op til 12 måneder (§ 19, stk. 3 og 4). Se også https://forbrugerombudsmanden.dk/alle-emner/forbrugeraftaler/fortrydelse .
- En klar meddelelse er nok. Standardformularen er frivillig (§ 20, stk. 1). Meddelelsen er rettidig, hvis den er afsendt inden fristen (§ 20, stk. 3).

### 2.2 Digitalt indhold: afkald med samtykke + anerkendelse

- Retten bortfalder for digitalt indhold uden fysisk medium kun, hvis alle tre ting er opfyldt: (1) udtrykkeligt forudgående samtykke, (2) anerkendelse af, at retten mistes, (3) bekræftelse på et varigt medium (§ 18, stk. 2, nr. 13, litra b, jf. § 13, stk. 2, 2. pkt.).
- Mangler én af de tre, betaler forbrugeren intet for det leverede indhold (§ 25, stk. 3).
- EU-Kommissionens vejledning siger: Ved tvivl om, hvorvidt noget er digitalt indhold eller en digital tjeneste, gælder reglerne for tjenesteydelser. EU-Domstolen (C-641/19 PE Digital) siger, at undtagelsen for digitalt indhold skal fortolkes snævert. En webtjeneste, hvor brugeren skaber, gemmer eller interagerer med data, er som udgangspunkt ikke "digitalt indhold".
  Kilde: Kommissionens vejledning 2021/C 525/01, afsnit 1.5, https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C:2021:525:FULL

### 2.3 Tjenesteydelse startet på anmodning: "rimeligt vederlag"

- Forbrugeren kan bede om, at ydelsen starter med det samme. Vi skal kræve en udtrykkelig anmodning og en anerkendelse (§ 13, stk. 3).
- Fortryder forbrugeren bagefter, kan vi kræve betaling for den del, der allerede er leveret, men kun hvis (1) anmodningen var udtrykkelig, og (2) vi kan bevise, at forbrugeren var oplyst om fortrydelsesretten og om det beløb, der skal betales (§ 25, stk. 1, jf. § 8, stk. 1, nr. 11 og 15).
- Beløbet skal stå i rimeligt forhold til det leverede, sammenlignet med hele aftalen. Er prisen urimelig høj, bruges markedsværdien (§ 25, stk. 2).
- EU-Domstolen (PE Digital): Beløbet beregnes som udgangspunkt **pro rata temporis** (efter tid) af den samlede pris. Kun hvis aftalen udtrykkeligt prissætter en del separat og leverer den fuldt fra start, må den del tælles fuldt med. Kilde: vejledning 2021/C 525/01, afsnit 5.6.2 (samme link som ovenfor). Kommissionens eksempel: 10 dages brug af et månedsabonnement = 1/3 af månedsprisen.
- Retten til at fortryde en tjenesteydelse bortfalder først, når ydelsen er **fuldt udført** (§ 18, stk. 2, nr. 2). Et løbende medlemskab er ikke fuldt udført inden for 14 dage.

### 2.4 Tilbagebetaling: frist og betalingsmiddel

- Vi skal tilbagebetale alle modtagne beløb uden unødig forsinkelse og **senest 14 dage** efter, at vi har modtaget meddelelsen (§ 22, stk. 1).
- Samme betalingsmiddel som ved købet, medmindre forbrugeren udtrykkeligt accepterer andet, og uden gebyr (§ 22, stk. 2).
- Efter fortrydelse må vi lukke adgangen, fx gøre kontoen inaktiv (§ 22 a, stk. 3). Forbrugeren skal holde op med at bruge tjenesten (§ 24 a). Ikke-personligt indhold, som brugeren har skabt, skal kunne hentes på anmodning (§ 22 a, stk. 2). Hvad det betyder for "himmel, sejre og refleksioner", er et spørgsmål til advokaten.

### 2.5 Automatisk fornyelse

- EU-Domstolen, C-565/22 (Sofatutor), 5. oktober 2023: Fortrydelsesretten gælder **kun én gang** for en abonnementsaftale, der automatisk forlænges, hvis forbrugeren ved aftalens indgåelse blev klart informeret om betalingen efter den første periode. Sagen handlede om en gratis prøveperiode, der blev til betalt. Vi har ingen prøveperiode, så det er en analogi. Kilde: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62022CJ0565
- Kommissionens vejledning (afsnit 1.2) siger, at de enkelte leverancer under ét abonnement ikke er nye aftaler.
- **Vores læsning (usikker):** En automatisk fornyelse er ikke en ny aftale og giver ikke en ny 14-dages fortrydelsesret, når oplysningerne ved købet var klare. Dette skal advokaten bekræfte.
- Opsigelse: § 28, stk. 1 (opsigelse med 1 måneds varsel efter 5 måneder) og § 29 (straks tilbagebetaling af forudbetalt tid efter opsigelse) kan være relevante for årsplanen. § 28, stk. 2, undtager dog aftaler under 2.000 kr., der leveres inden for 1 år og betales fuldt inden 14 dage. USD 179,99 er formentlig under 2.000 kr., men det afhænger af kurs og af, om man regner med fornyelser. **Usikkert — til advokaten.**
- Under forhandling i EU (ikke gældende lov): Kommissionens forslag til "Digital Fairness Act" (KOM(2026) 1110) vil kræve påmindelse før automatisk fornyelse og ændre fortrydelsesretten for visse digitale abonnementer. Jeg har kun læst resuméer: https://www.eu.dk/samling/20261/kommissionsforslag/kom(2026)1110/forslag/2257278/3229244.pdf og https://www.paulweiss.com/insights/client-memos/european-commission-proposes-the-digital-fairness-act

### 2.6 Fortrydelsesknappen (EU 2023/2673)

- Direktiv (EU) 2023/2673 indsætter artikel 11a i forbrugerrettighedsdirektivet: en fortrydelsesfunktion mærket "withdraw from contract here", en bekræftelsesfunktion, og en kvittering på et varigt medium. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202302673
- I Danmark: lovforslag L 185 (2024-25), vedtaget 4. juni 2025, indsætter en ny § 20 a i forbrugeraftaleloven: knap mærket "Fortryd aftale", tilgængelig uafbrudt i hele fortrydelsesfristen, "Bekræft fortrydelse", og kvittering på varigt medium. https://www.ft.dk/samling/20241/lovforslag/l185/20241_l185_som_vedtaget.htm
- Ikrafttræden 19. juni 2026 ifølge https://poulschmith.dk/nyheder/nye-krav-til-fortrydelsesret-ved-onlinesalg . Jeg fandt ikke § 20 a i LBK 1184/2025-teksten. Den er formentlig ikke konsolideret endnu. Lovnummeret på ændringsloven har jeg ikke bekræftet.
- Konsekvens: Når kassen åbner, **skal** knappen være TIL. E-mail alene er ikke nok efter 19. juni 2026.

---

## 3. Hvad vores vilkår og kode lover i dag

Læst read-only i Floot-projekt 81f79ce9-2b7c-433a-9c3e-bc27361741cc.

### 3.1 Vilkår (`helpers/withinLegalTextTermsDa8.tsx`, vilkår version 8, 8. december 2026)

- **§ 7:** 14 dages fortrydelse for digitalt indhold og tjenesteydelser. Afkald for digitalt indhold kræver de tre betingelser. For tjenesten "kan der opkræves et rimeligt vederlag". Medlemskabet kaldes "en løbende digital ydelse, som også omfatter digitalt indhold".
- **§ 7:** Tilbagebetaling senest 14 dage, samme betalingsmiddel, uden gebyr. Ved køb via Link: Link eller ORIGIN via Link refunderer. Links 60-dages refusionspolitik kan gælde oveni.
- **§ 7 og § 13:** Lover online fortrydelse med **"Fortryd aftale"** og **"Bekræft fortrydelse"** på siden Medlemskab, og en kvittering på varigt medium.
- **§ 6:** Sletning af konto opsiger et webmedlemskab straks. Ingen forholdsmæssig refusion af ubrugt tid, **undtagen** hvor 14-dages fortrydelsesretten stadig gælder, og hvor ORIGIN ophæver af saglig grund.
- **§ 5:** "Før hver automatisk fornyelse sender vi en påmindelse pr. e-mail." Årsplan: mindst 14 dage før.
- **§ 1:** Køber en person under 18 år, refunderer vi "beløbet for den igangværende periode".
- **§ 11:** Ophæver ORIGIN af saglig grund, refunderes ubrugt forudbetalt tid.
- **§ 8:** App Store-køb: kun Apple refunderer.
- Vilkårene siger **ikke**, hvordan det "rimelige vederlag" beregnes.

### 3.2 Kassen (`helpers/withinCheckoutDisclosures.tsx`)

- De tre afkrydsninger (18+, afkald for digitalt indhold, anmodning om start af tjenesten) findes ordret på EN/DA/ES/DE og er særskilte, ikke forudvalgte.
- Teksten om tjenesten siger kun "kan der opkræves et rimeligt vederlag". Intet beløb og ingen metode.
- `CHECKOUT_UI_ENABLED = true` i koden, men kommentaren siger, at standarden er OFF. Serveren afviser køb, mens `settings.checkout_enabled=false`. Kassen er altså lukket på serveren, ikke i UI-flaget.
- Kommentaren nævner bekræftelsesmailen som OFF, men `WITHIN_CONFIRMATION_EMAIL_ENABLED = true` i `helpers/withinConfirmationEmail.tsx`. Kun en forældet kommentar, men vigtig: uden bekræftelsesmailen falder afkaldet for digitalt indhold bort.

### 3.3 Fortrydelse (`helpers/withinWithdrawal.tsx`, `helpers/withinWithdrawalServer.tsx`)

- `WITHIN_WITHDRAWAL_ENABLED = false`. Siden `/account-withdraw` viser kun e-mail og modelblanket.
- Serveren gemmer erklæringen (DB-tid), sender kvittering via Resend og logger `ALERT within_withdrawal_received`. **Ingen Stripe-kald.** Refusion og opsigelse sker manuelt.
- Kvitteringen nævner ikke refusion. Den siger, at fortrydelse er adskilt fra opsigelse.

### 3.4 Betaling (`helpers/originLifecycleBillingProcessor.tsx`, `helpers/originBundleBillingServer.tsx`, `helpers/withinMembershipOffer.tsx`)

- Priser: USD 24,99/md. (`amountMinor 2499`) og USD 179,99/år (`17999`), moms inkluderet, sælger ORIGIN ApS.
- Lifecycle-processoren kender kun `cancel_at_period_end`, `resume` (gør bevidst intet) og `cancel_now` (sletter abonnementet med `prorate=false`, altså **ingen** refusion). Ingen refusionslogik.
- `LIFECYCLE_BILLING_OUTBOX_ENABLED = true`, men kommentaren øverst siger "behind ...=false". Forældet kommentar eller forkert flag. Bør afklares.
- Webhooken håndterer `charge.refunded`: Kun en **fuld** refusion sætter `refunded_until` og lukker adgangen. En **delvis** refusion ignoreres (`ignored: true`). En pro rata-refusion lukker altså ikke adgangen af sig selv. Abonnementet skal også slettes.

### 3.5 Fornyelsespåmindelse (`helpers/withinRenewalReminder.tsx`)

- `WITHIN_RENEWAL_REMINDER_ENABLED = false`, tekst godkendt, 14 dage før.

### 3.6 Huller og modsigelser

1. **Knappen:** Vilkår § 7 og § 13 lover "Fortryd aftale". Koden har den OFF. Loven kræver den fra 19. juni 2026. Skal TIL før kassen åbner.
2. **Påmindelsen:** Vilkår § 5 lover påmindelse før hver fornyelse. Koden har den OFF. Skal TIL før første årsfornyelse (senest 14 dage før). § 5 er også selvmodsigende for månedsplanen: "før hver fornyelse" vs. "ordrebekræftelsen viser datoen".
3. **Afkald vs. tjeneste:** Vilkår og kasse antager, at en del er "digitalt indhold" uden fortrydelsesret. Efter PE Digital og vejledningens tvivlsregel kan hele medlemskabet blive set som en tjeneste. Så er afkaldet uden virkning, og kun pro rata kan trækkes fra.
4. **Beløbet er ikke oplyst:** § 25, stk. 1, nr. 2, kræver, at vi kan bevise, at forbrugeren kendte "det beløb, der skal betales". "Et rimeligt vederlag" uden metode kan være for vagt. Er det for vagt, må vi intet trække fra.
5. **Ingen refusion i koden:** Alt er manuelt i dag. 14-dages-fristen hviler på, at en person reagerer på en log-linje.
6. **Delvis refusion lukker ikke adgang:** Pro rata kræver to trin (slet abonnement + delvis refusion).
7. **Link (Managed Payments):** Ved "Sold through Link" er Link registreret sælger. Det er uklart, om vi kan refundere selv via API, eller om Link skal gøre det.

---

## 4. Muligheder for refusionsreglen

Tal: pris pr. dag ≈ USD 0,83 (måned, 30 dage) og ≈ USD 0,49 (år, 365 dage). "Tab" = det, vi ikke beholder, sammenlignet med at beholde hele beløbet. Stripe beholder efter vores bedste viden sit gebyr ved refusion (tjek Stripes prisside). Moms følger beløbet og skal korrigeres i momsregnskabet.

### Mulighed A — Fuld refusion inden for 14 dage, altid

- **Regel:** Fortryder man inden for 14 dage efter et køb (også efter hver fornyelse), får man alt tilbage.
- **Fordele:** Enkelt. Lavest juridisk risiko. Skaber tillid. Koden findes næsten: fuld refusion lukker adgangen via webhooken.
- **Ulemper:** Giver mere end loven ved fornyelser. Kan misbruges: 13 dages gratis brug, også hver måned. ORION-chat koster os penge pr. brug.
- **Risiko:** Lav juridisk. Mellem økonomisk ved misbrug.
- **Penge:** Op til USD 24,99 eller 179,99 pr. sag, plus Stripe-gebyr. Ved månedsplan kan samme person gentage det hver måned.

### Mulighed B — Lovens minimum, streng læsning

- **Regel:** Intet tilbage for "digitalt indhold", når afkaldet er krydset af. Pro rata kun for "tjenestedelen" (ORION-chat).
- **Fordele:** Beholder flest penge, hvis det holder.
- **Ulemper:** Vi har ingen separat pris for indhold og chat. Efter PE Digital skal vi så regne pro rata af hele prisen. Medlemskabet kan blive set som en tjeneste. Svært at forklare kunden.
- **Risiko:** **Høj.** Klager til Nævnenes Hus. Hvis afkaldet ikke holder, skylder vi pro rata eller fuld refusion alligevel. Mulig sag hos Forbrugerombudsmanden om vildledende vilkår.
- **Penge:** Mest beholdt på papiret. I praksis sandsynligvis det samme som C, plus sagsomkostninger.

### Mulighed C — Pro rata pr. dag af hele prisen (lovens sikre læsning)

- **Regel:** Fortryder man inden for 14 dage, får man prisen minus de brugte dage tilbage. Brugte dage = fra købet til vi modtog fortrydelsen.
- **Fordele:** Følger § 25 og PE Digital. Retfærdigt. Svært at misbruge.
- **Ulemper:** Kræver, at vilkår og kasse oplyser metoden (hul 4). Mere kode: delvis refusion + slet abonnement. Kunden skal forstå en beregning.
- **Risiko:** Lav, når metoden er oplyst før købet. Mellem, hvis den ikke er (så må vi intet trække fra).
- **Penge (eksempler):**
  - Måned, fortryder på dag 5: kunden får ca. USD 20,83. Vi beholder ca. 4,16.
  - Måned, dag 14: kunden får ca. 13,33. Vi beholder ca. 11,66.
  - År, dag 5: kunden får ca. 177,53. Vi beholder ca. 2,46.
  - År, dag 14: kunden får ca. 173,09. Vi beholder ca. 6,90.

### Mulighed D — Kombination (Anbefalet)

- **Regel:**
  1. **Første køb pr. konto:** fuld refusion ved fortrydelse inden for 14 dage (goodwill ud over loven).
  2. **Senere nye køb** (fx samme person køber igen): pro rata pr. dag som i C.
  3. **Årsfornyelse:** skriver eller trykker medlemmet "Fortryd" inden for 14 dage efter fornyelsesbetalingen, refunderer vi pro rata for den ubrugte tid og stopper medlemskabet (goodwill, fordi påmindelsen kan være overset).
  4. **Månedsfornyelse:** ingen refusion. Almindelig opsigelse til periodens udløb.
- **Fordele:**
  - Lav juridisk risiko ved første køb, uanset om afkaldet holder, og uanset om "rimeligt vederlag" er oplyst præcist nok.
  - Den dyreste fejl (årsfornyelse, man glemte) har en fair udvej. Det mindsker chargebacks og klager.
  - Det første og hyppigste tilfælde bruger den simpleste kodevej (fuld refusion lukker adgangen allerede).
  - Penge-forskellen til C er lille (se ovenfor: højst ca. USD 11,66 pr. månedssag og ca. 6,90 pr. årssag).
  - Misbrug begrænses: kun én fuld refusion pr. konto, og ingen ved månedsfornyelser.
- **Ulemper:** To regler skal forklares. Vilkår v9 skal beskrive goodwill-delen tydeligt, så den ikke strider mod afkrydsningerne. Kræver, at vi kan se "første køb" (fx Stripe-fakturaens `billing_reason` og kontoens historik).
- **Risiko:** Lav. Afhænger af advokatens svar på afsnit 6.
- **Penge:** Første køb: op til fuld pris pr. sag. Årsfornyelse: kun ubrugt tid (vi beholder ca. 0,49 USD pr. brugt dag). Eksempel: 100 nye årsmedlemmer, 5 fortryder ved første køb → ca. USD 900 retur. Med C ville det være ca. USD 865–890 retur (afhængigt af dagen). Forskellen er under USD 35.

**Hvorfor D:** Den usikre del af loven (afkald for indhold, oplysning om beløb) rammer især første køb. Der fjerner D risikoen næsten gratis. Ved årsfornyelse beskytter D både kunden og omsætningen. Månedsfornyelser er små beløb, og opsigelse er nok.

---

## 5. Sådan kunne det virke teknisk — SENERE

> **SENERE. Kræver ejerens udtrykkelige ja, og vilkår v9 godkendt af advokaten.** Intet af dette er bygget. Ingen Stripe-, Supabase- eller e-mailkald er foretaget i forbindelse med denne plan.

### 5.1 Indtil automatik findes (manuel proces)

1. `ALERT within_withdrawal_received` (eller en e-mail) modtages.
2. Ejeren finder kunden i Stripe-dashboardet.
3. Abonnementet opsiges straks (ingen proration).
4. Refusion: fuld eller delvis efter reglen. Beløbet beregnes med formlen nedenfor.
5. Bekræftelse til kunden. Senest 14 dage efter modtagelsen (sæt en påmindelse på dag 10).
6. Ved "Sold through Link": følg Links proces (åbent spørgsmål).

### 5.2 Beregning af pro rata

- `periodeStart`, `periodeSlut`: fra fakturalinjens periode i Stripe for den betaling, der refunderes.
- `modtaget`: tidspunktet for fortrydelsen. Online: `submitted_at` fra databasen. E-mail: modtagelsestidspunkt.
- `brugt = max(0, modtaget − periodeStart)`, `hele = periodeSlut − periodeStart`.
- `refusion = round(betaltMinor × (hele − brugt) / hele)` i mindste enhed (cent), afrundet til kundens fordel.
- Aldrig over det betalte minus det allerede refunderede. Aldrig negativ.
- Samme valuta som betalingen (USD, eller lokal valuta hvis OR-025 slås til).
- Fuld refusion (D, første køb) = `betaltMinor`.

### 5.3 Stripe-trin (beskrivelse, ikke kaldt)

- Opsig straks: `DELETE /v1/subscriptions/{id}` med `prorate=false`, `invoice_now=false` (samme mønster som `cancel_now` i `helpers/originLifecycleBillingProcessor.tsx`).
- Refundér: `POST /v1/refunds` med `payment_intent` (eller `charge`), `amount` ved delvis refusion, `reason=requested_by_customer`, `metadata[withdrawal_id]`, og en Idempotency-Key bundet til fortrydelsens id (fx `within-refund-<id>`).
- Rækkefølge: opsig først (så der ikke kommer en ny opkrævning), refundér bagefter.
- Fuld refusion lukker adgangen via den eksisterende `charge.refunded`-gren. Delvis refusion gør ikke. Der lukkes adgangen via `customer.subscription.deleted`. Det skal testes.

### 5.4 Hvor i koden (forslag)

- **Ny:** `helpers/withinRefundPolicy.tsx` — ren funktion `withdrawalRefund({...})` → `{kind: "full" | "prorata" | "none", amountMinor, reason}`. Ingen netværk.
- **Ny:** `helpers/withinRefundPolicy.spec.tsx` — testene nedenfor.
- **Udvid:** `helpers/originLifecycleBillingProcessor.tsx` med en ny intent, fx `withdrawal_refund` (opsig + refundér, idempotent), bag et nyt flag `WITHIN_REFUND_AUTOMATION_ENABLED = false`.
- **Udvid:** `helpers/withinWithdrawalServer.tsx` — efter gemt erklæring: læg en outbox-række i stedet for kun en ALERT. Behold ALERT ved fejl.
- **Uændret:** webhooken i `helpers/originBundleBillingServer.tsx` for fuld refusion. Tilføj kun tests for delvis.
- **Ny tekst:** refusionsbekræftelse (EN/DA) til godkendelse af ejeren, før den bruges.
- **Database:** en outbox-tabel eller kolonne til refusionsstatus. Kræver migration og ejerens ja.

### 5.5 Tests (rød/grøn: testen skrives først og skal fejle)

- Beregning: dag 0 → fuld; dag 10 af 30 → 2/3 tilbage; dag 14; dag 15 → ikke omfattet (bortset fra årsfornyelsesreglen); skudår; afrunding til kundens fordel; aldrig over betalt; aldrig negativ; allerede delvist refunderet.
- Regelvalg: første køb → fuld; gentaget køb → pro rata; årsfornyelse inden for 14 dage → pro rata; månedsfornyelse → ingen.
- Første køb vs. fornyelse: `billing_reason` `subscription_create` vs. `subscription_cycle`.
- Processor med falsk Stripe: opsig så refundér; idempotens ved gentagelse; 404; test/live-mismatch; fejl → `pending` → `needs_review` efter 8 forsøg.
- Flag OFF → ingen Stripe-kald (samme mønster som fortrydelsesserveren).
- Webhook: delvis refusion giver ikke adgang tilbage og lukker ikke adgang alene; abonnement slettet → adgang lukket.
- Frist: en sag ældre end 10 dage uden refusion giver en ALERT.
- Koden ligger i Floot, så testene køres med Floots egne testværktøjer.

---

## 6. Åbne spørgsmål

### Til ejeren

1. Vælger du D, eller en anden mulighed?
2. Må vi bruge "første køb pr. konto" som grænse for fuld refusion? Skal der også være en grænse pr. betalingskort?
3. Hvem refunderer manuelt, indtil automatik findes, og hvor hurtigt? (Loven: senest 14 dage.)
4. Ja til at slå "Fortryd aftale"-knappen og fornyelsespåmindelsen TIL, før kassen åbner?
5. Hvordan håndterer vi køb "Sold through Link"? Er Link aktivt for os nu?
6. Skal sletning af konto inden for 14 dage behandles som fortrydelse (refusion efter reglen)?
7. Ved under-18-køb lover vilkår § 1 refusion "for den igangværende periode". Fuldt beløb?
8. Skal vi rette de forældede kommentarer (`LIFECYCLE_BILLING_OUTBOX_ENABLED`, `CHECKOUT_UI_ENABLED`, bekræftelsesmail) i en senere opgave?

### Til advokaten (vilkår v9)

1. Er WITHIN-medlemskabet (lektioner og lyd i en konto med gemte fremskridt + ORION AI-chat) "digitalt indhold", "digital tjeneste" eller en blandet aftale? Holder afkaldet i afkrydsning 2 (§ 18, stk. 2, nr. 13, litra b; PE Digital)?
2. Er "a reasonable charge may apply" i afkrydsning 3 nok til § 25, stk. 1, nr. 2 og § 8, stk. 1, nr. 15? Skal vi skrive metoden (pr. dag) i kassen og i vilkårene?
3. Er pro rata pr. dag af hele prisen en korrekt beregning for os?
4. Giver en automatisk fornyelse en ny fortrydelsesret (analogi til C-565/22)? Gælder det både måned og år?
5. Er årsplanen undtaget fra § 28, stk. 1, og § 29 via § 28, stk. 2 (2.000 kr.-grænsen) med USD-pris og automatisk fornyelse?
6. Er goodwill-refusion (D) i strid med eller vildledende i forhold til afkaldsteksten? Skal afkrydsningerne ændres, hvis vi altid refunderer fuldt ved første køb?
7. Hvad betyder § 22 a, stk. 2, for brugerens "himmel, sejre og refleksioner" efter fortrydelse?
8. Moms ved refusion (dansk moms og OSS for andre EU-lande): kreditnota og korrektion. Evt. til revisor.
9. Køb "Sold through Link": hvem refunderer, og hvordan beskrives det korrekt?
10. Forbrugere i andre EU-lande og Storbritannien: er reglerne de samme for os?
11. Vilkår § 5 om påmindelse for månedsplanen: skal teksten rettes?
12. Bekræft lovnummer og ikrafttræden for § 20 a (L 185, vedtaget 4. juni 2025; vi har kun en sekundær kilde for 19. juni 2026).

---

## Kilder

- Forbrugeraftaleloven, LBK nr. 1184 af 28/09/2025: https://www.retsinformation.dk/api/pdf/232299
- Forbrugeraftaleloven (ELI-side): https://www.retsinformation.dk/eli/lta/2013/1457
- L 185 (2024-25), som vedtaget: https://www.ft.dk/samling/20241/lovforslag/l185/20241_l185_som_vedtaget.htm
- L 185, lovforslag på Retsinformation: https://www.retsinformation.dk/eli/ft/202412L00185
- Poul Schmith om ikrafttræden 19. juni 2026: https://poulschmith.dk/nyheder/nye-krav-til-fortrydelsesret-ved-onlinesalg
- Direktiv (EU) 2023/2673, artikel 11a: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202302673
- Kommissionens vejledning 2021/C 525/01 (afsnit 1.2, 1.5, 5.6.1, 5.6.2): https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C:2021:525:FULL
- EU-Domstolen C-565/22 (Sofatutor): https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62022CJ0565
- Forbrugerombudsmanden om fortrydelse: https://forbrugerombudsmanden.dk/alle-emner/forbrugeraftaler/fortrydelse
- Forbrug.dk om forbrugeraftaleloven: https://forbrug.dk/regler/opslagsvaerk-forbrugerleksikon/forbrugeraftaleloven
- Digital Fairness Act-forslag (ikke gældende, kun resumé læst): https://www.eu.dk/samling/20261/kommissionsforslag/kom(2026)1110/forslag/2257278/3229244.pdf , https://www.paulweiss.com/insights/client-memos/european-commission-proposes-the-digital-fairness-act
