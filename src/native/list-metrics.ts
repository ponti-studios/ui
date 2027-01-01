import { textLineHeights, textSizes } from "../styles/tokens";

/** Converts a unitless line-height token into the point value React Native expects. */
export function nativeLineHeight(size: keyof typeof textSizes): number {
  return textSizes[size] * textLineHeights[size];
}
