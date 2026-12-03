import { useEffect, useMemo, useRef, type ReactNode } from "react";
import {
  Animated,
  Easing,
  PanResponder,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";

import { claimsDrag, dragProgress, drawerWidth, settlesOpen } from "./drawer-math";
import { useReducedMotion } from "./use-reduced-motion";

const CORNER = 28;

/** The colors a drawer needs. Each app passes its own theme, so the drawer stays theme-free. */
export type DrawerColors = {
  /** Behind everything and under the sliding layer. */
  background: string;
  /** The dim laid over the sliding layer while it is out of the way. */
  scrim: string;
  /** The thin glass rim around the sliding layer while it is out of the way. */
  rim: string;
};

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The panel revealed behind the main layer. */
  drawer: ReactNode;
  /** The main layer. It slides right, and everything in it slides along. */
  children: ReactNode;
  colors: DrawerColors;
  /** Spoken label of the dimmed layer's close target. */
  closeLabel?: string;
  testIDPrefix?: string;
}

/**
 * A side drawer, the way Claude's iOS app does it: the main screen slides right to show a panel behind
 * it, with the main screen's corner rounded, dimmed and rimmed while it is out of the way. Pull from
 * the left edge to open; drag it back, tap the dimmed screen or call `onOpenChange(false)` to close.
 * Reduce Motion places the layer without animating it.
 *
 * Plain React Native `Animated` and `PanResponder` on the native driver, so it needs no extra native
 * dependency and works in any app that already has `react-native`.
 */
export function Drawer({
  open,
  onOpenChange,
  drawer,
  children,
  colors,
  closeLabel = "Close menu",
  testIDPrefix = "drawer",
}: DrawerProps) {
  const { width: windowWidth } = useWindowDimensions();
  const width = drawerWidth(windowWidth);
  const reduceMotion = useReducedMotion();
  const progress = useRef(new Animated.Value(open ? 1 : 0)).current;
  const openRef = useRef(open);
  const start = useRef(0);

  const settle = (next: boolean) => {
    if (reduceMotion) {
      progress.setValue(next ? 1 : 0);
      return;
    }
    Animated.timing(progress, {
      toValue: next ? 1 : 0,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };
  const settleRef = useRef(settle);
  settleRef.current = settle;
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  // An outside change (a row was tapped, a route changed) moves the drawer too.
  useEffect(() => {
    if (openRef.current === open) return;
    openRef.current = open;
    settleRef.current(open);
  }, [open]);

  const pan = useMemo(() => {
    const finish = (next: boolean) => {
      openRef.current = next;
      settleRef.current(next);
      onOpenChangeRef.current(next);
    };
    return PanResponder.create({
      onMoveShouldSetPanResponder: (event, gesture) =>
        claimsDrag({
          open: openRef.current,
          dx: gesture.dx,
          dy: gesture.dy,
          startX: event.nativeEvent.pageX - gesture.dx,
        }),
      onPanResponderGrant: () => {
        progress.stopAnimation((value) => {
          start.current = value;
        });
      },
      onPanResponderMove: (_event, gesture) => {
        progress.setValue(dragProgress(start.current, gesture.dx, width));
      },
      onPanResponderRelease: (_event, gesture) =>
        finish(settlesOpen(dragProgress(start.current, gesture.dx, width), gesture.vx)),
      onPanResponderTerminate: () => finish(openRef.current),
    });
  }, [progress, width]);

  const mainShift = progress.interpolate({ inputRange: [0, 1], outputRange: [0, width] });
  const drawerShift = progress.interpolate({ inputRange: [0, 1], outputRange: [-width / 4, 0] });
  const dim = progress.interpolate({ inputRange: [0, 1], outputRange: [0, 0.45] });

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]} testID={testIDPrefix}>
      <Animated.View
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? "auto" : "no-hide-descendants"}
        pointerEvents={open ? "auto" : "none"}
        style={[
          styles.drawer,
          { backgroundColor: colors.background, width, transform: [{ translateX: drawerShift }] },
        ]}
        testID={`${testIDPrefix}-panel`}
      >
        {drawer}
      </Animated.View>
      <Animated.View
        {...pan.panHandlers}
        style={[
          styles.main,
          { backgroundColor: colors.background, transform: [{ translateX: mainShift }] },
        ]}
        testID={`${testIDPrefix}-main`}
      >
        <View style={styles.content} accessibilityElementsHidden={open}>
          {children}
        </View>
        <Animated.View
          pointerEvents={open ? "auto" : "none"}
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.scrim, opacity: dim }]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
            onPress={() => onOpenChange(false)}
            style={StyleSheet.absoluteFill}
            testID={`${testIDPrefix}-close`}
          />
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            styles.rim,
            { borderColor: colors.rim, opacity: progress },
          ]}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  drawer: { ...StyleSheet.absoluteFill },
  main: { flex: 1, overflow: "hidden", borderRadius: CORNER },
  content: { flex: 1 },
  rim: { borderRadius: CORNER, borderWidth: 1.5 },
});
