import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "./input";
import { Label } from "./label";

const meta = {
  title: "Forms/Label",
  component: Label,
  tags: ["autodocs"],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Email address", htmlFor: "email" },
};

export const WithInput: Story = {
  name: "With input",
  render: () => (
    <div className="flex w-72 flex-col gap-1.5">
      <Label htmlFor="label-story-email">Email address</Label>
      <Input id="label-story-email" placeholder="you@example.com" type="email" />
    </div>
  ),
};
