import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { Currency } from "./currency";

const meta = {
  title: "DataDisplay/Currency",
  component: Currency,
  tags: ["autodocs"],
} satisfies Meta<typeof Currency>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { amount: -225.7, currencyCode: "USD" },
  render: () => (
    <div className="flex flex-col gap-1">
      <Currency amount={-225.7} currencyCode="USD" />
      <Currency amount={-225.7} currencyCode="GBP" />
      <Currency amount={0.11} currencyCode="EUR" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("-$225.70")).toHaveClass("tabular-nums");
    await expect(canvas.getByText("€0.11")).toBeInTheDocument();
  },
};
