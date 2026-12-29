import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import { Transaction } from "./transaction";

const meta = {
  title: "DataDisplay/Transaction",
  component: Transaction,
  tags: ["autodocs"],
} satisfies Meta<typeof Transaction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Selectable: Story = {
  args: {
    description: "Borough Market",
    date: "Nov 4",
    amount: "−£12.00",
    onSelect: () => {},
  },
  render: function Render(args) {
    const [selected, setSelected] = useState(false);
    return (
      <Transaction
        {...args}
        selected={selected}
        onSelect={() => {
          setSelected((value) => !value);
          args.onSelect?.();
        }}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const row = canvas.getByRole("button", { name: /Borough Market/ });
    await expect(row).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(row);
    await expect(row).toHaveAttribute("aria-pressed", "true");
  },
};

export const StaticRow: Story = {
  args: {
    description: "Café de Flore",
    date: "Nov 5",
    amount: "−€18.00",
  },
  render: (args) => (
    <ul>
      <Transaction {...args} />
    </ul>
  ),
};
