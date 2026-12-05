import { NUMBERS, REMARK_OPENINGS } from "@/core/domain/krimi/content";

/**
 * Herr Ferdinand's remarks about the case on the big screen (owner,
 * 2026-11-25). He retells, now and then, what a guest has already found, so
 * the big screen shows no clue before a guest found it (requirement 0041).
 * Each remark lands in every playing guest's notes at the moment it is due.
 */

export { REMARK_OPENINGS };

/** At most one remark an hour (content.ts). */
export const REMARK_GAP_MS = NUMBERS.remarkGapMinutes * 60_000;

export interface Remark {
  key: string;
  /** The envelope retold, so that its finder is not told twice. */
  number: number;
  text: string;
  at: Date;
}

/**
 * The remarks due by `now`: one per envelope, in the order they were first
 * found, each at its first find or an hour after the one before, whichever
 * is later. `firsts` holds each found envelope once with its first find.
 */
export function remarksDue(
  firsts: ReadonlyArray<{ number: number; text: string; at: Date }>,
  now: Date,
): Remark[] {
  const out: Remark[] = [];
  let last = -Infinity;
  for (const first of [...firsts].sort(
    (a, b) => a.at.getTime() - b.at.getTime() || a.number - b.number,
  )) {
    const at = Math.max(first.at.getTime(), last + REMARK_GAP_MS);
    if (at > now.getTime()) break;
    last = at;
    const opening = REMARK_OPENINGS[first.number % REMARK_OPENINGS.length]!;
    out.push({
      key: `remark:${first.number}`,
      number: first.number,
      text: `${opening} ${first.text}`,
      at: new Date(at),
    });
  }
  return out;
}
