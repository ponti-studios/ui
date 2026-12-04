// The auth vocabulary, in one place for every React Native surface. A product
// overrides a string by passing it; it never keeps its own copy of the set.
export interface AuthHints {
  empty: string;
  spaces: string;
  missingAt: string;
  missingDomain: string;
  missingExtension: string;
  shortExtension: string;
  ready: string;
  check: string;
}

export interface AuthCopy {
  signInTitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  sendCode: string;
  sending: string;
  verify: string;
  checking: string;
  sentTo: string;
  resendIn: (seconds: number) => string;
  resend: string;
  changeEmail: string;
  codeAccessibilityLabel: string;
  hints: AuthHints;
}

export const AUTH_COPY: AuthCopy = {
  signInTitle: "Sign in",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  sendCode: "Send me a code",
  sending: "Sending…",
  verify: "Verify",
  checking: "Checking…",
  sentTo: "We sent a six-digit code to ",
  resendIn: (seconds: number) => `Resend code in ${seconds}s`,
  resend: "Resend code",
  changeEmail: "Change email",
  codeAccessibilityLabel: "One-time verification code",
  hints: {
    empty: "Type your email",
    spaces: "No spaces, please",
    missingAt: "Add the @",
    missingDomain: "Now the domain",
    missingExtension: "Add the extension, like .com",
    shortExtension: "Finish the extension",
    ready: "Looks good. Press enter to send",
    check: "Check the address",
  },
};

// Where the address stands: structural hints while it is being typed, and the
// last word only once the same validation the send button uses agrees.
export function emailHint(
  email: string,
  valid: boolean,
  hints: AuthHints = AUTH_COPY.hints,
): string {
  if (!email) {
    return hints.empty;
  }
  if (/\s/.test(email)) {
    return hints.spaces;
  }
  if (!email.includes("@")) {
    return hints.missingAt;
  }
  const domain = email.split("@")[1] ?? "";
  if (!domain) {
    return hints.missingDomain;
  }
  if (!domain.includes(".")) {
    return hints.missingExtension;
  }
  const extension = domain.split(".").pop() ?? "";
  if (extension.length < 2) {
    return hints.shortExtension;
  }
  return valid ? hints.ready : hints.check;
}
