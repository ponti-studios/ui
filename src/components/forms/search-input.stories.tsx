import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import { SearchInput } from "./search-input";

const meta = {
  title: "Forms/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { ariaLabel: "Search places", onChange: () => {}, value: "" },
  render: function Render(args) {
    const [value, setValue] = useState("");
    return (
      <div className="w-72">
        <SearchInput
          {...args}
          onChange={setValue}
          onClear={() => setValue("")}
          placeholder="Search places"
          value={value}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox", { name: "Search places" });
    await userEvent.type(input, "Rome");
    await expect(input).toHaveValue("Rome");
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(input).toHaveValue("");
  },
};
