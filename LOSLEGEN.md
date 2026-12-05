# Loslegen in der Krimi-Werkstatt

Hallo Oskar! Hier baust du den Silvester-Krimi mit. Dein Partner dabei ist Claude: Du erzählst deine Ideen, Claude fragt nach, macht Vorschläge und sagt dir ehrlich, was die App kann. Entscheiden tust du.

## Einmal einrichten

1. **Node.js installieren** (Version 22 oder neuer): <https://nodejs.org>
2. **Claude Code installieren.** Im Terminal:
   ```
   npm install -g @anthropic-ai/claude-code
   ```
   Beim ersten Start meldest du dich mit dem Konto an, das dir Melvin oder Lea geben.
3. **Die Werkstatt holen.** Im Terminal, in einem Ordner deiner Wahl:
   ```
   git clone <die Adresse, die du bekommen hast> krimi-werkstatt
   cd krimi-werkstatt
   npm ci
   ```
4. **Beim allerersten Start** von `claude` in diesem Ordner fragt Claude, ob du dem Ordner vertraust. Antworte mit **Ja**. Erst dann darf Claude die Vorschau und die Prüfung selbst starten.

## Jedes Mal

1. Ins Terminal, in den Ordner `krimi-werkstatt` gehen und das Neueste holen:
   ```
   git pull
   ```
2. Claude starten:
   ```
   claude
   ```
3. Sag einfach: **„Lass uns am Krimi weiterbauen.“** Claude weiß dann, wo ihr steht, und liest dir vor, falls es eine Rückmeldung von Adrian gibt.
4. Zum Schluss sagst du: **„Speichern und abschicken.“** Claude prüft alles, macht einen Commit und pusht. Du kannst das auch selbst:
   ```
   npm run pruefen
   git add -A
   git commit -m "Was ich gemacht habe"
   git push
   ```

## Zwei Befehle, die du immer benutzen kannst

- `npm run vorschau`: lost einen **Übungsfall** aus und zeigt dir alle 15 Zettel so, wie sie gedruckt würden. Der echte Fall wird erst auf der Fahrt ausgelost, den kennt niemand, auch du nicht.
- `npm run pruefen`: prüft, ob alles zusammenpasst (Länge der Sätze, verbotene Wörter, ob der Fall lösbar bleibt).

## Was wo liegt

| Ordner | Was drin ist | Wer schreibt |
|---|---|---|
| `konzept/` | Dein Gesamtkonzept: Geschichte, Figuren, Ablauf | du mit Claude |
| `ideen/` | Ein Blatt pro Idee (Vorlage in `vorlagen/idee.md`) | du mit Claude |
| `inhalte/content.ts` | Alle Texte, Listen und Zahlen des Krimis | du mit Claude |
| `rueckmeldung/` | Was Adrian zu deinen Ideen sagt | Adrian |
| `katalog/` | Was die App und das Haus alles können | Adrian |
| `src/`, `werkzeug/` | Technik für Vorschau und Prüfung | nicht anfassen |

Viel Spaß, und denk dran: Du spielst selbst mit, also überrasch dich ruhig auch selbst.
