import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleCheck, MessageSquare, NotebookPen, Search, Wallet } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "../../lib/utils";
import { BrandMark } from "./brand-mark";

const meta = {
  title: "Navigation/Dock Concepts",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ITEMS = [
  { label: "Chats", icon: MessageSquare, active: true },
  { label: "Notes", icon: NotebookPen },
  { label: "Tasks", icon: CircleCheck },
  { label: "Finance", icon: Wallet },
];

const RESULTS = [
  { label: "Go to", items: ["Chats", "Notes", "Tasks", "Finance"] },
  { label: "Recent", items: ["Q4 budget", "Trip planning"] },
];

function ResultsPanel() {
  return (
    <div className="border-border bg-popover pointer-events-auto mx-auto mb-2 w-full max-w-2xl overflow-hidden rounded-xl border shadow-lg">
      <div className="max-h-64 overflow-y-auto p-2">
        {RESULTS.map((group) => (
          <div key={group.label} className="mb-1">
            <p className="text-muted-foreground px-2 py-1 text-[11px] font-medium tracking-wide uppercase">
              {group.label}
            </p>
            {group.items.map((item) => (
              <button
                key={item}
                type="button"
                className="hover:bg-secondary text-foreground flex w-full items-center rounded-xl px-2 py-2 text-left text-sm"
              >
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-8 pb-32">
      <p className="text-muted-foreground text-sm">
        The dock is the whole navigation. Scroll to feel it stay put; hover an item to reveal its
        label.
      </p>
      <div className="mt-6 flex flex-col gap-4">
        {Array.from({ length: 8 }, (_, index) => (
          <article
            key={index}
            className="border-border bg-card flex items-center gap-4 rounded-xl border p-4"
          >
            <div className="bg-secondary size-10 shrink-0 rounded-xl" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h2 className="text-foreground text-sm font-medium">Chat {index + 1}</h2>
              <p className="text-muted-foreground text-sm">
                A row of content, so the dock has something to sit over.
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Dock-only navigation: brand, destinations, search and account in one floating bar. */
function DockOnly() {
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searching) inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching(true);
      }
      if (event.key === "Escape") setSearching(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searching]);

  return (
    <div className="bg-background text-foreground relative min-h-[640px]">
      <Page />

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center px-4 pb-4">
        {searching ? <ResultsPanel /> : null}

        <div
          className={cn(
            "border-border bg-card/90 pointer-events-auto flex items-center gap-1 rounded-xl border p-1.5 shadow-lg backdrop-blur-2xl transition-all duration-300",
            searching ? "w-full max-w-2xl" : "w-fit",
          )}
        >
          {searching ? (
            <>
              <Search aria-hidden="true" className="text-muted-foreground mx-2 size-4 shrink-0" />
              <input
                ref={inputRef}
                aria-label="Search or ask"
                placeholder="Search, jump to, or ask…"
                className="text-foreground placeholder:text-muted-foreground h-10 w-full min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setSearching(false)}
                className="border-border text-muted-foreground hover:text-foreground mx-1 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px]"
              >
                esc
              </button>
            </>
          ) : (
            <>
              <a href="/" aria-label="Hominem" className="px-2">
                <BrandMark className="h-7" />
              </a>

              <span className="bg-border mx-1 h-6 w-px" aria-hidden="true" />

              {ITEMS.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "group focus-visible:ring-ring relative flex size-11 items-center justify-center rounded-xl outline-none transition-colors focus-visible:ring-2",
                    item.active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                  )}
                >
                  <item.icon aria-hidden="true" className="size-5" />
                  <span
                    aria-hidden="true"
                    role="presentation"
                    className="border-border bg-popover text-foreground pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-md border px-2 py-1 text-[11px] whitespace-nowrap opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {item.label}
                  </span>
                </a>
              ))}

              <span className="bg-border mx-1 h-6 w-px" aria-hidden="true" />

              <button
                type="button"
                aria-label="Search or ask"
                onClick={() => setSearching(true)}
                className="text-muted-foreground hover:bg-secondary/60 hover:text-foreground group relative flex size-11 items-center justify-center rounded-xl transition-colors"
              >
                <Search aria-hidden="true" className="size-5" />
                <span
                  aria-hidden="true"
                  role="presentation"
                  className="border-border bg-popover text-foreground pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-md border px-2 py-1 text-[11px] whitespace-nowrap opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  Search or ask
                </span>
              </button>

              <button
                type="button"
                aria-label="Account"
                className="bg-primary text-primary-foreground group relative ml-1 flex size-9 items-center justify-center rounded-full text-xs font-semibold"
              >
                CP
                <span
                  aria-hidden="true"
                  role="presentation"
                  className="border-border bg-popover pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-md border px-2 py-1 text-[11px] whitespace-nowrap text-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  Account
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export const DockOnlyConcept: Story = { render: () => <DockOnly /> };
