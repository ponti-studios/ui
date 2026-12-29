import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";

import { AmountField } from "./amount-field";
import { AmountInput } from "./amount-input";

const meta = {
  title: "Forms/AmountField",
  component: AmountField,
  tags: ["autodocs"],
} satisfies Meta<typeof AmountField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ariaLabel: "Amount",
    caption: "spend",
    decimals: 2,
    onChange: () => {},
    symbol: "$",
    value: "22019.5",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Amount" });
    await expect(input).toHaveValue("22,019.5");
  },
};

export const Typing: Story = {
  args: { ariaLabel: "Amount", onChange: () => {}, value: "" },
  render: function Render() {
    const [value, setValue] = useState("");
    return <AmountInput ariaLabel="Amount" onChange={setValue} symbol="£" value={value} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Amount" });
    await userEvent.type(input, "1234");
    await expect(input).toHaveValue("1,234");
  },
};
