import { VERDICT, fill } from "@/core/domain/krimi/content";

const WORD = ["Keiner", "Einer", "Zwei", "Drei", "Alle"] as const;

/** Herr Ferdinand's answer to an accusation: a fixed sentence of the app, never the model's. */
export function verdict(result: {
  right: number;
  solved: boolean;
  left: number;
}): string {
  if (result.solved)
    return VERDICT.solved;
  const right = `${WORD[result.right] ?? result.right} von vier ${result.right <= 1 ? "stimmt" : "stimmen"}.`;
  const left =
    result.left === 0
      ? VERDICT.lastTry
      : result.left === 1
        ? VERDICT.oneTry
        : fill(VERDICT.moreTries, { anzahl: String(result.left) });
  return `${right} ${left}`;
}
