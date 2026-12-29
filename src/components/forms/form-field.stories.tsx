import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import { OptionSheet, SelectField, SheetSelectField } from "./form-field";

const options = [
  { value: "checking", label: "Checking" },
  { value: "savings", label: "Savings" },
];

const meta = {
  title: "Forms/SelectField",
  component: SelectField,
  tags: ["autodocs"],
} satisfies Meta<typeof SelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Account",
    name: "account",
    options,
  },
  render: function Render(args) {
    const [value, setValue] = useState("checking");
    return (
      <div className="w-72">
        <SelectField {...args} onChange={setValue} value={value} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox", { name: "Account" });
    await expect(trigger).toHaveTextContent("Checking");
    await userEvent.click(trigger);
    await userEvent.click(await within(document.body).findByRole("option", { name: "Savings" }));
    await expect(trigger).toHaveTextContent("Savings");
  },
};

export const ErrorState: Story = {
  args: {
    label: "Account",
    name: "account",
    options,
    error: "Choose an account",
  },
};

export const SheetSelect: Story = {
  args: { label: "Account", name: "account", options },
  render: function Render() {
    const [value, setValue] = useState("");
    return (
      <div className="w-72">
        <SheetSelectField
          clearLabel="Uncategorized"
          label="Category"
          name="category"
          onChange={setValue}
          options={options}
          placeholder="Uncategorized"
          value={value}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Category" }));
    await userEvent.click(await within(document.body).findByRole("option", { name: "Savings" }));
    await expect(canvas.getByRole("button", { name: "Category" })).toHaveTextContent("Savings");
  },
};

export const OptionSheetStory: Story = {
  args: { label: "Account", name: "account", options },
  render: () => (
    <OptionSheet
      open
      onChoose={() => {}}
      onOpenChange={() => {}}
      options={options}
      title="Account"
    />
  ),
};
