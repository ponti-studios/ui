import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import { List, ListItems, ListPagination, ListRoot, ListRow, ListSearch, RowLink } from "./lists";

const meta = {
  title: "DataDisplay/List",
  component: List,
  tags: ["autodocs"],
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: null },
  render: () => (
    <div className="w-[520px]">
      <List>
        <ListSearch>
          <input aria-label="Search tasks" placeholder="Search tasks" />
        </ListSearch>
        <ListItems ariaLabel="Tasks">
          <li>
            <RowLink href="#one" meta="Today" subtitle="Home" title="Buy coffee" chevron />
          </li>
          <li>
            <RowLink href="#two" meta="Tomorrow" subtitle="Work" title="Ship release" chevron />
          </li>
        </ListItems>
        <ListPagination currentPage={0} summary="2 tasks" totalPages={3} onPageChange={() => {}} />
      </List>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: /Buy coffee/ });
    await expect(link).toHaveClass("hover:bg-muted", "px-4", "sm:px-5");
    await userEvent.click(canvas.getByRole("button", { name: "Next page" }));
  },
};

export const PaginationState: Story = {
  args: { children: null },
  render: function Render() {
    const [page, setPage] = useState(0);
    return (
      <div className="w-[520px]">
        <ListRoot>
          <ListItems ariaLabel="Rows">
            <li>
              <ListRow meta="Meta" subtitle="Subtitle" title="Static row" />
            </li>
          </ListItems>
          <ListPagination
            currentPage={page}
            summary="1 row"
            totalPages={2}
            onPageChange={setPage}
          />
        </ListRoot>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Next page" }));
    expect(canvas.getByText(/Page/)).toHaveTextContent("Page 2 of 2");
  },
};
