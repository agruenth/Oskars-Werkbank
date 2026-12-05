import { describe, expect, it } from "vitest";
import {
  REMARK_GAP_MS,
  REMARK_OPENINGS,
  remarksDue,
} from "@/core/domain/krimi/remarks";

const t0 = new Date("2026-12-30T18:00:00Z");
const at = (minutes: number) => new Date(t0.getTime() + minutes * 60_000);

describe("Herr Ferdinand's remarks about the case", () => {
  it("retell found envelopes in the order found, at most one an hour, none before it is due", () => {
    const firsts = [
      { number: 7, text: "Es geschah nicht im Keller.", at: at(10) },
      { number: 3, text: "Der Kapitän war es nicht.", at: at(0) },
      { number: 9, text: "Geld war es nicht.", at: at(200) },
    ];
    const due = remarksDue(firsts, at(250));
    expect(due.map((r) => r.key)).toEqual(["remark:3", "remark:7", "remark:9"]);
    expect(due.map((r) => r.at.getTime())).toEqual([
      at(0).getTime(),
      at(60).getTime(),
      at(200).getTime(),
    ]);
    expect(due[1]!.text).toMatch(/Es geschah nicht im Keller\.$/);
    expect(remarksDue(firsts, at(59)).map((r) => r.key)).toEqual(["remark:3"]);
    expect(REMARK_GAP_MS).toBe(60 * 60_000);
  });

  it("has nothing to say before the first find", () => {
    expect(remarksDue([], at(500))).toEqual([]);
  });

  it("never opens with a word that gives the game away", () => {
    for (const opening of REMARK_OPENINGS)
      expect(opening).not.toMatch(/Hinweis|Fall|Umschlag|Indiz/);
  });
});
