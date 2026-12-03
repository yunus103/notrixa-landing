"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/site/StatusTag";
import { heroStore, tickerFeed } from "@/content/hero";
import { usePageVisible } from "./usePageVisible";

/** Ink strip under the hero: orders from across Turkey and the outcome each one got. Reduced motion stops it (utilities.css). */
export function HeroTicker() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const pageVisible = usePageVisible();

  return (
    <div ref={ref} aria-hidden className="band-ink h-14 overflow-hidden bg-bg text-fg">
      <ul
        className={cn("marquee-track h-full items-center [--marquee-duration:70s]", !(inView && pageVisible) && "[animation-play-state:paused]")}
      >
        {[0, 1].map((copy) =>
          tickerFeed.map((entry) => (
            <li key={`${copy}-${entry.id}`} className="flex h-full items-center gap-3 border-r border-line px-6 text-[14px] whitespace-nowrap">
              <span className="font-mono text-fg-faint tabular-nums">#{entry.id}</span>
              <span className="font-semibold">{entry.city}</span>
              <StatusTag tone={entry.tone} stamp={entry.stamp}>
                {entry.stamp ? `${heroStore.brandTag}: ${entry.label}` : entry.label}
              </StatusTag>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
