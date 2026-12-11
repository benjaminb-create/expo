# Vilkår: gennemgang mod appen, som den er nu (11. dec. 2026)

**Status:** dette er kun en gennemgang. Der er ikke ændret noget i vilkårene eller i appen.

Vilkårene er låst med versionsnummer og hash (`within-terms-en-8` / `-da-8`), og de står på kvitteringen ved oprettelse. Enhver rettelse kræver derfor en ny version 9 på dansk og engelsk, ny hash og en opdateret kvittering. Det er ejerens beslutning, og juridisk tekst bør læses af en jurist, før den går live. Jeg er ikke jurist.

Jeg har læst den engelske version 8 linje for linje og holdt den op mod preview i dag.

## A. Uoverensstemmelser, der bør rettes før udgivelse

| # | Vilkår (v8) | Appen i dag | Hvorfor det betyder noget |
|---|---|---|---|
| A1 | §4: en gratis konto omfatter **"First light"**. | First Light er fjernet (plan 10. dec., spor 2 punkt 2). Siderne `/membership` og `WithinMembershipAccess` skriver stadig "First light, Today's thought…". | Vilkårene og appen lover noget, der ikke findes. Det er misvisende og strider mod princippet om ikke at love noget, appen ikke kan holde (Nævnet for Sundhedsapps). |
| A2 | §2: medlemskabet dækker **WITHIN, BREATH, PERFORMANCE og CONNECT**, og de tre sidste "inkluderes, når de udgives". | BREATH, PERFORMANCE og CONNECT er fjernet fra profil og `/membership` (spor 2 punkt 4). CONNECT er slettet efter ejerens ønske (opgave #71). | Vilkårene lover fortsat tre apps, som appen ikke længere nævner. Det er et løfte uden dato. |
| A3 | §1 og §2: "Sessions with coaches and professionals in **CONNECT** are booked and paid separately". | CONNECT findes ikke længere. | Teksten henviser til en tjeneste, der ikke findes. |
| A4 | §7 og §13: knappen **"Withdraw from contract here" / "Fortryd aftale"** på siden Medlemskab, med bekræftelse. | Knappen findes ikke i koden. Der er 0 forekomster uden for selve vilkårsteksten. | EU's krav om en fortrydelsesknap (direktiv 2023/2673, forbrugeraftaleloven) gælder for aftaler indgået online fra 19. juni 2026. Det har først betydning, når der sælges medlemskaber, men vilkårene må ikke love en knap, der ikke findes. |

## B. Afhænger af betalingen (parkeret, opgave #35)

| # | Vilkår (v8) | Bemærkning |
|---|---|---|
| B1 | §3 og §8: hele afsnittet om "Sold through Link" (Stripe Managed Payments). | Det er rigtigt, hvis Managed Payments bliver valgt. Det besluttes, når betalingen tages op igen. Ellers skal afsnittet ud. |
| B2 | §5: påmindelse på e-mail mindst 14 dage før fornyelse af et årsabonnement. | Kræver et e-mailjob, der kører. Orion skal bekræfte, at det findes, før der sælges årsabonnementer. |
| B3 | §8: køb i App Store via Apple. | Gælder kun, hvis køb i appen bliver aktiveret i TestFlight eller App Store-versionen. |

## C. Stemmer med appen i dag

- §1: ORIGIN ApS, CVR, adresse og 18+ (håndhæves på serveren, opgave #39).
- §4: "Today's thought" og prøvelektionen "Start where you are" (Stage 1, uge 1, lektion 1) findes. Om "saving your sky" stadig passer, afhænger af, om himlen er synlig med kontrolrummet slået til. Det bør ejeren afgøre.
- §10: ikke en kriseservice, 112 og Livslinien 70 201 201 står i appen. Orion er en AI, og skrevne beskeder og opkald behandles af Anthropic. Stemmen behandles af ElevenLabs. Billeder og websøgning er slået fra, og diktering er slået fra.
- §12 og §13: klage, lovvalg og kontaktoplysninger.

## Min anbefaling

1. Lav **version 9** af vilkårene (dansk og engelsk) med rettelserne A1-A3:
   - fjern "First light" fra §4,
   - skriv i §2, at medlemskabet i dag dækker WITHIN, og fjern løftet om de tre andre apps,
   - fjern CONNECT-sætningerne.
   Ret samtidig "First light"-teksten på `/membership`. Det er en lille, sikker rettelse.
2. Fortrydelsesknappen (A4) bygges sammen med betalingen. Indtil da må vilkårene ikke henvise til den, eller også skal den bygges først. Betaling må ikke åbnes uden knappen.
3. B1-B3 tages op, når betalingen tages op.
4. Lad en jurist læse version 9 før udgivelse. Kvitteringen ved oprettelse (`withinSignupReceipts`) og e-mailteksten skal pege på den nye version.
