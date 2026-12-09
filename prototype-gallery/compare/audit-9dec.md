# Audit af hele genopbygningen (9 Dec, preview, mock-konto, 390x844)

Metode: skærmbillede af hver skærm ved siden af prototypen (audit-*.png), kode-søgning efter forbudte ord og [[MISSING]], og rygtesten (3 størrelser x 2, alt grønt). Mock-konto: uden navn, uden Orion-samtykke, uden bogadgang. Ikke set: rigtigt opkald, rigtig lyd, rigtig e-bog, rigtig konto.

## Ranglist (alvorligste først)

| # | Fund | Alvor | Anbefaling |
|---|------|-------|------------|
| 1 | Den gamle Journey-side `/my-journey` findes stadig i det gamle look (stor sky-kort, ORIGIN WITHIN-bjælke). Den nye Journey er `/arrive`. Gamle links peger stadig på den: "Open My Journey" (WithinPreviousPracticeBridge), slutningen af Reset-flowet, "Back to My Journey" på account-history, den interne links-liste. Man kan altså lande i det gamle look. | Høj | Peg alle disse links til `/arrive`, eller lad `/my-journey` omdirigere til `/arrive`. Test først. |
| 2 | Orion-chatten uden samtykke (første gang): samtykketeksten er rå tekst uden glaskort, den løber op under headeren, og skrivefeltet ligger over konsol-billedet. Prototypen viser kun den almindelige chat. Alle nye medlemmer ser denne skærm først. | Høj | Giv samtykket et glaskort med scroll, og læg skrivefeltet efter prototypen. Teksten ændres ikke. |
| 3 | Journey og Profil: en mørk lodret kolonne ligger bag indholdet og er synlig mod rummet (ikke i prototypen). Ligner en gammel container-baggrund. | Mellem | Fjern baggrunden på containeren i kontrolrums-looket. |
| 4 | Home-bjælken: ikonerne er mindre og sidder højere end i prototypen, og Orion-figuren er lidt mindre. Bjælken er den fælles knap-række, så ret den ét sted. | Mellem | Skalér og flyt efter prototypen. Rør ikke WithinShell uden dit ja (du har sagt ja til WithinShell). |
| 5 | Lydbogs-top har en tom række ved siden af tilbageknappen (titlen sidder i kortet). | Lav | Flyt titlen op i topbåndet. |
| 6 | Opkald: bygget 1:1 i kode og spec, men aldrig set med et rigtigt opkald. Navigationsbjælken under opkaldet er kun læst i koden. | Ukendt | Orion tjekker på telefon (tjeklisten). |
| 7 | E-bog med rigtig tekst, rigtig lyd, genstart-fremskridt, krise-rute: ikke set. | Ukendt | Orion tjekker på telefon (tjeklisten). |

## Det der stemmer
- Home: kort, "Reflect", Orion-figuren, prikker og rum matcher tæt. Navnet mangler kun fordi mock-kontoen ikke har et.
- Journey (`/arrive`): Wins-kort, Continue-kort, Stages-tidslinje matcher tæt.
- Profil: Light-valg, menu, ORIGIN apps matcher tæt (men se #3).
- Kort: bagside, del og gem, glasskant. Lydbog og e-bog: top, piller, glaskort. Opkald: se #6.
- Kode: ingen "[[MISSING" i appens kode (kun i en spec, der leder efter det). Rygtesten fandt ingen "Day N", "streak", "tomorrow" eller "today's lesson" på 6 sider.

## Ærlige forbehold
- Diff-tallene (ca. 0,10 til 0,13) er et groft mål, ikke et bevis. Jeg har set billederne selv.
- Mock-konto viser ikke rigtigt indhold. Navn, bogtekst og samtykke-status kan se anderledes ud for rigtige medlemmer.
- Ikke publiceret. Intet ændret i dette audit.
