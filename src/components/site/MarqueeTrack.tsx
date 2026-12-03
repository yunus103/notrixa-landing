"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePageVisible } from "@/components/home/hero/usePageVisible";

/** `marquee-track` list that only runs while on screen and the tab is visible. */
export function MarqueeTrack({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref);
  const pageVisible = usePageVisible();

  return (
    <ul ref={ref} className={cn("marquee-track", !(inView && pageVisible) && "[animation-play-state:paused]", className)}>
      {children}
    </ul>
  );
}
