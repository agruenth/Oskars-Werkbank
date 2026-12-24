# Konzept: Die Katze weiß es

## Das Gefühl

Gruselig und witzig zugleich. Ein bisschen Gänsehaut, aber man soll auch viel lachen, zum Beispiel über freche Reime.

## Die Geschichte

Der Hausherr hieß Graf Groschenfeld. Er war ein geiziger Schlossherr, der Silvester gehasst hat, weil Raketen Geld kosten. Aber er war auch einsam und redete nur mit seiner Katze Pfennig. Man kann ihn also auch ein bisschen verstehen. In einer früheren Silvesternacht ist er in seinem Haus ums Leben gekommen. Er ist ausgedacht, nicht der echte Besitzer des Hauses.

## Die Figuren

- **Graf Groschenfeld:** der Hausherr, geizig, einsam, hasste Silvester. Nicht nur Opfer: Man versteht ihn ein bisschen.
- **Pfennig:** seine Katze, die stille Zeugin. Sie zieht sich durch alle vier Krimi-Tage (siehe `ideen/06-wenden.md`) und erbt am Ende alles.
- **Herr Ferdinand:** der Croupier der App. Wirkt ab dem 31.12. verdächtig, bietet Schweigegeld und verteilt Sabotage-Aufträge. Ob er es war, weiß niemand.
- **Kommissar Schnarch:** der Polizist, der Herrn Ferdinand verhaftet, wenn der Gewinner die Polizei wählt. Wortkarg und amtlich.
- **Die Verdächtigen:** lost der Server aus Herrn Ferdinands Gestalten aus. Welche das sind, bleibt ein eigenes Geheimnis.

## Der Bogen vom 29.12. bis zum 1.1.

Der Krimi läuft vom **29.12. abends bis zum 1.1. um 22 Uhr** (siehe `ideen/05-fuenf-tage.md`). Am 2.1. wird gepackt. Es gibt **vier Reim-Ketten** mit je 5 Orten: am 29.12. **5 lockere Zettel**, die die Geschichte erzählen, aber nichts über die Lösung verraten, und danach **15 Zettel zum Fall** (5 pro Tag). Den ersten Reim jedes Tages verrät Herr Ferdinand im Chat („Ach ja, übrigens …“).

| Tag | Was passiert | Welche Wende |
|---|---|---|
| 29.12. (Anreise) | Reim-Kette mit lockeren Zetteln (leicht, ab abends): in der Nähe der Sauna → Kühlschrank (im Beutel) → Gregs Tagebuch (bringe ich mit) → Whirlpool → Plüschkatze auf dem Sofa | Die Katze ist da: Ein Plüschkater sitzt auf dem Sofa, am Halsband „Ich habe alles gesehen.“ |
| 30.12. | Reim-Kette 1 (leicht): Klo → Fußmatte → Garderobe → Steg (nur an Land) → Spielzimmer | Das Testament hängt am Schwarzen Brett: Der Graf wollte alles seiner Katze vererben |
| 31.12. | Reim-Kette 2 (mittel): Besteckschublade → Spielekiste → Balkon → Fensterbank im Wohnzimmer → Holzlager | Ein goldener Casino-Chip mit Herrn Ferdinands Namen lag am Tatort (schon in `inhalte/content.ts` eingetragen) |
| 1.1. | Reim-Kette 3 (schwer bis superschwer, am Ende am kniffligsten): neben dem Fotodrucker → neben der Kaffeemaschine → Kellerraum → Blumentopf → Gefriertruhe (im Beutel) | Herr Ferdinand ist eine Stunde vom Bildschirm verschwunden („Bin gleich zurück“). Am späten Nachmittag meldet sich die Katze per Durchsage („Miau!“) und verrät einen Reim. |
| 1.1., 22 Uhr | Letzte Chance zum Anklagen. Hat bis dahin niemand gelöst, verrät Herr Ferdinand die Lösung. | |

## Was gleich bleibt

- **Das Gerüst:** Der Server lost die Lösung auf der Fahrt aus (Täter aus 5 Verdächtigen, 1 von 6 Motiven, 1 von 6 Orten, 1 von 5 Zeitfenstern). Niemand kennt sie.
- **Die Zettel mit Codes:** Jeder Zettel hat einen wahren Satz und einen Code aus 4 Buchstaben. Die Sätze werden von Tag zu Tag deutlicher, und erst alle zusammen lösen den Fall. Es bleiben 15 Zettel zum Fall. Neu sind die 5 lockeren Zettel am 29.12. (Idee 05) und die Reime (Idee 01).
- **Die Karte „Notizen“:** bleibt ein getarntes Notizbuch. Wer einen Code eintippt, bekommt den Satz als Notiz (auch bei den lockeren Zetteln), höchstens 10 falsche Codes pro Tag.
- **Herrn Ferdinands Sprüche auf dem großen Bildschirm:** höchstens einmal pro Stunde erzählt er weiter, was gefunden wurde.
- **Film 6, das Schwarze Brett und die Gestalten im Chat:** bleiben, wie sie sind.
- **Herrn Ferdinands Stufen im Chat:** hilfsbereit, ertappt, Schweigegeld (170 Chips), feindselig. Neu dazu kommen der Sabotage-Auftrag nach dem Ablehnen (Idee 02) und jeden Tag der erste Reim im Chat (Idee 01).
- **Die Anklage im Chat:** wer, warum, wo, wann. 3 Versuche pro Gast, Herr Ferdinand sagt nur, wie viele Teile stimmen. Die erste ganz richtige Anklage gewinnt.
- **Die Belohnung:** Schweigegeld (170 Chips, Herr Ferdinand bleibt) oder Polizei (50 Chips, Kommissar Schnarch übernimmt). Neu sind nur die Durchsagen dazu (Idee 03) und der Name Kommissar Schnarch.

## Was sich ändert oder neu dazukommt

- Die Zettel werden zur Schnitzeljagd: Jeder Zettel hat einen Reim, der zum nächsten Versteck führt, und die Reime werden jeden Tag schwerer. Siehe `ideen/01-reim-verstecke.md`.
- Wer Herrn Ferdinands Schweigegeld ablehnt, bekommt geheime Sabotage-Aufträge (jemanden 30 Minuten ablenken, 200 Chips, nur ein Auftrag pro Gast). Siehe `ideen/02-ferdinands-sabotage.md`.
- Eine Wende für jeden Tag, mit der Katze des Grafen als rotem Faden. Siehe `ideen/06-wenden.md`.

## Das Ende

Wählt der Gewinner die Polizei, unterbricht eine Durchsage über den Lautsprecher am Mac die Musik: Kommissar Schnarch verhaftet Herrn Ferdinand, aber wegen Bestechung, nicht für den Mord. Wählt er das Schweigegeld, jubelt Herr Ferdinand stattdessen in einer Durchsage, weil er davongekommen ist. Jede Szene dauert höchstens eine Minute und erscheint auch als Text auf dem großen Bildschirm. Siehe `ideen/03-verhaftung-durchsage.md`.

Für die Heimfahrt gibt es eine Aufnahme in der App, ab dem 2.1. um 10 Uhr für alle. Man spielt sie im Auto auf dem Handy ab. Es gibt sie in drei Fassungen: Polizei-Ende, Schweigegeld-Ende und ungelöst. Siehe `ideen/04-heimfahrt-durchsage.md`.
