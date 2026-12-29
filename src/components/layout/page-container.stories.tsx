import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageContainer } from "./page-container";

const meta = {
  title: "Layout/PageContainer",
  component: PageContainer,
  tags: ["autodocs"],
} satisfies Meta<typeof PageContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Column: Story = {
  args: {
    width: "column",
    children: <p className="text-muted-foreground text-sm">Column-width content.</p>,
  },
};

export const Prose: Story = {
  args: {
    width: "prose",
    children: <p className="text-muted-foreground text-sm">Prose-width content.</p>,
  },
};
