import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { InitialsAvatar } from "./initials-avatar";

const meta = {
  title: "Primitives/InitialsAvatar",
  component: InitialsAvatar,
  tags: ["autodocs"],
} satisfies Meta<typeof InitialsAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { name: "Joe Bloggs" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("JB")).toBeInTheDocument();
  },
};

export const Medium: Story = {
  args: { name: "Ada Lovelace", size: "md" },
};
