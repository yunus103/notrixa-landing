"use client";

import { useRef } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { heroNotices, heroWindow, type HeroNotice } from "@/content/hero";
import { CallCard } from "./CallCard";
import { DotMap } from "./DotMap";
import { FlowTimeline } from "./FlowTimeline";
import { LiveFeed } from "./LiveFeed";
import { StoreOrders } from "./StoreOrders";
import { useLiveFeed } from "./useLiveFeed";
import { useOrderFlow } from "./useOrderFlow";
import { usePageVisible } from "./usePageVisible";

interface NoticeProps {
  notice: HeroNotice;
  icon: React.ReactNode;
  show: boolean;
}

function Notice({ notice, icon, show }: NoticeProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-line-strong bg-surface-2/90 p-3 pr-3.5 text-[13px] shadow-window backdrop-blur-md",
        "transition-[opacity,transform] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]",
        !show && "translate-y-2 opacity-0"
      )}
    >
      {icon}
      <div className="min-w-0">
        <p className="font-semibold">{notice.title}</p>
        <p className="mt-0.5 text-[12px] leading-[1.45] text-fg-muted">{notice.text}</p>
      </div>
    </div>
  );
}

const confirmedIcon = (
  <span className="grid size-7 flex-none place-items-center rounded-lg bg-[color-mix(in_oklab,var(--ok)_18%,transparent)] text-ok">
    <Check className="size-4" strokeWidth={2.5} />
  </span>
);

const whatsappIcon = (
  <span className="grid size-7 flex-none place-items-center rounded-lg bg-[#1fa855] text-white">
    <MessageCircle className="size-4" strokeWidth={2.25} />
  </span>
);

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
      {/* Decorative sample panel: hidden from assistive tech, the copy beside it carries the message. */}
      <MotionConfig reducedMotion="user">
        <div aria-hidden className="tilt-stage h-full">
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 7 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ transformOrigin: "50% 0" }}
            className="@container flex h-full flex-col overflow-hidden rounded-2xl bg-surface-1 shadow-window"
          >
            <div className="flex h-9 flex-none items-center gap-2 border-b border-line bg-surface-2 px-3.5">
              <span className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-surface-4" />
                <i className="size-2.5 rounded-full bg-surface-4" />
                <i className="size-2.5 rounded-full bg-surface-4" />
              </span>
              <span className="mx-auto rounded-md bg-surface-3 px-3 py-0.5 font-mono text-[11.5px] text-fg-faint">{heroWindow.url}</span>
              <span className="hidden font-mono text-[10.5px] text-fg-faint md:block">{sampleNote}</span>
            </div>

            <div className="grid min-h-0 flex-1 gap-2.5 p-2.5 @min-[640px]:grid-cols-[minmax(0,1fr)_232px] xl:grid-rows-[minmax(0,1fr)]">
              <div className="flex min-h-0 flex-col gap-2.5">
                <StoreOrders phase={phase} cycle={cycle} className="h-[176px] md:h-[214px] xl:h-auto xl:min-h-[150px] xl:flex-1" />
                <div className="grid flex-none gap-2.5 @md:grid-cols-2">
                  <CallCard phase={phase} running={running} />
                  <FlowTimeline phase={phase} />
                </div>
              </div>

              {/* Supporting context: calm map and feed. On xl the floating cards rest over its lower part. */}
              <div className="hidden min-h-0 flex-col gap-2.5 @min-[640px]:flex">
                <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
                  <div className="flex h-[34px] items-center justify-between border-b border-line px-3 text-[12.5px]">
                    <span>{heroWindow.mapTitle}</span>
                    <span className="flex items-center gap-[7px] text-[11px] text-fg-muted">
                      <span className={cn("live-dot text-ok", !running && "[animation-play-state:paused]")} />
                      {heroWindow.liveLabel}
                    </span>
                  </div>
                  <div className="px-1.5 py-2">
                    <DotMap entries={entries} animate={running} label={heroWindow.mapLabel} />
                  </div>
                </div>
                <div className="flex min-h-[120px] flex-1 flex-col overflow-hidden rounded-xl border border-line bg-surface-2">
                  <div className="flex h-[34px] flex-none items-center justify-between border-b border-line px-3 text-[12.5px]">
                    <span>{heroWindow.feedTitle}</span>
                    <span className="font-mono text-[11px] text-fg-faint">{heroWindow.feedPeriod}</span>
                  </div>
                  <LiveFeed entries={entries} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </MotionConfig>

      {/* xl+: one card at a time, in step with the flow, over the map at the top of the rail (never the feed or core panels), kept >= 24px from the viewport edge. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="pointer-events-none absolute top-[56px] right-[max(-40px,calc(-24px_-_max(0px,(100vw_-_1320px)/2)))] z-20 hidden w-[240px] *:[grid-area:1/1] xl:grid"
      >
        <Notice notice={heroNotices.confirmed} icon={confirmedIcon} show={phase === 2} />
        <Notice notice={heroNotices.whatsapp} icon={whatsappIcon} show={phase >= 3} />
      </motion.div>

      <p className="mt-3 text-center font-mono text-[11px] text-fg-faint md:hidden">{sampleNote}</p>
    </div>
  );
}
