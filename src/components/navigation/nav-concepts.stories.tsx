import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "../../lib/utils";

const meta = {
  title: "Navigation/Concepts",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const LINKS = ["Chats", "Notes", "Tasks", "Finance"];

function Canvas({ children, onScroll }: { children: ReactNode; onScroll?: (top: number) => void }) {
  return (
    <div
      className="bg-background text-foreground h-[640px] overflow-y-auto"
      onScroll={onScroll ? (event) => onScroll(event.currentTarget.scrollTop) : undefined}
    >
      {children}
    </div>
  );
}

function Content({ sections = LINKS }: { sections?: string[] }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-10">
      {sections.map((section) =>
        Array.from({ length: 3 }, (_, index) => (
          <article
            key={`${section}-${index}`}
            className="border-border bg-card flex items-center gap-4 rounded-xl border p-4"
          >
            <div className="bg-secondary size-10 shrink-0 rounded-xl" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h2 className="text-foreground text-sm font-medium">
                {section} item {index + 1}
              </h2>
              <p className="text-muted-foreground text-sm">
                Scroll to see the navigation react. This row is only here to give the bar something
                to move against.
              </p>
            </div>
          </article>
        )),
      )}
    </div>
  );
}

function Mark({ compact }: { compact?: boolean }) {
  return (
    <span
      className={cn(
        "font-serif text-foreground tracking-tight transition-all duration-300",
        compact ? "text-lg" : "text-[22px]",
      )}
    >
      Hominem
    </span>
  );
}

/** A + C: a detached island that compresses on scroll, with an editorial wordmark. */
function FloatingIsland() {
  const [compact, setCompact] = useState(false);

  return (
    <Canvas onScroll={(top) => setCompact(top > 24)}>
      <div
        aria-hidden="true"
        className={cn(
          "from-background pointer-events-none fixed inset-x-0 top-0 z-10 h-24 bg-gradient-to-b to-transparent transition-opacity duration-300",
          compact ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="sticky top-0 z-20 px-4 pt-3">
        <div
          className={cn(
            "border-border bg-card/90 mx-auto flex max-w-4xl items-center gap-6 rounded-xl border px-4 shadow-sm backdrop-blur-xl transition-all duration-300",
            compact ? "h-12" : "h-14",
          )}
        >
          <Mark compact={compact} />
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-5 sm:flex">
            {LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-muted-foreground hover:text-foreground group relative py-1 text-[13px] font-medium transition-colors"
              >
                {link}
                <span className="bg-primary absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <a
            href="#"
            className="bg-primary text-primary-foreground ml-auto rounded-xl px-3.5 py-1.5 text-sm font-medium sm:ml-0"
          >
            Get started
          </a>
        </div>
      </div>
      <Content />
    </Canvas>
  );
}

const PALETTE_GROUPS = [
  { label: "Go to", items: ["Chats", "Notes", "Tasks", "Finance", "Career"] },
  { label: "Actions", items: ["New note", "New task", "Import bank statement"] },
  { label: "Recent", items: ["Q4 budget", "Trip planning", "Reading list"] },
];

/** B: the header is the four places you go, plus one door to everything else. */
function CommandFirst() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Canvas>
      <header className="border-border bg-background/95 sticky top-0 z-20 border-b backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center gap-6 px-6">
          <Mark compact />
          <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex">
            {LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-muted-foreground hover:text-foreground text-[13px] font-medium transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="border-input text-muted-foreground hover:border-primary hover:text-foreground ml-auto flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[13px] transition-colors"
          >
            Search or ask
            <kbd className="border-border text-muted-foreground rounded-md border px-1.5 py-0.5 font-sans text-[11px]">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>
      <Content />

      {open ? (
        <div
          className="fixed inset-0 z-50 p-4 backdrop-blur-sm"
          style={{
            backgroundColor: "color-mix(in srgb, var(--overlay-scrim) 40%, transparent)",
          }}
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search or ask"
            className="border-border bg-popover mx-auto mt-[10vh] max-w-xl overflow-hidden rounded-xl border shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-border flex items-center gap-2 border-b px-4 py-3">
              <span className="text-muted-foreground text-sm" aria-hidden="true">
                ⌕
              </span>
              <input
                autoFocus
                aria-label="Search or ask"
                placeholder="Search, jump to, or ask…"
                className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
              />
              <kbd className="border-border text-muted-foreground rounded-md border px-1.5 py-0.5 text-[11px]">
                esc
              </kbd>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {PALETTE_GROUPS.map((group) => (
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
        </div>
      ) : null}
    </Canvas>
  );
}

/** D: the bar leaves while you read downward and returns when you reach back up. */
function Dissolving() {
  const [hidden, setHidden] = useState(false);
  const [compressed, setCompressed] = useState(false);
  const lastTop = useRef(0);

  return (
    <Canvas
      onScroll={(top) => {
        const delta = top - lastTop.current;
        if (Math.abs(delta) > 8) {
          setHidden(delta > 0 && top > 48);
          lastTop.current = top;
        }
        setCompressed(top > 48);
      }}
    >
      <div
        className={cn(
          "border-border bg-background/95 sticky top-0 z-20 border-b backdrop-blur transition-transform duration-300",
          hidden && "-translate-y-full",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-4xl items-center gap-6 px-6 transition-all duration-300",
            compressed ? "h-12" : "h-14",
          )}
        >
          <Mark compact={compressed} />
          <nav aria-label="Primary" className="ml-auto flex items-center gap-1">
            {LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl px-3 py-1.5 text-[13px] font-medium transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <Content />
    </Canvas>
  );
}

export const FloatingIslandConcept: Story = { render: () => <FloatingIsland /> };
export const CommandFirstConcept: Story = { render: () => <CommandFirst /> };
export const DissolvingConcept: Story = { render: () => <Dissolving /> };
