# Købstrin og fortrydelsesside, preview 11. dec 2026

Billederne er taget på iPhone-størrelse (390×844) med testkontoen, som ikke er medlem. Der blev ikke ændret noget på serveren, i databasen eller i Stripe.

| Fil | Hvad den viser |
|---|---|
| 1-checkout-closed-today-en.png | /membership i dag: køb er lukket (`checkout_enabled` = false). Ingen priser og ingen afkrydsninger. Kun "Continue with my free account". |
| 2-checkout-open-ticks-empty-en.png | Det samme trin, som kunden vil se det, når køb åbnes: priser, sælgeroplysninger, 3 tomme afkrydsninger og en låst bestillingsknap. |
| 3-checkout-open-ticks-done-en.png | Alle 3 afkrydsninger er sat, og bestillingsknappen er nu aktiv ("Order with obligation to pay — USD 24.99"). |
| 4-withdraw-today-en.png | /account-withdraw i dag: online fortrydelse er slået fra. Siden peger på mail@originwithin.me og standardformularen i vilkårene. |

**Sådan blev billede 2 og 3 lavet:** Kun i testbrowseren blev svaret fra `/_api/origin-checkout-status` sat til "åben". Alle kald til betaling (`origin-bundle-checkout`, Stripe) og til fortrydelse var blokeret. Der blev ikke sendt nogen af dem, og der blev ikke trykket på bestillingsknappen.

## Fund

1. **Dansk vises ikke i appen.** Owner-beslutning A8 (8. dec) gør appen engelsk for alle. Det gælder også, når sproget står til dansk: den danske fortrydelsesside er byte for byte identisk med den engelske. De danske tekster findes i koden, men kunderne ser dem ikke i dag. Det hører til punkt "gap E (sprog)".
2. **Afkrydsningsfelterne er små, ustylede standardfelter.** Hvert felt står på sin egen linje over teksten, ikke ved siden af den. Feltet er mindre end 44 px at trykke på. Det kan forbedres i et designpas.
3. **Fortrydelse "slået til" kan ikke vises uden en kodeændring.** Den styres af en fast værdi i koden (`WITHIN_WITHDRAWAL_ENABLED = false`), ikke af et serversvar. Billedet viser derfor kun den slukkede udgave.

## De danske tekster i koden (vises ikke i dag, jf. fund 1)

Afkrydsninger ved køb:
- "Jeg bekræfter, at jeg er mindst 18 år."
- "Jeg giver udtrykkeligt samtykke til, at ORIGIN straks påbegynder leveringen af det digitale indhold, og jeg anerkender, at jeg derved mister min 14-dages fortrydelsesret."
- "Jeg anmoder udtrykkeligt ORIGIN om at påbegynde ydelsen nu, og jeg anerkender, at min ret til at fortryde ydelsen mistes, når ydelsen er fuldt udført. Hvis jeg fortryder, efter at ydelsen er påbegyndt, kan der opkræves et rimeligt vederlag for det, der allerede er leveret."
- Knap: "Bestil med betalingspligt — USD 24,99"

Fortrydelsessiden:
- Titel: "Fortryd din medlemskabsaftale"
- Når den er slået fra: "Fortrydelse online er endnu ikke tilgængelig. Du kan fortryde ved at skrive til mail@originwithin.me eller ved at bruge standardfortrydelsesformularen i vilkårene."
- Når den er slået til: "I fortrydelsesperioden på 14 dage kan du fortryde din aftale om ORIGIN-medlemskab her, uden at angive en grund." Derefter erklæringen "Jeg fortryder min aftale om ORIGIN-medlemskab." og knappen "Bekræft fortrydelse".
- Altid: "Fortrydelse er adskilt fra almindelig opsigelse, som standser fremtidige fornyelser ved udgangen af den periode, der allerede er betalt."

## Billede 8: Kontosletning stopper, hvis Stripe ikke svarer (11. dec, ejerens valg A)

| Fil | Hvad den viser |
|---|---|
| 8-deletion-billing-failed-en.png | /account-delete efter et tryk på "Schedule deletion in 14 days", når opsigelsen i Stripe ikke kan bekræftes. Kontoen bliver ikke sat til sletning. Teksten siger hvad der skete, hvorfor og hvad man gør nu (prøv igen, eller skriv til mail@originwithin.me). Knappen er der stadig, så man kan prøve igen. |

**Sådan blev billedet lavet:** Kun i testbrowseren blev svaret fra `/_api/within-deletion-billing` sat til 503 (fejl). Et kald til `origin-account-lifecycle` med `"action":"request"` ville være blevet blokeret, og det samme gælder det gamle `delete-account`. Tællerne viste 1 kald til betaling, 0 sletteanmodninger og 0 gamle kald. Testkontoen blev aldrig sat til sletning, og Stripe blev ikke kaldt.

**Set på billedet:** Fejlteksten står under knappen. Den røde boks "Agent preview", som var med på et tidligere forsøg, kom fra et preview-link, der var ved at udløbe. Den kommer ikke fra appen. Med et nyt link var det eneste fejlsvar vores eget falske 503.

## Billede 9: Slettetrinet på iPhone viser kun Stripe-teksten (11. dec, ejerens valg "Fix iOS deletion step")

| Fil | Hvad den viser |
|---|---|
| 9-deletion-step-ios-en.png | /account-delete på iPhone for et medlem, efter at DELETE er skrevet i feltet. Kun Stripe-teksten vises: medlemskabet opsiges straks ved sletning. Der er ingen advarsel om App Store eller Google Play og intet flueben. Knappen "Schedule deletion in 14 days" kan bruges uden flueben. |

**Sådan blev billedet lavet:** Siden kørte som iOS (Capacitor meldte `native:true, platform:"ios"`). Testkontoen er ikke medlem, så kun i testbrowseren blev adgangskvitteringen sat til medlem. Intet blev skrevet på serveren. Spærringerne var de samme som ved billede 8. Tællerne viste 0 kald til betaling, 0 sletteanmodninger og 0 gamle sletkald. Knappen blev aldrig trykket.
