# Påmindelse før årsfornyelse — UDKAST til godkendelse (11. dec 2026)

Status i koden: `RENEWAL_REMINDER_COPY_STATUS = "draft-awaiting-owner-approval"`. Mailen kan ikke sendes, før teksten er godkendt, og funktionen er slået TIL (`WITHIN_RENEWAL_REMINDER_ENABLED`, i dag `false`).

Hvornår: én gang pr. årsabonnement pr. periode, 14–17 dage før fornyelsen (vilkår v9: "mindst 14 dage før fornyelsesopkrævningen"). Kun aktive årsplaner, der ikke er opsagt. Månedsplaner får ingen.

Eksempel: fornyelse 15. januar 2027, sidst betalt DKK 599,00 / EUR 79.00.

## Dansk

**Emne:** Dit ORIGIN-årsmedlemskab fornyes den 15. januar 2027

> Hej,
>
> Dit ORIGIN-årsmedlemskab fornyes den 15. januar 2027. Den dag trækker vi DKK 599,00 for et år mere, inkl. moms.
>
> Du skal ikke gøre noget for at beholde dit medlemskab.
>
> Vil du ikke have det fornyet, kan du opsige det inden den 15. januar 2027 her: https://within.originwithin.me/membership
> Du beholder adgangen resten af det år, du har betalt for.
>
> ORIGIN ApS, CVR 46810708, Svellestræde 33, 2640 Hedehusene, Denmark · mail@originwithin.me

## English (also used for Spanish and German, like the terms)

**Subject:** Your ORIGIN yearly membership renews on 15 January 2027

> Hello,
>
> Your ORIGIN yearly membership renews on 15 January 2027. On that day we charge EUR 79.00 for one more year, VAT included.
>
> You don't need to do anything to keep your membership.
>
> If you don't want it to renew, cancel before 15 January 2027 here: https://within.originwithin.me/membership
> You keep access for the rest of the year you have paid for.
>
> ORIGIN ApS, CVR 46810708, Svellestræde 33, 2640 Hedehusene, Denmark · mail@originwithin.me

## Åbne punkter til ejeren

1. Teksten: godkend eller ret.
2. Beløbet er det, kunden betalte sidst (fakturaens `amount_paid`). Hvis prisen ændres, skal teksten have en ekstra sætning (prisændring kræver særskilt varsel).
3. Alternativ: Stripe kan selv sende en fornyelsespåmindelse (Indstillinger → Billing → "Send emails about upcoming renewals", antal dage vælges). Så skal vores egen mail IKKE også tændes, ellers får kunden to.
4. Databasen (`renewal-reminder-migration-draft-11dec.sql`) er kun et udkast og er ikke kørt.
