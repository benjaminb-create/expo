# Fejl-tilstande i universet: tekstforslag til godkendelse (11. dec.)

Status: **godkendt 11. dec.** E1–E5 er bygget i preview. E5 bruger forsidens nuværende ord (ejerens valg, se owner-decisions.md).

Hver fejl får tre linjer: **hvad** skete, **hvorfor** (det mest sandsynlige), og **hvad du kan gøre nu**.

Regler for teksterne:
- Ingen skyld på brugeren, ingen tekniske ord.
- "Hvorfor" siger "sandsynligvis", fordi appen ikke altid ved præcist, hvad der gik galt. Den lover ikke mere, end den ved.
- "Intet er tabt" står kun der, hvor koden faktisk bevarer brugerens data. Jeg tjekker det igen i koden, før det bygges.
- Ravgul kant, aldrig rød.

**Sprog i dag:** E2 og E5 findes allerede på 4 sprog. E1 (programsiden), E3 (Arrive) og E4 (profilen) er kun på engelsk i dag, også når appen står på dansk. Derfor er alle tekster skrevet på 4 sprog, så de er klar, men min anbefaling er, at en fejl altid står på samme sprog som siden omkring den.

---

## E1 · Programmet kunne ikke åbnes (programsiden)

I dag: "Connection interrupted" / "The programme could not be loaded. Your existing records are kept." / knap "Retry loading programme".

| | Hvad | Hvorfor | Nu | Knap |
|---|---|---|---|---|
| EN | The programme didn't open. | The connection most likely dropped while it was loading. Nothing you've done is lost. | Check your connection, then try again. | Try again |
| DA | Programmet åbnede ikke. | Forbindelsen faldt sandsynligvis ud, mens det hentede. Intet af det, du har lavet, er tabt. | Tjek din forbindelse, og prøv igen. | Prøv igen |
| ES | El programa no se abrió. | Lo más probable es que la conexión se cortara mientras cargaba. No se ha perdido nada de lo que hiciste. | Comprueba tu conexión y vuelve a intentarlo. | Reintentar |
| DE | Das Programm hat sich nicht geöffnet. | Wahrscheinlich ist die Verbindung beim Laden abgebrochen. Nichts von dem, was du gemacht hast, ist verloren. | Prüfe deine Verbindung und versuche es dann erneut. | Erneut versuchen |

## E2 · Dagens tanke kunne ikke hentes (forsiden)

"Hvad" og "Nu" er de nuværende tekster, uændrede. Kun "Hvorfor" er nyt.

| | Hvad (i dag) | Hvorfor (nyt) | Nu (i dag) |
|---|---|---|---|
| EN | Today's thought could not load. | The connection most likely dropped. Today's thought is still waiting for you. | Check your connection and try again. |
| DA | Kunne ikke hente dagens tanke. | Forbindelsen faldt sandsynligvis ud. Dagens tanke venter stadig på dig. | Kontrollér forbindelsen, og prøv igen. |
| ES | No se pudo cargar el pensamiento de hoy. | Lo más probable es que se cortara la conexión. El pensamiento de hoy te sigue esperando. | Comprueba tu conexión e inténtalo de nuevo. |
| DE | Der heutige Gedanke konnte nicht geladen werden. | Wahrscheinlich ist die Verbindung abgebrochen. Der heutige Gedanke wartet weiter auf dich. | Prüfe deine Verbindung und versuche es erneut. |

## E3 · Et svar kunne ikke gemmes (Arrive, kun oversigten)

Der er to situationer i koden i dag. Lektionsafspilleren røres ikke, så en fejl aldrig afbryder en øvelse.

**E3a · Enheden kunne ikke gemme** (fx privat browsing eller fuld telefon).
I dag: "Your answers are kept for now, but this device could not save them. Keep this page open, free some storage space or leave private browsing, then try again."

| | Hvad | Hvorfor | Nu |
|---|---|---|---|
| EN | Your answer isn't saved yet. | This device couldn't store it. Private browsing or a full phone usually causes this. Your answer is still on this page. | Keep this page open, free some space or leave private browsing, then try again. |
| DA | Dit svar er ikke gemt endnu. | Enheden kunne ikke gemme det. Det skyldes oftest privat browsing eller en fuld telefon. Dit svar står stadig på siden. | Lad siden være åben, frigør lidt plads eller luk privat browsing, og prøv igen. |
| ES | Tu respuesta aún no está guardada. | Este dispositivo no pudo guardarla. Suele deberse a la navegación privada o a un teléfono lleno. Tu respuesta sigue en esta página. | Deja esta página abierta, libera algo de espacio o sal de la navegación privada y vuelve a intentarlo. |
| DE | Deine Antwort ist noch nicht gespeichert. | Dieses Gerät konnte sie nicht speichern. Meist liegt das am privaten Modus oder an einem vollen Handy. Deine Antwort steht noch auf dieser Seite. | Lass die Seite offen, schaffe etwas Platz oder verlasse den privaten Modus und versuche es dann erneut. |

**E3b · Anden fejl ved gemning.**
I dag: "Your answer could not be saved. Try again." (eller en teknisk fejltekst direkte fra koden, som brugeren ikke bør se).

| | Hvad | Hvorfor | Nu |
|---|---|---|---|
| EN | Your answer wasn't saved. | Something went wrong while saving. Your earlier answers are kept. | Try again. If it keeps happening, copy your answer somewhere safe first. |
| DA | Dit svar blev ikke gemt. | Noget gik galt, da det skulle gemmes. Dine tidligere svar er bevaret. | Prøv igen. Sker det igen, så kopiér dit svar et sikkert sted først. |
| ES | Tu respuesta no se guardó. | Algo falló al guardarla. Tus respuestas anteriores se conservan. | Vuelve a intentarlo. Si sigue pasando, copia antes tu respuesta en un lugar seguro. |
| DE | Deine Antwort wurde nicht gespeichert. | Beim Speichern ist etwas schiefgelaufen. Deine früheren Antworten bleiben erhalten. | Versuche es erneut. Wenn es weiter passiert, kopiere deine Antwort vorher an einen sicheren Ort. |

## E4 · Profilen kunne ikke åbnes (personlig profil)

I dag: "Your saved profile could not be opened." / "You can retry, or answer privately for this visit." / knapper "Try again" og "Use for this visit only" (begge bevares).

| | Hvad | Hvorfor | Nu |
|---|---|---|---|
| EN | Your saved profile didn't open. | The connection most likely dropped, or your account didn't answer in time. Nothing has been deleted. | Try again, or answer privately for this visit only. |
| DA | Din gemte profil åbnede ikke. | Forbindelsen faldt sandsynligvis ud, eller din konto svarede ikke i tide. Intet er slettet. | Prøv igen, eller svar privat kun for dette besøg. |
| ES | Tu perfil guardado no se abrió. | Lo más probable es que se cortara la conexión o que tu cuenta no respondiera a tiempo. No se ha borrado nada. | Vuelve a intentarlo o responde en privado solo para esta visita. |
| DE | Dein gespeichertes Profil hat sich nicht geöffnet. | Wahrscheinlich ist die Verbindung abgebrochen, oder dein Konto hat nicht rechtzeitig geantwortet. Es wurde nichts gelöscht. | Versuche es erneut oder antworte nur für diesen Besuch privat. |

## E5 · Gemt plads eller valg kunne ikke læses (næste skridt)

**Rettelse (Claude, 11. dec.):** "Hvad"-teksten nedenfor er taget fra den forkerte kilde. Under universet viser forsiden i dag: "Some of your saved practices didn't load. Nothing is lost." (DA: "Noget af det, du har gemt, blev ikke hentet. Intet er gået tabt."). E5 er derfor ikke bygget, før ejeren har set den rigtige tekst.

Min anbefaling: denne beholder sin rolige rolle for skærmlæsere (status, ikke alarm), fordi den vises på forsiden og ikke stopper noget. Den får kun universets udseende.

| | Hvad (i dag, første sætning) | Hvorfor (nyt) | Nu |
|---|---|---|---|
| EN | Your saved place or choice could not be read. | The connection most likely dropped. Existing records have been kept. | Try again. |
| DA | Din gemte position eller dit valg kunne ikke læses. | Forbindelsen faldt sandsynligvis ud. Eksisterende data er bevaret. | Prøv igen. |
| ES | No se pudo leer tu posición o elección. | Lo más probable es que se cortara la conexión. Se conservaron los registros. | Reintentar. |
| DE | Deine Position oder Auswahl konnte nicht gelesen werden. | Wahrscheinlich ist die Verbindung abgebrochen. Vorhandene Daten bleiben erhalten. | Erneut versuchen. |

---

Ikke med her (bevidst): krise og sikkerhed, Orion-chat, support, betaling og himlens rolige "kontoen kunne ikke læses"-linje.
