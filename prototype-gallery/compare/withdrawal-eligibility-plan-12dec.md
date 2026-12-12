# Plan: hvem må fortryde? (12. dec 2026)

**Status:** Kun en plan. Der er intet ændret i kode, database, Stripe eller vilkår. At bygge noget kræver dit ja, og databasedelen kræver et særskilt ja.

## 1. Kort fortalt

- Fortrydelsesknappen er tændt i preview. I dag tager serveren imod en fortrydelse fra alle, der er logget ind, også fra folk, der aldrig har købt noget. Den samme person kan også sende flere fortrydelser, og hver af dem giver dig en kritisk mail.
- **Min anbefaling er B + D:**
  - Serveren tager kun imod en fortrydelse fra en konto med et webkøb.
  - Fristen bedømmer du selv i hånden.
  - Der kan højst være én fortrydelse pr. køb.
  - Kan tjekket ikke køre, tager serveren imod alligevel. Det er bedre at få én mail for meget end at blokere en lovlig fortrydelse.
- Mailen og standardformularen virker altid for alle, uanset hvad der vælges.

## 2. Sådan er det i dag (tjekket 12. dec, kun læst)

| Ting | Fakta |
|---|---|
| Serverens tjek | Kun "er logget ind" (`requireWithinAccount`). Medlemskab og køb bliver ikke tjekket. |
| Siden `/account-withdraw` | Kan åbnes af alle, der er logget ind. Knappen på medlemssiden vises kun for et nuværende webmedlem. |
| Tabellen `within_withdrawals` | 0 rækker. Der er ingen regel mod dubletter: samme konto kan give mange rækker. |
| Alarmer | Hver række giver én kritisk `withdrawal_received`-mail til dig, inden for 10 minutter. |
| Bevis for et webkøb | `within_confirmation_emails` får en række, når Stripe melder et gennemført køb (`checkout.session.completed`), og sessionen tilhører kontoen. I dag er der 2 rækker, begge test. `user_entitlements` har kun admin-adgange (6 rækker) og endnu ingen Stripe-købte. |
| Fristen på 14 dage | Bliver ikke tjekket. |

## 3. Hvad loven og vilkårene kræver (fra `refund-plan-draft-11dec.md`)

- **14 dages fortrydelsesret ved fjernsalg.** Fristen forlænges op til 12 måneder, hvis oplysningerne ikke blev givet på et varigt medium (forbrugeraftaleloven § 19, stk. 3-4).
- **Knappen "Fortryd aftale" skal være tilgængelig uafbrudt i hele fortrydelsesfristen** (ny § 20 a, fra 19. juni 2026). Lukker vi den for tidligt, bryder vi loven. Holder vi den åben for længe, sker der intet ulovligt: du afviser bare i hånden.
- **Du skal refundere senest 14 dage efter, at fortrydelsen er modtaget** (§ 22, stk. 1).
- **Din regel D (11. dec):**
  - Fuld refusion ved første køb.
  - Pro rata ved senere køb.
  - Pro rata inden for 14 dage efter en årsfornyelse (goodwill).
  - Ingen refusion ved månedsfornyelse.
  - Advokaten skal se reglen først.

## 4. Valgmuligheder

### A. Som i dag: alle, der er logget ind
- **Plus:** Ingen ny kode. Ingen lovlig fortrydelse bliver nogensinde blokeret.
- **Minus:** Alle kan give dig en kritisk mail, også mange gange. Du skal afvise falske fortrydelser i hånden. Kunden får en kvittering for at have "fortrudt" en aftale, der ikke findes.

### B. Kun konti med et webkøb, og du bedømmer fristen (anbefalet)
- **Regel:** Serveren tjekker, at kontoen har mindst ét gennemført webkøb. Har den ikke det, gemmer serveren ikke noget, sender ingen kvittering og ingen alarm, og siden viser mailen og standardformularen.
- **Fristen:** Den bedømmer du i hånden ud fra købsdatoen, som står i alarmen. Det dækker også fristen på 12 måneder og din goodwill ved årsfornyelse.
- **Hvis tjekket fejler** (database eller Stripe svarer ikke), tager serveren imod alligevel.
- **Plus:** Fjerner næsten al støj. Blokerer aldrig en køber.
- **Minus:** En køber, der fortryder sent, får stadig en kvittering. Du skal så skrive til kunden, at fristen er udløbet.

### C. B plus automatisk frist på 14 dage
- **Regel:** Som B, men kun inden for 14 dage efter købet eller den seneste årsbetaling. Derefter viser siden den almindelige opsigelse.
- **Plus:** Mindst arbejde for dig.
- **Minus:** Risiko for at blokere en lovlig fortrydelse: fristen på 12 måneder, kanttilfælde med tidszoner og et Stripe-svar, der kommer for sent. Det er et lovbrud efter § 20 a. Jeg fraråder det, indtil advokaten har set det.

### D. Højst én fortrydelse pr. køb (kan lægges oven i A, B eller C)
- **Regel:** Fortryder samme konto igen for det samme køb, viser siden den første kvittering igen. Der kommer ingen ny række, ingen ny mail til kunden og ingen ny alarm til dig.
- **Plus:** Ingen dubletter, heller ikke ved dobbelttryk fra to enheder.
- **Minus:** Kræver en lille databaseændring.

## 5. Min anbefaling: B + D

Grundene:

1. **Det beskytter loven først.** En køber bliver aldrig blokeret, og ved tvivl tager serveren imod.
2. **Det fjerner støjen.** Ikke-købere og dubletter giver ingen mail.
3. **Du bevarer kontrollen over fristen.** Den afhænger af regel D og af advokaten, så den skal ikke ligge fast i koden endnu.

## 6. Det skal bygges ved B + D

**Database (tdkh, kræver dit ja til DDL):**
1. Én ny funktion `within_withdrawal_purchase(p_user_id)`, kun for service_role. Den returnerer det seneste gennemførte webkøb for kontoen: sessions-id og købsdato. Kilden er `within_confirmation_emails`. Mangler rækken, bliver Stripe spurgt.
2. En kolonne `checkout_session_id` på `within_withdrawals` og en regel om, at der kun må være én række pr. konto pr. køb. `within_record_withdrawal` returnerer den eksisterende række, hvis der allerede er en.
3. Ingen ændringer i andre tabeller. Orions funktioner bliver ikke rørt.

**Appen (Floot preview, test først):**
1. `withinWithdrawalServer`: tjek købet før gem. Uden køb svarer serveren `withdrawal_no_purchase` (403) og gemmer, sender og alarmerer ikke. Fejler tjekket, går serveren videre som i dag.
2. Alarmen får købets sessions-id (`cs_…`) som reference i stedet for fortrydelsens id. Så kan du slå købet op direkte, og en dublet giver ingen ny alarm.
3. `/account-withdraw`: får siden `withdrawal_no_purchase`, viser den den nye tekst nedenfor og mailen og standardformularen.
4. Testene dækker:
   - køber gemmes
   - ikke-køber bliver afvist uden mail
   - tjek fejler, og fortrydelsen gemmes alligevel
   - anden fortrydelse giver samme kvittering og ingen ny alarm

**Stripe:** Kun opslag, hvis databasen ikke har købet. Ingen skrivning og ingen refusion.

## 7. Ny tekst, der skal godkendes (EN og DA)

- **EN:** "We can't find a web membership purchase on this account. If you bought with another account, write to mail@originwithin.me or use the model withdrawal form in the terms."
- **DA:** "Vi kan ikke finde et køb af webmedlemskab på denne konto. Har du købt med en anden konto, så skriv til mail@originwithin.me, eller brug standardfortrydelsesformularen i vilkårene."

## 8. Åbne spørgsmål

1. **Til dig:** Hvem tager over, når du er væk? Refusionen skal ske senest 14 dage efter fortrydelsen.
2. **Til dig:** Køb i iPhone-appen er lukket i dag. Hvis det åbner senere, skal fortrydelsessiden så pege på Apples refusionsside?
3. **Til advokaten:**
   - Er B + D i orden efter § 20 a?
   - Gælder fortrydelsesretten igen efter en årsfornyelse? (Sofatutor-sagen peger på nej.)
