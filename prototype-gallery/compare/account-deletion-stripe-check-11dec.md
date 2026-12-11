# Kontosletning og Stripe-abonnement – tjek 11. dec 2026

**Hvad er tjekket:** Kun kode. Floot-projektet ORIGIN WITHIN (version 1797029128246) og to SQL-udkast i denne mappe.
**Hvad er ikke gjort:** Ingen kald til Stripe, Supabase, e-mail eller database. Intet er ændret.
**Vigtigt forbehold:** Serverkoden for selve sletningen ligger i Supabase, ikke i Floot. Det gælder funktionen `origin-account-lifecycle`, oprydningsjobbet efter 14 dage og triggeren `on_lifecycle_change`. Den kode er ikke læst. Alt om den er markeret **[Ikke bekræftet]**.

---

## 1) Kort svar

- Sletning deaktiverer kontoen straks, logger ud og giver 14 dages frist. Det sker i Supabase-funktionen `origin-account-lifecycle`, ikke i et Floot-endpoint.
- Appen og vilkårene lover, at et Stripe-abonnement opsiges med det samme. Koden, der skal gøre det, bliver ikke kørt af noget i Floot. Der er intet planlagt job.
- Der gives ingen refusion. Kunden får ingen mail om opsigelsen. Fejler Stripe, blokeres sletningen ikke, og ingen får en alarm.
- Efter oprydningen ignorerer webhooken stille alle Stripe-hændelser for brugeren. Den genskaber ingen data. Men den opdager heller ikke, at en slettet bruger er blevet trukket.
- En slettet bruger kan derfor blive trukket ved næste fornyelse. Det er den største risiko. Kassen er lukket nu, så den gælder kun eksisterende abonnementer, men den bliver reel, når kassen åbner.

---

## 2) Sådan virker det i dag

### 2.1 Selve sletningen

1. Brugeren åbner `/account-delete` (`pages/account-delete.tsx`). Hun skriver DELETE og trykker. Knappen er låst, indtil abonnements-trinnet er klar (l. 54, 93).
2. Selvbetjent sletning er slået til (`helpers/originAccountLifecycleConfiguration.tsx:3`).
3. Siden kalder `withinAccountDeletionGrace.request` (`pages/account-delete.tsx:65`, `helpers/withinAccountDeletionGrace.tsx:21`).
4. Den kalder Supabase: `/functions/v1/origin-account-lifecycle` med `action:'request'` (`helpers/originAccountLifecycle.tsx:22`). Svaret skal være 202 og `pending_deletion` (l. 39).
5. Fristen er 14 × 24 timer (`helpers/originAccountLifecycle.tsx:6`). Brugeren logges ud (`pages/account-delete.tsx:67`).
6. Logger hun ind igen inden fristen, gendannes kontoen. Efter fristen rydder et databasejob op. Jobbet nævnes kun i kommentarer (`helpers/originAccountLifecycleConfiguration.tsx:2`, `helpers/withinNinetyPatterns.spec.tsx:68`). **[Ikke bekræftet]** hvad det sletter.
7. Data på enheden ryddes først efter fristen (`helpers/withinAccountData.tsx:186-190`, kaldt fra `components/WithinAccountLifecycleGate.tsx:53`).

**Hvad slettes, og hvad beholdes**

| Data | Hvad koden gør | Kilde |
|---|---|---|
| Login (auth-bruger) | Deaktiveres straks. Slettes af serveren efter 14 dage. | `helpers/originAccountLifecycle.tsx`; server **[Ikke bekræftet]** |
| Profil, noter, fremgang på serveren | Slettes af oprydningsjobbet efter fristen. | **[Ikke bekræftet]** |
| Data på enheden | Ryddes efter fristen. | `helpers/withinAccountData.tsx:99-135, 186-190` |
| Wins-opslag, kommentarer, fotos | Slettes kun i `withinAccountData.delete` (l. 172). Den rigtige sletningsside kalder ikke den funktion. | `pages/account-delete.tsx:65`; `endpoints/wins/account-delete_POST.ts:4-7` |
| Koblingen bruger ↔ Stripe-kunde (`origin_bundle_private.accounts`) | Forsvinder ved oprydning ("it cascades"), ifølge en kommentar. | `helpers/originBundleBillingServer.tsx:252-253` |
| Abonnementsrækker og hændelser (`origin_bundle_private.subscriptions` m.fl.) | Ukendt. | **[Ikke bekræftet]** |
| Checkout-samtykker (`origin_billing_private.within_checkout_consents`) | Ukendt, om de slettes med kontoen. | `helpers/withinCheckoutAcks.tsx:20`; **[Ikke bekræftet]** |
| Fortrydelser (`origin_billing_private.within_withdrawals`) | Beholdes. Ingen fremmednøgle, med vilje. | `withdrawal-migration-draft-11dec.sql:8` |
| Påmindelser (`origin_billing_private.within_renewal_reminders`) | Beholdes. Kun abonnements-id og dato, intet bruger-id. | `renewal-reminder-migration-draft-11dec.sql:5-10` |
| Stripe-kunde, abonnement, fakturaer | Ingen kode sletter dem. De ligger hos Stripe. | – |

### 2.2 Stripe ved sletning

**Hvem opsiger?**
- Kun `helpers/originLifecycleBillingProcessor.tsx` kan opsige ved sletning.
- Den læser en kø i databasen: `origin_billing_private.lifecycle_billing_outbox` (l. 1). Køen fyldes af triggeren `on_lifecycle_change` på tdkh (l. 38).
- **[Ikke bekræftet]** at trigger og kø findes i drift. Også ukendt, hvilken handling triggeren lægger ved en anmodning.

**Hvad gør den?**
- `cancel_at_period_end`: opsig ved periodens udløb (l. 32-34).
- `resume`: gør bevidst ingenting. Gendannelse starter aldrig abonnementet igen (l. 35-39).
- `cancel_now`: `DELETE /subscriptions/{id}` med `invoice_now=false` og `prorate=false` (l. 41). Altså straks og uden refusion.

**Kører den?**
- Flaget `LIFECYCLE_BILLING_OUTBOX_ENABLED` er `true` (l. 6).
- Kommentaren lige over siger: "PROPOSED, behind …=false. No scheduled job is registered" (l. 2).
- Ingen kalder `runLifecycleBillingBatch` uden for tests. `static/__dev/scheduled-jobs.json` er `{}`.
- Databasekaldene `lease` og `complete` findes kun som typer (l. 48). Der er ingen kode for dem i Floot.
- Konklusion: I Floot kører intet køen. Om noget i Supabase gør det, er **[Ikke bekræftet]**. Også `payment-plan-draft-11dec.md` (punkt 11) satte det som ikke bekræftet.

**Hvis Stripe fejler**
- Læse- eller skrivefejl giver status `pending` og et nyt forsøg (l. 26, 43).
- Efter 8 forsøg bliver status `needs_review` (l. 55).
- Der skrives ingen ALERT-linje. Der sendes ingen mail. `needs_review` står kun i køtabellen.
- Sletningen blokeres ikke. Den kører videre for sig.

**Hvad får kunden at vide?**
- Før sletning: siden siger, at web-abonnementet "opsiges med det samme", uden forholdsmæssig refusion, undtagen ved fortrydelsesret (`helpers/withinDeletionHelpCopy.tsx:20, 34`; `helpers/withinDeletionSubscription.tsx:45-50`; `helpers/withinAccountDeletionCopy.tsx:155-160`). Teksten vælges, fordi flaget er `true`.
- Samme løfte står i vilkårene v9 (bygger på v8, disse afsnit er uændrede): § 6, § 8 og § 11 (`helpers/withinLegalTextTermsDa8.tsx:88, 110, 142`). Og i privatlivsteksten (`helpers/withinLegalTextPrivacyDeletionDa1.tsx:4`).
- Efter sletning: Floot-koden sender ingen mail om opsigelsen. Mailen "medlemskab afsluttet" findes, men er slået fra (`helpers/originLifecycleEmail.tsx:9`). Dens tekst siger "Din konto, dine noter og RESET er der stadig" (l. 37). Det er forkert efter en sletning.
- Om Stripe selv sender mails (kvittering, mislykket betaling), afhænger af indstillinger i Stripe. **[Ikke bekræftet]**.
- Refusion: ingen. Fortrydelse er manuel og slået fra (`helpers/withinWithdrawalServer.tsx:4-5, 46-47`).

### 2.3 Stripe-webhooks efter sletning

Endpoint: `endpoints/origin-bundle-events_POST.ts` → `handleBundleWebhook` (`helpers/originBundleBillingServer.tsx:213`).

- **I de 14 dage:** kontoen findes stadig. Hændelser behandles normalt, også en fornyelse (`reconcileBundle`, l. 271-295). "Betalt til"-datoen rykkes frem.
- **Efter oprydning:** webhooken læser ejeren fra abonnementets metadata og slår op i `accounts` (l. 252-257). Findes rækken ikke, svarer den 200 med `owner_not_found`. Intet skrives.
- Det gælder `invoice.paid` (fornyelse), `invoice.payment_failed`, `customer.subscription.deleted` og fuld refusion (`charge.refunded`).
- **Godt:** ingen data genskabes. Stripe holder op med at prøve igen. Der kommer ingen fejl.
- **Dårligt:** loggen er `console.info`, ikke ALERT (l. 257). En betaling fra en slettet bruger forsvinder stille.
- Kunden kan ikke selv opsige bagefter. Kundeportalen og afstemning kræver en konto (l. 158-161, 432-435).

### 2.4 Påmindelse om årlig fornyelse

- Slået fra (`helpers/withinRenewalReminder.tsx:15`). Ikke registreret som job (`helpers/renewalReminderJob.tsx:1-2`).
- `within_renewal_reminder_due` læser `origin_bundle_private.subscriptions`: status active/trialing og "betalt til" i vinduet (`renewal-reminder-migration-draft-11dec.sql:15-22`). Den ser ikke på, om kontoen er ved at blive slettet.
- Derefter læses abonnementet i Stripe. Er det opsagt eller sat til at stoppe, sendes intet (`helpers/withinRenewalReminder.tsx:41-46`).
- E-mailen hentes fra auth (`helpers/renewalReminderJob.tsx:53-56`).

Følger:
- Opsigelsen virkede: ingen mail. Korrekt.
- Opsigelsen virkede ikke, brugeren er i 14-dages fristen: auth-brugeren findes, så mailen sendes. Den siger "Du skal ikke gøre noget for at beholde dit medlemskab" (l. 63). Forkert besked til en, der har bedt om sletning.
- Opsigelsen virkede ikke, efter oprydning: ingen e-mail → `no_email` → ALERT-linje (l. 92-93, 102), dagligt i ca. 3 dage. Kun hvis rækken i `subscriptions` stadig findes. **[Ikke bekræftet]**.

### 2.5 Opbevaring: hvad loven siger, og hvad koden gør

**Bogføring**
- Regnskabsmateriale skal gemmes i 5 år fra udgangen af det regnskabsår, det vedrører (bogføringsloven § 12, stk. 1, LOV nr. 700 af 24/05/2022).
- Erhvervsstyrelsens eksempel: materiale for 2023 gemmes til udgangen af 2028.
- Det er typisk fakturaer, kvitteringer, betalinger og refusioner. De ligger hos Stripe. Koden sletter dem ikke. Det er godt.
- Appens privatlivstekst siger det samme (`helpers/withinLegalTextPrivacyDeletionDa1.tsx:4`).

**Bevis for samtykker ved checkout og for fortrydelser**
- Samtykkerne viser, at kunden mistede fortrydelsesretten (vilkårene citerer forbrugeraftaleloven § 18, stk. 2, nr. 13). Fortrydelserne viser, at kunden fortrød.
- Koden beholder fortrydelser. For samtykker er det ukendt (se tabellen i 2.1).
- Datatilsynet: man må gemme oplysninger til et retskrav i en begrænset periode. Men generelle forældelsesfrister kan ikke alene begrunde, at man ikke sletter. Teksten handler om GDPR-samtykke. At den også gælder her, er min læsning. Advokaten skal bekræfte.

**GDPR**
- Resten skal slettes, når formålet er væk (databeskyttelsesforordningen art. 5, stk. 1, litra e, og art. 17).
- Undtagelser: en retlig forpligtelse (art. 17, stk. 3, litra b) og retskrav (art. 17, stk. 3, litra e).
- Datatilsynet anbefaler at følge op på, at sletning faktisk sker, fx med logs eller udtræk.

**Kilder**
- Bogføringsloven § 12: https://www.retsinformation.dk/eli/lta/2022/700#P12
- Erhvervsstyrelsen, vejledning om bogføringsloven, kap. 6: https://erhvervsstyrelsen.dk/vejledning-bogfoeringsloven
- Datatilsynet, påvisningskrav og dataminimering: https://www.datatilsynet.dk/regler-og-vejledning/grundlaeggende-begreber/paavisningskrav-og-dataminimering
- Datatilsynet, sletning: https://www.datatilsynet.dk/regler-og-vejledning/behandlingssikkerhed/sletning

### 2.6 iOS og App Store

- Der findes ingen køb i appen. Ingen StoreKit, ingen RevenueCat.
- iOS viser hverken priser eller kasse (B-07, `components/WithinMembershipInvitation.tsx:22-24`). Abonnement henvises til Apples side (`components/WithinBillingManagement.tsx:30-33`).
- **Fejl:** på iOS kalder sletningssiden et medlemskab for "App Store" (`components/WithinDeletionSubscriptionStep.tsx:14`). Testen låser det fast (`helpers/withinDeletionSubscription.spec.tsx:32`).
- Men alle medlemskaber er Stripe. Et iOS-medlem ser "dit App Store-abonnement løber videre" og skal sætte kryds. Stripe-teksten vises ikke i det trin (`helpers/withinDeletionSubscription.tsx:62-65`). Den generelle linje længere oppe nævner dog Stripe (`pages/account-delete.tsx:92`).

### 2.7 Tests (specs), der dækker emnet

| Spec | Dækker |
|---|---|
| `helpers/originLifecycleBillingProcessor.spec.tsx` | Køens logik med falsk Stripe: opsig ved udløb, gendannelse gør intet, opsig straks uden refusion, test/live-nøgler, 8 forsøg. |
| `helpers/withinCheckoutGateBatch.spec.tsx:84-98` | Opsig straks ved oprydning. Ingen abonnement = intet gøres. Stripe-fejl er aldrig "done". |
| `helpers/originBundleWebhookDahlia.spec.tsx:50-62` | `invoice.paid` og `charge.refunded` for en slettet ejer giver 200, og intet skrives. |
| `helpers/originBundleBillingServer.spec.tsx` | Webhook og checkout generelt. |
| `helpers/withinDeletionSubscription.spec.tsx` | Abonnements-trinnet: web, butik, ukendt, kryds. |
| `helpers/withinDeletionCopyA07Final.spec.tsx`, `helpers/checkoutHelpCriteria3o.spec.tsx`, `helpers/withinTermsA07Gate.spec.tsx`, `helpers/withinLegalDocumentsStatic.spec.tsx`, `helpers/withinAccountDeletionCopy.spec.tsx` | At teksten "opsiges straks" vises, når flaget er `true`. |
| `helpers/withinAccountDeletionGrace.spec.tsx`, `helpers/withinAccountRemovalJourney.spec.tsx` | 14-dages flowet, gendannelse og fejlbeskeder. |
| `helpers/winsAccountDeletion.spec.tsx` | Wins slettes via `withinAccountData.delete`. |
| `helpers/withinPrivacyDeletionRetention.spec.tsx` | Privatlivsafsnittet om sletning. |
| `helpers/withinRenewalReminder.spec.tsx`, `helpers/renewalReminderJob.spec.tsx` | Påmindelsen: kun årlig, aktiv og ikke-opsigende. Manglende e-mail tælles som fejl. |
| `helpers/withinWithdrawalServer.spec.tsx`, `helpers/withinWithdrawal.spec.tsx` | Fortrydelse gemmes, mail, ALERT. |
| `helpers/originLifecycleEmail.spec.tsx` | Mails ved opsigelse og afsluttet medlemskab. |

**Ikke dækket**
- At noget faktisk kører køen (job eller endpoint).
- Kæden trigger → kø → Stripe. Serverdelen ligger uden for Floot.
- At en slettet bruger ikke bliver trukket. Og en alarm ved `owner_not_found` (den findes ikke).
- At påmindelsen springer brugere under sletning over.
- At den rigtige sletningsside sletter Wins-data.
- iOS-trinnet med et Stripe-medlem (testen låser den forkerte adfærd fast).
- Hvad oprydningen gør med abonnements-, samtykke- og fortrydelsesrækker.

---

## 3) Huller og risici (mest alvorlig først)

1. **Kritisk – penge fra en slettet bruger.**
   Intet i Floot opsiger abonnementet ved sletning. Webhooken accepterer stille en betalt fornyelse efter oprydning. Brugeren kan ikke logge ind og opsige. Hun bliver trukket hver måned eller hvert år uden adgang, til hun opdager det i sin bank.

2. **Høj – løftet holdes ikke.**
   Vilkårene (§ 6, § 8, § 11), privatlivsteksten og sletningssiden lover "opsiges med det samme". Det sker kun, hvis en ukendt serverdel kører køen. Teksten styres af et flag (`true`), ikke af, om opsigelsen faktisk virker.

3. **Høj – ingen alarm.**
   Mislykket opsigelse ender som `needs_review` i en tabel. Betaling fra slettet ejer logges som `info`. Ingen får besked.

4. **Mellem – opbevaring er uklar.**
   Koblingen bruger ↔ Stripe-kunde slettes ved oprydning. Hvis abonnementsrækker og samtykker også slettes, mister ORIGIN både sin egen kobling og beviset for, at fortrydelsesretten bortfaldt. Hvis de ikke slettes, mangler der en plan for, hvornår de så slettes.

5. **Mellem – forkerte mails, hvis de slås til.**
   Påmindelsen kan gå til en bruger under sletning med teksten "du skal ikke gøre noget". Mailen "medlemskab afsluttet" siger, at kontoen og noterne stadig findes.

6. **Mellem – sletning kort efter køb.**
   Ingen refusion ved sletning. Fortrydelse er manuel og slået fra. Efter sletning er brugeren logget ud og kan ikke bruge en online fortrydelse. Spørgsmålet er også åbent i `refund-plan-draft-11dec.md` (spørgsmål 6).

7. **Lav – iOS-trinnet siger "App Store" om et Stripe-medlemskab.**
   Brugeren får en forkert advarsel og skal krydse af for noget, der ikke passer.

8. **Lav – Wins-data slettes ikke fra den rigtige sletningsside.**
   Uden for betaling, men set. Wins kan i dag kun have data i preview (`helpers/winsAccountDeletion.spec.tsx:18-25`). Serverens oprydning kan dække det. **[Ikke bekræftet]**.

9. **Lav – modstridende kommentarer.**
   `helpers/originLifecycleBillingProcessor.tsx:2` siger flaget er `false`; l. 6 siger `true`. `helpers/withinDeletionSubscription.tsx:5-6` og `helpers/withinPrivacyDeletionRetention.tsx:23` (slået fra) beskriver stadig "ved periodens udløb".

---

## 4) Forslag til rettelser

**Det er forslag. Intet er lavet. Hvert forslag kræver ejerens ja.**
A og C kan kombineres. D handler om opbevaring og kan komme bagefter.

### Forslag A – Opsig i Stripe i samme trin som sletningen (Anbefalet)

- **Hvad:** Et nyt server-endpoint i Floot. Det tjekker kontoen og finder brugerens Stripe-abonnementer (samme opslag som `handleBundleReconcile`, `helpers/originBundleBillingServer.tsx:432-443`). Det opsiger dem straks (`DELETE`, `prorate=false`, fast idempotens-nøgle). Først når Stripe svarer "canceled", kalder siden `origin-account-lifecycle`. Fejler Stripe, planlægges sletningen ikke. Brugeren får en fejlbesked med hvad, hvorfor og hvad hun kan gøre. Der skrives en ALERT-linje.
- **Fordele:** Løftet "opsiges med det samme" holdes i samme øjeblik. Ingen afhængighed af den ubekræftede trigger. Kan testes i Floot med falsk Stripe. Brugeren ser resultatet.
- **Ulemper:** Sletning kan ikke ske, mens Stripe er nede. Lykkes opsigelsen, men ikke sletningen, er medlemskabet væk, og kontoen er aktiv. Det skal fejlbeskeden forklare. Kræver publish.

### Forslag B – Kør den eksisterende kø som planlagt job, med alarm

- **Hvad:** Byg `lease` og `complete` som databasekald. Registrér `runLifecycleBillingBatch` som planlagt job, fx hvert 10. minut. Skriv ALERT ved `needs_review`. Bekræft først, at triggeren lægger `cancel_now` ved en anmodning.
- **Fordele:** Logikken er færdig og testet. Sletning blokeres aldrig. Automatiske genforsøg.
- **Ulemper:** Afhænger af trigger og kø på tdkh, som ikke er bekræftet. Planlagte jobs kører kun i den publicerede app. Minutters forsinkelse. Kræver migration (databasekald).

### Forslag C – Sikkerhedsnet i webhooken

- **Hvad:** Når webhooken får `invoice.paid`, og ejeren ikke findes (`owner_not_found`, `helpers/originBundleBillingServer.tsx:255-257`): skriv ALERT, opsig abonnementet og refundér hele fakturaen.
- **Fordele:** Fanger alle fejl, også gamle sager. Kunden får pengene tilbage uden at skulle bede om det.
- **Ulemper:** Pengene er trukket først. Det er reparation, ikke forebyggelse. En Stripe-skrivning fra webhooken er en ny risiko og må kun ske for en bekræftet slettet ejer. En refusion giver en kreditnota i bogføringen.

### Forslag D – Oprydningen venter på Stripe og beholder beviser

- **Hvad:** Oprydningen må ikke slette kontoen, mens Stripe viser et aktivt abonnement. Så sættes `erasure_incomplete`, og der skrives ALERT. Abonnementsrækker, samtykker og bekræftelser slettes ikke med kontoen. De beholdes i en fastsat periode og slettes så af et eget job.
- **Fordele:** ORIGIN mister aldrig koblingen, der skal bruges til at opsige eller refundere. Beviset for samtykker bevares.
- **Ulemper:** Serverkode i Supabase, uden for Floot. Kan forsinke sletningen ud over 14 dage. Kræver migration og advokatens vurdering af perioderne.

**Hvorfor A:** Det er den eneste løsning, der forebygger trækket uden at afhænge af ubekræftet serverkode. C er et godt net bagefter.

---

## 5) Åbne spørgsmål

### Til ejeren
1. Findes triggeren `on_lifecycle_change` og tabellen `lifecycle_billing_outbox` på tdkh i dag? Lægger triggeren `cancel_now` eller `cancel_at_period_end` ved en anmodning?
2. Kører noget i Supabase køen i dag (cron eller edge function)? Eller har den aldrig kørt?
3. Hvad sletter oprydningsjobbet efter 14 dage? Slettes `subscriptions`, hændelser, `within_checkout_consents` og bekræftelses-rækkerne sammen med auth-brugeren?
4. Findes der i dag Stripe-abonnementer, også QA, for konti, der er slettet eller i 14-dages fristen? Skal det tjekkes i Stripe, før kassen åbner?
5. Hvem læser ALERT-linjerne i loggen? Er der overvågning, der giver besked?
6. Er Stripes egne kundemails slået til (kvittering, mislykket betaling, opsigelse)?
7. Skal en sletning inden for 14 dage efter køb behandles som en fortrydelse med refusion?
8. Hvilket forslag vil du have: A, B, C, D eller en kombination?

### Til advokaten
1. Hvad er ORIGINs regnskabsmateriale her: kun Stripes fakturaer og betalinger, eller også egne rækker (abonnementer, hændelser)? Er det nok, at det ligger hos Stripe?
2. Hvor længe må checkout-samtykkerne og fortrydelseserklæringerne gemmes efter en sletning?
3. Hvad skylder ORIGIN en kunde, der er trukket efter en sletning, når vilkårene lover øjeblikkelig opsigelse? Fuld refusion? Andet?
4. Holder det over for en forbruger at opsige straks uden forholdsmæssig refusion, når medlemskabet ikke kommer tilbage ved gendannelse?
5. Stripe-kunden (navn, e-mail, evt. adresse) bliver hos Stripe. Må den blive der hele bogføringsperioden? Skal ORIGIN bede Stripe om at slette eller anonymisere bagefter?
6. Er 14 dages frist før den permanente sletning i orden i forhold til GDPR's krav om at slette uden unødig forsinkelse?

---

## 6) Verificeret af Claude i databasen (11. dec, kun læsning)

Claude har kørt SELECT-forespørgsler på Supabase-projektet tdkh. Intet er ændret. Det besvarer ejerens spørgsmål 1–4 og fjerner flere **[Ikke bekræftet]**.

| Spørgsmål | Svar fra databasen |
|---|---|
| Findes køen `origin_billing_private.lifecycle_billing_outbox`? | **Ja.** Den har 0 rækker. |
| Findes triggeren? | **Ja.** `origin_lifecycle_billing_outbox` på `public.origin_account_lifecycle`. Den kalder `origin_billing_private.on_lifecycle_change()`. |
| Hvad lægger triggeren i køen? | **`cancel_now`** (opsig straks). Det sker ved ny `pending_deletion` og når status skifter til `deleting`. Gendannelse lægger intet i køen. |
| Kører noget køen? | **Nej.** pg_cron har 8 job. Intet af dem læser køen. Køen fyldes, men ingen kalder Stripe. Det bekræfter rapportens hovedfund. |
| Hvad gør oprydningen efter 14 dage? | Job `origin-account-lifecycle-purge` kører hvert 15. minut: `finalize_due_origin_account_deletions()`. Den sletter auth-brugeren, sessioner og nogle CONNECT-data. **Den tjekker hverken køen eller Stripe.** Kontoen slettes, også hvis opsigelsen aldrig er sket. |
| Forsvinder opsigelsesordren med kontoen? | **Nej.** Køen har ingen fremmednøgle til auth-brugeren. Rækken bliver liggende, men intet behandler den. |
| Er nogen ramt i dag? | **Nej.** 0 abonnementer i `origin_bundle_private.subscriptions`, 0 konti i sletning, 0 rækker i køen. Kassen er lukket. |

**Konklusion:** Fejlen er reel, men ingen er ramt i dag. Den bliver reel den dag, kassen åbner. Den skal derfor lukkes, før kassen åbner, på linje med fortrydelsesknappen.

**Stadig ikke bekræftet:** Selve edge-funktionen `origin-account-lifecycle` er ikke læst. Hvem der læser ALERT-linjer (spørgsmål 5). Stripes egne kundemails (spørgsmål 6).

## 7) Status efter ejerens valg A (11. dec, kun preview)

| Del | Status |
|---|---|
| Ny server-del `/_api/within-deletion-billing` | Bygget. Den kræver login og præcis `{"confirmation":"DELETE"}`, før den kalder noget. Den henter brugerens kunde, lister **alle** abonnementer og tjekker, at hvert åbent abonnement er live, har et `sub_`-id og tilhører netop denne bruger (`metadata.origin_user_id`). Først derefter opsiges de med det samme (`invoice_now=false`, `prorate=false`, fast nøgle `within-deletion-cancel-<sub>`, så et nyt forsøg ikke opsiger to gange). |
| Hvis Stripe fejler eller ikke bekræfter | Svaret er 503, og serveren skriver en ALERT-linje uden id'er. Appen sender **ikke** sletteanmodningen. Brugeren ser: "Your account was not scheduled for deletion. … Nothing was deleted. Try again in a few minutes. If it keeps failing, email mail@originwithin.me and we will cancel it for you." |
| Hvis opsigelsen lykkes, men sletningen bagefter fejler | Fejlteksten fortæller også, at medlemskabet er opsagt, og at kontoen stadig er aktiv. |
| Test | 2 nye testfiler, røde først og grønne nu. 4 gamle testfiler har fået et svar på det nye kald i deres falske netværk. Fuld kørsel: 786 af 786 grønne (`gates/full-suite-11dec-deletion-billing.md`). |
| Billede | `screens/payment-11dec/8-deletion-billing-failed-en.png` |
| Ikke gjort | Intet er udgivet. Stripe er kun kaldt af falske test. Køen `lifecycle_billing_outbox` og triggeren er urørt: når B eller C bygges senere, tæller et abonnement, der allerede er opsagt, som færdigt. |
| Stadig åbent | C (webhooken opsiger og alarmerer, hvis en slettet bruger trækkes). Oprydningen efter 14 dage tjekker stadig ikke Stripe. Trinet "App Store eller Google Play" vises stadig for web-medlemmer (fund 2.6). |

## 8) Status efter ejerens valg C (11. dec, kun preview)

| Del | Status |
|---|---|
| Hvor | Stripe-webhooken (`origin-bundle-events`), kun i det tilfælde, hvor ejeren af abonnementet ikke findes i vores betalingsregister (`owner_not_found`). Alle andre hændelser kører som før. |
| 1. Er kontoen virkelig slettet? | Serveren spørger Supabase Auth. Kun svaret "user_not_found" tæller som bevis. Ethvert andet svar (fejl, timeout, en anden 404) giver 503, så Stripe sender hændelsen igen senere. Intet opsiges. |
| 2. Kontoen findes stadig | Intet opsiges. Der skrives en ALERT om, at betalingsregistret mangler for en konto, der findes. |
| 3. Kontoen er slettet, abonnementet er stadig åbent | Abonnementet opsiges med det samme (`invoice_now=false`, `prorate=false`). Den faste nøgle er den samme som i A, så A og C aldrig opsiger to gange. Der skrives en ALERT. |
| 4. Der er trukket penge (`invoice.paid`) | Endnu en ALERT siger, at en slettet konto er blevet trukket, og at refusionen skal besluttes i hånden i Stripe. **Der refunderes ikke automatisk.** |
| Kun WITHIN-medlemskaber | Serveren opsiger kun et abonnement, der er live, har et `sub_`-id, tilhører netop den slettede bruger og har WITHIN's katalogversion. Alt andet opsiges ikke, men får en ALERT. |
| Allerede opsagt | Ingen handling. Der kommer kun en ALERT, hvis der blev trukket penge. |
| Registret | Webhooken skriver stadig intet i betalingsregistret for en slettet bruger. |
| ALERT-linjerne | De nævner kun Stripes hændelses-id og -type. Der står ingen bruger-, kunde- eller abonnements-id i dem. |
| Test | Den nye testfil var rød først og er grøn nu. Den gamle webhook-test har fået et svar fra Supabase Auth i sit falske netværk. 19 relaterede testfiler er grønne. Fuld kørsel: 787 af 787 grønne (`gates/full-suite-11dec-safety-net.md`). Typecheck er ren. |
| Ikke gjort | Intet er udgivet. Stripe og Supabase er kun kaldt af falske test. Databasen er ikke ændret. |
| Stadig åbent | **ALERT-linjerne havner kun i serverloggen. Ingen får besked automatisk** (spørgsmål 5). Oprydningen efter 14 dage tjekker stadig ikke Stripe. |
