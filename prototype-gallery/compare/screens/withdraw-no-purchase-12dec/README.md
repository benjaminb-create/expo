# Fortrydelse uden køb, preview 12. dec 2026

Billederne er taget på iPhone-størrelse med testkontoen, som ikke er medlem og aldrig har købt.

| Fil | Hvad den viser |
|---|---|
| no-purchase-en-390.png | 390 px: kontoen har intet køb. Siden viser den godkendte tekst, et link til mail@originwithin.me og et link til standardformularen i vilkårene. Knappen "Confirm withdrawal" er væk. |
| no-purchase-en-320.png | 320 px: det samme, uden vandret scroll. |
| measure.json | Målingerne fra testbrowseren: præcis tekst, axe uden fund, links og kald. |

**Dansk:** Kørslen på dansk gav de samme billeder byte for byte (de er derfor ikke gemt). Det er rigtigt: med universet tændt er appen engelsk for alle (beslutning A8, 8. dec). Den danske tekst bruges kun, når universet er slukket, og den er tjekket ord for ord i testen `withinWithdrawalEligibility.spec`. `exactText: false` for DA i measure.json betyder netop, at siden viste den engelske tekst.

**Sådan blev billederne lavet:** Kun i testbrowseren blev svaret på tryk på "Confirm withdrawal" lavet lokalt (403 med koden `withdrawal_no_purchase`). Intet nåede serveren: 4 svar blev lavet lokalt, 0 andre kald til fortrydelse, 0 kald til betaling eller Stripe. Der blev ikke gemt en fortrydelse, og der blev ikke sendt en mail.
