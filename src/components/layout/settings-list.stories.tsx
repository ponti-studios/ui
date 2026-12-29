import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { SettingsAction, SettingsList, SettingsRow } from "./settings-list";

const meta = {
  title: "Layout/SettingsList",
  component: SettingsList,
  tags: ["autodocs"],
} satisfies Meta<typeof SettingsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: null },
  render: () => (
    <div className="w-80">
      <SettingsList>
        <SettingsRow label="Currency">
          <span className="text-muted-foreground text-sm">GBP</span>
        </SettingsRow>
        <SettingsAction onClick={() => {}}>Add cap</SettingsAction>
      </SettingsList>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Currency")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Add cap" }));
  },
};
