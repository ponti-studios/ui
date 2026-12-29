import type { Meta, StoryObj } from "@storybook/react-vite";

import { CategoryGlyph } from "./category-glyph";

const meta = {
  title: "DataDisplay/CategoryGlyph",
  component: CategoryGlyph,
  tags: ["autodocs"],
} satisfies Meta<typeof CategoryGlyph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { name: "Groceries" },
};

export const Suggested: Story = {
  args: { name: "Dining out", suggested: true },
};

export const Fallback: Story = {
  args: { name: "Something custom" },
};
