"use client";

import { Search } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { cn } from "../../lib/utils";
import { BrandMark } from "./brand-mark";

export interface DockNavItem {
  href: string;
  label: string;
  /** Any node: a lucide icon, an svg, an emoji. Sized by the caller. */
  icon: ReactNode;
  active?: boolean;
}

/** Props the dock hands to your link so it looks and behaves right. */
export interface DockNavLinkProps {
  className: string;
  children: ReactNode;
  "aria-label": string;
  "aria-current"?: "page";
  "data-active"?: true;
}

/**
 * Swap in your router's link. Spread `linkProps` on it and pass `item.href`
 * however your router wants it. Defaults to a plain `<a>`.
 */
export type RenderNavLink = (linkProps: DockNavLinkProps, item: DockNavItem) => ReactElement;

export interface DockNavSearch {
  /** Placeholder in the expanded dock. */
  placeholder?: string;
  /** Accessible name of the search control. */
  label?: string;
  /** Rendered in the panel above the dock while search is open. */
  results?: ReactNode;
  /** Receives every keystroke so the app can filter its own results. */
  onQueryChange?: (query: string) => void;
  /**
   * Take over the search affordance: the magnifier (and ⌘K) call this instead
   * of expanding the dock. For an app that already owns a search dialog.
   */
  onActivate?: () => void;
}

export interface DockNavProps {
  items: DockNavItem[];
  /** The home affordance at the leading edge. Pass `false` to omit it. */
  brand?: { href: string; label?: string } | false;
  /** Adds the inline search; ⌘K opens it from anywhere. */
  search?: DockNavSearch;
  /** Trailing content: an avatar, a menu, a CTA. */
  account?: ReactNode;
  renderLink?: RenderNavLink;
  ariaLabel?: string;
  className?: string;
  /** Start with the search open. Handy for stories and tests. */
  defaultSearching?: boolean;
}

const tooltip =
  "border-border bg-popover text-foreground pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-md border px-2 py-1 text-[11px] whitespace-nowrap opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100";

/**
 * The navigation. One floating bar pinned to the bottom of the screen:
 * the mark as home, the destinations as icons with tooltips, search expanding
 * the dock into a full-width field with results above it, and the account at
 * the trailing edge. Icons carry the labels; tooltips explain them on hover
 * and focus.
 *
 * Give the page `pb-32` so the last content clears the dock.
 */
export function DockNav({
  items,
  brand = { href: "/", label: "Home" },
  search,
  account,
  renderLink = (linkProps, item) => <a href={item.href} {...linkProps} />,
  ariaLabel = "Main navigation",
  className,
  defaultSearching = false,
}: DockNavProps) {
  const [searching, setSearching] = useState(defaultSearching);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!search) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (search.onActivate) search.onActivate();
        else setSearching(true);
      }
      if (event.key === "Escape") {
        setSearching(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [search]);

  useEffect(() => {
    if (searching) inputRef.current?.focus();
  }, [searching]);

  const closeSearch = () => {
    setSearching(false);
    setQuery("");
    search?.onQueryChange?.("");
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center px-4 pb-[max(var(--spacing-scale-2),env(safe-area-inset-bottom))]",
        className,
      )}
    >
      {searching && search?.results ? (
        <div className="border-border bg-popover pointer-events-auto mx-auto mb-2 w-full max-w-2xl overflow-hidden rounded-xl border shadow-lg">
          {search.results}
        </div>
      ) : null}

      <div
        className={cn(
          "border-border bg-card/90 pointer-events-auto flex items-center gap-1 rounded-full border p-1.5 shadow-lg backdrop-blur-2xl transition-all duration-300",
          searching ? "w-full max-w-2xl" : "w-fit",
        )}
      >
        {searching && search ? (
          <>
            <Search aria-hidden="true" className="text-muted-foreground mx-2 size-4 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                search.onQueryChange?.(event.target.value);
              }}
              aria-label={search.label ?? "Search"}
              placeholder={search.placeholder ?? "Search, jump to, or ask…"}
              className="text-foreground placeholder:text-muted-foreground h-10 w-full min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="border-border text-muted-foreground hover:text-foreground mx-1 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px]"
            >
              esc
            </button>
          </>
        ) : (
          <>
            {brand ? (
              <>
                <a
                  href={brand.href}
                  aria-label={brand.label ?? "Home"}
                  className="focus-visible:ring-ring rounded-full px-2 py-1.5 outline-none focus-visible:ring-2"
                >
                  <BrandMark className="h-7" label={brand.label} />
                </a>
                <span className="bg-border mx-1 h-6 w-px" aria-hidden="true" />
              </>
            ) : null}

            {items.map((item) => (
              <Fragment key={item.href}>
                {renderLink(
                  {
                    className: cn(
                      "group focus-visible:ring-ring relative flex size-11 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2",
                      item.active
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                    ),
                    "aria-label": item.label,
                    "aria-current": item.active ? "page" : undefined,
                    "data-active": item.active ? true : undefined,
                    children: (
                      <>
                        {item.icon}
                        <span aria-hidden="true" role="presentation" className={tooltip}>
                          {item.label}
                        </span>
                      </>
                    ),
                  },
                  item,
                )}
              </Fragment>
            ))}

            {search || account ? (
              <span className="bg-border mx-1 h-6 w-px" aria-hidden="true" />
            ) : null}

            {search ? (
              <button
                type="button"
                aria-label={search.label ?? "Search"}
                onClick={() => (search.onActivate ? search.onActivate() : setSearching(true))}
                className="text-muted-foreground hover:bg-secondary/60 hover:text-foreground group relative flex size-11 items-center justify-center rounded-full transition-colors"
              >
                <Search aria-hidden="true" className="size-5" />
                <span aria-hidden="true" role="presentation" className={tooltip}>
                  {search.label ?? "Search or ask"}
                </span>
              </button>
            ) : null}

            {account ? <div className="ml-1 flex items-center">{account}</div> : null}
          </>
        )}
      </div>
    </nav>
  );
}
