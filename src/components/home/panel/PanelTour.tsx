"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TourItem {
  key: string;
  title: string;
  icon: ReactNode;
  content: ReactNode;
}

interface PanelTourProps {
  items: TourItem[];
  label: string;
  workspace: string;
  period: string;
}

type TabSet = "chips" | "side";

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

/**
 * Tabbed tour of the panel. Two tab lists drive the same panels: scrollable
 * chips above the window below lg, and the window's own sidebar from lg up
 * (only one is ever displayed, so assistive tech sees a single tablist).
 * All panels stay mounted in one grid cell, so the window keeps the height of
 * the tallest screen and switching never shifts the layout. Screens fill that
 * height (h-full) so shorter ones stretch instead of leaving empty space.
 */
export function PanelTour({ items, label, workspace, period }: PanelTourProps) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Record<TabSet, (HTMLButtonElement | null)[]>>({ chips: [], side: [] });

  const tabId = (set: TabSet, i: number) => `${baseId}-${set}-${i}`;
  const panelId = (i: number) => `${baseId}-panel-${i}`;

  const select = (set: TabSet, i: number, focus: boolean) => {
    setActive(i);
    const tab = tabRefs.current[set][i];
    if (!tab) return;
    if (focus) tab.focus({ preventScroll: true });
    if (set === "chips") {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      tab.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "nearest", inline: "nearest" });
    }
  };

  const onKeyDown = (set: TabSet) => (event: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(set, next, true);
  };

  const renderTabs = (set: TabSet) =>
    items.map((item, i) => {
      const selected = i === active;
      return (
        <button
          key={item.key}
          ref={(el) => {
            tabRefs.current[set][i] = el;
          }}
          id={tabId(set, i)}
          type="button"
          role="tab"
          aria-selected={selected}
          aria-controls={panelId(i)}
          tabIndex={selected ? 0 : -1}
          onClick={() => select(set, i, false)}
          className={cn(
            "flex shrink-0 items-center whitespace-nowrap transition-colors duration-200",
            focusRing,
            set === "chips"
              ? "h-10 snap-start gap-2 rounded-md border-2 px-3.5 text-sm font-semibold"
              : "h-9 w-full gap-2.5 rounded-[4px] px-2.5 text-left text-[13.5px] font-medium",
            // Chips: the selected one is a solid signal block, like the primary button on ink.
            set === "chips" &&
              (selected ? "border-accent bg-accent text-on-accent" : "border-line-strong text-fg-muted hover:border-fg hover:text-fg"),
            // Sidebar on the white sheet: the selected screen is an ink block with signal type, like the sheet's header strip.
            set === "side" && (selected ? "bg-ink font-semibold text-signal" : "text-fg-muted hover:bg-surface-3 hover:text-fg")
          )}
        >
          <span
            aria-hidden
            className={cn("[&>svg]:size-4", set === "chips" ? (selected ? "text-on-accent" : "text-fg-faint") : selected ? "text-signal" : "text-fg-faint")}
          >
            {item.icon}
          </span>
          {item.title}
        </button>
      );
    });

  return (
    <div>
      <div className="mb-4 lg:hidden">
        <div
          role="tablist"
          aria-label={label}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown("chips")}
          className="scrollbar-none -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {renderTabs("chips")}
        </div>
      </div>

      {/* The panel printed as a white sheet on the ink band: ink header strip, hard signal offset shadow, no blur. */}
      <div className="band-label overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-surface-2 text-fg shadow-[8px_8px_0_0_var(--signal)]">
        <div aria-hidden className="flex h-10 items-center justify-between gap-3 bg-ink px-4 sm:px-5">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-6 flex-none place-items-center rounded-[3px] bg-signal text-[12px] font-extrabold text-ink">
              {workspace.charAt(0).toLocaleUpperCase("tr-TR")}
            </span>
            <span className="type-stamp truncate text-[12.5px] text-signal sm:text-[13.5px]">{workspace}</span>
          </span>
          <span className="flex-none font-mono text-[12.5px] text-label tabular-nums">{period}</span>
        </div>
        <div className="lg:grid lg:grid-cols-[208px_minmax(0,1fr)]">
          <aside className="hidden flex-col border-r-[1.5px] border-ink bg-bg lg:flex">
            <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKeyDown("side")} className="flex flex-col gap-1 p-2.5">
              {renderTabs("side")}
            </div>
          </aside>

          <div className="@container min-w-0">
            <div className="grid">
              {items.map((item, i) => {
                const selected = i === active;
                return (
                  <div
                    key={item.key}
                    id={panelId(i)}
                    role="tabpanel"
                    aria-labelledby={tabId("chips", i)}
                    tabIndex={selected ? 0 : -1}
                    inert={!selected}
                    className={cn(
                      "col-start-1 row-start-1 p-4 outline-none [&>*]:h-full focus-visible:outline-2! focus-visible:outline-offset-[-2px]! focus-visible:outline-accent! @xl:p-5 @3xl:p-6",
                      "transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none",
                      selected ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                    )}
                  >
                    {item.content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
