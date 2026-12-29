import type { Meta, StoryObj } from "@storybook/react-vite";

import { DetailField, DetailSection } from "./detail";

const meta = {
  title: "DataDisplay/Detail",
  component: DetailSection,
  tags: ["autodocs"],
} satisfies Meta<typeof DetailSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: "Resume", children: null },
  render: () => (
    <div className="w-[420px]">
      <DetailSection title="Resume">
        <div className="grid grid-cols-2 gap-4">
          <DetailField label="Role" value="Engineer" />
          <DetailField label="Reference" mono value="APP-1042" />
        </div>
      </DetailSection>
    </div>
  ),
};
