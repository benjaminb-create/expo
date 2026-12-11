# Plan: sådan får du besked om ALERT-linjer (11. dec 2026, kun en plan)

**Ejerens valg:** "Plan ALERT routing (Recommended)".
**Status:** Kun en plan. Intet er ændret i kode, database, Supabase-funktioner eller mail. Claude har kun læst koden og kørt SELECT på tdkh.

## 1) Kort svar

- **I dag:** 18 forskellige ALERT-linjer fra 5 kilder i Floot-koden ender kun i serverloggen. Ingen får dem at vide.
- **Det mest alvorlige:** Fortrydelsesknappen er bygget sådan, at en ALERT-linje er det eneste signal om, at en kunde har fortrudt. Refusionen skal derefter klares i hånden inden for 14 dage. Knappen må derfor ikke slås til, før ALERT-linjerne når frem til dig.
- **Der findes allerede en kanal, der virker:** Orions sundhedstjek (`within-orion-health`) kører hvert 10. minut. Når noget er galt, mailer det dig gennem Resend, og samme besked sendes højst hver 3. time. Den sendte senest en kritisk mail 8. dec.
- **Anbefaling:** Brug samme opskrift til betalings-ALERT. ALERT-linjerne skrives i en lille privat tabel, og en ny, separat funktion mailer dig hvert 10. minut, når der er noget nyt. Orions funktion røres ikke.

## 2) Sådan er det i dag

### 2.1 Hvor ALERT-linjerne opstår (Floot-koden)

| # | Kilde | Linje (kode) | Hvornår | Hvad du skal gøre | Forslag til alvor |
|---|---|---|---|---|---|
| 1 | Kontosletning (A) | `[within-deletion-billing] ALERT account deletion blocked` (2 linjer: Stripe-fejl og fejl før Stripe) | Stripe kunne ikke bekræfte opsigelsen, så sletningen blev stoppet | Tjek abonnementet i Stripe. Kunden skriver måske til support | Advarsel |
| 2 | Webhook (C) | `could not confirm whether the billed account was deleted` | Supabase Auth svarede ikke. Stripe prøver igen | Intet, medmindre den gentager sig | Advarsel |
| 3 | Webhook (C) | `the billing record is missing for an account that still exists` | Uventet tilstand | Gennemgå abonnementet i Stripe | Kritisk |
| 4 | Webhook (C) | `... not a verified WITHIN membership` | En slettet konto har et ukendt abonnement | Gennemgå det i Stripe | Kritisk |
| 5 | Webhook (C) | `... has now been cancelled in Stripe` | En slettet konto blev stadig opkrævet, og den er nu opsagt | Tjek hvorfor A ikke tog den | Kritisk |
| 6 | Webhook (C) | `... could not be cancelled` | Opsigelsen fejlede. Stripe prøver igen | Opsig i hånden, hvis den gentager sig | Kritisk |
| 7 | Webhook (C) | `a deleted account was charged ... decide the refund by hand` | Der er trukket penge fra en slettet konto | Beslut refusionen i Stripe | Kritisk |
| 8 | Fortrydelse | `ALERT within_withdrawal_received` | En kunde har fortrudt (knappen er slået fra i dag) | **Opsig og refundér inden for 14 dage** | Kritisk |
| 9 | Fortrydelse | `ALERT within_withdrawal_store_failed` | Fortrydelsen kunne ikke gemmes | Kunden er bedt om at skrive. Hold øje med mailen | Kritisk |
| 10 | Fortrydelse | `ALERT within_withdrawal_email_failed` | Kvitteringsmailen fejlede | Send kvitteringen i hånden | Advarsel |
| 11 | Ordrebekræftelse | `[within-confirmation] ALERT no RESEND_API_KEY` og `confirmation could not be completed` | Bekræftelsesmailen kunne ikke sendes (slået fra i dag) | Send bekræftelsen i hånden | Advarsel |
| 12 | Ordrebekræftelse | `ALERT within_confirmation_email_no_recipient`, `no_consent`, `consent_version`, `provider_error` | Samme | Samme | Advarsel |
| 13 | Fornyelsespåmindelse | `ALERT within_renewal_reminder_failed` | Påmindelsen fejlede (slået fra i dag) | Send påmindelsen i hånden, før fornyelsen | Advarsel |

Uden for ALERT-mærket logges også `[origin-bundle-events] non-2xx` (Stripe-webhooken svarede med fejl) og `[origin-bundle-checkout] 503`. Stripe sender selv en mail til kontoejeren, hvis en webhook bliver ved med at fejle. Floot gør ikke.

### 2.2 Hvor linjerne ender

- **Floots serverlog:** Preview gemmer 1 time. Den udgivne app gemmer 90 dage. Der er 0 ALERT-linjer i den udgivne apps log den seneste måned, fordi A, C og fortrydelse kun findes i preview eller er slået fra.
- Ingen læser loggen fast. Det eneste sted, ALERT-linjerne ellers kan ses, er Floot-editoren.

### 2.3 Det, der allerede virker (Orion)

| Del | Fakta (læst 11. dec) |
|---|---|
| Funktion | Supabase edge-funktionen `within-orion-health`, version 3 |
| Kører | pg_cron-jobbet `within-orion-health` hvert 10. minut |
| Sender | Mail gennem Resend til adressen i hemmeligheden `ORION_ALERT_EMAIL` (afsender `connect@auth.originwithin.me`) |
| Gentagelser | Højst 1 mail pr. alarm hver 3. time, dog med det samme, hvis en advarsel bliver kritisk |
| Log | `public.within_orion_health_alert_log`: 1 række, kritisk, sendt 8. dec 09:10 UTC |
| Tekst | Hver mail siger hvad, hvorfor og hvad du skal gøre |

## 3) Muligheder

| | Hvad | Fordele | Ulemper | Kræver dit ja |
|---|---|---|---|---|
| **1. Mail som Orion (anbefalet)** | ALERT-linjerne skrives også i en privat tabel. En ny funktion `within-billing-alerts` kører hvert 10. minut og mailer dig nye ALERT-linjer, grupperet og uden persondata. | Bygger på en kanal, der virker. Du får besked uden at kigge efter. Kritiske ALERT-linjer når frem inden for 10 minutter. | Ny tabel, ny funktion og nyt cron-job. Ét sted mere at vedligeholde. | Tabel og RPC (DDL), deploy af den nye funktion, cron-job og at Floot-koden skriver i tabellen |
| 2. Ejerside i appen | Samme tabel plus en side kun for dig, der viser åbne ALERT-linjer, som du kan markere som "håndteret". | Overblik og historik. Intet ekstra mailflow. | Du skal selv huske at kigge. Der er ingen besked i tide til fortrydelsesfristen. | Tabel og RPC (DDL), ny side og nyt endpoint |
| 3. Ingen bygning: Claude læser loggen, når du spørger | Claude søger efter "ALERT" i Floots log for den udgivne app (90 dage). | Gratis og kan bruges i dag. | Ingen besked af sig selv. Opfylder ikke fortrydelsesfristen. | Intet |
| 4. Ekstern overvågning (Sentry eller Better Stack) | Floot-loggen sendes til en tjeneste, der giver besked. | Stærke værktøjer | Ny leverandør, databehandleraftale og pris. Det er for meget til 18 linjer. | Ny leverandør og aftale |

**Anbefaling:** 1 nu og 3 som nødløsning, indtil 1 er godkendt. 2 kan komme senere, hvis du vil have historik.

## 4) Sådan bygges mulighed 1 (efter dit ja)

1. **Tabel (tdkh, privat):** `origin_billing_private.billing_alerts`. Felterne er id, kode, alvor, reference og tidspunkter for oprettet og sendt. Referencen er Stripes hændelses-id eller fortrydelsens id, aldrig bruger-id eller e-mail. RLS er slået til, og kun service-rollen kan bruge tabellen. En unik nøgle på kode og reference gør, at Stripes genforsøg ikke giver dobbelte rækker.
2. **RPC:** `within_record_billing_alert(p_code, p_severity, p_ref)` kan kun indsætte, og koden skal være på en fast liste.
3. **Floot:** Én hjælpefunktion `recordBillingAlert` kaldes alle 18 steder fra tabellen i 2.1. Logline bliver stående som i dag. Hvis skrivningen fejler, ændrer det intet for kunden. Den er bag et flag, der er slået fra, til tabellen findes. Den bygges test-først.
4. **Ny funktion:** `within-billing-alerts` følger samme opskrift som `within-orion-health`: hemmelig nøgle fra cron, samme Resend-nøgle, modtager og afsender. Hvert 10. minut læser den usendte rækker og sender én mail, kritiske først. Hver linje får hvad, hvorfor og hvad du skal gøre. Til sidst markeres rækkerne som sendt. Fejler mailen, prøver den igen næste gang.
5. **Cron-job:** `within-billing-alerts` hvert 10. minut.
6. **Test:** Funktionen testes med falske afhængigheder, ligesom Orions handler. Floot-delen testes test-først. Til sidst sendes én prøvemail til din adresse, men kun efter et særskilt ja.
7. **Fortrydelse:** Linjen `within_withdrawal_received` logger i dag bruger-id'et. I tabellen gemmes kun fortrydelsens id.

**Hvad der kræver dit ja, samlet:** DDL (tabel og RPC), deploy af en ny Supabase-funktion, et nyt cron-job, at Floot-koden skriver i tabellen og den første prøvemail.

## 5) Åbne spørgsmål

1. Skal betalingsmails gå til samme adresse som Orions (`ORION_ALERT_EMAIL`) eller til en anden?
2. Skal advarsler komme med det samme ligesom kritiske? Alternativet er én samlet mail om dagen.
3. Hvem tager over, når du er væk? Fortrydelsen har en frist på 14 dage.
4. Skal mulighed 2 (ejersiden) med på listen til senere?
