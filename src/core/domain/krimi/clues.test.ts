import { describe, expect, it } from "vitest";
import {
  asCode,
  derive,
  filmLeads,
  holds,
  released,
  remaining,
  say,
  solvable,
} from "@/core/domain/krimi/clues";
import {
  CANDIDATES,
  ENVELOPES,
  MOTIVES,
  TIMES,
  hourOf,
  type Suspect,
} from "@/core/domain/krimi/pools";
import { draw } from "@/core/domain/krimi/truth";

/** Made-up guises for the tests; the real ones come from the composition. */
const SUSPECTS: Suspect[] = Array.from({ length: 17 }, (_, i) => ({
  id: `g${i}`,
  name: `Der Zeuge ${i}`,
}));
const nameOf = (id: string) => SUSPECTS.find((s) => s.id === id)!.name;
const SEEDS = Array.from({ length: 800 }, (_, i) => i * 7919 + 1);

describe("the truth", () => {
  it("is the same for the same seed and draws five suspects with the culprit among them", () => {
    expect(draw(42, SUSPECTS)).toEqual(draw(42, SUSPECTS));
    for (const seed of SEEDS.slice(0, 200)) {
      const t = draw(seed, SUSPECTS);
      expect(new Set(t.candidates).size).toBe(CANDIDATES);
      expect(t.candidates).toContain(t.culprit);
    }
  });

  it("refuses to draw from too few guises", () => {
    expect(() => draw(1, SUSPECTS.slice(0, 6))).toThrow();
  });
});

describe("the clues, over many draws", () => {
  it("are all true, number 15 envelopes, and the envelopes alone solve the case", () => {
    for (const seed of SEEDS) {
      const truth = draw(seed, SUSPECTS);
      const { envelopes, extra } = derive(truth, SUSPECTS);
      expect(envelopes.map((e) => e.number)).toEqual(
        Array.from({ length: ENVELOPES }, (_, i) => i + 1),
      );
      for (const c of [...envelopes.map((e) => e.clue), ...extra]) {
        expect(holds(c.fact, truth), `${seed} ${JSON.stringify(c.fact)}`).toBe(
          true,
        );
        expect(truth.candidates).not.toContain(c.witness);
      }
      const all = envelopes.map((e) => e.clue);
      expect(solvable(all, truth.candidates), String(seed)).toBe(true);
      expect(remaining(all, truth.candidates)).toEqual({
        culprits: [truth.culprit],
        motives: [truth.motive],
        places: [truth.place],
        times: [truth.time],
      });
    }
  });

  it("do not solve the case with the vague ones alone, and get clearer by the day", () => {
    for (const seed of SEEDS.slice(0, 300)) {
      const truth = draw(seed, SUSPECTS);
      const clues = derive(truth, SUSPECTS).envelopes.map((e) => e.clue);
      const levels = [1, 2, 3].map(
        (l) => clues.filter((c) => c.level === l).length,
      );
      expect(levels).toEqual([5, 5, 5]);
      expect(
        solvable(
          clues.filter((c) => c.level === 1),
          truth.candidates,
        ),
      ).toBe(false);
      expect(
        solvable(
          clues.filter((c) => c.level < 3),
          truth.candidates,
        ),
      ).toBe(false);
      expect(
        clues.filter((c) => c.fact.kind === "ferdinandThere"),
      ).toHaveLength(1);
    }
  });

  it("each have a four-letter code, and the extra ones rule out every wrong suspect again", () => {
    const truth = draw(7, SUSPECTS);
    const { envelopes, extra } = derive(truth, SUSPECTS);
    for (const e of envelopes) {
      expect(e.code).toMatch(/^[A-Z]{4}$/);
      expect(
        asCode(` ${e.code.toLowerCase().slice(0, 2)} ${e.code.slice(2)} `),
      ).toBe(e.code);
    }
    expect(solvable([...extra], truth.candidates)).toBe(false);
    expect(remaining(extra, truth.candidates).culprits).toEqual([
      truth.culprit,
    ]);
  });

  it("say something for every fact, in one or two short sentences", () => {
    for (const seed of SEEDS.slice(0, 200)) {
      const truth = draw(seed, SUSPECTS);
      const { envelopes, extra } = derive(truth, SUSPECTS);
      for (const c of [...envelopes.map((e) => e.clue), ...extra]) {
        const text = say(c, nameOf);
        expect(text.length).toBeGreaterThan(20);
        expect(text.length).toBeLessThan(220);
        expect(text).not.toMatch(/undefined|\$\{/);
      }
    }
  });
});

describe("release by day", () => {
  it("tells the vague envelopes from the 30th, the plain from the 31st, the clear from the 1st", () => {
    expect([released(1, "2026-12-29"), released(1, "2026-12-30")]).toEqual([
      false,
      true,
    ]);
    expect([released(2, "2026-12-30"), released(2, "2026-12-31")]).toEqual([
      false,
      true,
    ]);
    expect([released(3, "2026-12-31"), released(3, "2027-01-01")]).toEqual([
      false,
      true,
    ]);
  });
});

describe("the film's two leads", () => {
  it("are true, rule something out, and read as jottings, for every draw", () => {
    for (const seed of SEEDS) {
      const truth = draw(seed, SUSPECTS);
      const { kitchen, house } = filmLeads(truth);
      expect(filmLeads(truth)).toEqual({ kitchen, house });
      // The kitchen names a motive, and never the true one.
      const named = MOTIVES.filter((m) => kitchen.includes(`Um ${m.label} `));
      expect(named, kitchen).toHaveLength(1);
      expect(named[0]!.id).not.toBe(truth.motive);
      // The house names an hour no later than the start of the murder's window.
      const order = TIMES.find((t) => t.id === truth.time)!.order;
      const hour = TIMES.filter((t) => house.includes(`Um ${hourOf(t)} `));
      expect(hour, house).toHaveLength(1);
      expect(hour[0]!.order).toBeLessThanOrEqual(order);
      for (const text of [kitchen, house])
        expect(text).not.toMatch(/Hinweis|Fall|Umschlag|Indiz/);
    }
  });
});

describe("the envelopes' codes", () => {
  it("are unique within a case, so a code alone finds its envelope", () => {
    for (const seed of SEEDS) {
      const { envelopes } = derive(draw(seed, SUSPECTS), SUSPECTS);
      expect(new Set(envelopes.map((e) => e.code)).size).toBe(envelopes.length);
    }
  });

  it("are told apart from ordinary notes", () => {
    expect(asCode("Bier")).toBeNull();
    expect(asCode("Die Nachbarin war nervös")).toBeNull();
    expect(asCode("BCDFG")).toBeNull();
    expect(asCode("bcdf")).toBe("BCDF");
  });
});
