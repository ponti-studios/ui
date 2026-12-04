import { useMemo, type ReactNode } from "react";
import {
  Image,
  type ImageSourcePropType,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { AUTH_COPY, emailHint, type AuthCopy } from "./auth-copy";
import { OtpTiles, type OtpStatus } from "./otp-tiles";
import { useNativeTheme, type NativeTheme } from "./theme";

import markSource from "./assets/hominem-mark.png";

export interface SignInScreenProps {
  step: "email" | "code";
  email: string;
  code: string;
  onEmailChange: (value: string) => void;
  onCodeChange: (value: string) => void;
  onSendCode: () => void;
  onVerify: () => void;
  onChangeEmail: () => void;
  onResend?: () => void;
  /** While above zero the resend link shows a countdown and is disabled. */
  resendSeconds?: number;
  busy?: boolean;
  problem?: string | null;
  emailValid?: boolean;
  otpStatus?: OtpStatus;
  /** Replace or extend the shared auth vocabulary. */
  copy?: Partial<AuthCopy>;
  /** The app's own faces, when it has them. */
  fonts?: { display?: string; sans?: string };
  /** A product mark; the studio's die-cut head by default. */
  mark?: ReactNode;
  /** The wordmark beside the mark. */
  wordmark?: string;
  /** Safe-area insets from the host, added to the page padding. */
  topInset?: number;
  bottomInset?: number;
}

export function SignInScreen({
  step,
  email,
  code,
  onEmailChange,
  onCodeChange,
  onSendCode,
  onVerify,
  onChangeEmail,
  onResend,
  resendSeconds = 0,
  busy = false,
  problem,
  emailValid = false,
  otpStatus = "idle",
  copy,
  fonts,
  mark,
  wordmark = "Hominem",
  topInset = 0,
  bottomInset = 0,
}: SignInScreenProps) {
  const theme = useNativeTheme();
  const text = { ...AUTH_COPY, ...copy } as AuthCopy;
  const styles = useMemo(() => createStyles(theme, fonts), [theme, fonts]);

  const sendable = emailValid && !busy;
  const verifiable = code.length === 6 && !busy;
  const canResend = resendSeconds <= 0 && !busy;

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: 32 + topInset, paddingBottom: 48 + bottomInset },
        ]}
        keyboardShouldPersistTaps="handled"
        testID="auth-screen"
      >
        <View style={styles.column}>
          <View style={styles.brand} testID="auth-brand">
            {mark ?? (
              <Image
                source={markSource as unknown as ImageSourcePropType}
                style={styles.mark}
                resizeMode="contain"
                accessibilityElementsHidden
              />
            )}
            <Text style={styles.wordmark}>{wordmark}</Text>
          </View>

          {step === "email" ? (
            <View style={styles.section}>
              <Text style={styles.title} accessibilityRole="header">
                {text.signInTitle}
              </Text>

              <View style={styles.form}>
                <Text style={styles.label}>{text.emailLabel}</Text>
                <View style={styles.field}>
                  <TextInput
                    value={email}
                    onChangeText={onEmailChange}
                    placeholder={text.emailPlaceholder}
                    placeholderTextColor={theme.colors["text-secondary"]}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="email"
                    keyboardType="email-address"
                    textContentType="emailAddress"
                    returnKeyType="send"
                    onSubmitEditing={sendable ? onSendCode : undefined}
                    accessibilityLabel={text.emailLabel}
                    style={styles.input}
                    testID="auth-email-input"
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={text.sendCode}
                    accessibilityState={{ disabled: !sendable }}
                    disabled={!sendable}
                    onPress={onSendCode}
                    style={[styles.sendChip, sendable ? styles.chipUsable : styles.chipIdle]}
                    testID="auth-send-otp"
                  >
                    <Text
                      style={[
                        styles.sendGlyph,
                        {
                          color: sendable
                            ? theme.colors["primary-foreground"]
                            : theme.colors.primary,
                        },
                      ]}
                    >
                      →
                    </Text>
                  </Pressable>
                </View>
                <Text style={styles.hint}>{emailHint(email, emailValid, text.hints)}</Text>
              </View>
            </View>
          ) : (
            <View style={styles.section}>
              <Text style={styles.body}>
                {text.sentTo}
                <Text style={styles.bodyStrong}>{email}</Text>
              </Text>

              <View style={styles.codeSection}>
                <View testID="auth-otp-input-container">
                  <OtpTiles
                    value={code}
                    onChangeText={onCodeChange}
                    editable={!busy}
                    status={otpStatus}
                    accessibilityLabel={text.codeAccessibilityLabel}
                  />
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={text.verify}
                  accessibilityState={{ disabled: !verifiable }}
                  disabled={!verifiable}
                  onPress={onVerify}
                  style={[styles.button, verifiable ? styles.chipUsable : styles.chipIdle]}
                  testID="auth-verify-otp"
                >
                  <Text
                    style={[
                      styles.buttonText,
                      {
                        color: verifiable
                          ? theme.colors["primary-foreground"]
                          : theme.colors.primary,
                      },
                    ]}
                  >
                    {busy ? text.checking : text.verify}
                  </Text>
                </Pressable>

                <View style={styles.links}>
                  {onResend ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ disabled: !canResend }}
                      disabled={!canResend}
                      onPress={onResend}
                      testID="auth-resend-otp"
                    >
                      <Text style={[styles.link, !canResend && styles.linkMuted]}>
                        {resendSeconds > 0 ? text.resendIn(resendSeconds) : text.resend}
                      </Text>
                    </Pressable>
                  ) : null}
                  <Pressable
                    accessibilityRole="button"
                    onPress={onChangeEmail}
                    testID="auth-change-email"
                  >
                    <Text style={styles.link}>{text.changeEmail}</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}

          {problem ? (
            <View style={styles.problem} accessibilityLiveRegion="polite" accessibilityRole="alert">
              <Text style={styles.problemText}>{problem}</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function createStyles(theme: NativeTheme, fonts?: { display?: string; sans?: string }) {
  const radius = theme.radii.xl;
  return StyleSheet.create({
    page: { flex: 1, backgroundColor: theme.colors.background },
    scroll: { flexGrow: 1, paddingHorizontal: 24 },
    column: { width: "100%", maxWidth: 400, alignSelf: "center", gap: 28 },
    brand: { flexDirection: "row", alignItems: "center", gap: 10 },
    mark: { width: 44, height: 40 },
    wordmark: {
      fontSize: 17,
      fontWeight: "600",
      letterSpacing: -0.2,
      color: theme.colors["text-primary"],
      fontFamily: fonts?.sans,
    },
    section: { gap: 28 },
    title: {
      fontSize: 36,
      lineHeight: 42,
      fontWeight: "500",
      letterSpacing: -1,
      color: theme.colors["text-primary"],
      fontFamily: fonts?.display,
    },
    form: { gap: 10 },
    label: {
      fontSize: 13,
      fontWeight: "500",
      color: theme.colors["text-primary"],
      fontFamily: fonts?.sans,
    },
    field: {
      height: 64,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: theme.colors["control-border"],
      borderRadius: radius,
    },
    input: {
      flex: 1,
      height: "100%",
      paddingStart: 16,
      paddingEnd: 8,
      fontSize: 22,
      color: theme.colors["text-primary"],
      fontFamily: fonts?.display,
    },
    sendChip: {
      width: 52,
      height: 52,
      marginEnd: 6,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius,
    },
    chipIdle: { backgroundColor: theme.colors.secondary },
    chipUsable: { backgroundColor: theme.colors.primary },
    sendGlyph: { fontSize: 22, fontWeight: "500" },
    hint: {
      fontSize: 13,
      color: theme.colors["text-secondary"],
      fontFamily: fonts?.sans,
    },
    body: {
      fontSize: 15,
      lineHeight: 23,
      color: theme.colors["text-secondary"],
      fontFamily: fonts?.sans,
    },
    bodyStrong: { color: theme.colors["text-primary"], fontWeight: "600" },
    codeSection: { gap: 20 },
    button: {
      height: 48,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius,
    },
    buttonText: { fontSize: 16, fontWeight: "500", fontFamily: fonts?.sans },
    links: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 24,
    },
    link: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.colors.primary,
      fontFamily: fonts?.sans,
    },
    linkMuted: { color: theme.colors["text-secondary"] },
    problem: {
      paddingHorizontal: 14,
      paddingVertical: 12,
      borderRadius: radius,
      backgroundColor: theme.colors["destructive-subtle"],
    },
    problemText: { fontSize: 14, color: theme.colors.destructive, fontFamily: fonts?.sans },
  });
}
