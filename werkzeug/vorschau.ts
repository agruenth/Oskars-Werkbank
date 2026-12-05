import { randomInt } from "node:crypto";
import { derive, say, solvable } from "@/core/domain/krimi/clues";
import { draw } from "@/core/domain/krimi/truth";
import { MOTIVES, PLACES, TIMES } from "@/core/domain/krimi/pools";
import { FERDINAND, NUMBERS, REMARK_OPENINGS, fill } from "@/core/domain/krimi/content";
import { VERDAECHTIGE } from "./verdaechtige";

/**
 * Die Vorschau: lost einen Übungsfall mit ausgedachten Verdächtigen aus und
 * zeigt alle 15 Zettel, wie sie gedruckt würden. Der echte Fall wird erst auf
 * der Fahrt ausgelost; den kennt niemand.
 *
 *   npm run vorschau          neuer Übungsfall
 *   npm run vorschau -- 42    Übungsfall Nummer 42 noch einmal
 */

const arg = process.argv[2];
const seed = arg !== undefined && /^\d+$/.test(arg) ? Number(arg) % 2 ** 32 : randomInt(0, 2 ** 32);
const nameOf = (id: string) => VERDAECHTIGE.find((s) => s.id === id)?.name ?? id;
const truth = draw(seed, VERDAECHTIGE);
const { envelopes, extra } = derive(truth, VERDAECHTIGE);
const DAYS = { 1: "30.12. (ungenau)", 2: "31.12. (deutlich)", 3: "1.1. (klar)" } as const;
const line = "─".repeat(72);

console.log(`\n${line}\nÜBUNGSFALL Nr. ${seed}  (nicht der echte Fall!)\n${line}`);
console.log(`Verdächtige: ${truth.candidates.map(nameOf).join(", ")}\n`);

for (const level of [1, 2, 3] as const) {
  console.log(`── Zettel vom ${DAYS[level]} ──`);
  for (const e of envelopes.filter((x) => x.clue.level === level)) {
    const text = say(e.clue, nameOf);
    console.log(`  Zettel ${String(e.number).padStart(2)}  Code ${e.code}  (${text.length} Zeichen)`);
    console.log(`    ${text}`);
  }
  console.log("");
}

console.log("── So erzählt Herr Ferdinand einen Fund auf dem großen Bildschirm ──");
const first = envelopes[0]!;
console.log(`  ${REMARK_OPENINGS[first.number % REMARK_OPENINGS.length]} ${say(first.clue, nameOf)}\n`);

console.log("── Was Gestalten im Chat erzählen könnten (Beispiele) ──");
for (const clue of extra.slice(0, 3)) console.log(`  ${say(clue, nameOf)}`);
console.log("");

console.log("── Herr Ferdinand im Krimi (Anweisungen an ihn, er spricht sie in eigenen Worten) ──");
console.log(`  hilfsbereit: ${FERDINAND.helpful}`);
console.log(`  ertappt:     ${FERDINAND.caught}`);
console.log(`  Bestechung:  ${fill(FERDINAND.offer, { schweigegeld: String(NUMBERS.hushChips) })}`);
console.log(`  feindselig:  ${FERDINAND.hostile}\n`);

const label = <T extends { id: string }>(list: readonly T[], id: string, key: keyof T) =>
  String(list.find((x) => x.id === id)![key]);
console.log(`${line}\nAuflösung dieses Übungsfalls (nur zum Üben):`);
console.log(`  Wer:   ${nameOf(truth.culprit)}`);
console.log(`  Warum: ${label(MOTIVES, truth.motive, "label")}`);
console.log(`  Wo:    ${label(PLACES, truth.place, "at")}`);
console.log(`  Wann:  ${label(TIMES, truth.time, "label")}`);
console.log(
  `  Mit allen 15 Zetteln eindeutig lösbar: ${solvable(envelopes.map((e) => e.clue), truth.candidates) ? "ja" : "NEIN"}`,
);
console.log(line);
