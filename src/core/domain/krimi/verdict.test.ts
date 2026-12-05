import { describe, expect, it } from "vitest";
import { verdict } from "@/core/domain/krimi/verdict";

describe("Herr Ferdinand's verdict on an accusation", () => {
  it("says how many parts are right and how many tries are left, never which", () => {
    expect(verdict({ right: 2, solved: false, left: 1 })).toBe(
      "Zwei von vier stimmen. Sie haben noch einen Versuch.",
    );
    expect(verdict({ right: 1, solved: false, left: 2 })).toBe(
      "Einer von vier stimmt. Sie haben noch 2 Versuche.",
    );
    expect(verdict({ right: 0, solved: false, left: 0 })).toBe(
      "Keiner von vier stimmt. Das war Ihr letzter Versuch.",
    );
    expect(verdict({ right: 4, solved: true, left: 0 })).toMatch(
      /^Alle vier stimmen\./,
    );
  });
});
