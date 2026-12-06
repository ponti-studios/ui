import { useEffect, useRef, useState, type ComponentRef } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useNativeTheme } from "./theme";
import type { NativeTheme } from "./theme";

export const OTP_LENGTH = 6;

export type OtpStatus = "idle" | "checking" | "success" | "error";

export interface OtpTilesProps {
  value: string;
  onChangeText: (value: string) => void;
  editable: boolean;
  status: OtpStatus;
  accessibilityLabel: string;
}

// Six tiles over one hidden field: the tiles are the picture, the field is what
// the keyboard talks to, so paste, autofill and backspace behave like an input.
export function OtpTiles({
  value,
  onChangeText,
  editable,
  status,
  accessibilityLabel,
}: OtpTilesProps) {
  const theme = useNativeTheme();
  const styles = createStyles(theme);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  // A rejected code clears the tiles, so put the keyboard back: retyping is the
  // next thing to do.
  useEffect(() => {
    if (status === "error" && editable) {
      inputRef.current?.focus();
    }
  }, [editable, status]);

  const activeIndex = Math.min(value.length, OTP_LENGTH - 1);
  const activeTone = status === "error" ? theme.colors.destructive : theme.colors.primary;

  return (
    <Pressable
      accessibilityRole="none"
      accessibilityLabel={accessibilityLabel}
      onPress={() => inputRef.current?.focus()}
      style={styles.grid}
    >
      {Array.from({ length: OTP_LENGTH }, (_, index) => {
        const digit = value[index] ?? "";
        const active = focused && index === activeIndex;
        return (
          <View
            key={index}
            style={[
              styles.tile,
              active && focusedBorder(activeTone, theme),
              status === "error" && focusedBorder(theme.colors.destructive, theme),
            ]}
          >
            <Text style={styles.digit}>{digit}</Text>
            {active && !digit ? (
              <View style={[styles.caret, { backgroundColor: activeTone }]} />
            ) : null}
          </View>
        );
      })}
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        maxLength={OTP_LENGTH}
        caretHidden
        style={styles.hiddenInput}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
    </Pressable>
  );
}

function focusedBorder(color: string, theme: NativeTheme) {
  return {
    borderColor: color,
    boxShadow: `0 0 0 1px ${color}`,
    borderRadius: theme.radii.xl,
  } as const;
}

function createStyles(theme: NativeTheme) {
  return StyleSheet.create({
    grid: { flexDirection: "row", gap: 10 },
    tile: {
      flex: 1,
      height: 60,
      maxWidth: 60,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: theme.colors["control-border"],
      borderRadius: theme.radii.xl,
    },
    digit: {
      fontSize: 24,
      fontWeight: "600",
      color: theme.colors["text-primary"],
    },
    // Out of flow on purpose: as a sibling of the (empty) digit Text it stacked
    // under that line box and rode low. Inner height is 58 (60 minus borders),
    // so top 16 centers the 26pt caret; alignSelf centers it across.
    caret: {
      position: "absolute",
      top: 16,
      alignSelf: "center",
      width: 2,
      height: 26,
      borderRadius: 1,
    },
    hiddenInput: { position: "absolute", width: 1, height: 1, opacity: 0 },
  });
}
