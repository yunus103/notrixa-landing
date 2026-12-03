"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { heroWindow } from "@/content/hero";
import { CallCard } from "./CallCard";
import { DotMap } from "./DotMap";
import { FlowTimeline } from "./FlowTimeline";
import { LiveFeed } from "./LiveFeed";
import { StoreOrders } from "./StoreOrders";
import { useLiveFeed } from "./useLiveFeed";
import { useOrderFlow } from "./useOrderFlow";
import { usePageVisible } from "./usePageVisible";

const panelHeader = "flex h-[34px] flex-none items-center justify-between border-b border-line px-3 text-[12.5px]";

export function HeroWindow({ sampleNote, className }: { sampleNote?: string; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.1 });
  const pageVisible = usePageVisible();
  const reduceMotion = useReducedMotion() ?? false;

  const running = inView && pageVisible && !reduceMotion;
  const { phase, cycle } = useOrderFlow(running);
  const entries = useLiveFeed(running);

  return (
    <div ref={stageRef} className={cn("relative", className)}>
      {/* Decorative sample panel: hidden from assistive tech, the copy beside it carries the message.
          One window, panels separated by lines only (no boxes inside the box). */}
      <div aria-hidden className="@container flex h-full flex-col overflow-hidden rounded-lg bg-surface-2 shadow-window">
        <div className="flex h-9 flex-none items-center justify-between gap-3 border-b border-line px-3.5 text-[13px]">
          <span className="font-medium">{heroWindow.title}</span>
          <span className="hidden text-[11.5px] text-fg-faint md:block">{sampleNote}</span>
        </div>

        <div className="grid min-h-0 flex-1 @min-[640px]:grid-cols-[minmax(0,1fr)_232px] xl:grid-rows-[minmax(0,1fr)]">
          <div className="flex min-h-0 flex-col">
            <StoreOrders phase={phase} cycle={cycle} className="h-[176px] md:h-[214px] xl:h-auto xl:min-h-[150px] xl:flex-1" />
            <div className="grid flex-none divide-y divide-line border-t border-line @md:grid-cols-2 @md:divide-x @md:divide-y-0">
              <CallCard phase={phase} running={running} />
              <FlowTimeline phase={phase} />
            </div>
          </div>

          {/* Supporting context: calm map and feed. */}
          <div className="hidden min-h-0 flex-col border-l border-line @min-[640px]:flex">
            <div className={panelHeader}>
              <span>{heroWindow.mapTitle}</span>
              <span className="flex items-center gap-1.5 text-[11.5px] text-fg-muted">
                <span className="size-1.5 rounded-full bg-ok" />
                {heroWindow.liveLabel}
              </span>
            </div>
            <div className="border-b border-line px-1.5 py-2">
              <DotMap entries={entries} animate={running} label={heroWindow.mapLabel} />
            </div>
            <div className={panelHeader}>
              <span>{heroWindow.feedTitle}</span>
              <span className="text-[11.5px] text-fg-faint">{heroWindow.feedPeriod}</span>
            </div>
            <LiveFeed entries={entries} />
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[11.5px] text-fg-faint md:hidden">{sampleNote}</p>
    </div>
  );
}
