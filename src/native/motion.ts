// Motion pieces that need `react-native-reanimated` (and Skia for the shimmers).
// Import from '@ponti-studios/ui/native/motion' so apps without them never load them.
export { DEFAULT_SHIMMER_DURATION_MS, useShimmerProgress } from "./use-shimmer-progress";
export { ShimmerText, type ShimmerTextProps } from "./shimmer-text";
export { ShimmerProgressBar, type ShimmerProgressBarProps } from "./shimmer-progress-bar";
export { StreamingText, type StreamingTextProps } from "./streaming-text";
