import { z } from "zod";
import { MOTIVES, PLACES, TIMES } from "@/core/domain/krimi/pools";
import type { Truth } from "@/core/domain/krimi/truth";
import { NUMBERS } from "@/core/domain/krimi/content";

/**
 * The rules of the case around the clues (requirement 0041, the owner's
 * answers of 2026-11-24): Herr Ferdinand's stage per guest, the accusation,
 * and what the solver gets.
 */

/** Accusations per guest; after the third wrong one the guest only helps a team. */
export const ACCUSATIONS = NUMBERS.accusations;
/** Herr Ferdinand pays the solver to keep quiet. */
export const HUSH_CHIPS = NUMBERS.hushChips;
/** The police pay the solver for handing him over. */
export const POLICE_CHIPS = NUMBERS.policeChips;
/** Wrong codes per guest and day, so that nobody guesses envelopes. */
export const CODE_MISSES_PER_DAY = NUMBERS.codeMissesPerDay;

/**
 * Herr Ferdinand towards one guest. Helpful until the guest finds the clue
 * that puts him at the scene; then caught (a guise defends him); then he
 * offers hush money; then hostile. It never steps back.
 */
export const STAGES = ["helpful", "caught", "offer", "hostile"] as const;
export type Stage = (typeof STAGES)[number];

/**
 * The stage for the guest's next question, and the one stored after it.
 * Each question after the catch moves one step on.
 */
export function stageFor(
  stored: Stage,
  foundTurn: boolean,
): { now: Stage; after: Stage } {
  if (stored === "helpful")
    return foundTurn
      ? { now: "caught", after: "offer" }
      : { now: "helpful", after: "helpful" };
  if (stored === "offer") return { now: "offer", after: "hostile" };
  return { now: stored, after: stored };
}

export const AccusationSchema = z.object({
  culprit: z.string("Wer war es?").min(1, "Wer war es?"),
  motive: z.enum(MOTIVES.map((m) => m.id) as [string, ...string[]], "Warum?"),
  place: z.enum(PLACES.map((p) => p.id) as [string, ...string[]], "Wo?"),
  time: z.enum(TIMES.map((t) => t.id) as [string, ...string[]], "Wann?"),
});
export type Accusation = z.infer<typeof AccusationSchema>;

/** How many of the four parts are right. Says nothing about which. */
export const rightParts = (a: Accusation, t: Truth) =>
  [
    a.culprit === t.culprit,
    a.motive === t.motive,
    a.place === t.place,
    a.time === t.time,
  ].filter(Boolean).length;

export type Outcome = "hush" | "police";
export const OUTCOME_CHIPS: Record<Outcome, number> = {
  hush: HUSH_CHIPS,
  police: POLICE_CHIPS,
};
