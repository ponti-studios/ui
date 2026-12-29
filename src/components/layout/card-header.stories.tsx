import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { CardHeader } from "./card-header";

const meta = {
  title: "Layout/CardHeader",
  component: CardHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof CardHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: "Monthly breakdown" },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("heading", { name: "Monthly breakdown" }),
    ).toBeInTheDocument();
  },
};

export const WithAction: Story = {
  args: {
    title: "Accounts",
    action: <button type="button">Export</button>,
  },
};
