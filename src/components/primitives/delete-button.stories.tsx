import type { Meta, StoryObj } from "@storybook/react-vite";

import { Trash2 } from "lucide-react";

import { DeleteButton } from "./delete-button";

const meta = {
  title: "Primitives/DeleteButton",
  component: DeleteButton,
  tags: ["autodocs"],
} satisfies Meta<typeof DeleteButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { itemName: "Trip", onConfirm: () => {} },
};

export const IconOnly: Story = {
  args: { itemName: "Trip", iconOnly: true, variant: "ghost", onConfirm: () => {} },
};

export const Submit: Story = {
  args: { itemName: "Trip", type: "submit" },
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <DeleteButton {...args} />
    </form>
  ),
};

export const WithChildren: Story = {
  args: { itemName: "Trip", label: "Delete trip", onConfirm: () => {} },
  render: (args) => (
    <DeleteButton {...args}>
      <Trash2 />
    </DeleteButton>
  ),
};
