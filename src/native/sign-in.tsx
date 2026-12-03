import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export type SignInScreenProps = {
  step: "email" | "code";
  email: string;
  code: string;
  onEmailChange: (value: string) => void;
  onCodeChange: (value: string) => void;
  onSendCode: () => void;
  onVerify: () => void;
  onChangeEmail: () => void;
  onResend?: () => void;
  resendLabel?: string;
  resendDisabled?: boolean;
  busy?: boolean;
  problem?: string | null;
};

/** Shared email and one-time-code screens. Authentication remains the app's responsibility. */
export function SignInScreen(props: SignInScreenProps) {
  const isCode = props.step === "code";
  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.form} testID="auth-screen">
          <View style={styles.mark}>
            <Text style={styles.markText}>✳︎</Text>
          </View>
          <Text style={styles.title}>{isCode ? "Check your email" : "Welcome"}</Text>
          <Text style={styles.subtitle}>
            {isCode ? `Enter the code sent to ${props.email}.` : "Sign in with your email address."}
          </Text>
          <TextInput
            key={props.step}
            testID={isCode ? "auth-code-input" : "auth-email-input"}
            accessibilityLabel={isCode ? "Sign-in code" : "Email address"}
            style={styles.input}
            value={isCode ? props.code : props.email}
            onChangeText={isCode ? props.onCodeChange : props.onEmailChange}
            placeholder={isCode ? "123456" : "you@example.com"}
            placeholderTextColor="#767279"
            keyboardType={isCode ? "number-pad" : "email-address"}
            textContentType={isCode ? "oneTimeCode" : "emailAddress"}
            autoComplete={isCode ? "sms-otp" : "email"}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!props.busy}
            maxLength={isCode ? 6 : undefined}
            returnKeyType={isCode ? "done" : "send"}
            onSubmitEditing={isCode ? props.onVerify : props.onSendCode}
          />
          {props.problem ? (
            <Text accessibilityLiveRegion="polite" style={styles.problem}>
              {props.problem}
            </Text>
          ) : null}
          <Pressable
            testID={isCode ? "auth-verify-otp" : "auth-send-otp"}
            accessibilityRole="button"
            disabled={props.busy}
            onPress={isCode ? props.onVerify : props.onSendCode}
            style={[styles.button, props.busy && styles.disabled]}
          >
            <Text style={styles.buttonText}>
              {props.busy
                ? isCode
                  ? "Checking…"
                  : "Sending…"
                : isCode
                  ? "Sign in"
                  : "Send a code"}
            </Text>
          </Pressable>
          {isCode ? (
            <Pressable
              testID="auth-change-email"
              accessibilityRole="button"
              disabled={props.busy}
              onPress={props.onChangeEmail}
              style={styles.link}
            >
              <Text style={styles.linkText}>Use a different email</Text>
            </Pressable>
          ) : null}
          {isCode && props.onResend ? (
            <Pressable
              testID="auth-resend-otp"
              accessibilityRole="button"
              disabled={props.busy || props.resendDisabled}
              onPress={props.onResend}
              style={styles.link}
            >
              <Text style={[styles.linkText, props.resendDisabled && styles.disabled]}>
                {props.resendLabel ?? "Resend code"}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f8f6f9" },
  content: { flexGrow: 1, justifyContent: "center", padding: 24 },
  form: { width: "100%", maxWidth: 420, alignSelf: "center", gap: 12 },
  mark: {
    alignSelf: "center",
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: "#6b4fc4",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  markText: { color: "#fff", fontSize: 30 },
  title: { color: "#201c26", fontSize: 32, lineHeight: 39, fontWeight: "700", textAlign: "center" },
  subtitle: {
    color: "#625d68",
    fontSize: 16,
    lineHeight: 23,
    textAlign: "center",
    marginBottom: 12,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: "#d8d3dd",
    borderRadius: 14,
    backgroundColor: "#fff",
    color: "#201c26",
    paddingHorizontal: 16,
    fontSize: 17,
  },
  problem: { color: "#a33242", textAlign: "center", fontSize: 14 },
  button: {
    height: 54,
    borderRadius: 27,
    backgroundColor: "#6b4fc4",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  disabled: { opacity: 0.5 },
  link: { alignItems: "center", justifyContent: "center", minHeight: 44 },
  linkText: { color: "#5c42b2", fontSize: 15, fontWeight: "600" },
});
