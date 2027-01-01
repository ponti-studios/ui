import { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, Text, View } from "react-native";

import { choiceHint } from "./choice-hint";
import { fontFamilyNames } from "../styles/tokens";

/** The colors a choice list needs. Each app passes its own theme, so the list stays theme-free. */
export type ChoiceListColors = {
  foreground: string;
  mutedForeground: string;
  primary: string;
  border: string;
};

export type ChoiceOption<T extends string = string> = {
  id: T;
  name: string;
  /** The second line, under the name. */
  note?: string;
  /** A short figure on the name's line, such as a price. Shown in tabular numbers. */
  value?: string;
};

export interface ChoiceListProps<T extends string = string> {
  options: readonly ChoiceOption<T>[];
  selectedId: T;
  onSelect: (id: T) => void;
  colors: ChoiceListColors;
  accessibilityLabel?: string;
  testIDPrefix?: string;
}

const CHECK_WIDTH = 20;
const LINE_GAP = 12;
const ROW_PADDING = 16;

/** How far in from the list's right edge the `value` column ends: row padding, the check's slot and the gap. */
export const VALUE_COLUMN_INSET = ROW_PADDING + CHECK_WIDTH + LINE_GAP;

/**
 * The check on a selected row. It is always mounted in a fixed slot, so the labels never shift, and
 * it fades and scales in when picked and back out when another row takes the selection.
 */
function Check({ selected, color }: { selected: boolean; color: string }) {
  const progress = useRef(new Animated.Value(selected ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(progress, {
      toValue: selected ? 1 : 0,
      duration: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [selected, progress]);
  return (
    <View style={styles.checkSlot} accessible={false}>
      <Animated.Text
        style={[
          styles.check,
          {
            color,
            opacity: progress,
            transform: [
              { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) },
            ],
          },
        ]}
      >
        ✓
      </Animated.Text>
    </View>
  );
}

/**
 * A group of single-choice rows. Each row is two lines: the name, its `value` and a check on the
 * first, the `note` on the second. The group has one bordered container and nothing is drawn around
 * the individual rows: hairlines separate them, and the selected row shows a check and a value in
 * full strength.
 */
export function ChoiceList<T extends string>({
  options,
  selectedId,
  onSelect,
  colors,
  accessibilityLabel,
  testIDPrefix,
}: ChoiceListProps<T>) {
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={[styles.group, { borderColor: colors.border }]}
    >
      {options.map((option, index) => {
        const selected = option.id === selectedId;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={option.name}
            accessibilityHint={choiceHint(option)}
            onPress={() => onSelect(option.id)}
            testID={testIDPrefix ? `${testIDPrefix}-${option.id}` : undefined}
            style={[
              styles.row,
              index > 0 && {
                borderTopWidth: StyleSheet.hairlineWidth,
                borderTopColor: colors.border,
              },
            ]}
          >
            <View style={styles.line}>
              <Text style={[styles.name, { color: colors.foreground }]}>{option.name}</Text>
              {option.value ? (
                <Text
                  style={[
                    styles.value,
                    { color: selected ? colors.foreground : colors.mutedForeground },
                  ]}
                >
                  {option.value}
                </Text>
              ) : null}
              <Check selected={selected} color={colors.primary} />
            </View>
            {option.note ? (
              <Text style={[styles.note, { color: colors.mutedForeground }]}>{option.note}</Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, overflow: "hidden" },
  row: {
    gap: 1,
    minHeight: 52,
    paddingHorizontal: ROW_PADDING,
    paddingVertical: 12,
  },
  line: { alignItems: "center", flexDirection: "row", gap: LINE_GAP },
  name: { flex: 1, fontSize: 16, fontWeight: "600" },
  value: { fontFamily: fontFamilyNames.numeric, fontSize: 13, fontVariant: ["tabular-nums"] },
  note: { fontSize: 13 },
  checkSlot: { width: CHECK_WIDTH, alignItems: "center" },
  check: { fontSize: 17, fontWeight: "700" },
});
