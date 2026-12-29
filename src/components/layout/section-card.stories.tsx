import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionCard } from "./section-card";

const meta = {
  title: "Layout/SectionCard",
  component: SectionCard,
  tags: ["autodocs"],
} satisfies Meta<typeof SectionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <div className="p-5 text-sm">Section content.</div>,
  },
};

export const Staggered: Story = {
  args: {
    index: 2,
    children: <div className="p-5 text-sm">Second card in a stagger.</div>,
  },
};
