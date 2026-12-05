# So funktioniert der Krimi heute

Das ist der Stand, von dem du ausgehst. Alles darf umgebaut und erweitert werden; fest bleibt nur das Gerüst: zufällige Lösung, versteckte Zettel mit Codes, Anklage im Chat.

## Die Geschichte

In einer früheren Silvesternacht ist in unserem Haus der Hausherr ums Leben gekommen. Die Gäste finden heraus: **Wer** war es, **warum**, **wo** und **wann**?

## Die Lösung

Wenn die Spielleitung den Fall startet, lost der Server aus:
- **5 Verdächtige** aus den Gestalten von Herrn Ferdinand (seine Verkleidungen). Einer davon ist der Täter. Die anderen Gestalten können Zeugen sein.
- **1 Motiv** aus 6 (drei ums Geld, drei ums Herz)
- **1 Ort** aus 6 (drei drinnen, drei draußen)
- **1 Zeitfenster** aus 5 (je eine Stunde zwischen 20 und 1 Uhr)

Niemand kennt das Ergebnis. Die Spielleitung spielt nicht mit.

## Die Zettel

- **15 Zettel**, von Adrian im Haus versteckt. Jeder hat einen Satz (den Hinweis) und einen Code aus 4 Buchstaben.
- **5 pro Tag**, und sie werden klarer:
  - **30.12. (ungenau):** eine Zeitgrenze, drinnen oder draußen, Geld oder Herz, ein Verdächtiger hat ein Alibi, ein Motiv ist es nicht.
  - **31.12. (deutlich):** **die Wende** (ein Fund zeigt auf Herrn Ferdinand), zwei weitere Alibis, ein Ort und eine Zeit sind es nicht.
  - **1.1. (klar):** genaue Zeit, genauer Ort, genaues Motiv, das letzte Alibi, ein weiterer Ort ist es nicht.
- Die Nummer auf dem Zettel verrät nicht, von welchem Tag er ist.
- Zettel von Tag 1 allein lösen den Fall nicht, Tag 1 und 2 zusammen auch nicht. Alle 15 zusammen lösen ihn genau.
- Gedruckt wird auf A4, in drei Teile gefaltet.

## Die Karte „Notizen“

In der App ist der Krimi gut versteckt: Die Karte heißt „Notizen“ und ist ein leeres Notizbuch. Wer einen Code als Notiz eintippt, bekommt statt der Buchstaben den Satz des Zettels als Notiz. Falsche Codes: höchstens 10 pro Tag.

Weitere Notizen tauchen von selbst auf:
- **Herrn Ferdinands Sprüche auf dem großen Bildschirm:** Er erzählt höchstens einmal pro Stunde weiter, was schon jemand gefunden hat („Man munkelt: …“). Das landet bei allen in den Notizen.
- **Film 6** der Erklärvideos verrät zwei kleine Spuren (eine alte Köchin, eine Standuhr). Die hängen am fertigen Film und bleiben, wie sie sind.
- Was am Schwarzen Brett hängt.

## Herr Ferdinand im Krimi

Im Chat verhält er sich je nach Gast unterschiedlich:
1. **Hilfsbereit**, solange der Gast die Wende noch nicht gefunden hat.
2. **Ertappt**, bei der ersten Frage danach: nervös, beteuert seine Unschuld.
3. **Bestechung**, bei der nächsten Frage: Er bietet **170 Chips** Schweigegeld.
4. **Feindselig**, für immer danach.

In einer Verkleidung erzählt er, was diese Gestalt in jener Nacht gesehen hat, wenn man ihn fragt. Die Lösung kennt er nicht.

## Die Anklage

Im Chat über „Ich weiß, wer es war“: wer, warum, wo, wann. Jeder Gast hat **3 Anklagen**. Herr Ferdinand sagt nur, **wie viele** der vier Teile stimmen, nicht welche. Die erste ganz richtige Anklage löst den Fall.

## Die Belohnung

Wer löst, wählt einmal:
- **Schweigegeld: 170 Chips.** Herr Ferdinand bleibt.
- **Polizei: 50 Chips.** Ein Polizist ersetzt Herrn Ferdinand für alle, im Chat und im Radio: wortkarg und amtlich, ohne Verkleidungen und Schmäh.

## Feste Zahlen heute

| Was | Wert | Änderbar in `inhalte/content.ts` |
|---|---|---|
| Anklagen pro Gast | 3 | ja, 2 bis 5 |
| Schweigegeld | 170 Chips | ja, 50 bis 300 |
| Polizei-Belohnung | 50 Chips | ja, 20 bis 150 |
| Falsche Codes pro Tag | 10 | ja, 5 bis 20 |
| Abstand der Bildschirm-Sprüche | 60 Minuten | ja, 30 bis 180 |
| Verdächtige, Zettel, Zeitfenster | 5, 15, 5 | nur mit neuer Regel |

## Was die Technik dahinter kann (und was neu wäre)

- **Nur Inhalt:** alle Sätze, Motive, Orte, Alibis, das Fundstück der Wende, wie Herr Ferdinand sich gibt, die Zahlen oben.
- **Neue Regel:** ein neuer Hinweis-Typ (z. B. „verdächtig, aber wahr“ für falsche Fährten), mehr oder weniger Zettel, eine fünfte Frage bei der Anklage (z. B. die Tatwaffe), eine neue Stufe bei Herrn Ferdinand, eine dritte Belohnung.
- **Neue Technik:** alles, was Radio, Bildschirm, Drucker oder Fotos auf neue Art nutzt.
