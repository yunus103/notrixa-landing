"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { Scenario } from "@/types";

interface ScenarioTabsProps {
  scenarios: Scenario[];
  active: number;
  /** Share of the active scenario already played (0–1). */
  progress: number;
  idBase: string;
  reduceMotion: boolean;
  /** source tells apart pointer clicks from keyboard navigation. */
  onSelect: (index: number, source: "click" | "key") => void;
}

const KEY_STEPS: Record<string, (i: number, n: number) => number> = {
  ArrowDown: (i, n) => (i + 1) % n,
  ArrowRight: (i, n) => (i + 1) % n,
  ArrowUp: (i, n) => (i - 1 + n) % n,
  ArrowLeft: (i, n) => (i - 1 + n) % n,
  Home: () => 0,
  End: (_, n) => n - 1,
};

// Horizontal chips below lg, a vertical list with summaries beside the player on desktop.
export function ScenarioTabs({ scenarios, active, progress, idBase, reduceMotion, onSelect }: ScenarioTabsProps) {
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keep the active chip visible when autoplay moves on; scrolls the chip row only, never the page.
  useEffect(() => {
    const row = list.current;
    const tab = tabs.current[active];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }, [active, reduceMotion]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = step(active, scenarios.length);
    onSelect(next, "key");
    tabs.current[next]?.focus();
  };

  const summary = scenarios[active].summary;

  return (
    <div className="min-w-0">
      <div
        ref={list}
        role="tablist"
        aria-label="Sipariş senaryosu"
        onKeyDown={onKeyDown}
        className="scrollbar-none relative flex gap-2 overflow-x-auto lg:grid lg:overflow-visible"
      >
        {scenarios.map((scenario, i) => {
          const selected = i === active;
          return (
            <button
              key={scenario._key}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`${idBase}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${idBase}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(i, "click")}
              className={cn(
                "flex min-h-10 flex-none flex-col justify-center rounded-[4px] border-[1.5px] px-3.5 py-2 text-left transition-colors duration-150 lg:px-4 lg:py-3",
                selected ? "border-ink bg-surface-2 lg:shadow-[4px_4px_0_0_var(--ink)]" : "border-ink/25 bg-transparent hover:border-ink hover:bg-surface-1"
              )}
            >
              <span className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "text-sm leading-snug whitespace-nowrap lg:text-[15px] lg:whitespace-normal",
                    selected ? "font-bold text-fg" : "font-semibold text-fg-muted"
                  )}
                >
                  {scenario.title}
                </span>
                <span className="hidden flex-none font-mono text-xs text-fg-faint lg:inline">{scenario.orderNo}</span>
              </span>
              {selected && scenario.summary && <span className="mt-1 hidden text-sm leading-snug text-fg-muted lg:block">{scenario.summary}</span>}
              <span aria-hidden className={cn("mt-2.5 hidden h-1 overflow-hidden rounded-[2px] bg-surface-4", selected && "lg:block")}>
                <span className="block h-full bg-fg transition-[width] duration-500 ease-out" style={{ width: `${selected ? progress * 100 : 0}%` }} />
              </span>
            </button>
          );
        })}
      </div>
      {summary && <p className="mt-2.5 text-sm leading-snug text-fg-muted lg:hidden">{summary}</p>}
    </div>
  );
}
