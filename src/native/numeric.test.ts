import { describe, expect, it } from "vitest";

import { fontFamilies, fontFamilyNames } from "../styles/tokens";

describe("numeric typography", () => {
  it("exposes Geist Pixel Square for both CSS fallbacks and native font names", () => {
    expect(fontFamilyNames.numeric).toBe("Geist Pixel Square");
    expect(fontFamilies.numeric.startsWith("Geist Pixel Square")).toBe(true);
  });
});
