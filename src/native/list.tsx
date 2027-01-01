import React, { type ReactNode } from "react";
import {
  Pressable,
  Text,
  View,
  type AccessibilityRole,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { nativeLineHeight } from "./list-metrics";
import { useNativeTheme } from "./theme";

export interface NativeListProps {
  children: ReactNode;
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function NativeList({ children, accessibilityLabel, testID, style }: NativeListProps) {
  const { colors, spacing, radii } = useNativeTheme();
  return (
    <View
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      style={[
        {
          backgroundColor: colors.card,
          borderColor: colors["border-default"],
          borderRadius: radii["2xl"],
          borderWidth: spacing.px,
          overflow: "hidden",
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface NativeListRowProps {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  chevron?: boolean;
  showDivider?: boolean;
  stacked?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: AccessibilityRole;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function NativeListRow({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  disabled = false,
  chevron = false,
  showDivider = false,
  stacked = false,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole,
  testID,
  style,
}: NativeListRowProps) {
  const { colors, spacing, textSizes, fontWeights } = useNativeTheme();
  const content = (
    <>
      <View style={stacked ? styles.stackedText : styles.rowText}>
        <View style={styles.titleRow}>
          {leading}
          <Text
            style={{
              color: colors["text-primary"],
              flexShrink: 1,
              fontSize: textSizes.base,
              fontWeight: fontWeights.medium,
              lineHeight: nativeLineHeight("base"),
            }}
          >
            {title}
          </Text>
        </View>
        {subtitle ? (
          <Text
            style={{
              color: colors["text-secondary"],
              fontSize: textSizes.sm,
              lineHeight: nativeLineHeight("sm"),
              marginTop: spacing["1"],
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
      {chevron ? (
        <Text
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={{
            color: colors["text-secondary"],
            fontSize: textSizes.lg,
            lineHeight: nativeLineHeight("lg"),
          }}
        >
          ›
        </Text>
      ) : null}
    </>
  );

  const baseStyle: StyleProp<ViewStyle> = [
    {
      alignItems: "center",
      borderTopColor: colors["border-default"],
      borderTopWidth: showDivider ? spacing.px : 0,
      flexDirection: stacked ? "column" : "row",
      gap: spacing["3"],
      minHeight: spacing["12"],
      paddingHorizontal: spacing["4"],
      paddingVertical: spacing["3"],
    },
    stacked ? styles.stacked : undefined,
    style,
  ];

  if (!onPress) {
    return (
      <View
        accessible
        accessibilityLabel={accessibilityLabel ?? [title, subtitle].filter(Boolean).join(", ")}
        testID={testID}
        style={baseStyle}
      >
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel ?? [title, subtitle].filter(Boolean).join(", ")}
      accessibilityRole={accessibilityRole ?? "button"}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        baseStyle,
        pressed ? { backgroundColor: colors.muted } : undefined,
        disabled ? { opacity: 0.5 } : undefined,
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = {
  rowText: { flex: 1, minWidth: 0 },
  stacked: { alignItems: "flex-start" },
  stackedText: { alignSelf: "stretch", flex: 1, minWidth: 0 },
  titleRow: { alignItems: "center", flexDirection: "row", gap: 8 },
  trailing: { flexShrink: 0 },
} as const;
