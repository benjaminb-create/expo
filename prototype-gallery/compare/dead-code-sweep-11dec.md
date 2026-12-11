# Oprydning af ubrugt kode, 11. dec.

## Sådan er listen lavet

- **Scanning:** en midlertidig, skrivebeskyttet scanner kortlagde, hvilke filer der importerer hvilke, i hele preview-projektet. Bagefter blev scanneren slettet igen.
- **Startpunkter:** alle sider, alle endpoints og de globale providers.
- **Omfang:** 2.200 kodefiler i alt. 1.237 af dem kan nås fra appen.
- **Ekstra tjek:** hver kandidat er søgt igennem for navne og dynamiske imports, som scanneren ikke kan se. Der var 0 fund uden for filerne selv.
- **Vigtigt:** filer, som ingen importerer, kommer i forvejen ikke med i den app, brugerne får. Oprydningen gør altså appen lettere at vedligeholde. Den gør den ikke hurtigere.

## A. Det gamle RESET-forløb, som er erstattet af Stage 1 (11 filer, ca. 46 KB)

ResetArrival, ResetDayTwo, ResetDayTwoJourney, ResetDayThreeJourney, ResetDayFour, ResetDayFive, ResetDaySix, ResetExperienceFlow, ResetGraphicWorkContent, ResetOrionHost, ResetPracticeTimer

**Anbefaling:** slet dem.

## B. Egne komponenter, der ikke bruges (7 filer, ca. 26 KB)

LegacyGuidedShell, OrionAvatarLight, WithinJourneySky, WithinLanguagePicker, WithinPrivateReflectionTools, WithinWoodlandJournalTools, helpers/universeJourney

**Anbefaling:** slet dem.

## C. Ubrugte standard-UI-dele fra Floot (25 filer, ca. 70 KB)

Accordion, Avatar, Badge, Chart, Collapsible, Command, ContextMenu, DropdownMenu, FileDropzone, Form, HoverCard, Pagination, Progress, RadioGroup, Resizable, Separator, Skeleton, Spinner, ThemeModeSwitch, Toggle, ToggleGroup, useCallbackRef, useDebounce, useIsMobile, useScrollReveal

**Anbefaling:** behold dem. Det er standard byggeklodser, de koster ingenting i den app, brugerne får, og de er nyttige senere.

## D. Gamle versioner af de juridiske tekster (8 filer, ca. 205 KB)

Privatlivspolitik v1 og v2 (da/en) og Vilkår v6 og v7 (da/en)

**Anbefaling:** behold dem. De viser, hvad tidligere brugere har sagt ja til. Om de må slettes, er et spørgsmål til advokaten, og det tager vi med vilkårene til sidst.

## E. withinTestBillingStore

Den hører til betaling, som er parkeret.

**Anbefaling:** rør den ikke.

## F. Kode, som kun bruges af tests (50 filer)

Det er mest test-fixtures, og det er i orden.

**Anbefaling:** ingen ændring nu. Det kræver en gennemgang fil for fil.

## Udført samme dag

- **Ejerens valg:** "Delete A + B + C".
- **Slettet i preview:** de 43 filer i gruppe A, B og C. Floot sletter samtidig de tilhørende CSS-, eksempel- og testfiler.
- **Beholdt:** gruppe D (de gamle juridiske tekster) og E (`withinTestBillingStore`).
