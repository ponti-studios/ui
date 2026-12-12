import { describe, expect, it } from "vitest";

import { choiceHint } from "./choice-hint";

describe("choiceHint", () => {
  it("joins the note and the value", () => {
    expect(choiceHint({ note: "Anthropic", value: "$1 · $5" })).toBe("Anthropic. $1 · $5");
  });

  it("works with only one of them", () => {
    expect(choiceHint({ note: "Anthropic" })).toBe("Anthropic");
    expect(choiceHint({ value: "$1" })).toBe("$1");
  });

  it("is empty when there is neither", () => {
    expect(choiceHint({})).toBeUndefined();
  });
});
