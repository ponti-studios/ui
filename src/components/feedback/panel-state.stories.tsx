import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox } from "lucide-react";

import { PanelState } from "./panel-state";

const meta = {
  title: "Feedback/PanelState",
  component: PanelState,
  tags: ["autodocs"],
} satisfies Meta<typeof PanelState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "No places yet",
    description: "Search above or add one manually to start building your map.",
    icon: <Inbox />,
  },
};

export const WithAction: Story = {
  args: {
    title: "Could not load places",
    description: "Check your connection and try again.",
    action: <button type="button">Try again</button>,
  },
};
