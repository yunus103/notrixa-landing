"use client";

import { useEffect, useRef } from "react";
import { stageBg, type Stage } from "@/components/site/Station";
import { cn } from "@/lib/utils";
import type { Scenario } from "@/types";

interface ScenarioTabsProps {
  scenarios: Scenario[];
  active: number;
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

// Stage lines a scenario's route runs on, e.g. 1-2-3 for a parcel rescued from the branch.
const stagesOf = (scenario: Scenario) => [...new Set((scenario.events ?? []).map((event) => event.stage))].sort() as Stage[];

// Horizontal chips below lg, a vertical list with summaries beside the player on desktop.
export function ScenarioTabs({ scenarios, active, idBase, reduceMotion, onSelect }: ScenarioTabsProps) {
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
                "flex min-h-11 flex-none flex-col justify-center rounded-[2px] border px-3.5 py-2 text-left transition-colors duration-150 lg:px-4 lg:py-3",
                selected ? "border-line-strong bg-surface-2" : "border-line bg-transparent hover:border-line-strong hover:bg-surface-1"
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
              <span aria-hidden className={cn("mt-2.5 hidden gap-1 lg:flex", !selected && "opacity-50")}>
                {stagesOf(scenario).map((stage) => (
                  <span key={stage} className={cn("h-1.5 w-6 rounded-full", stageBg[stage])} />
                ))}
              </span>
            </button>
          );
        })}
      </div>
      {summary && <p className="mt-2.5 text-sm leading-snug text-fg-muted lg:hidden">{summary}</p>}
    </div>
  );
}
