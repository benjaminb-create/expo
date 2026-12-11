# Betaling: plan til godkendelse (kladde, 11. dec. 2026)

**Til ejeren.** Ejeren har sagt "Lav payment nu". Dette er kun en plan. Intet er bygget, ændret eller kørt. Jeg har kun læst koden i Floot og vores egne noter.

Markeringer:
- **[Set i koden]** betyder, at jeg har læst det i Floot.
- **[Ikke bekræftet]** betyder, at jeg ikke har kunnet tjekke det (fx databasen, Stripe-kontoen eller den udgivne app).

## Det vigtigste først

1. **Der findes allerede en næsten færdig webbetaling.** Den bruger Stripe Checkout med Managed Payments. Den har webhook, kundeportal, refusionshåndtering, samtykke-log og ordrebekræftelse på mail. Den blev bygget 8.–29. nov. og 5. dec.
2. **Den kører kun med rigtige penge.** Koden afviser Stripe-testnøgler i hele købsflowet (`sk_live_`/`rk_live_` kræves). Der er ingen testtilstand for det rigtige flow.
3. **Preview og den rigtige app deler database og Stripe-konto.** Preview bruger samme Supabase-projekt (tdkh), samme live-nøgle og samme webhook. Et tryk på Subscribe i preview kan derfor tage rigtige penge.
4. **Betalingen er formentlig allerede åben på nettet.** Byggeflaget `CHECKOUT_UI_ENABLED` er `true`. Den 10. dec. viste /membership priser og Subscribe for testkontoen. Det betyder, at serverflaget `checkout_enabled` var slået til. **[Ikke bekræftet]** om den udgivne app også viser Subscribe i dag.
5. **iPhone-appen sælger ikke noget.** Priser og Subscribe er skjult på iOS. Der er ingen køb i appen (In-App Purchase).

## 1) Hvad findes i dag

### 1.1 Webkøb (Stripe Checkout)

| Del | Fil | Hvad den gør | Status |
|---|---|---|---|
| Start køb | `endpoints/origin-bundle-checkout_POST.ts` → `helpers/originBundleBillingServer.tsx` (`handleBundleCheckout`) | Tjekker login og session. Læser konfiguration fra tdkh (`origin_bundle_billing` config). Tjekker Stripe-konto, pris og produkt. Reserverer et forsøg. Opretter eller genbruger Stripe-kunde. Gemmer samtykke. Opretter Checkout Session. | Rigtig kode. Kun live-nøgle. **[Set i koden]** |
| Inputregler | `endpoints/origin-bundle-checkout_POST.schema.ts` | Måned eller år. Ingen prøveperiode. Kræver to samtykker plus "unfinished apps"-samtykket. Sprog og valuta er valgfri. 18+-tidspunktet modtages, men gemmes ikke. | Rigtig. **[Set i koden]** |
| Prisregler | `helpers/originBundleBillingPolicy.tsx` | Kun to faste Stripe-priser er tilladt: USD 24,99/md og USD 179,99/år, moms inkl., på produktet `within.all`. Checkout sendes med `managed_payments[enabled]=true`. Retur-adresser peger på `within.originwithin.me/membership`. | Rigtig. **[Set i koden]** |
| Lokal valuta | `helpers/originLocalCurrency.tsx` | Slået til. DKK 169/1.229, EUR 22,99/164,99, SEK og NOK 249/1.799. Valg efter land. Valutavælgeren er skjult. | Rigtig. Priser i Stripe **[Ikke bekræftet]** |
| Visningsflag | `helpers/membershipCheckoutOpen.tsx`, `helpers/withinCheckoutDisclosures.tsx`, `endpoints/origin-checkout-status_GET.ts` | Subscribe vises kun, når byggeflaget OG serverflaget `checkout_enabled` er sande. Altid lukket på iOS. | Byggeflag = `true`. Serverflag set åbent 10. dec. |
| Samtykke ved køb | `helpers/withinCheckoutAcks.tsx` | Gemmer to samtykker (digitalt indhold, start af tjenesten) og "unfinished-apps-ack-v2" i tdkh, før Stripe-sessionen findes. | Rigtig. Teksten "unfinished apps" og token `origin-four-apps-20261108-v1` passer ikke længere til vilkår v9 (kun WITHIN). |
| Medlemsside | `pages/membership.tsx` + `components/WithinMembershipInvitation.tsx` | Viser tilbud, priser, planvalg og Subscribe. Viser "Manage" for medlemmer. Viser fortrydelsesknappen (slået fra). | Rigtig. |
| Retur fra Stripe | `pages/checkout-success.tsx` | Stoler ikke på URL'en. Tjekker adgang via `WithinMembershipAccess`. | Rigtig. |

### 1.2 Efter købet

| Del | Fil | Hvad den gør | Status |
|---|---|---|---|
| Webhook | `endpoints/origin-bundle-events_POST.ts` (`handleBundleWebhook`) | Tjekker Stripe-signaturen. Afviser alt, der ikke er livemode. Læser abonnementet igen fra Stripe. Kalder tdkh `claim` og `complete`, som opdaterer adgangen. | Rigtig. Kræver `ORIGIN_BUNDLE_WEBHOOK_SECRET`. |
| Genberegning | `endpoints/origin-bundle-reconcile_POST.ts` | Medlemmet kan selv få sine abonnementer tjekket igen mod Stripe. | Rigtig. |
| Refusion | samme webhook (`charge.refunded`) | En fuld refusion forkorter adgangen. Der er ingen knap til at give refusion i appen. Det sker i Stripe. | Delvis. |
| Opsigelse og kort | `endpoints/origin-bundle-portal_POST.ts` + `components/WithinBillingManagement.tsx` | Åbner Stripes kundeportal på nettet. På iOS: link til Apples abonnementer. | Rigtig på web. Portal-konfiguration **[Ikke bekræftet]** |
| Ordrebekræftelse | `helpers/withinConfirmationEmail.tsx` (+ `withinConfirmationEmailText.tsx`) | Sender bekræftelse via Resend én gang pr. køb. Flag `true`, afsender "fallback" (auth-domænet). | Slået til. Generatoren uden for Floot skal rettes til v9 (se vilkårsnoten). |
| Mail ved opsigelse/slut | `helpers/originLifecycleEmail.tsx` | Mail om bekræftet opsigelse og afsluttet medlemskab. | Slået fra (`LIFECYCLE_EMAIL_SENDER_ENABLED=false`). |
| Kontosletning → Stripe | `helpers/originLifecycleBillingProcessor.tsx` | Stopper abonnement, når en konto slettes. Har både test- og live-nøgle. | Flag `true`, men kommentaren siger, at intet job er registreret. **[Ikke bekræftet]** |
| Påmindelse 14 dage før årsfornyelse | — | Vilkårene lover den. Jeg fandt kun teksten, ikke noget job. | Mangler. |
| Fortrydelse (A4) | `helpers/withinWithdrawal.tsx`, `/account-withdraw`, `WithinWithdrawButton` | Knap og side er bygget. | Slået fra. Server-delen findes ikke. |

### 1.3 Adgang

| Del | Fil | Hvad den gør |
|---|---|---|
| `within-access` | `endpoints/within-access_POST.ts` → `helpers/withinMembershipGateway.tsx` | Svarer "eligible" ja/nej for en side. RESET og Stories er gratis med konto. Resten kræver medlemskab. Svaret gælder 60 sek. |
| Medlemstjek på serveren | `helpers/withinServerAccess.tsx` (`requireWithinLearningMembership`) | Læser tabellen `user_entitlements` i tdkh med brugerens egen login-nøgle. |
| Klient | `helpers/withinMembershipClient.tsx` | Kalder `within-access` og afviser gamle eller fremmede svar. |
| Medlemskort | `endpoints/origin-membership-access_POST.ts` → `helpers/originBundleAccessServer.tsx`, `helpers/originBundleMembership.tsx` | Siger "bundle", "legacy" eller "none". Godkendte kilder: `app_store`, `google_play`, `stripe`, `admin`, `migration`, `founder`. |
| Komponenter | `components/WithinMembershipAccess.tsx`, `components/WithinNextStep.tsx` (kun gammel Home) | Tjekker adgang på destinationen. |

Adgang gives altså af databasen (`user_entitlements`), som webhooken opdaterer via tdkh-funktionen `complete`. **[Ikke bekræftet]** hvordan `complete` skriver rækken. Det ligger i databasen, ikke i Floot.

Kilden `app_store` findes allerede i adgangsreglen. Men intet i koden skriver en `app_store`-række.

### 1.4 Testdele (ikke rigtig betaling)

- `helpers/withinTestBillingStore.tsx` og `helpers/withinTestBillingSnapshot.tsx`: en intern testbog med Stripe-testnøgle. Den giver aldrig adgang (`grantsMemberAccess:false`). Den er ikke koblet til købsflowet.
- `helpers/flootAppExports.tsx`: ejer-værktøjer.
  - `maintainWithinTestCatalogue` (test-priser; fejlede 3. dec.).
  - `inspectOriginBundleReadiness` (læser kun, svarer med ja/nej om webhook, portal, live-nøgle osv.).
  - `runBundleCheckoutGate` og `runBundleSwitchGate` opretter rigtige live Checkout-sessioner og lukker dem igen. **Må ikke køres uden ejerens ja.**

### 1.5 iPhone (Capacitor) og Android

- **iOS:** priser og Subscribe er skjult (`isNativeIos` i `WithinMembershipInvitation.tsx`, ejerens beslutning B-07 24. nov.). "Manage" linker til Apples abonnementsside. Der er ingen In-App Purchase-plugin i koden.
- **Android:** samme web-checkout vises i Android-appen. Google Play er ikke forbundet (analyse 10. dec.).

### 1.6 Tests

Der er mange spec-filer om betaling, fx `originBundleBillingServer.spec`, `originBundleBillingPolicy.spec`, `originBundleWebhookDahlia.spec`, `originBundleEventsRoute.spec`, `withinCheckoutConsentNb.spec`, `withinCheckoutGateBatch.spec`, `membershipCheckoutOpen.spec`, `withinBillingManagementIos.spec`, `withinCheckoutReturn.spec`, `withinMembershipJourney.spec`, `checkoutHelpCriteria3o.spec`. Ifølge noterne var 21 medlemskabs- og checkout-specs grønne 10. dec. Jeg har ikke kørt dem i dag.

## 2) Hvad mangler

1. **En sikker testtilstand.** Hele købsflowet kræver live-nøgle og `livemode:true`. Vi kan ikke prøve et helt køb med testkort. Preview deler live-Stripe og database med den rigtige app.
2. **Klarhed om, hvad der er åbent nu.** Serverflaget `checkout_enabled` og den udgivne apps visning skal tjekkes (kun læsning).
3. **Tekster der passer til v9.** Samtykket "unfinished-apps-ack-v2", tokenet `origin-four-apps…` og katalognavnet nævner stadig fire apps.
4. **Fortrydelse, server-delen.** Gem erklæringen, send kvittering på mail, og (afhængig af udbyder) stop eller refundér i Stripe.
5. **Påmindelse 14 dage før årsfornyelse.** Lovet i vilkårene (B2). Ingen kode fundet.
6. **Mail ved opsigelse og afslutning.** Bygget, men slået fra. Afsenderdomænet skal være godkendt i Resend.
7. **iPhone-køb.** Ingen In-App Purchase. Hvis iOS skal sælge: StoreKit-plugin, produkter i App Store Connect, kvitteringstjek på serveren, App Store Server Notifications og skrivning af `app_store`-rækker.
8. **Android.** Web-checkout i Android-appen kan være i strid med Google Plays regler for digitale varer. **[Ikke bekræftet]** Skal afklares.
9. **Moms for et dansk ApS.** Med Managed Payments er Stripe sælger (merchant of record) og står for moms. Uden Managed Payments skal ORIGIN ApS selv håndtere moms (fx EU's OSS-ordning). Vilkårenes afsnit "Sold through Link" (B1) skal passe til valget.
10. **Refusion som proces.** Hvem giver refusion, og hvordan hænger det sammen med fortrydelsesretten? Ingen knap i appen.
11. **Kontosletning → abonnement stoppes.** Koden findes, men et kørende job er **[Ikke bekræftet]**.
12. **Lovgennemgang.** En jurist har ikke læst v9 eller betalingsafsnittene.
13. **Slå jobbet `maintainWithinTestCatalogue` fra** eller få det grønt (falske alarmer).

## 3) Beslutninger ejeren skal træffe

### B1. Hvem sælger på nettet?
- a) **Stripe Managed Payments, som i dag.** Stripe er sælger og står for moms. Vilkårene siger allerede "Sold through Link". **(Anbefalet)**
- b) Almindelig Stripe Checkout. ORIGIN ApS er selv sælger og håndterer moms (OSS).
- c) Ingen webkøb. Kun App Store.

### B2. Skal iPhone-appen sælge?
- a) **Nej, ikke nu.** iOS viser ingen priser. Medlemmer, der har købt på nettet, får adgang i appen. **(Anbefalet til første udgivelse)**
- b) Ja, med Apples In-App Purchase (StoreKit), egen serverkode.
- c) Ja, via RevenueCat (betalt tjeneste, mindre egen kode).
- d) Ja, med link til webkøb fra appen. Kræver Apples særlige regler og tilladelse for landet. **[Ikke bekræftet]** for Danmark/EU.

### B3. Priser
- a) **Behold USD 24,99 / 179,99 og de lokale priser (DKK 169 / 1.229 osv.).** **(Anbefalet, de er allerede godkendt og i koden)**
- b) Nye priser. Kræver nye Stripe-priser og nye tests.

### B4. Valuta
- a) **Lokal valuta efter land, som i dag (USD, DKK, EUR, SEK, NOK).** **(Anbefalet)**
- b) Kun USD.
- c) Kun DKK og EUR.

### B5. Prøveperiode
- a) **Ingen prøveperiode, som i dag. RESET og Stories er gratis med konto.** **(Anbefalet)**
- b) 7 dages prøve.
- c) Første måned billigere.

### B6. Planer
- a) **Måned og år, som i dag.** **(Anbefalet)**
- b) Kun år.
- c) Kun måned.

### B7. Hvordan tester vi?
- a) **Byg en testtilstand: Stripe-testnøgle og test-webhook kun i preview, aldrig live.** **(Anbefalet)**
- b) Test med ét rigtigt køb og fuld refusion bagefter. Kræver ejerens ja for hvert køb.
- c) Kun tests i kode, intet rigtigt køb før udgivelse.

### B8. Hvad gør vi med betalingen, der måske er åben nu?
- a) **Luk serverflaget `checkout_enabled`, indtil planen er færdig.** **(Anbefalet, hvis den er åben)**
- b) Lad den være åben.

### B9. Android
- a) **Skjul priser i Android-appen som på iOS, indtil Google Play er afklaret.** **(Anbefalet)**
- b) Behold web-checkout i Android-appen.
- c) Byg Google Play Billing.

## 4) Foreslået rækkefølge i trin

Hvert trin: test først (rød → grøn), kun i preview, intet med rigtige penge før ejerens udtrykkelige ja. Ingen udgivelse uden ja.

0. **Se status (kun læsning).** Tjek serverflaget `checkout_enabled`, om den udgivne app viser Subscribe, og om webhook og portal er sat op (`inspectOriginBundleReadiness`). Kræver ejerens ja til at kalde ejer-værktøjet. Ejeren beslutter B8.
1. **Testtilstand.** Ny test: preview må aldrig bruge live-nøglen. Byg en test-vej (testnøgle, test-webhook-hemmelighed, testpriser) kun for preview. Live bliver uændret.
2. **Tekster til v9.** Ny test: samtykke og token nævner ikke fire apps. Lav en ny samtykkeversion (v3). Ejeren godkender teksten.
3. **Helt testkøb i preview.** Testkort → webhook → adgang i `user_entitlements` → `within-access` siger ja. Opsig i testportalen → adgang slutter ved periodens udgang. Fuld refusion → adgang stopper.
4. **Fortrydelse (A4) server-del.** Endpoint der gemmer erklæringen og sender kvittering. Test først. Ejeren beslutter, hvad der sker med pengene (refusion i Stripe). Flaget forbliver slået fra, indtil ejeren siger ja.
5. **Mails.** Påmindelse 14 dage før årsfornyelse (nyt job). Opsigelses- og slutmail tændes, når afsenderdomænet er godkendt. Kun til testadresser i preview.
6. **Kontosletning → Stripe.** Bekræft eller registrér jobbet. Test med testabonnement.
7. **Android og iOS-visning.** Efter B2 og B9. Ved iOS-køb: separat projekt med egne trin (StoreKit, App Store Connect, servertjek).
8. **Jurist** læser v9 og betalingsafsnittene (B1–B3 i vilkårsnoten).
9. **Ejerens ja til live.** Slå serverflaget til. Evt. ét rigtigt kontrolkøb med refusion, kun med ejerens ja.

## 5) Risici

- **Rigtige penge fra preview.** Preview bruger live-Stripe og den rigtige database. Et testtryk kan trække et rigtigt kort.
- **Betalingen kan være åben nu,** selv om noterne siger "parkeret". **[Ikke bekræftet]** for den udgivne app.
- **Uoverensstemmelse med vilkårene.** Samtykket nævner stadig "unfinished apps", og vilkår v9 er ikke læst af en jurist.
- **Fortrydelsesret.** Siden 19. juni 2026 skal der være en fortrydelsesknap. Den er slået fra, og server-delen mangler. Salg uden den er en juridisk risiko.
- **Løftet om påmindelse før årsfornyelse** holdes ikke i dag.
- **App Store-regler.** iOS må ikke vise webkøb uden Apples regler. I dag er det skjult. Det skal blive sådan.
- **Google Play-regler** for Android-appen er ikke afklaret.
- **Moms.** Uden Managed Payments skal ORIGIN ApS selv indberette moms i EU.
- **Fælles database.** Testdata og testkonti blandes med rigtige brugere (fx testkontoen fra 10. dec.).
- **Ejer-værktøjer** (`runBundleCheckoutGate`, `runBundleSwitchGate`, `resendBundleEvent`) rører live-Stripe. De må kun køres med ejerens ja.
- **Hurtige ændringer i Stripes API.** Koden har allerede måttet rettes for nye API-versioner (ui_mode, dahlia). Kan ske igen.

## 6. Statuskontrol 11. dec. (ejerens valg: "Read-only status check")
- **`inspectOriginBundleReadiness` (kun læsning, kun ja/nej):** checkout slået TIL, live Stripe-nøgle sat (server-nøgle fra `ORIGIN_TDKH_SECRET_KEY`), katalog, portal og webhook sat op, regnskabet forbundet. Intet blev ændret i Stripe.
- **Den udgivne app (within.originwithin.me/membership, ikke logget ind):** viser priserne USD 24.99 per month og USD 179.99 per year og teksten "Subscribe". Selve købsknappen vises ikke for en, der ikke er logget ind.
- **Konklusion:** betalingen er åben med rigtige penge i den udgivne app. Den er ikke parkeret i praksis.
- **Ny fejl fundet:** medlemskabssiden siger stadig "Membership covers all four ORIGIN apps: WITHIN, BREATH, PERFORMANCE and CONNECT". Det passer ikke med vilkår v9 (kun WITHIN), og CONNECT er fjernet fra WITHIN. Det er salgstekst på en side, hvor man kan betale.
