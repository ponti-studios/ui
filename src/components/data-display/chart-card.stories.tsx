import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartCard } from "./chart-card";

const meta = {
  title: "DataDisplay/ChartCard",
  component: ChartCard,
  tags: ["autodocs"],
} satisfies Meta<typeof ChartCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    title: "Monthly spend",
    subtitle: "Last six months",
    height: "sm",
    children: <div className="bg-muted h-full rounded-sm" />,
  },
};

export const Empty: Story = {
  args: { title: "Monthly spend", state: "empty", height: "sm" },
};

export const ErrorState: Story = {
  args: {
    title: "Monthly spend",
    state: "error",
    height: "sm",
    retry: <button type="button">Retry</button>,
  },
};

export const Loading: Story = {
  args: { title: "Monthly spend", state: "loading", height: "sm" },
};
