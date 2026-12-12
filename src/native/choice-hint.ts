import type { ChoiceOption } from "./choice-list";

/** What a screen reader says after the name: the note, then the value. */
export function choiceHint(option: Pick<ChoiceOption, "note" | "value">): string | undefined {
  const parts = [option.note, option.value].filter(Boolean);
  return parts.length > 0 ? parts.join(". ") : undefined;
}
