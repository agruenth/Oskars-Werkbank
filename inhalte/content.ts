/**
 * Everything of the case that is words, lists and numbers (requirement 0056),
 * in one place so the krimi workshop can change it as one file. The rules
 * that use it live in pools.ts, clues.ts, case.ts, remarks.ts and verdict.ts.
 *
 * Für die Werkstatt: Hier steht alles, was am Krimi Text, Liste oder Zahl
 * ist. Die Lösung steht hier nicht und nirgends: Der Server lost sie beim
 * Start aus diesen Listen aus.
 *
 * Platzhalter in den Sätzen (in geschweiften Klammern):
 * - {Zeuge} / {zeuge}: wer es gesehen hat, mit Artikel. Groß am Satzanfang
 *   („Der Kapitän“), klein mitten im Satz („der Kapitän“).
 * - {Verdaechtiger} / {verdaechtiger}: ein Verdächtiger, genauso.
 * - {alibi}: was der Verdächtige die ganze Nacht gemacht hat (aus ALIBIS).
 * - {motiv}: das Motiv, so wie es unter MOTIVES steht.
 * - {ort}: der Ort, so wie unter PLACES bei „at“.
 * - {Zeit} / {zeit}: das Zeitfenster („Zwischen 22 und 23 Uhr“).
 * - {stunde}: die volle Stunde, zu der das Fenster beginnt („22 Uhr“).
 * - {bis}: die volle Stunde, zu der es endet („23 Uhr“).
 * - {schweigegeld}: die Chips, die Herr Ferdinand bietet.
 * Ein Satz darf nur die Platzhalter nutzen, die bei ihm stehen.
 */

export interface Motive {
  /** Bleibt, wie es ist: Laufende Fälle merken sich diese Kennung. */
  id: string;
  /** „Spielschulden“: steht so in den Sätzen. */
  label: string;
  /** Geld oder Herz: Ein Hinweis am ersten Tag verrät nur die Gruppe. */
  group: "geld" | "herz";
}

export interface Place {
  id: string;
  /** „im Weinkeller“: wie es im Satz nach „es geschah“ steht. */
  at: string;
  /** Draußen oder drinnen: Ein Hinweis am ersten Tag verrät nur das. */
  outside: boolean;
}

export interface TimeWindow {
  id: string;
  /** Stunden seit 20 Uhr: 0 bis 4. */
  order: number;
  /** „zwischen 22 und 23 Uhr“ */
  label: string;
}

/** Warum es geschah. Mindestens zwei je Gruppe. */
export const MOTIVES: readonly Motive[] = [
  { id: "spielschulden", label: "Spielschulden", group: "geld" },
  { id: "erbschaft", label: "die Erbschaft", group: "geld" },
  { id: "versicherung", label: "eine Lebensversicherung", group: "geld" },
  { id: "eifersucht", label: "Eifersucht", group: "herz" },
  { id: "verschmaeht", label: "verschmähte Liebe", group: "herz" },
  { id: "ehre", label: "gekränkte Ehre", group: "herz" },
];

/** Wo es geschah. Mindestens zwei drinnen und zwei draußen. */
export const PLACES: readonly Place[] = [
  { id: "weinkeller", at: "im Kellerraum", outside: false },
  { id: "bibliothek", at: "vor dem Bücherregal", outside: false },
  { id: "spielzimmer", at: "im Spielzimmer", outside: false },
  { id: "whirlpool", at: "am Whirlpool", outside: true },
  { id: "steg", at: "auf dem Steg", outside: true },
  { id: "holzlager", at: "im Holzlager", outside: true },
];

/** Wann es geschah: genau fünf Fenster von 20 bis 1 Uhr. Nur die Wörter dürfen sich ändern. */
export const TIMES: readonly TimeWindow[] = [
  { id: "20", order: 0, label: "zwischen 20 und 21 Uhr" },
  { id: "21", order: 1, label: "zwischen 21 und 22 Uhr" },
  { id: "22", order: 2, label: "zwischen 22 und 23 Uhr" },
  { id: "23", order: 3, label: "zwischen 23 Uhr und Mitternacht" },
  { id: "00", order: 4, label: "zwischen Mitternacht und 1 Uhr" },
];

/** Was ein Verdächtiger, der es nicht war, die ganze Nacht gemacht hat. Beliebig viele. */
export const ALIBIS: readonly string[] = [
  "die ganze Nacht Kartoffeln geschält",
  "bis zum Morgen schnarchend im Ohrensessel gelegen",
  "die ganze Nacht einen falschen Schnurrbart gekämmt",
  "bis in die Früh Socken gestopft",
  "die ganze Nacht ein Puzzle mit tausend Teilen gelegt",
  "bis zum Morgengrauen Briefe an die Tante geschrieben",
];

/**
 * Die Sätze auf den Zetteln. Tag 1 ist ungenau („vague“), ab Tag 2 deutlich
 * („plain“). Jeder fertige Satz hat 20 bis 220 Zeichen, keine Emojis (die
 * Druckerschrift kann sie nicht) und nie die Wörter „Hinweis“, „Fall“,
 * „Umschlag“ oder „Indiz“.
 */
export const CLUE_SENTENCES = {
  /** Ein Verdächtiger war es nicht. {Zeuge}, {Verdaechtiger}, {alibi} */
  notCulprit: {
    vague: "Angeblich hat {verdaechtiger} {alibi}. Dann war es {verdaechtiger} wohl nicht.",
    plain: "{Zeuge} schwört: {Verdaechtiger} hat {alibi}. {Verdaechtiger} kann es nicht gewesen sein.",
  },
  /** Ein Motiv war es nicht. {Zeuge}, {motiv} */
  notMotive: {
    vague: "Wer den Hausherrn kannte, winkt ab: Um {motiv} ging es bestimmt nicht.",
    plain: "{Zeuge} weiß es genau: {motiv} war nicht das Motiv.",
  },
  /** Ein Ort war es nicht. {Zeuge}, {ort} */
  notPlace: "{Zeuge} war die ganze Nacht {ort} und hat dort niemanden gesehen. Dort geschah es nicht.",
  /** Ein Zeitfenster war es nicht. {Zeuge}, {Zeit} */
  notTime: "{Zeit} saß der Hausherr noch quicklebendig am Kamin, sagt {zeuge}.",
  /** Nicht vor dieser Stunde. {stunde} */
  timeFrom: "Um {stunde} hat der Hausherr noch gelebt, so viel ist sicher.",
  /** Nicht nach dieser Stunde. {bis} */
  timeUntil: "Um {bis} war der Hausherr schon tot.",
  /** Draußen oder drinnen. */
  placeOutside: {
    outside: "Am Mantel des Hausherrn hingen Tannennadeln. Es geschah wohl unter freiem Himmel.",
    inside: "Der Mantel des Hausherrn hing trocken am Haken. Es geschah wohl unter einem Dach.",
  },
  /** Geld oder Herz. */
  motiveGroup: {
    geld: "Wer den Hausherrn kannte, sagt: Wenn ihm jemand etwas antat, dann ging es ums Geld.",
    herz: "Wer den Hausherrn kannte, sagt: Wenn ihm jemand etwas antat, dann aus dem Herzen heraus, nicht ums Geld.",
  },
  /** Das Motiv, am dritten Tag. {motiv} */
  isMotive: "In einer Manteltasche fand sich ein Brief, der alles erklärt. Das Motiv: {motiv}.",
  /** Der Ort, am dritten Tag. {ort} */
  isPlace: "Die Spuren sind eindeutig: Es geschah {ort}.",
  /** Die Zeit, am dritten Tag. {zeit} */
  isTime: "Die Taschenuhr des Hausherrn blieb {zeit} stehen. Da geschah es.",
  /** Die Wende am zweiten Tag: ein Fund, der auf Herrn Ferdinand zeigt. Muss zu FERDINAND.caught passen. */
  ferdinandThere: "Am Tatort lag ein goldener Casino-Chip, darauf eingraviert: Ferdinand. Solche Chips verteilt nur einer im Haus.",
} as const;

/** Wie Herr Ferdinand auf dem großen Bildschirm einen gefundenen Zettel weitererzählt. Genau fünf. */
export const REMARK_OPENINGS: readonly string[] = [
  "Pfennig hat mir zugeschnurrt:",
  "Haltet euch fest:",
  "Na servas, Neuigkeiten:",
  "Psst, aber nicht weitersagen:",
  "Ich sag's ja nur ungern, aber:",
];

/**
 * Wie sich Herr Ferdinand im Chat gibt, Stufe für Stufe. Das ist eine
 * Anweisung an ihn, nicht sein Satz: Er spricht sie in eigenen Worten.
 * „caught“ muss zum Fund in CLUE_SENTENCES.ferdinandThere passen.
 */
export const FERDINAND = {
  /** Bevor der Gast den Fund hat. */
  helpful:
    "Du bist in dem Fall hilfsbereit und eifrig, ganz der ergebene Diener, und ermunterst den Gast zum Suchen.",
  /** Die erste Frage nach dem Fund. */
  caught:
    "Der Gast hat am Tatort einen goldenen Casino-Chip mit deinem eingravierten Namen gefunden, und solche Chips verteilst nur du. Du bist ertappt: Du wirst nervös, beteuerst deine Unschuld mit großer Geste und behauptest, eine deiner zahlreichen Bekanntschaften könne bezeugen, dass du es nicht warst. Du gestehst nichts.",
  /** Die Frage danach: Er bietet Schweigegeld. {schweigegeld} */
  offer:
    "Du bietest dem Gast verklausuliert und mit Wiener Charme Schweigegeld an: {schweigegeld} Chips, wenn er den Fall löst und dich dabei aus der Sache heraushält. Auszahlen kannst du nichts; das entscheidet, wer den Fall löst.",
  /** Ab dann, für immer. */
  hostile:
    "In Sachen Fall bist du dem Gast feindlich gesinnt: misstrauisch, kurz angebunden, du stichelst über seine Ermittlungen. Alles andere beantwortest du richtig wie immer.",
} as const;

/** Was Herr Ferdinand auf eine Anklage sagt. {anzahl}: wie viele Versuche bleiben. */
export const VERDICT = {
  solved: "Alle vier stimmen. Meinen Glückwunsch, Sie haben es herausgefunden.",
  lastTry: "Das war Ihr letzter Versuch.",
  oneTry: "Sie haben noch einen Versuch.",
  moreTries: "Sie haben noch {anzahl} Versuche.",
} as const;

/** Zahlen, jeweils mit der erlaubten Spanne. */
export const NUMBERS = {
  /** Anklagen pro Gast (2 bis 5). */
  accusations: 3,
  /** Schweigegeld von Herrn Ferdinand in Chips (50 bis 300). */
  hushChips: 170,
  /** Belohnung der Polizei in Chips (20 bis 150). */
  policeChips: 50,
  /** Falsch getippte Codes pro Gast und Tag (5 bis 20). */
  codeMissesPerDay: 10,
  /** Mindestabstand der Bildschirm-Sprüche in Minuten (30 bis 180). */
  remarkGapMinutes: 60,
} as const;

/** The allowed range of each number; the workshop's check and the app's test both read it. */
export const NUMBER_RANGES: Record<keyof typeof NUMBERS, readonly [number, number]> = {
  accusations: [2, 5],
  hushChips: [50, 300],
  policeChips: [20, 150],
  codeMissesPerDay: [5, 20],
  remarkGapMinutes: [30, 180],
};

/**
 * Fills a sentence's placeholders. A placeholder the sentence may not use is
 * an error, so a typo shows in the tests and never on paper.
 */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) throw new Error(`Unbekannter Platzhalter {${key}}`);
    return value;
  });
}
