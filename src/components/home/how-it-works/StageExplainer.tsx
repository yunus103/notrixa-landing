"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { TitleDescription } from "@/types";

interface StageExplainerProps {
  stages: TitleDescription[];
  /** 1-based stage the playback is currently in. */
  current: number;
}

// Stage bar of the order panel. It follows playback and explains the active stage;
// a stage can be clicked to read its text until playback moves to another stage.
export function StageExplainer({ stages, current }: StageExplainerProps) {
  const [pinned, setPinned] = useState<{ stage: number; at: number } | null>(null);
  const shown = pinned?.at === current ? pinned.stage : current;

  return (
    <div className="border-b-[1.5px] border-dashed border-line-strong px-4 py-3.5 sm:px-5">
      <ol className="grid grid-cols-3 gap-2 sm:gap-3">
        {stages.map((stage, i) => {
          const n = i + 1;
          const reached = n <= current;
          return (
            <li key={stage._key} aria-current={n === current ? "step" : undefined}>
              <button
                type="button"
                aria-pressed={n === shown}
                onClick={() => setPinned({ stage: n, at: current })}
                className="group -my-[5px] block w-full rounded-sm py-[5px] text-left"
              >
                <span className="block h-1.5 overflow-hidden rounded-[2px] bg-surface-4">
                  <span className={cn("block h-full bg-fg transition-[width] duration-500", reached ? "w-full" : "w-0")} />
                </span>
                <span
                  className={cn(
                    "mt-2 flex items-baseline gap-1.5 text-xs leading-snug transition-colors group-hover:text-fg",
                    n === shown ? "font-bold text-fg" : reached ? "font-semibold text-fg-muted" : "font-semibold text-fg-faint"
                  )}
                >
                  <span className="font-mono text-fg-faint tabular-nums">{n}</span>
                  {stage.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* All texts stay in the DOM, stacked in one cell, so the height never jumps and crawlers see every stage. */}
      <div className="mt-2.5 grid text-[13px] leading-relaxed text-fg-muted">
        {stages.map((stage, i) => (
          <p
            key={stage._key}
            aria-hidden={i + 1 !== shown}
            className={cn("col-start-1 row-start-1 transition-opacity duration-300", i + 1 === shown ? "opacity-100" : "opacity-0")}
          >
            {stage.description}
          </p>
        ))}
      </div>
    </div>
  );
}
