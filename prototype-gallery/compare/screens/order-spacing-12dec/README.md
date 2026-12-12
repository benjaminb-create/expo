# Luft over bestillingsknappen, preview 12. dec 2026

Billederne er taget på iPhone-størrelse med testkontoen, som ikke er medlem.

| Fil | Hvad den viser |
|---|---|
| before-order-row-390-from-11dec.png | Før (billede 7 fra 11. dec): knappen står lige under "See Terms." |
| after-order-row-390.png | Efter, 390 px: der er 20 px luft mellem linjen og knappen. |
| after-order-row-320.png | Efter, 320 px: samme luft, og knappen er stadig inden for kortet. |
| after-measure.json | Målingerne fra testbrowseren. |

**Sådan blev billederne lavet:** Kun i testbrowseren blev svaret fra `/_api/origin-checkout-status` sat til "åben". Alle kald til betaling (`origin-bundle-checkout`, Stripe) og til fortrydelse var blokeret, og ingen af dem blev forsøgt (0 blokerede kald). Der blev ikke trykket på bestillingsknappen.
