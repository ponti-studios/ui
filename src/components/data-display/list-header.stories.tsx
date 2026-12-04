import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../primitives/button";
import { ListHeader } from "./list-header";

const meta = {
  title: "DataDisplay/ListHeader",
  component: ListHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof ListHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Accounts",
    count: 12,
  },
};

export const WithAction: Story = {
  args: {
    title: "Accounts",
    count: 12,
    action: <Button variant="outline">All accounts</Button>,
  },
};

export const WithDescription: Story = {
  args: {
    title: "Top merchants",
    description: "By spending this month",
  },
};

/** The strip sits inside a rounded surface, capping the rows below it. */
export const InSurface: Story = {
  args: {
    title: "Accounts",
  },
  render: () => (
    <div className="border-border bg-card w-[520px] overflow-hidden rounded-3xl border">
      <ListHeader
        title="Accounts"
        count={3}
        action={<Button variant="outline">All accounts</Button>}
      />
      <ul className="divide-border divide-y text-sm">
        <li className="flex items-center justify-between px-5 py-3">
          <span>American Education Services</span>
          <span className="tabular-nums">$0</span>
        </li>
        <li className="flex items-center justify-between px-5 py-3">
          <span>American Express Green</span>
          <span className="tabular-nums">-$1,429</span>
        </li>
        <li className="flex items-center justify-between px-5 py-3">
          <span>Checking</span>
          <span className="tabular-nums">$2,310.55</span>
        </li>
      </ul>
    </div>
  ),
};
