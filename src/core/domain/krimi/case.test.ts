import { describe, expect, it } from "vitest";
import {
  AccusationSchema,
  rightParts,
  stageFor,
} from "@/core/domain/krimi/case";
import type { Truth } from "@/core/domain/krimi/truth";

/** A made-up truth; never the live one. */
const TRUTH: Truth = {
  seed: 1,
  candidates: ["a", "b", "c", "d", "e"],
  culprit: "c",
  motive: "erbschaft",
  place: "steg",
  time: "22",
};

describe("Herr Ferdinand's stage", () => {
  it("stays helpful until the guest found the turn, then moves one step per question and never back", () => {
    expect(stageFor("helpful", false)).toEqual({
      now: "helpful",
      after: "helpful",
    });
    expect(stageFor("helpful", true)).toEqual({
      now: "caught",
      after: "offer",
    });
    expect(stageFor("offer", true)).toEqual({ now: "offer", after: "hostile" });
    expect(stageFor("hostile", true)).toEqual({
      now: "hostile",
      after: "hostile",
    });
    expect(stageFor("hostile", false)).toEqual({
      now: "hostile",
      after: "hostile",
    });
  });
});

describe("an accusation", () => {
  it("counts the right parts without saying which", () => {
    expect(
      rightParts(
        { culprit: "c", motive: "erbschaft", place: "steg", time: "22" },
        TRUTH,
      ),
    ).toBe(4);
    expect(
      rightParts(
        { culprit: "a", motive: "erbschaft", place: "weinkeller", time: "22" },
        TRUTH,
      ),
    ).toBe(2);
    expect(
      rightParts(
        { culprit: "a", motive: "ehre", place: "weinkeller", time: "00" },
        TRUTH,
      ),
    ).toBe(0);
  });

  it("takes only values of the lists", () => {
    expect(
      AccusationSchema.safeParse({
        culprit: "c",
        motive: "erbschaft",
        place: "steg",
        time: "22",
      }).success,
    ).toBe(true);
    expect(
      AccusationSchema.safeParse({
        culprit: "c",
        motive: "langeweile",
        place: "steg",
        time: "22",
      }).success,
    ).toBe(false);
    expect(
      AccusationSchema.safeParse({
        culprit: "",
        motive: "erbschaft",
        place: "steg",
        time: "22",
      }).success,
    ).toBe(false);
  });
});
