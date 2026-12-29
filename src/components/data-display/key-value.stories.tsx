import type { Meta, StoryObj } from "@storybook/react-vite";

import { KeyValue, KeyValueList } from "./key-value";

const meta = {
  title: "DataDisplay/KeyValue",
  component: KeyValue,
  tags: ["autodocs"],
} satisfies Meta<typeof KeyValue>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Total", value: "$240.00" },
  render: () => (
    <div className="w-80">
      <KeyValueList>
        <KeyValue label="Total" value="$240.00" />
        <KeyValue label="Remaining" tone="success" value="$60.00" />
        <KeyValue label="Overdue" tone="danger" value="$0.00" />
      </KeyValueList>
    </div>
  ),
};
