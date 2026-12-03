/** How far in from the left edge a drag has to start to pull the drawer open. */
export const DRAWER_EDGE = 28;
export const DRAWER_MAX_WIDTH = 320;
/** A fling this fast (points per ms) decides the way, wherever the finger let go. */
export const DRAWER_FLING = 0.4;

/** The panel is at most 320 points and never more than 80% of the screen. */
export function drawerWidth(windowWidth: number): number {
  return Math.min(DRAWER_MAX_WIDTH, windowWidth * 0.8);
}

/** Where the layer is (0 closed, 1 open) after a drag of `dx` points from `start`. */
export function dragProgress(start: number, dx: number, width: number): number {
  return Math.max(0, Math.min(1, start + dx / width));
}

/** Whether a finger lifted at `progress` with horizontal velocity `vx` leaves the drawer open. */
export function settlesOpen(progress: number, vx: number): boolean {
  if (Math.abs(vx) > DRAWER_FLING) return vx > 0;
  return progress > 0.5;
}

/**
 * Whether a move should become a drawer drag. It has to be mostly horizontal; when open only a drag
 * toward the edge counts; when closed only a drag away from the edge that began inside the edge zone.
 */
export function claimsDrag(args: {
  open: boolean;
  dx: number;
  dy: number;
  startX: number;
}): boolean {
  const { open, dx, dy, startX } = args;
  if (!(Math.abs(dx) > 10 && Math.abs(dx) > 2 * Math.abs(dy))) return false;
  if (open) return dx < 0;
  return dx > 0 && startX <= DRAWER_EDGE;
}
