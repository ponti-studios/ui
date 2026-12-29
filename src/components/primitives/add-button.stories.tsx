import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { AddButton } from "./add-button";

const meta: Meta = {
  title: "Primitives/AddButton",
  component: AddButton,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: { label: "New collection" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "New collection" });
    await expect(button).toHaveAttribute("title", "New collection");
    await userEvent.click(button);
  },
};
