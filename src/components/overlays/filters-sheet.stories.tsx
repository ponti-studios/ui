import type { Meta, StoryObj } from "@storybook/react-vite";

import { FiltersSheet } from "./filters-sheet";

const meta = {
  title: "Overlays/FiltersSheet",
  component: FiltersSheet,
  tags: ["autodocs"],
} satisfies Meta<typeof FiltersSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  args: {
    applied: ["Open"],
    open: false,
    onOpenChange: () => {},
    onClear: () => {},
    children: <div className="text-muted-foreground p-4 text-sm">Filter rows</div>,
  },
};

export const Open: Story = {
  args: {
    applied: ["Open", "Engineering"],
    open: true,
    onOpenChange: () => {},
    onClear: () => {},
    children: <div className="text-muted-foreground p-4 text-sm">Filter rows</div>,
  },
};
