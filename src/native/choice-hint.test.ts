import { describe, expect, it } from "vitest";

import { choiceHint } from "./choice-hint";

describe("choiceHint", () => {
  it("joins the note and the detail", () => {
    expect(choiceHint({ note: "Anthropic", detail: "$1 in · $5 out" })).toBe(
      "Anthropic. $1 in · $5 out",
    );
  });

  it("works with only one of them", () => {
    expect(choiceHint({ note: "Anthropic" })).toBe("Anthropic");
    expect(choiceHint({ detail: "$1 in" })).toBe("$1 in");
  });

  it("is empty when there is neither", () => {
    expect(choiceHint({})).toBeUndefined();
  });
});
