import { describe, expect, it } from "vitest";

import { nativeLineHeight } from "./list-metrics";

describe("native list metrics", () => {
  it("turns unitless line-height ratios into point line heights", () => {
    expect(nativeLineHeight("base")).toBeCloseTo(24);
    expect(nativeLineHeight("sm")).toBeCloseTo(20);
    expect(nativeLineHeight("lg")).toBeCloseTo(28);
  });
});
