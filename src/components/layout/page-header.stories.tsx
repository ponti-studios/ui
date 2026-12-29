import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageHeader } from "./page-header";

const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Places",
    description: "Saved places, lists and visits.",
  },
};

export const WithFigureBadgesAndActions: Story = {
  args: {
    title: "Runway",
    description: "Months of cover at the current spend.",
    figure: "18.4",
    badges: <span className="bg-muted rounded-full px-2 py-0.5 text-xs">On track</span>,
    actions: <button type="button">Adjust</button>,
  },
};
