import type { ChoiceOption } from "./choice-list";

/** What a screen reader says after the name: the note, then the detail. */
export function choiceHint(option: Pick<ChoiceOption, "note" | "detail">): string | undefined {
  const parts = [option.note, option.detail].filter(Boolean);
  return parts.length > 0 ? parts.join(". ") : undefined;
}
