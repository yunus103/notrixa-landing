"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { Scenario } from "@/types";

interface ScenarioTabsProps {
  scenarios: Scenario[];
  active: number;
  /** Share of the active scenario already played (0–1). */
  progress: number;
  idBase: string;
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

export function ScenarioTabs({ scenarios, active, progress, idBase, onSelect }: ScenarioTabsProps) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = step(active, scenarios.length);
    onSelect(next, "key");
    tabs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label="Sipariş senaryosu" onKeyDown={onKeyDown} className="grid gap-2 md:grid-cols-3 lg:grid-cols-1">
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
              "flex flex-col rounded-xl border px-4 py-3.5 text-left transition-colors duration-200",
              selected ? "border-line-strong bg-surface-2" : "border-line bg-transparent hover:border-line-strong hover:bg-surface-1"
            )}
          >
            <span className="flex items-center justify-between gap-3">
              <span className={cn("text-[15px] leading-snug font-medium", selected ? "text-fg" : "text-fg-muted")}>{scenario.title}</span>
              <span className="flex-none font-mono text-xs text-fg-faint">{scenario.orderNo}</span>
            </span>
            {scenario.summary && (
              <span className={cn("mt-1.5 text-sm leading-snug text-fg-muted", selected ? "block md:hidden lg:block" : "hidden lg:block")}>
                {scenario.summary}
              </span>
            )}
            <span aria-hidden className="flex-1" />
            <span aria-hidden className={cn("mt-3 h-0.5 overflow-hidden rounded-full bg-surface-4", !selected && "invisible")}>
              <span className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-out" style={{ width: `${selected ? progress * 100 : 0}%` }} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
