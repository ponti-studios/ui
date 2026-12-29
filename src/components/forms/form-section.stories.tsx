import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { FormSection } from "./form-section";

const priorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const meta = {
  title: "Forms/FormSection",
  component: FormSection,
  tags: ["autodocs"],
} satisfies Meta<typeof FormSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: null },
  render: () => (
    <div className="w-96">
      <FormSection>
        <FormSection.Input defaultValue="Coffee" label="Title" />
        <FormSection.TextArea defaultValue="Notes" label="Notes" />
        <FormSection.Picker
          label="Priority"
          onPick={() => {}}
          options={priorities}
          value="medium"
        />
        <FormSection.Date label="Due" onValueChange={() => {}} value="2026-12-31" />
      </FormSection>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const picker = canvas.getByRole("button", { name: /Priority/ });
    await userEvent.click(picker);
    await userEvent.click(await within(document.body).findByRole("menuitem", { name: /High/ }));
    await waitFor(() => expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument());
  },
};

export const MultiPicker: Story = {
  args: { children: null },
  render: function Render() {
    const [values, setValues] = useState<string[]>(["low"]);
    return (
      <div className="w-96">
        <FormSection>
          <FormSection.MultiPicker
            label="Priorities"
            onChange={setValues}
            options={priorities}
            values={values}
          />
        </FormSection>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Priorities/ }));
    await userEvent.click(
      await within(document.body).findByRole("menuitemcheckbox", { name: /High/ }),
    );
    await expect(canvas.getByRole("button", { name: /Priorities/ })).toHaveTextContent(
      "2 selected",
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument());
  },
};
