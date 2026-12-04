import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { useNativeTheme, type NativeTheme } from "./theme";

export interface NativeDockItem {
  key: string;
  /** Accessible name; the dock shows icons only. */
  label: string;
  icon: ReactNode;
  active?: boolean;
}

export interface NativeDockSearch {
  icon: ReactNode;
  label?: string;
  onPress: () => void;
}

export interface NativeDockProps {
  items: NativeDockItem[];
  onSelect: (key: string) => void;
  /** Home affordance at the leading edge, usually the mark. */
  brand?: ReactNode;
  search?: NativeDockSearch;
  /** Trailing content: an avatar or a menu. */
  account?: ReactNode;
  /** Safe-area inset from the host, added to the bottom padding. */
  bottomInset?: number;
  accessibilityLabel?: string;
}

/**
 * The same navigation as the web dock: one floating bar, the mark as home,
 * destinations as icons, search, and account. Icons carry the labels; each
 * one is announced through `accessibilityLabel`. Give the screen bottom
 * padding so content clears the dock.
 */
export function NativeDock({
  items,
  onSelect,
  brand,
  search,
  account,
  bottomInset = 0,
  accessibilityLabel = "Main navigation",
}: NativeDockProps) {
  const theme = useNativeTheme();
  const styles = createStyles(theme, bottomInset);

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <View style={styles.dock} accessibilityRole="tablist" accessibilityLabel={accessibilityLabel}>
        {brand ? <View style={styles.slot}>{brand}</View> : null}
        {brand && items.length > 0 ? <View style={styles.divider} /> : null}

        {items.map((item) => (
          <Pressable
            key={item.key}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: Boolean(item.active) }}
            onPress={() => onSelect(item.key)}
            style={[styles.item, item.active ? styles.itemActive : null]}
          >
            {item.icon}
          </Pressable>
        ))}

        {search || account ? <View style={styles.divider} /> : null}

        {search ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={search.label ?? "Search"}
            onPress={search.onPress}
            style={styles.item}
          >
            {search.icon}
          </Pressable>
        ) : null}

        {account ? <View style={styles.slot}>{account}</View> : null}
      </View>
    </View>
  );
}

function createStyles(theme: NativeTheme, bottomInset: number) {
  return StyleSheet.create({
    wrap: {
      position: "absolute",
      insetInline: 0,
      bottom: 0,
      alignItems: "center",
      paddingHorizontal: 16,
      paddingBottom: 16 + bottomInset,
    },
    dock: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      padding: 6,
      borderRadius: theme.radii.xl,
      borderWidth: 1,
      borderColor: theme.colors["border-default"],
      backgroundColor: theme.colors.card,
    },
    item: {
      width: 44,
      height: 44,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radii.xl,
    },
    itemActive: { backgroundColor: theme.colors.secondary },
    slot: { paddingHorizontal: 6, alignItems: "center", justifyContent: "center" },
    divider: {
      width: 1,
      height: 24,
      marginHorizontal: 4,
      backgroundColor: theme.colors["border-default"],
    },
  });
}
