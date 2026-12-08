import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";

import { Toast } from "./toast";

const meta = {
  component: Toast,
  tags: ["autodocs"],
  args: { message: "Merged Coffee into Dining.", onDismiss: fn(), duration: 60_000 },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Merged Coffee into Dining.");
    await expect(args.onDismiss).not.toHaveBeenCalled();
  },
};

export const Hidden: Story = {
  args: { message: "" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toBeEmptyDOMElement();
  },
};

export const TimesOut: Story = {
  args: { duration: 100 },
  play: async ({ args }) => {
    await waitFor(() => expect(args.onDismiss).toHaveBeenCalledOnce());
  },
};
