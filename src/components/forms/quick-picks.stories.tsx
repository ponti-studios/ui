import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { QuickPicks } from "./quick-picks";

const meta = {
  title: "Forms/QuickPicks",
  component: QuickPicks,
  tags: ["autodocs"],
} satisfies Meta<typeof QuickPicks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: [
      { label: "$10", value: "10" },
      { label: "$25", value: "25" },
      { label: "$50", value: "50" },
    ],
    onPick: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "$25" }));
  },
};
