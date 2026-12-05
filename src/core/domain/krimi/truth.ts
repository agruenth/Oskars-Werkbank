import {
  CANDIDATES,
  MOTIVES,
  PLACES,
  TIMES,
  type Suspect,
} from "@/core/domain/krimi/pools";

/**
 * The hidden truth of the case (requirement 0041). Drawn once, on the
 * server, from a seed of the server's random source. Nothing in the code
 * says which it is; tests use fixed seeds.
 */
export interface Truth {
  seed: number;
  /** The suspects, in the order they were drawn. */
  candidates: string[];
  culprit: string;
  motive: string;
  place: string;
  time: string;
}

/** A small, fixed random number source (mulberry32): the same seed gives the same case. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const pick = <T>(next: () => number, from: readonly T[]): T =>
  from[Math.floor(next() * from.length)]!;

export function shuffle<T>(next: () => number, from: readonly T[]): T[] {
  const out = [...from];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Draws the truth. `suspects` must hold at least the candidates and some witnesses. */
export function draw(seed: number, suspects: readonly Suspect[]): Truth {
  if (suspects.length < CANDIDATES + 3)
    throw new Error("Zu wenige Gestalten für einen Fall.");
  const next = rng(seed);
  const candidates = shuffle(
    next,
    suspects.map((s) => s.id),
  ).slice(0, CANDIDATES);
  return {
    seed,
    candidates,
    culprit: pick(next, candidates),
    motive: pick(next, MOTIVES).id,
    place: pick(next, PLACES).id,
    time: pick(next, TIMES).id,
  };
}
