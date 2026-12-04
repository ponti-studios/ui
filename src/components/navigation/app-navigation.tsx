"use client";

import { Menu, Search } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as React from "react";

import { cn } from "../../lib/utils";
import { Slot } from "../../lib/slot";
import { BrandMark } from "./brand-mark";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "../overlays/sheet";
import { Button } from "../primitives/button";

type MobileMenuState = {
  /** True while rendering inside the mobile Sheet copy of the nav content. */
  isMobile: boolean;
  variant?: NavigationVariant;
};

const MobileMenuContext = React.createContext<MobileMenuState>({ isMobile: false });

/** @internal Undocumented — not part of the public API surface. */
type NavigationVariant = "nokia";

// Nokia 3310-style monochrome LCD skin for the mobile Sheet. See
// src/styles/nokia.css for the palette/font tokens and scanline texture.
const NOKIA_SHEET_CLASSNAME =
  "nokia-screen rounded-none border-[6px] border-nokia-bezel bg-nokia-screen p-4 font-nokia text-nokia-ink shadow-[0_0_0_3px_var(--color-nokia-screen-deep),0_10px_30px_-6px_rgba(0,0,0,0.65)]";
const NOKIA_SHEET_CLOSE_CLASSNAME =
  "text-nokia-ink hover:bg-nokia-ink hover:text-nokia-screen rounded-none border-2 border-nokia-ink";
const NOKIA_LIST_CLASSNAME = "!grid grid-cols-3 gap-3";
const NOKIA_ITEM_CLASSNAME =
  "!h-auto !max-h-none w-full flex-col justify-center gap-1 rounded-none border-2 border-nokia-ink/40 px-2 py-3 text-center font-nokia text-base tracking-widest uppercase hover:bg-transparent active:bg-nokia-ink active:text-nokia-screen data-[active]:border-nokia-ink data-[active]:bg-nokia-ink data-[active]:text-nokia-screen";

/** Optional search that takes over the whole banner while it is open. */
export interface NavigationSearchConfig {
  /** Placeholder in the open banner. */
  placeholder?: string;
  /** Shortcut hint on the trigger and in the input. Default `⌘K`. */
  shortcut?: string;
  /** Accessible name for the search control. */
  label?: string;
  /** Rendered in the panel under the banner while search is open. */
  results?: ReactNode;
  /** Receives every keystroke so the app can filter its own results. */
  onQueryChange?: (query: string) => void;
}

export interface NavigationRootProps {
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
  /** Adds the ⌘K search trigger; the banner becomes the input while open. */
  search?: NavigationSearchConfig;
  /**
   * @internal Undocumented mobile-Sheet skin, not part of the public API
   * (no README/Storybook entry). Opt in at your own risk.
   */
  variant?: NavigationVariant;
}

/**
 * Sticky nav shell. Compose it with `Navigation.Brand`, `Navigation.List`
 * (containing `Navigation.Item`s), and any other content — a CTA `Button`,
 * a search input, a notification bell — as plain children. `Navigation`
 * only owns the responsive chrome: `Navigation.Brand` stays visible at
 * every width, everything else collapses into a Sheet-based mobile menu
 * below `sm`, reusing the exact elements you composed (not a parallel data
 * shape) so `Navigation.Item`'s active state and `asChild` composition
 * behave identically in both places.
 */
function NavigationRoot({
  children,
  ariaLabel = "Primary navigation",
  className,
  variant,
  search,
}: NavigationRootProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searching, setSearching] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [compact, setCompact] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isNokia = variant === "nokia";

  const items = React.Children.toArray(children);
  const brand = items.find(
    (child) => React.isValidElement(child) && child.type === NavigationBrand,
  );
  const rest = items.filter((child) => child !== brand);

  React.useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!search) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching(true);
      }
      if (event.key === "Escape") {
        setSearching(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [search]);

  React.useEffect(() => {
    if (searching) inputRef.current?.focus();
  }, [searching]);

  const closeSearch = () => {
    setSearching(false);
    setQuery("");
    search?.onQueryChange?.("");
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        aria-hidden="true"
        className={cn(
          "from-background pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent transition-opacity duration-300",
          compact ? "opacity-100" : "opacity-0",
        )}
      />

      <div className="relative px-4 pt-3">
        <nav
          className={cn(
            "border-border bg-card/90 mx-auto flex w-full max-w-7xl items-center gap-4 rounded-xl border px-4 shadow-sm backdrop-blur-xl transition-all duration-300",
            searching ? "h-14" : compact ? "h-12" : "h-14",
            className,
          )}
          aria-label={ariaLabel}
        >
          {searching && search ? (
            <>
              <Search aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  search.onQueryChange?.(event.target.value);
                }}
                aria-label={search.label ?? "Search"}
                placeholder={search.placeholder ?? "Search, jump to, or ask…"}
                className="text-foreground placeholder:text-muted-foreground h-full w-full min-w-0 flex-1 bg-transparent text-[15px] outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="border-border text-muted-foreground hover:text-foreground shrink-0 rounded-md border px-1.5 py-0.5 text-[11px]"
              >
                esc
              </button>
            </>
          ) : (
            <>
              <div className="flex min-w-0 items-center">{brand}</div>
              <div className="hidden min-w-0 items-center gap-6 sm:flex">{rest}</div>

              <div className="ml-auto flex items-center gap-2">
                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearching(true)}
                    aria-label={search.label ?? "Search"}
                    className="border-input text-muted-foreground hover:border-primary hover:text-foreground flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[12px] transition-colors"
                  >
                    <Search aria-hidden="true" className="size-3.5" />
                    <kbd className="font-sans text-[11px]">{search.shortcut ?? "⌘K"}</kbd>
                  </button>
                ) : null}

                <div className="flex items-center sm:hidden">
                  <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                      >
                        <Menu className="size-4" aria-hidden="true" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent
                      className={isNokia ? NOKIA_SHEET_CLASSNAME : undefined}
                      closeClassName={isNokia ? NOKIA_SHEET_CLOSE_CLASSNAME : undefined}
                    >
                      <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                      <div className="mt-8 flex flex-1 flex-col gap-4">
                        <MobileMenuContext.Provider value={{ isMobile: true, variant }}>
                          {rest}
                        </MobileMenuContext.Provider>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </>
          )}
        </nav>

        {searching && search?.results ? (
          <div className="border-border bg-popover mx-auto mt-2 max-w-7xl overflow-hidden rounded-xl border shadow-lg">
            {search.results}
          </div>
        ) : null}
      </div>
    </header>
  );
}

export interface NavigationBrandProps {
  /** Overrides the logo. Leave empty to show the studio mark. */
  children?: ReactNode;
  className?: string;
}

/** Always visible, at every viewport width. Empty renders the studio mark. */
function NavigationBrand({ children, className }: NavigationBrandProps) {
  if (!children) {
    return (
      <div className={cn("flex items-center", className)}>
        <BrandMark />
      </div>
    );
  }
  return (
    <div className={cn("font-serif flex items-center tracking-tight", className)}>{children}</div>
  );
}

export interface NavigationListProps {
  children: ReactNode;
  className?: string;
}

/** Semantic `<ul>` of `Navigation.Item`s. Lays out horizontally on desktop, stacks inside the mobile Sheet. */
function NavigationList({ children, className }: NavigationListProps) {
  const { isMobile, variant } = React.useContext(MobileMenuContext);
  const isNokia = isMobile && variant === "nokia";
  return (
    <ul
      className={cn(
        "flex items-center gap-1",
        isMobile && "flex-col items-stretch gap-1",
        isNokia && NOKIA_LIST_CLASSNAME,
        className,
      )}
    >
      {children}
    </ul>
  );
}

interface NavigationItemOwnProps {
  active?: boolean;
  /** Apply the item styling to a single child (e.g. your router's `Link`) instead of rendering an `<a>`. */
  asChild?: boolean;
}

export type NavigationItemProps = NavigationItemOwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof NavigationItemOwnProps>;

/** A single nav link, wrapped in `<li>`. Auto-closes the mobile Sheet on click when rendered there. */
function NavigationItem({
  active = false,
  asChild = false,
  className,
  children,
  ...props
}: NavigationItemProps) {
  const { isMobile, variant } = React.useContext(MobileMenuContext);
  const isNokia = isMobile && variant === "nokia";
  const itemClassName = cn(
    "text-muted-foreground hover:text-foreground data-[active]:text-foreground relative inline-flex h-9 max-h-9 shrink-0 items-center px-2 py-2 text-[13px] font-medium transition-colors after:bg-primary after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 data-[active]:after:scale-x-100",
    isNokia && NOKIA_ITEM_CLASSNAME,
    className,
  );

  const content = asChild ? (
    <Slot
      {...props}
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={itemClassName}
    >
      {children}
    </Slot>
  ) : (
    <a
      {...props}
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={itemClassName}
    >
      {children}
    </a>
  );

  return <li>{isMobile ? <SheetClose asChild>{content}</SheetClose> : content}</li>;
}

export interface NavigationActionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Layout wrapper for a CTA, avatar menu, theme toggle, etc. — bring your
 * own `Button`, no dedicated CTA component needed. Content here does not
 * auto-close the mobile Sheet on click (it may hold more than one
 * element, or non-navigational controls) — use `Navigation.Item` instead
 * for a link that should close the menu when tapped.
 */
function NavigationAction({ children, className }: NavigationActionProps) {
  const { isMobile, variant } = React.useContext(MobileMenuContext);
  const isNokia = isMobile && variant === "nokia";
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        isMobile && "mt-2 flex-col items-stretch gap-3 border-t pt-4",
        isNokia && "border-nokia-ink/40",
        className,
      )}
    >
      {children}
    </div>
  );
}

type NavigationComponent = typeof NavigationRoot & {
  Brand: typeof NavigationBrand;
  List: typeof NavigationList;
  Item: typeof NavigationItem;
  Action: typeof NavigationAction;
};

export const Navigation: NavigationComponent = Object.assign(NavigationRoot, {
  Brand: NavigationBrand,
  List: NavigationList,
  Item: NavigationItem,
  Action: NavigationAction,
});

/** @deprecated Use `Navigation` instead. */
export const AppNavigation = Navigation;
