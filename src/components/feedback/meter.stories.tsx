import type { Meta, StoryObj } from "@storybook/react-vite";

import { Meter } from "./progress";

const meta = {
  title: "Feedback/Meter",
  component: Meter,
  tags: ["autodocs"],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Whole Foods",
    valueLabel: "$240.00",
    percent: 64,
  },
};
