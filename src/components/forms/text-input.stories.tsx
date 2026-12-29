import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtSign } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";

import {
  CurrencyField,
  FormActions,
  FormGrid,
  IconField,
  PrefixInput,
  TextAreaInput,
  TextInput,
} from "./text-input";

const meta = {
  title: "Forms/TextInput",
  component: TextInput,
  tags: ["autodocs"],
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Merchant", name: "merchant", placeholder: "Coffee shop" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Merchant");
    await userEvent.type(input, "Blue Bottle");
    await expect(input).toHaveValue("Blue Bottle");
    await expect(canvas.getByText("Merchant")).toHaveClass("font-mono", "uppercase");
  },
};

export const WithHint: Story = {
  args: { label: "Notes", name: "notes", hint: "Shown on the saved place." },
};

export const TextArea: Story = {
  args: { label: "Notes", name: "notes" },
  render: () => <TextAreaInput label="Notes" name="notes" placeholder="Add a note" rows={3} />,
};

export const Currency: Story = {
  args: { label: "Amount", name: "amount" },
  render: () => <CurrencyField currency="USD" label="Amount" name="amount" placeholder="0.00" />,
};

export const Prefix: Story = {
  args: { label: "Username", name: "username" },
  render: () => (
    <PrefixInput hint="Your public handle." label="Username" name="username" prefix="hominem.io/" />
  ),
};

export const Icon: Story = {
  args: { label: "Email", name: "email" },
  render: () => <IconField icon={<AtSign className="size-4" />} label="Email" name="email" />,
};

export const GridAndActions: Story = {
  args: { label: "Name", name: "name" },
  render: () => (
    <form className="flex w-80 flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
      <FormGrid>
        <TextInput label="First name" name="first" />
        <TextInput label="Last name" name="last" />
      </FormGrid>
      <FormActions submitLabel="Save" />
    </form>
  ),
};
