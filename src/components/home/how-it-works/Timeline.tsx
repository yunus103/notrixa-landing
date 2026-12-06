"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Station, stageBg } from "@/components/site/Station";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import { chipColor, isStoreWrite } from "./tones";
import type { ScenarioEvent } from "@/types";

const rowContent = "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 sm:grid-cols-[7rem_minmax(0,1fr)_auto]";
const rowText = "col-span-2 row-start-2 text-[13.5px] leading-snug sm:col-span-1 sm:col-start-2 sm:row-start-1";
// Station column stretches to the row height; the line runs from this disc's centre to the next row's
// (row padding 8 + next row padding 8 + half the 20px disc box = 26px below the column).
const railLine = "absolute top-[10px] -bottom-[26px] left-1/2 w-[3px] -translate-x-1/2";
const discBox = "relative flex h-5 items-center justify-center";

interface TimelineProps {
  events: ScenarioEvent[];
  /** Number of events revealed so far. */
  step: number;
  calls: Set<string>;
  reduceMotion: boolean;
}

// The route read top to bottom: played steps on a vertical line in their stage colours, plus the next one as a faint stop.
// From lg up: fixed height that scrolls internally and follows the newest step, so the whole player stays within one
// screen. Below lg it grows with the steps instead of leaving a gap.
export function Timeline({ events, step, calls, reduceMotion }: TimelineProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const played = events.slice(0, step);
  const next = events[step];

  useEffect(() => {
    const el = viewport.current;
    if (!el || reduceMotion) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [step, reduceMotion]);

  return (
    <div
      ref={viewport}
      tabIndex={0}
      aria-label={mockLabels.history}
      className="scroll-thin min-h-[220px] px-4 sm:px-5 lg:h-[248px] lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:[mask-image:linear-gradient(transparent,black_14px,black_calc(100%-22px),transparent)] lg:[@media(max-height:800px)]:h-[200px]"
    >
      <ol className="py-2">
        {played.map((event, i) => {
          const storeWrite = isStoreWrite(event.tag);
          const following = events[i + 1];
          const call = calls.has(event._key);
          return (
            <motion.li
              key={event._key}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 py-2"
            >
              <span aria-hidden className="relative">
                {following && <span className={cn(railLine, i + 1 < step ? stageBg[following.stage] : "bg-line-strong")} />}
                <span className={discBox}>
                  {call ? <Station stage={event.stage} kind="call" /> : <Station stage={event.stage} size="sm" className="bg-surface-2" />}
                </span>
              </span>
              <div className={rowContent}>
                <p className="text-[11px] text-fg-faint tabular-nums">{event.time}</p>
                <p className={cn(rowText, "text-fg")}>{event.text}</p>
                {event.tag && (
                  <span className={cn("status-chip justify-self-end", chipColor(event.stage, event.tone), storeWrite && "bg-current/10")}>
                    {event.tag}
                  </span>
                )}
              </div>
            </motion.li>
          );
        })}
        {next && (
          <li className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 py-2 opacity-50">
            <span aria-hidden className={discBox}>
              <Station stage={next.stage} size="sm" className="bg-surface-2" />
            </span>
            <div className={rowContent}>
              <p className="text-[11px] text-fg-faint">{mockLabels.upNext}</p>
              <span aria-hidden className={cn(rowText, "mt-1 h-2 w-40 max-w-full rounded-sm bg-surface-3 sm:mt-0 sm:self-center")} />
            </div>
          </li>
        )}
      </ol>
    </div>
  );
}
