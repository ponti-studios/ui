import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusLabel } from "./status-label";

const meta = {
  title: "Feedback/StatusLabel",
  component: StatusLabel,
  tags: ["autodocs"],
} satisfies Meta<typeof StatusLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ok: Story = {
  args: { tone: "ok", children: "Matched 3d ago" },
};

export const Warning: Story = {
  args: { tone: "warning", children: "Needs review" },
};

export const Danger: Story = {
  args: { tone: "danger", children: "Never matched" },
};
