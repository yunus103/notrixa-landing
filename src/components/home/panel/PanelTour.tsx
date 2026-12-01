"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { MonoLabel } from "@/components/site/MonoLabel";
import { cn } from "@/lib/utils";

export interface TourItem {
  key: string;
  title: string;
  path: string;
  icon: ReactNode;
  content: ReactNode;
}

interface PanelTourProps {
  items: TourItem[];
  label: string;
  host: string;
  workspace: string;
  sampleNote?: string;
}

type TabSet = "chips" | "side";

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

/**
 * Tabbed tour of the panel. Two tab lists drive the same panels: scrollable
 * chips above the window below lg, and the window's own sidebar from lg up
 * (only one is ever displayed, so assistive tech sees a single tablist).
 * All panels stay mounted in one grid cell, so the window keeps the height of
 * the tallest screen and switching never shifts the layout.
 */
export function PanelTour({ items, label, host, workspace, sampleNote }: PanelTourProps) {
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
              ? "h-11 snap-start gap-2 rounded-full border px-4 text-sm"
              : "relative h-10 w-full gap-2.5 rounded-lg px-3 text-left text-[13.5px]",
            set === "chips" &&
              (selected ? "border-line-strong bg-surface-3 text-fg" : "border-line bg-surface-1 text-fg-muted hover:border-line-strong hover:text-fg"),
            set === "side" && (selected ? "bg-surface-3 text-fg" : "text-fg-muted hover:bg-white/[0.04] hover:text-fg")
          )}
        >
          {set === "side" && selected && <span aria-hidden className="absolute top-2 bottom-2 -left-3 w-0.5 rounded-full bg-accent" />}
          <span aria-hidden className={cn("[&>svg]:size-4", selected ? "text-[#7fa2ff]" : "text-fg-faint")}>
            {item.icon}
          </span>
          {item.title}
        </button>
      );
    });

  return (
    <div>
      <div className="relative mb-4 lg:hidden">
        <div
          role="tablist"
          aria-label={label}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown("chips")}
          className="scrollbar-none -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 py-1 after:w-8 after:shrink-0 after:content-[''] sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {renderTabs("chips")}
        </div>
        {/* Static hint that the chip row scrolls; the trailing spacer lets the last chip clear it. */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -right-5 w-12 bg-linear-to-l from-bg to-transparent sm:-right-8" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface-1 shadow-window">
        <div className="flex h-10 items-center gap-2 border-b border-line bg-surface-2 px-3.5">
          <span aria-hidden className="flex gap-2">
            <i className="size-2.5 rounded-full bg-surface-4" />
            <i className="size-2.5 rounded-full bg-surface-4" />
            <i className="size-2.5 rounded-full bg-surface-4" />
          </span>
          <span className="mx-auto max-w-[70%] truncate rounded-[7px] bg-surface-3 px-3.5 py-1 font-mono text-[11.5px] text-fg-faint sm:text-xs">
            {host}
            <span className="text-fg-muted">{items[active]?.path}</span>
          </span>
          <span aria-hidden className="w-[46px]" />
        </div>

        <div className="lg:grid lg:grid-cols-[216px_minmax(0,1fr)]">
          <aside className="hidden flex-col gap-1 border-r border-line p-3 lg:flex">
            <div className="mb-3 flex items-center gap-2.5 rounded-lg border border-line bg-surface-2 px-2.5 py-2">
              <span aria-hidden className="grid size-6 place-items-center rounded-md bg-accent-soft font-mono text-[11px] font-medium text-[#7fa2ff]">
                {workspace.charAt(0)}
              </span>
              <span className="truncate text-[13px] text-fg">{workspace}</span>
            </div>
            <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKeyDown("side")} className="flex flex-col gap-0.5 pl-3">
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
                      "col-start-1 row-start-1 p-3 outline-none focus-visible:outline-2! focus-visible:outline-offset-[-2px]! focus-visible:outline-accent! @xl:p-4 @3xl:p-5",
                      "transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none",
                      selected ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                    )}
                  >
                    {item.content}
                  </div>
                );
              })}
            </div>
            {sampleNote && (
              <div className="flex justify-end px-3 pb-3 @xl:px-4 @3xl:px-5">
                <MonoLabel variant="plain">{sampleNote}</MonoLabel>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
