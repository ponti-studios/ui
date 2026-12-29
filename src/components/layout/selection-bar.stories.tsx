import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { SelectionBar } from "./selection-bar";

const meta = {
  title: "Layout/SelectionBar",
  component: SelectionBar,
  tags: ["autodocs"],
} satisfies Meta<typeof SelectionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    open: true,
    label: "Selected transactions",
    children: (
      <div className="flex items-center justify-between gap-3 px-2 py-1 text-sm">
        <span>2 selected</span>
        <button type="button" className="underline">
          Clear
        </button>
      </div>
    ),
  },
};

export const Controlled: Story = {
  args: { open: false, label: "Selected transactions", children: null },
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <div>
        <button type="button" onClick={() => setOpen((value) => !value)}>
          Toggle selection
        </button>
        <SelectionBar label="Selected transactions" open={open}>
          <div className="px-2 py-1 text-sm">1 selected</div>
        </SelectionBar>
      </div>
    );
  },
};
