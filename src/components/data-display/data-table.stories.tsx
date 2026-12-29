import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { DataTable } from "./data-table";

type Row = { id: string; name: string; amount: number };

const rows: Row[] = [
  { id: "1", name: "Borough Market", amount: 12 },
  { id: "2", name: "Café de Flore", amount: 24 },
];

const meta: Meta = {
  title: "DataDisplay/DataTable",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <DataTable<Row>
      ariaLabel="Places"
      columns={[
        { key: "name", header: "Place", render: (row) => row.name },
        {
          key: "amount",
          header: "Spend",
          align: "right",
          render: (row) => `$${row.amount.toFixed(2)}`,
        },
      ]}
      keyOf={(row) => row.id}
      rows={rows}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("table", { name: "Places" })).toBeInTheDocument();
    await expect(canvas.getByText("Borough Market")).toBeInTheDocument();
  },
};
