import type { Meta, StoryObj } from "@storybook/react-vite";

import { Stat } from "./metric-card";

const meta = {
  title: "DataDisplay/Stat",
  component: Stat,
  tags: ["autodocs"],
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Net worth", value: "$48,210" },
};

export const Danger: Story = {
  args: { label: "Runway", value: "1.2 months", tone: "danger", sub: "Below target" },
};
