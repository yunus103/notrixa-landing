"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoFlow, type FlowKind } from "@/content/demo";
import { mockLabels } from "@/content/scenarios";
import type { StatusTone } from "@/components/site/StatusTag";
import { Station, stageBg, stageText, type Stage } from "@/components/site/Station";
import { useJourney } from "@/components/home/useJourney";

// Where each step sits on the line. Steps where the team phones the customer are filled (call) discs.
const stations: Record<FlowKind, { stage: Stage; kind: "stop" | "call" | "terminal" }> = {
  order: { stage: 1, kind: "stop" },
  call: { stage: 1, kind: "call" },
  missed: { stage: 1, kind: "call" },
  whatsapp: { stage: 1, kind: "stop" },
  confirmed: { stage: 1, kind: "terminal" },
  tag: { stage: 1, kind: "stop" },
  cargo: { stage: 2, kind: "stop" },
};
const chipTone: Record<StatusTone, string> = {
  ok: "text-ok",
  warn: "text-warn",
  bad: "text-bad",
  accent: "text-fg",
  neutral: "text-fg-muted",
};
const STEP_MS = 1500;
const HOLD_MS = 4000;

// One sample order walked through step by step along a small vertical line. Every step stays in the DOM:
// upcoming ones are only dimmed, so the height never changes and crawlers read the full list.
// Loops while in view, pauses offscreen; reduced motion shows the finished list.
// Renders as one block of the demo page's ink proof panel (the panel draws the frame and rules).
export function OrderFlow({ title }: { title?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const { steps } = demoFlow;
  const { step, reduceMotion } = useJourney(steps.length, { playing: inView, loop: true, stepMs: STEP_MS, holdMs: HOLD_MS });

  return (
    <section ref={ref} aria-labelledby={title ? "demo-flow-title" : undefined} className="p-5 sm:p-7">
      {title && (
        <h2 id="demo-flow-title" className="type-h3 text-fg">
          {title}
        </h2>
      )}

      <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 rounded-lg border border-line bg-surface-2 px-4 py-4 text-fg sm:grid-cols-[auto_minmax(0,1fr)_auto]">
        <Store aria-hidden className="size-5 text-fg-muted" />
        <span className="flex min-w-0 flex-col gap-1">
          <span className="font-mono text-[14px] font-semibold">{demoFlow.orderNo}</span>
          <span className="truncate text-[14px] text-fg-muted">{demoFlow.customer}</span>
        </span>
        <span className="col-start-2 mt-1 text-[15px] font-semibold tabular-nums sm:col-start-auto sm:mt-0">{demoFlow.total}</span>
      </div>

      <ol className="mt-5 flex flex-col">
        {steps.map((item, i) => {
          const { stage, kind } = stations[item.kind];
          const reached = i < step;
          const current = !reduceMotion && i === step - 1;
          const last = i === steps.length - 1;
          const nextStage = stations[steps[i + 1]?.kind ?? item.kind].stage;
          return (
            <li
              key={item.text}
              className={cn("relative grid grid-cols-[20px_minmax(0,1fr)] gap-4 transition-opacity duration-500 motion-reduce:transition-none", reached ? "opacity-100" : "opacity-35")}
            >
              {!last && (
                <span aria-hidden className="absolute top-6 -bottom-0.5 left-[9px] w-[2px] overflow-hidden bg-line-strong">
                  <span className={cn("block h-full origin-top transition-transform duration-700 ease-out motion-reduce:transition-none", stageBg[nextStage], i < step - 1 ? "scale-y-100" : "scale-y-0")} />
                </span>
              )}
              <span className="pt-0.5">
                <Station stage={stage} kind={kind} reached={reached} className={cn(current && "animate-station")} />
              </span>
              <div className={cn("flex min-w-0 flex-col gap-1 pt-0.5", !last && "pb-5")}>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span className="text-[14px] font-semibold text-fg">{item.text}</span>
                  <span className={cn("status-chip px-2.5 py-0.5 text-[12px]", item.kind === "confirmed" ? stageText[1] : chipTone[item.tone])}>{item.tag}</span>
                </div>
                <p className="text-[12px] text-fg-faint">
                  <span className="tabular-nums">{item.time}</span>
                  <span className="ml-2">{demoFlow.actors[item.actor]}</span>
                </p>
                {"detail" in item && item.detail && <p className="max-w-[48ch] text-[13px] leading-relaxed text-fg-muted">{item.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-xs text-fg-faint">{mockLabels.sample}</p>
    </section>
  );
}
