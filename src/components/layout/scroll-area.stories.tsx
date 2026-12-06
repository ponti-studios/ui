import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, waitFor } from "storybook/test";
import { ScrollArea } from "./scroll-area";

const meta = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const placeholderItems = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  label: `Item ${i + 1}`,
  bg: `hsl(${i * 45}, 70%, 80%)`,
}));

export const Default: Story = {
  args: {
    className: "gap-4 p-4 max-w-lg",
    children: placeholderItems.map((item) => (
      <div
        key={item.id}
        className="flex size-40 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: item.bg }}
      >
        <span className="font-medium" style={{ color: "#171714" }}>
          {item.label}
        </span>
      </div>
    )),
  },
};

export const WithSnap: Story = {
  args: {
    className: "gap-4 p-4 max-w-lg",
    snap: "start",
    children: placeholderItems.map((item) => (
      <div
        key={item.id}
        className="flex size-48 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: item.bg }}
      >
        <span className="font-medium" style={{ color: "#171714" }}>
          {item.label}
        </span>
      </div>
    )),
  },
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    className: "gap-3 p-4 max-h-64",
    children: placeholderItems.map((item) => (
      <div
        key={item.id}
        className="flex h-24 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: item.bg }}
      >
        <span className="font-medium" style={{ color: "#171714" }}>
          {item.label}
        </span>
      </div>
    )),
  },
};

export const ScreenshotsGallery: Story = {
  render: () => (
    <div className="flex max-w-2xl flex-col gap-3">
      <h2 className="text-lg font-semibold">Screenshots</h2>
      <ScrollArea className="gap-4" snap="start">
        {placeholderItems.map((item) => (
          <div
            key={item.id}
            className="flex aspect-video w-72 shrink-0 items-center justify-center overflow-hidden rounded-xl border"
            style={{ backgroundColor: item.bg }}
          >
            <span className="text-sm" style={{ color: "#171714" }}>
              {item.label}
            </span>
          </div>
        ))}
      </ScrollArea>
    </div>
  ),
};

const suggestions = [
  "add book the dentist",
  "what's due this week?",
  "push the flights to Monday",
  "mark the call done",
  "delete the gym one",
  "move it to Thursday",
];

function Chips({ labels, fade }: { labels: string[]; fade?: boolean }) {
  return (
    <div className="w-96 max-w-full px-10 py-6">
      <ScrollArea fade={fade}>
        {labels.map((label) => (
          <button
            key={label}
            type="button"
            className="bg-card mr-2 min-h-11 shrink-0 rounded-full border px-4 text-sm whitespace-nowrap"
          >
            {label}
          </button>
        ))}
      </ScrollArea>
    </div>
  );
}

/** The scroller and its two glows, found from the first chip. */
function parts(first: HTMLElement) {
  const viewport = first.parentElement!.parentElement as HTMLElement;
  const root = viewport.parentElement as HTMLElement;
  const glow = (side: "start" | "end") =>
    root.querySelector<HTMLElement>(`[data-slot="scroll-area-glow-${side}"]`);
  return { viewport, glow };
}

async function expectFades(first: HTMLElement, start: boolean, end: boolean) {
  const { viewport, glow } = parts(first);
  await waitFor(async () => {
    await expect(viewport.hasAttribute("data-overflow-x-start")).toBe(start);
    await expect(viewport.hasAttribute("data-overflow-x-end")).toBe(end);
    await expect(getComputedStyle(glow("start")!).opacity).toBe(start ? "1" : "0");
    await expect(getComputedStyle(glow("end")!).opacity).toBe(end ? "1" : "0");
  });
}

export const FadeAtStart: Story = {
  render: () => <Chips labels={suggestions} />,
  play: async ({ canvas }) => {
    await expectFades(canvas.getByRole("button", { name: suggestions[0] }), false, true);
  },
};

export const FadeInMiddle: Story = {
  render: () => <Chips labels={suggestions} />,
  play: async ({ canvas }) => {
    const first = canvas.getByRole("button", { name: suggestions[0] });
    const { viewport } = parts(first);
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    await expectFades(first, true, true);
  },
};

export const FadeAtEnd: Story = {
  render: () => <Chips labels={suggestions} />,
  play: async ({ canvas }) => {
    const first = canvas.getByRole("button", { name: suggestions[0] });
    const { viewport } = parts(first);
    viewport.scrollLeft = viewport.scrollWidth;
    await expectFades(first, true, false);
  },
};

export const NothingHidden: Story = {
  render: () => <Chips labels={suggestions.slice(0, 1)} />,
  play: async ({ canvas }) => {
    await expectFades(canvas.getByRole("button", { name: suggestions[0] }), false, false);
  },
};

function LateChips() {
  const [labels, setLabels] = React.useState(suggestions.slice(0, 1));
  return (
    <>
      <button type="button" onClick={() => setLabels(suggestions)}>
        Load the rest
      </button>
      <Chips labels={labels} />
    </>
  );
}

/** Items that arrive after mount, without the box changing size, still get a fade. */
export const FadeForLateContent: Story = {
  render: () => <LateChips />,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("button", { name: suggestions[0] });
    await expectFades(first, false, false);
    await userEvent.click(canvas.getByRole("button", { name: "Load the rest" }));
    await expectFades(first, false, true);
  },
};

export const FadeOff: Story = {
  render: () => <Chips labels={suggestions} fade={false} />,
  play: async ({ canvas }) => {
    const { viewport, glow } = parts(canvas.getByRole("button", { name: suggestions[0] }));
    await expect(glow("start")).toBeNull();
    await expect(getComputedStyle(viewport).maskImage).toBe("none");
  },
};
