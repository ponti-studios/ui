import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import { FilterTabs, type FilterTabOption } from "./filter-tabs";

const options: FilterTabOption[] = [
  { value: "open", label: "Open" },
  { value: "completed", label: "Completed" },
  { value: "all", label: "All" },
];

const meta = {
  title: "Primitives/FilterTabs",
  component: FilterTabs,
  tags: ["autodocs"],
} satisfies Meta<typeof FilterTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ariaLabel: "Filter tasks by status",
    options,
    value: "open",
    onChange: () => {},
  },
  render: function Render(args) {
    const [value, setValue] = useState("open");
    return (
      <FilterTabs
        {...args}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
        value={value}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole("group", { name: "Filter tasks by status" });
    await expect(group).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Open" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Completed" }));
    await expect(canvas.getByRole("button", { name: "Completed" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const Inset: Story = {
  args: {
    ariaLabel: "Filter tasks by status",
    options,
    surface: "inset",
    value: "all",
    onChange: () => {},
  },
};
