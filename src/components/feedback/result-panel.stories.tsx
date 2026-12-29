import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResultPanel } from "./result-panel";

const meta = {
  title: "Feedback/ResultPanel",
  component: ResultPanel,
  tags: ["autodocs"],
} satisfies Meta<typeof ResultPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <ResultPanel.Value tone="warning">18.4</ResultPanel.Value>
        <ResultPanel.Label>months</ResultPanel.Label>
      </>
    ),
  },
};
