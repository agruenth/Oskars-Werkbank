import { describe, expect, it } from "vitest";
import {
  ALIBIS,
  CLUE_SENTENCES,
  FERDINAND,
  MOTIVES,
  NUMBERS,
  NUMBER_RANGES,
  PLACES,
  REMARK_OPENINGS,
  TIMES,
  VERDICT,
  fill,
} from "@/core/domain/krimi/content";

/**
 * The case's words, lists and numbers (requirement 0056): what the krimi
 * workshop may change, and the bounds the app relies on. The same file runs
 * in the workshop as `npm run pruefen`; that clues stay true and solvable is
 * held by clues.test.ts.
 */

/** Words that make a jotting read as a game's clue (requirement 0043). */
const GIVE_AWAY = /\b(Hinweis\w*|Fall|Umschl\w*|Indiz\w*)\b/i;

/** What the printer's font can draw (WinAnsi, sheets.pdf.ts): Latin-1 and a few typographic marks. */
const PRINTABLE = /^[\x20-\x7E\xA0-\xFF€‚„…‘’“”–—]*$/;

/** The placeholders each sentence may use. */
const ALLOWED: Record<string, readonly string[]> = {
  "notCulprit.vague": ["Zeuge", "zeuge", "Verdaechtiger", "verdaechtiger", "alibi"],
  "notCulprit.plain": ["Zeuge", "zeuge", "Verdaechtiger", "verdaechtiger", "alibi"],
  "notMotive.vague": ["Zeuge", "zeuge", "motiv"],
  "notMotive.plain": ["Zeuge", "zeuge", "motiv"],
  notPlace: ["Zeuge", "zeuge", "ort"],
  notTime: ["Zeuge", "zeuge", "Zeit", "zeit"],
  timeFrom: ["stunde"],
  timeUntil: ["bis"],
  "placeOutside.outside": [],
  "placeOutside.inside": [],
  "motiveGroup.geld": [],
  "motiveGroup.herz": [],
  isMotive: ["motiv"],
  isPlace: ["ort"],
  isTime: ["Zeit", "zeit"],
  ferdinandThere: [],
};

/** Every clue sentence by its path, e.g. "notCulprit.plain". */
const sentences: ReadonlyArray<readonly [string, string]> = Object.entries(
  CLUE_SENTENCES as Record<string, string | Record<string, string>>,
).flatMap(([kind, value]): Array<readonly [string, string]> =>
  typeof value === "string"
    ? [[kind, value]]
    : Object.entries(value).map(([form, text]) => [`${kind}.${form}`, text] as const),
);

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!);

/** Everything that may reach a guest's notes, the big screen or the paper. */
const shown = [
  ...sentences.map(([, text]) => text),
  ...REMARK_OPENINGS,
  ...ALIBIS,
  ...MOTIVES.map((m) => m.label),
  ...PLACES.map((p) => p.at),
  ...TIMES.map((t) => t.label),
  ...Object.values(VERDICT),
];

describe("the case's words, lists and numbers (requirement 0056)", () => {
  it("keeps every number within its range", () => {
    for (const [key, value] of Object.entries(NUMBERS)) {
      const [low, high] = NUMBER_RANGES[key as keyof typeof NUMBERS];
      expect(Number.isInteger(value), key).toBe(true);
      expect(value, key).toBeGreaterThanOrEqual(low);
      expect(value, key).toBeLessThanOrEqual(high);
    }
  });

  it("has at least two motives of each group and two places on each side, all with distinct ids", () => {
    for (const group of ["geld", "herz"] as const)
      expect(MOTIVES.filter((m) => m.group === group).length, group).toBeGreaterThanOrEqual(2);
    for (const outside of [true, false])
      expect(PLACES.filter((p) => p.outside === outside).length).toBeGreaterThanOrEqual(2);
    expect(new Set(MOTIVES.map((m) => m.id)).size).toBe(MOTIVES.length);
    expect(new Set(PLACES.map((p) => p.id)).size).toBe(PLACES.length);
  });

  it("keeps the five time windows from 20 to 1 o'clock, in order", () => {
    expect(TIMES.map((t) => [t.id, t.order])).toEqual([
      ["20", 0],
      ["21", 1],
      ["22", 2],
      ["23", 3],
      ["00", 4],
    ]);
  });

  it("has alibis and exactly five openings for the big screen", () => {
    expect(ALIBIS.length).toBeGreaterThanOrEqual(1);
    expect(REMARK_OPENINGS).toHaveLength(5);
  });

  it("uses in each sentence only the placeholders that sentence has", () => {
    expect(sentences.map(([path]) => path).sort()).toEqual(Object.keys(ALLOWED).sort());
    for (const [path, text] of sentences)
      for (const name of placeholders(text)) expect(ALLOWED[path], `${path}: {${name}}`).toContain(name);
    expect(placeholders(FERDINAND.offer)).toContain("schweigegeld");
    for (const text of [FERDINAND.helpful, FERDINAND.caught, FERDINAND.hostile])
      expect(placeholders(text)).toEqual([]);
    expect(placeholders(VERDICT.moreTries)).toEqual(["anzahl"]);
  });

  it("says nothing that reads as a game's clue, and only what the printer can draw", () => {
    for (const text of shown) {
      expect(text, text).not.toMatch(GIVE_AWAY);
      expect(text, text).toMatch(PRINTABLE);
      expect(text.trim(), text).toBe(text);
      expect(text.length, text).toBeGreaterThan(0);
    }
  });

  it("fills placeholders and refuses an unknown one", () => {
    expect(fill("Um {stunde} lebte er.", { stunde: "22 Uhr" })).toBe("Um 22 Uhr lebte er.");
    expect(() => fill("Um {stunde} lebte {wer}.", { stunde: "22 Uhr" })).toThrow("{wer}");
  });
});
