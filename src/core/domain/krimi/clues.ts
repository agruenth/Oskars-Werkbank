import {
  ENVELOPES,
  MOTIVES,
  PLACES,
  TIMES,
  hourOf,
  type Suspect,
} from "@/core/domain/krimi/pools";
import { pick, rng, shuffle, type Truth } from "@/core/domain/krimi/truth";
import { ALIBIS, CLUE_SENTENCES, fill } from "@/core/domain/krimi/content";

export { ALIBIS };

/**
 * The clues of the case (requirement 0041). A clue is data first: what it
 * rules out or points at. Its words come after, from `say`. Every clue is
 * made from the truth only, so none can contradict another, and `remaining`
 * reads a set of clues as a detective would.
 */

/** 1 vague (30 December), 2 plain (31 December), 3 clear (1 January). */
export type Level = 1 | 2 | 3;

export type Fact =
  | { kind: "notCulprit"; guise: string; alibi: number }
  | { kind: "notMotive"; motive: string }
  | { kind: "notPlace"; place: string }
  | { kind: "notTime"; time: string }
  | { kind: "timeFrom"; order: number }
  | { kind: "timeUntil"; order: number }
  | { kind: "placeOutside"; outside: boolean }
  | { kind: "motiveGroup"; group: "geld" | "herz" }
  | { kind: "isMotive"; motive: string }
  | { kind: "isPlace"; place: string }
  | { kind: "isTime"; time: string }
  /** The clue that catches Herr Ferdinand at the scene: the turn. Rules nothing out. */
  | { kind: "ferdinandThere" };

export interface Clue {
  level: Level;
  fact: Fact;
  /** A guise who saw it, named in the words; never a suspect. */
  witness: string;
}

export interface Envelope {
  /** 1 to 15. */
  number: number;
  clue: Clue;
  /** What the finder types; printed inside. */
  code: string;
}

export interface Derived {
  envelopes: Envelope[];
  /** Clues not in an envelope: for the guises' hints in the chat and the catch-up. */
  extra: Clue[];
}

const CODE_LETTERS = "BCDFGHKLMNPRSTVWXZ";
const CODE_LENGTH = 4;

/**
 * A note that may be an envelope's code: four of its letters, case and
 * spaces aside. Returns the code, or null for any other note.
 */
export function asCode(note: string): string | null {
  const code = note.replace(/\s+/g, "").toUpperCase();
  return code.length === CODE_LENGTH &&
    [...code].every((c) => CODE_LETTERS.includes(c))
    ? code
    : null;
}

/** What a set of clues leaves open, part by part. */
export function remaining(
  clues: readonly Clue[],
  candidates: readonly string[],
) {
  let culprits = [...candidates];
  let motives = MOTIVES.map((m) => m.id);
  let places = PLACES.map((p) => p.id);
  let times = TIMES.map((t) => t.id);
  for (const { fact: f } of clues) {
    if (f.kind === "notCulprit")
      culprits = culprits.filter((c) => c !== f.guise);
    if (f.kind === "notMotive") motives = motives.filter((m) => m !== f.motive);
    if (f.kind === "notPlace") places = places.filter((p) => p !== f.place);
    if (f.kind === "notTime") times = times.filter((t) => t !== f.time);
    if (f.kind === "timeFrom")
      times = times.filter(
        (t) => TIMES.find((w) => w.id === t)!.order >= f.order,
      );
    if (f.kind === "timeUntil")
      times = times.filter(
        (t) => TIMES.find((w) => w.id === t)!.order <= f.order,
      );
    if (f.kind === "placeOutside")
      places = places.filter(
        (p) => PLACES.find((x) => x.id === p)!.outside === f.outside,
      );
    if (f.kind === "motiveGroup")
      motives = motives.filter(
        (m) => MOTIVES.find((x) => x.id === m)!.group === f.group,
      );
    if (f.kind === "isMotive") motives = motives.filter((m) => m === f.motive);
    if (f.kind === "isPlace") places = places.filter((p) => p === f.place);
    if (f.kind === "isTime") times = times.filter((t) => t === f.time);
  }
  return { culprits, motives, places, times };
}

/** Exactly one answer left in every part. */
export function solvable(
  clues: readonly Clue[],
  candidates: readonly string[],
): boolean {
  const r = remaining(clues, candidates);
  return (
    r.culprits.length === 1 &&
    r.motives.length === 1 &&
    r.places.length === 1 &&
    r.times.length === 1
  );
}

/** Holds for the truth: a clue that does not would be a lie. */
export function holds(fact: Fact, truth: Truth): boolean {
  const time = TIMES.find((t) => t.id === truth.time)!;
  const place = PLACES.find((p) => p.id === truth.place)!;
  const motive = MOTIVES.find((m) => m.id === truth.motive)!;
  switch (fact.kind) {
    case "notCulprit":
      return (
        fact.guise !== truth.culprit && truth.candidates.includes(fact.guise)
      );
    case "notMotive":
      return fact.motive !== truth.motive;
    case "notPlace":
      return fact.place !== truth.place;
    case "notTime":
      return fact.time !== truth.time;
    case "timeFrom":
      return time.order >= fact.order;
    case "timeUntil":
      return time.order <= fact.order;
    case "placeOutside":
      return place.outside === fact.outside;
    case "motiveGroup":
      return motive.group === fact.group;
    case "isMotive":
      return fact.motive === truth.motive;
    case "isPlace":
      return fact.place === truth.place;
    case "isTime":
      return fact.time === truth.time;
    case "ferdinandThere":
      return true;
  }
}

/**
 * Makes the clues from the truth: 15 for the envelopes, five a day by level,
 * and the rest for hints and catch-up. All fifteen together solve the case;
 * the fifteen alone already do by 1 January.
 */
export function derive(truth: Truth, suspects: readonly Suspect[]): Derived {
  const next = rng((truth.seed ^ 0x9e3779b9) >>> 0);
  const witnesses = suspects
    .filter((s) => !truth.candidates.includes(s.id))
    .map((s) => s.id);
  const clue = (level: Level, fact: Fact): Clue => ({
    level,
    fact,
    witness: pick(next, witnesses),
  });

  const wrongCulprits = shuffle(
    next,
    truth.candidates.filter((c) => c !== truth.culprit),
  );
  const wrongMotives = shuffle(
    next,
    MOTIVES.map((m) => m.id).filter((m) => m !== truth.motive),
  );
  const wrongPlaces = shuffle(
    next,
    PLACES.map((p) => p.id).filter((p) => p !== truth.place),
  );
  const wrongTimes = shuffle(
    next,
    TIMES.map((t) => t.id).filter((t) => t !== truth.time),
  );
  const alibi = () => Math.floor(next() * ALIBIS.length);
  const not = (guise: string): Fact => ({
    kind: "notCulprit",
    guise,
    alibi: alibi(),
  });

  const order = TIMES.find((t) => t.id === truth.time)!.order;
  const last = TIMES.length - 1;
  // A bound that rules at least one window out: "not before" or "not after".
  const bound: Fact =
    order === 0 || (order < last && next() < 0.5)
      ? {
          kind: "timeUntil",
          order: order + Math.floor(next() * (last - order)),
        }
      : { kind: "timeFrom", order: 1 + Math.floor(next() * order) };

  const day1: Clue[] = [
    clue(1, bound),
    clue(1, {
      kind: "placeOutside",
      outside: PLACES.find((p) => p.id === truth.place)!.outside,
    }),
    clue(1, {
      kind: "motiveGroup",
      group: MOTIVES.find((m) => m.id === truth.motive)!.group,
    }),
    clue(1, not(wrongCulprits[0]!)),
    clue(1, { kind: "notMotive", motive: wrongMotives[0]! }),
  ];
  const day2: Clue[] = [
    clue(2, { kind: "ferdinandThere" }),
    clue(2, not(wrongCulprits[1]!)),
    clue(2, not(wrongCulprits[2]!)),
    clue(2, { kind: "notPlace", place: wrongPlaces[0]! }),
    clue(2, { kind: "notTime", time: wrongTimes[0]! }),
  ];
  const day3: Clue[] = [
    clue(3, { kind: "isTime", time: truth.time }),
    clue(3, { kind: "isPlace", place: truth.place }),
    clue(3, { kind: "isMotive", motive: truth.motive }),
    clue(3, not(wrongCulprits[3]!)),
    clue(3, { kind: "notPlace", place: wrongPlaces[1]! }),
  ];
  const inEnvelopes = [...day1, ...day2, ...day3];
  if (inEnvelopes.length !== ENVELOPES)
    throw new Error("Die Umschläge gehen nicht auf.");

  // The numbers on the envelopes do not tell the level.
  const numbers = shuffle(
    next,
    Array.from({ length: ENVELOPES }, (_, i) => i + 1),
  );
  // A code alone finds its envelope (typed as a note), so no two share one.
  const codes = new Set<string>();
  const drawCode = (): string => {
    const code = Array.from({ length: CODE_LENGTH }, () =>
      pick(next, [...CODE_LETTERS]),
    ).join("");
    if (codes.has(code)) return drawCode();
    codes.add(code);
    return code;
  };
  const envelopes = inEnvelopes
    .map((c, i) => ({ number: numbers[i]!, clue: c, code: drawCode() }))
    .sort((a, b) => a.number - b.number);

  // Everything else that is true, as plain clues told by other witnesses.
  const extra: Clue[] = [
    ...wrongCulprits.map((g) => clue(2, not(g))),
    ...wrongMotives
      .slice(1)
      .map((motive) => clue(2, { kind: "notMotive", motive })),
    ...wrongPlaces
      .slice(2)
      .map((place) => clue(2, { kind: "notPlace", place })),
    ...wrongTimes.slice(1).map((time) => clue(2, { kind: "notTime", time })),
  ];
  return { envelopes, extra };
}

/** "Der Kapitän" in the middle of a sentence: "der Kapitän". */
const mid = (name: string) =>
  name.replace(/^(Der|Die|Das) /, (a) => a.toLowerCase());

const endHour = (order: number) =>
  order === 3 ? "Mitternacht" : order === 4 ? "1 Uhr" : `${21 + order} Uhr`;

const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The words of a clue, from the sentences in content.ts. `nameOf` gives a guise's name with its article. */
export function say(clue: Clue, nameOf: (id: string) => string): string {
  const w = nameOf(clue.witness);
  const f = clue.fact;
  const vague = clue.level === 1;
  const s = CLUE_SENTENCES;
  const witness = { Zeuge: w, zeuge: mid(w) };
  const motive = (id: string) => MOTIVES.find((m) => m.id === id)!.label;
  const place = (id: string) => PLACES.find((p) => p.id === id)!.at;
  const time = (id: string) => TIMES.find((t) => t.id === id)!.label;
  switch (f.kind) {
    case "notCulprit": {
      const suspect = nameOf(f.guise);
      return fill(vague ? s.notCulprit.vague : s.notCulprit.plain, {
        ...witness,
        Verdaechtiger: suspect,
        verdaechtiger: mid(suspect),
        alibi: ALIBIS[f.alibi]!,
      });
    }
    case "notMotive":
      return fill(vague ? s.notMotive.vague : s.notMotive.plain, {
        ...witness,
        motiv: motive(f.motive),
      });
    case "notPlace":
      return fill(s.notPlace, { ...witness, ort: place(f.place) });
    case "notTime":
      return fill(s.notTime, {
        ...witness,
        Zeit: upper(time(f.time)),
        zeit: time(f.time),
      });
    case "timeFrom":
      return fill(s.timeFrom, { stunde: hourOf(TIMES[f.order]!) });
    case "timeUntil":
      return fill(s.timeUntil, { bis: endHour(f.order) });
    case "placeOutside":
      return f.outside ? s.placeOutside.outside : s.placeOutside.inside;
    case "motiveGroup":
      return s.motiveGroup[f.group];
    case "isMotive":
      return fill(s.isMotive, { motiv: motive(f.motive) });
    case "isPlace":
      return fill(s.isPlace, { ort: place(f.place) });
    case "isTime":
      return fill(s.isTime, { Zeit: upper(time(f.time)), zeit: time(f.time) });
    case "ferdinandThere":
      return s.ferdinandThere;
  }
}

/** From which day the app tells where an envelope of this level lies. */
export const RELEASE: Record<Level, string> = {
  1: "2026-12-30",
  2: "2026-12-31",
  3: "2027-01-01",
};

export const released = (level: Level, day: string) => day >= RELEASE[level];

/**
 * The two leads that film 6 hints at (owner, 2026-11-24): one for the kitchen,
 * one for the house. Each rules something out and is true of the truth; they
 * read as jottings, never as a case's clue. The same for every guest.
 */
export function filmLeads(truth: Truth): { kitchen: string; house: string } {
  const next = rng((truth.seed ^ 0x6b17c4e5) >>> 0);
  const motive = pick(
    next,
    MOTIVES.filter((m) => m.id !== truth.motive),
  );
  const order = TIMES.find((t) => t.id === truth.time)!.order;
  // An hour at which he still lived: the start of the murder's window or of one before it.
  const alive = TIMES[Math.floor(next() * (order + 1))]!;
  return {
    kitchen: `Die alte Köchin meinte neulich: Um ${motive.label} ging es dem Hausherrn nie.`,
    house: `Die Standuhr im Flur: Um ${hourOf(alive)} war der Hausherr noch auf.`,
  };
}
