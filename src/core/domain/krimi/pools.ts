import type { TimeWindow } from "@/core/domain/krimi/content";

/**
 * What the case can be made of (requirement 0041). Which of these is the
 * truth is drawn on the server at the start and stands nowhere in the code:
 * these lists alone do not tell the case.
 *
 * The house is the one the group stays in; its owner in the story is a
 * made-up person.
 */

// The lists live in content.ts, so the krimi workshop can change them as one file.
export { MOTIVES, PLACES, TIMES } from "@/core/domain/krimi/content";
export type { Motive, Place, TimeWindow } from "@/core/domain/krimi/content";

/** The full hour a window starts at, for "vor"/"nach" sentences. */
export const hourOf = (t: TimeWindow) =>
  t.order === 4 ? "Mitternacht" : `${20 + t.order} Uhr`;

/** How many guises are suspects. */
export const CANDIDATES = 5;
/** How many envelopes Adrian hides. */
export const ENVELOPES = 15;

/**
 * A guise that may be named in the case: a suspect or a witness. The
 * composition hands in only guises that are no guests of the trip and whose
 * name does not wake them, so that naming them never says how to find them
 * (owner, 2026-11-24).
 */
export interface Suspect {
  id: string;
  /** "Der Kapitän": with its article, as the collection shows it. */
  name: string;
}
