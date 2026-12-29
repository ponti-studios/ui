import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { ActionDialog } from "./action-dialog";

const meta = {
  title: "Overlays/ActionDialog",
  component: ActionDialog,
  tags: ["autodocs"],
} satisfies Meta<typeof ActionDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    title: "Adjust runway",
    children: <p className="text-muted-foreground text-sm">Dialog content</p>,
  },
  play: async () => {
    const body = within(document.body);
    await expect(body.getByText("Adjust runway")).toBeInTheDocument();
  },
};
