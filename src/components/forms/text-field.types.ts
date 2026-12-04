export type TextFieldType = "text" | "email" | "password" | "search";

export interface TextFieldBaseProps {
  disabled?: boolean | undefined;
  error?: string | undefined;
  helpText?: string | undefined;
  label?: string | undefined;
  /** A caution that does not block submission. Error outranks it. */
  warning?: string | undefined;
  id?: string | undefined;
}
