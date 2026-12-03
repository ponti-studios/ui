import { describe, expect, it } from "vitest";

import {
  DRAWER_EDGE,
  DRAWER_FLING,
  claimsDrag,
  dragProgress,
  drawerWidth,
  settlesOpen,
} from "./drawer-math";

describe("drawer math", () => {
  it("caps the width at 320 and 80% of a narrow screen", () => {
    expect(drawerWidth(430)).toBe(320);
    expect(drawerWidth(320)).toBe(256);
  });

  it("clamps drag progress between closed and open", () => {
    expect(dragProgress(0, 160, 320)).toBe(0.5);
    expect(dragProgress(0, 900, 320)).toBe(1);
    expect(dragProgress(1, -900, 320)).toBe(0);
  });

  it("lets a fast fling decide, and otherwise the halfway point", () => {
    expect(settlesOpen(0.1, 0.6)).toBe(true);
    expect(settlesOpen(0.9, -0.6)).toBe(false);
    expect(settlesOpen(0.6, 0)).toBe(true);
    expect(settlesOpen(0.4, 0.1)).toBe(false);
  });

  it("only claims edge pulls when closed", () => {
    expect(claimsDrag({ open: false, dx: 30, dy: 2, startX: 10 })).toBe(true);
    expect(claimsDrag({ open: false, dx: 30, dy: 2, startX: 120 })).toBe(false);
    expect(claimsDrag({ open: false, dx: -30, dy: 2, startX: 10 })).toBe(false);
  });

  it("only claims a leftward drag when open, and never a vertical one", () => {
    expect(claimsDrag({ open: true, dx: -30, dy: 2, startX: 200 })).toBe(true);
    expect(claimsDrag({ open: true, dx: 30, dy: 2, startX: 200 })).toBe(false);
    expect(claimsDrag({ open: true, dx: -30, dy: 40, startX: 200 })).toBe(false);
  });

  it("treats the edge zone and the 10-point slop as inclusive and exclusive bounds", () => {
    expect(claimsDrag({ open: false, dx: 30, dy: 0, startX: DRAWER_EDGE })).toBe(true);
    expect(claimsDrag({ open: false, dx: 30, dy: 0, startX: DRAWER_EDGE + 1 })).toBe(false);
    expect(claimsDrag({ open: false, dx: 10, dy: 0, startX: 5 })).toBe(false);
    expect(claimsDrag({ open: false, dx: 11, dy: 0, startX: 5 })).toBe(true);
  });

  it("settles on the halfway point exactly as a tie", () => {
    expect(settlesOpen(0.5, 0)).toBe(false);
    expect(settlesOpen(0.5, DRAWER_FLING)).toBe(false);
    expect(settlesOpen(0.5, -DRAWER_FLING - 0.01)).toBe(false);
  });

  it("still clamps progress into 0..1 for a zero-width layer", () => {
    expect(dragProgress(0, 10, drawerWidth(0))).toBe(1);
    expect(dragProgress(0, -10, drawerWidth(0))).toBe(0);
  });
});
