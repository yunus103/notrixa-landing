"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  ChartColumn,
  Check,
  FileChartColumn,
  Headset,
  Inbox,
  LayoutDashboard,
  ListOrdered,
  Map as MapIcon,
  MessageCircle,
  Package,
  Truck,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { heroKpis, heroNotices, heroSidebar, heroToday, heroWindow, type HeroNotice } from "@/content/hero";
import { DotMap } from "./DotMap";
import { LiveFeed } from "./LiveFeed";
import { useLiveFeed } from "./useLiveFeed";
import { usePageVisible } from "./usePageVisible";

// Same order as heroSidebar.main / heroSidebar.analysis.
const mainIcons = [LayoutDashboard, ListOrdered, Headset, Inbox];
const analysisIcons = [MapIcon, Truck, Package, Wallet, FileChartColumn];

const nf = new Intl.NumberFormat("tr-TR");

interface NoticeProps {
  notice: HeroNotice;
  icon: React.ReactNode;
  dataIn: boolean;
  className?: string;
}

function Notice({ notice, icon, dataIn, className }: NoticeProps) {
  return (
    <div
      aria-hidden
      data-in={dataIn}
      className={cn(
        "flex max-w-[300px] items-start gap-3 rounded-xl border border-line-strong bg-surface-2/90 p-3.5 pr-4 text-[13.5px] shadow-window backdrop-blur-md",
        className
      )}
    >
      {icon}
      <div className="min-w-0">
        <p className="font-semibold">{notice.title}</p>
        <p className="mt-0.5 text-[12.5px] leading-[1.45] text-fg-muted">{notice.text}</p>
      </div>
    </div>
  );
}

const confirmedIcon = (
  <span aria-hidden className="grid size-8 flex-none place-items-center rounded-[9px] bg-[color-mix(in_oklab,var(--ok)_18%,transparent)] text-ok">
    <Check className="size-4" strokeWidth={2.5} />
  </span>
);

const whatsappIcon = (
  <span aria-hidden className="grid size-8 flex-none place-items-center rounded-[9px] bg-[#1fa855] text-white">
    <MessageCircle className="size-4" strokeWidth={2.25} />
  </span>
);

const floatMotion =
  "transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none data-[in=false]:translate-y-3 data-[in=false]:opacity-0 motion-reduce:data-[in=false]:translate-y-0 motion-reduce:data-[in=false]:opacity-100";

export function HeroWindow({ sampleNote }: { sampleNote?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const seen = useInView(stageRef, { once: true, amount: 0.25 });
  const inView = useInView(stageRef, { amount: 0.1 });
  const pageVisible = usePageVisible();
  const reduceMotion = useReducedMotion() ?? false;

  const running = inView && pageVisible && !reduceMotion;
  const { entries, today } = useLiveFeed(running);

  return (
    <div ref={stageRef} className="relative mt-[clamp(44px,6vw,80px)]">
      <Notice
        notice={heroNotices.confirmed}
        icon={confirmedIcon}
        className={cn(
          // Edge offsets stay >= 24px from the viewport (container gutter is 48px at xl).
          "absolute top-[56%] z-20 hidden xl:flex",
          "left-[max(-36px,calc(-24px_-_max(0px,(100vw_-_1320px)/2)))]",
          floatMotion,
          "delay-300"
        )}
        dataIn={seen}
      />
      <Notice
        notice={heroNotices.whatsapp}
        icon={whatsappIcon}
        // Sits in the faded bottom edge so it never covers live feed rows.
        className={cn(
          "absolute bottom-[clamp(36px,4vw,64px)] z-20 hidden xl:flex",
          "right-[max(-28px,calc(-24px_-_max(0px,(100vw_-_1320px)/2)))]",
          floatMotion,
          "delay-500"
        )}
        dataIn={seen}
      />

      <div className="tilt-stage">
        <div
          data-in={seen}
          className="tilt-in relative overflow-hidden rounded-2xl bg-surface-1 shadow-window"
        >
          <div className="flex h-10 items-center gap-2 border-b border-line bg-surface-2 px-3.5">
            <span aria-hidden className="flex gap-2">
              <i className="size-2.5 rounded-full bg-surface-4" />
              <i className="size-2.5 rounded-full bg-surface-4" />
              <i className="size-2.5 rounded-full bg-surface-4" />
            </span>
            <span className="mx-auto rounded-[7px] bg-surface-3 px-3.5 py-1 font-mono text-xs text-fg-faint">{heroWindow.url}</span>
            <span className="hidden font-mono text-[11px] text-fg-faint md:block">{sampleNote}</span>
          </div>

          <div className="grid xl:grid-cols-[200px_minmax(0,1fr)]">
            <aside aria-hidden className="hidden flex-col gap-0.5 border-r border-line px-2.5 py-4 text-[13px] text-fg-muted xl:flex">
              {heroSidebar.main.map((item, i) => {
                const Icon = mainIcons[i] ?? ChartColumn;
                return (
                  <span key={item} className={cn("flex items-center gap-2.5 rounded-lg px-2.5 py-2", i === 0 && "bg-surface-3 text-fg")}>
                    <Icon className="size-[15px] opacity-80" strokeWidth={1.75} />
                    {item}
                  </span>
                );
              })}
              <span className="px-2.5 pt-3.5 pb-1.5 text-[10.5px] tracking-[0.06em] text-fg-faint uppercase">{heroSidebar.groupLabel}</span>
              {heroSidebar.analysis.map((item, i) => {
                const Icon = analysisIcons[i] ?? ChartColumn;
                return (
                  <span key={item} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2">
                    <Icon className="size-[15px] opacity-80" strokeWidth={1.75} />
                    {item}
                  </span>
                );
              })}
            </aside>

            <div className="grid gap-2.5 p-2.5 sm:gap-3.5 sm:p-[18px]">
              <dl className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
                {heroKpis.map((kpi) => (
                  <div key={kpi.label} className="rounded-xl border border-line bg-surface-2 px-3 py-3 sm:px-4 sm:py-3.5">
                    <dt className="truncate text-[11.5px] text-fg-muted sm:text-xs">{kpi.label}</dt>
                    <dd className="mt-1.5 font-mono text-[clamp(17px,2vw,26px)] font-medium tracking-[-0.02em] tabular-nums sm:mt-2">{kpi.value}</dd>
                    <dd className="mt-1 font-mono text-[11px] leading-snug text-ok sm:mt-1.5 sm:text-[11.5px]">{kpi.delta}</dd>
                  </div>
                ))}
                <div className="rounded-xl border border-line bg-surface-2 px-3 py-3 sm:px-4 sm:py-3.5">
                  <dt className="truncate text-[11.5px] text-fg-muted sm:text-xs">{heroToday.label}</dt>
                  <dd className="mt-1.5 font-mono text-[clamp(17px,2vw,26px)] font-medium tracking-[-0.02em] tabular-nums sm:mt-2">{nf.format(today)}</dd>
                  <dd className="mt-1 font-mono text-[11px] text-fg-muted sm:mt-1.5 sm:text-[11.5px]">{heroToday.caption}</dd>
                </div>
              </dl>

              <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
                  <div className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px]">
                    <span>{heroWindow.mapTitle}</span>
                    <span className="flex items-center gap-[7px] text-[11.5px] text-fg-muted">
                      <span className={cn("live-dot text-ok", !running && "[animation-play-state:paused]")} />
                      {heroWindow.liveLabel}
                    </span>
                  </div>
                  <div className="px-1 py-2 sm:p-0">
                    <DotMap entries={entries} animate={running} label={heroWindow.mapLabel} />
                  </div>
                </div>

                <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface-2">
                  <div className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px]">
                    <span>{heroWindow.feedTitle}</span>
                    <span className="font-mono text-[11.5px] text-fg-faint">{heroWindow.feedPeriod}</span>
                  </div>
                  <LiveFeed entries={entries} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[11px] text-fg-faint md:hidden">{sampleNote}</p>
      <Notice notice={heroNotices.confirmed} icon={confirmedIcon} className="mx-auto mt-4 max-w-none md:max-w-[420px] xl:hidden" dataIn />
    </div>
  );
}
