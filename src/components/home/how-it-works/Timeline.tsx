"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { StatusTag, type StatusTone } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import type { ScenarioEvent } from "@/types";

const dotTones: Record<StatusTone, string> = {
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
  accent: "bg-accent",
  neutral: "bg-fg-faint",
};

export const isStoreWrite = (tag?: string) => tag?.startsWith("Notrixa:") ?? false;

const rowContent = "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 sm:grid-cols-[7rem_minmax(0,1fr)_auto]";
const rowText = "col-span-2 row-start-2 text-[13.5px] leading-snug sm:col-span-1 sm:col-start-2 sm:row-start-1";

interface TimelineProps {
  events: ScenarioEvent[];
  /** Number of events revealed so far. */
  step: number;
  reduceMotion: boolean;
}

// From lg up: fixed-height history that scrolls internally and follows the newest step, so the
// whole player stays within one screen. Below lg it grows with the steps instead of leaving a gap. Only played steps are listed, plus the next one as a placeholder.
export function Timeline({ events, step, reduceMotion }: TimelineProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const played = events.slice(0, step);
  const hasNext = step < events.length;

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
      className="min-h-[220px] px-4 [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin] sm:px-5 lg:h-[248px] lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:[mask-image:linear-gradient(transparent,black_14px,black_calc(100%-22px),transparent)] lg:[@media(max-height:800px)]:h-[200px]"
    >
      {/* Rows divided by hairlines like a log; the accent dot marks the step Notrixa wrote back to the store. */}
      <ol className="divide-y divide-line py-1.5">
        {played.map((event) => {
          const tone = event.tone ?? "neutral";
          const storeWrite = isStoreWrite(event.tag);
          return (
            <motion.li
              key={event._key}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              className="grid grid-cols-[12px_minmax(0,1fr)] gap-x-3 py-2.5"
            >
              <span aria-hidden className="grid h-4 place-items-center">
                <span className={cn("size-2 rounded-full", storeWrite ? "bg-accent" : dotTones[tone])} />
              </span>
              <div className={rowContent}>
                <p className="font-mono text-[11px] text-fg-faint tabular-nums">{event.time}</p>
                <p className={cn(rowText, "text-fg")}>{event.text}</p>
                {event.tag && (
                  <StatusTag tone={tone} stamp={storeWrite} className="justify-self-end">
                    {event.tag}
                  </StatusTag>
                )}
              </div>
            </motion.li>
          );
        })}
        {hasNext && (
          <li className="grid grid-cols-[12px_minmax(0,1fr)] gap-x-3 py-2.5">
            <span aria-hidden className="grid h-4 place-items-center">
              <span className="size-2 rounded-full border border-line-strong" />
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
