"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { StatusTag, type StatusTone } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import { NotrixaMark } from "./NotrixaMark";
import type { ScenarioEvent } from "@/types";

const dotTones: Record<StatusTone, string> = {
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
  accent: "bg-accent",
  neutral: "bg-fg-faint",
};

export const isStoreWrite = (tag?: string) => tag?.startsWith("Notrixa:") ?? false;

// Tags written back to the store get the accent tone so the sync step stands out.
function eventTone(event: ScenarioEvent): StatusTone {
  return isStoreWrite(event.tag) ? "accent" : (event.tone ?? "neutral");
}

const rowContent = "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 sm:grid-cols-[7rem_minmax(0,1fr)_auto]";
const rowText = "col-span-2 row-start-2 text-[13.5px] leading-snug sm:col-span-1 sm:col-start-2 sm:row-start-1";

interface TimelineProps {
  events: ScenarioEvent[];
  /** Number of events revealed so far. */
  step: number;
  reduceMotion: boolean;
}

// Fixed-height history that scrolls internally and follows the newest step, so the
// whole player stays within one screen. Only played steps are listed, plus the next one as a placeholder.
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
      className="h-[min(44vh,380px)] min-h-[220px] overflow-y-auto overscroll-contain px-4 [mask-image:linear-gradient(transparent,#000_14px,#000_calc(100%-22px),transparent)] sm:px-5 lg:h-[272px] lg:min-h-0 lg:[@media(max-height:800px)]:h-[224px]"
    >
      <ol className="py-3.5">
        {played.map((event, i) => {
          const tone = eventTone(event);
          return (
            <motion.li
              key={event._key}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative grid grid-cols-[12px_minmax(0,1fr)] gap-x-3 pb-3"
            >
              {(i < played.length - 1 || hasNext) && <span aria-hidden className="absolute top-4 bottom-0 left-[5.5px] w-px bg-line-strong" />}
              <span aria-hidden className="grid h-4 place-items-center">
                <span className={cn("size-2 rounded-full ring-4 ring-surface-1", dotTones[tone])} />
              </span>
              <div className={rowContent}>
                <p className="font-mono text-[11px] text-fg-faint">{event.time}</p>
                <p className={cn(rowText, "text-fg")}>{event.text}</p>
                {event.tag && (
                  <StatusTag tone={tone} className="justify-self-end">
                    {isStoreWrite(event.tag) && <NotrixaMark className="-ml-0.5 size-3 text-[8px]" />}
                    {event.tag}
                  </StatusTag>
                )}
              </div>
            </motion.li>
          );
        })}
        {hasNext && (
          <li className="grid grid-cols-[12px_minmax(0,1fr)] gap-x-3">
            <span aria-hidden className="grid h-4 place-items-center">
              <span className="size-2 rounded-full border border-line-strong bg-surface-1 ring-4 ring-surface-1" />
            </span>
            <div className={rowContent}>
              <p className="font-mono text-[11px] text-fg-faint">{mockLabels.upNext}</p>
              <span aria-hidden className={cn(rowText, "mt-1 h-2 w-40 max-w-full rounded-full bg-surface-3 sm:mt-0 sm:self-center")} />
            </div>
          </li>
        )}
      </ol>
    </div>
  );
}
