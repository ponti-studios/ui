import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";

import { inputTypeOptions } from "../../storybook/options";
import { Input } from "./input";

const meta = {
  title: "Forms/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      description: "HTML input type attribute",
      options: inputTypeOptions,
      table: { defaultValue: { summary: "text" } },
    },
    placeholder: { control: "text", description: "Placeholder text shown when the input is empty" },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction and applies disabled styling",
      table: { defaultValue: { summary: "false" } },
    },
    required: {
      control: "boolean",
      description: "Marks the input as required for form submission",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placeholder: "Enter text…" },
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <label htmlFor="email" className="text-foreground text-sm leading-none font-medium">
        Email
      </label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  ),
};

const Field = ({ children }: { children: ReactNode }) => <div className="w-72">{children}</div>;

export const Filled: Story = {
  render: () => (
    <Field>
      <Input aria-label="Filled input" defaultValue="With value" />
    </Field>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <Field>
      <Input aria-label="Read-only input" defaultValue="Read-only" readOnly />
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field>
      <Input aria-label="Disabled input" placeholder="Disabled" disabled />
    </Field>
  ),
};

export const Error: Story = {
  render: () => (
    <Field>
      <Input aria-label="Invalid input" aria-invalid defaultValue="not-an-email" />
    </Field>
  ),
};

export const Warning: Story = {
  render: () => (
    <Field>
      <Input aria-label="Warning input" warning defaultValue="example@gmail" />
    </Field>
  ),
};

export const LongValue: Story = {
  render: () => (
    <Field>
      <Input
        aria-label="Long value"
        defaultValue="A value that runs well past the edge of the field and gets clipped"
      />
    </Field>
  ),
};

export const Focused: Story = {
  render: () => (
    <Field>
      <Input aria-label="Focused input" autoFocus defaultValue="Focused" />
    </Field>
  ),
};
