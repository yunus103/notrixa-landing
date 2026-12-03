"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { MessageCircle, Phone, PhoneMissed, ShoppingBag, Store, Tag, Truck, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoFlow, type FlowKind } from "@/content/demo";
import { mockLabels } from "@/content/scenarios";
import { StatusTag } from "@/components/site/StatusTag";
import { useJourney } from "@/components/home/useJourney";

const icons: Record<FlowKind, typeof Phone> = {
  order: ShoppingBag,
  call: Phone,
  missed: PhoneMissed,
  whatsapp: MessageCircle,
  confirmed: UserCheck,
  tag: Tag,
  cargo: Truck,
};
const STEP_MS = 1500;
const HOLD_MS = 4000;

// One sample order walked through step by step. Every step stays in the DOM: upcoming
// ones are only dimmed, so the height never changes and crawlers read the full list.
// Loops while in view, pauses offscreen; reduced motion shows the finished list.
export function OrderFlow({ title }: { title?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const { steps } = demoFlow;
  const { step, reduceMotion } = useJourney(steps.length, { playing: inView, loop: true, stepMs: STEP_MS, holdMs: HOLD_MS });

  return (
    <section ref={ref} aria-labelledby={title ? "demo-flow-title" : undefined} className="rounded-lg border border-line bg-surface-2 p-5 sm:p-6">
      {title && (
        <h2 id="demo-flow-title" className="text-[15px] font-semibold text-fg">
          {title}
        </h2>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-line bg-surface-3 px-3 py-2 text-[13px]">
        <Store aria-hidden className="size-3.5 text-fg-faint" />
        <span className="font-mono text-fg">{demoFlow.orderNo}</span>
        <span className="text-fg-muted">{demoFlow.customer}</span>
        <span className="ml-auto font-mono text-fg-muted tabular-nums">{demoFlow.total}</span>
      </div>

      <ol className="mt-4 flex flex-col">
        {steps.map((item, i) => {
          const Icon = icons[item.kind];
          const reached = i < step;
          const current = !reduceMotion && i === step - 1;
          const last = i === steps.length - 1;
          return (
            <li
              key={item.text}
              className={cn("relative grid grid-cols-[28px_minmax(0,1fr)] gap-3 transition-opacity duration-500 motion-reduce:transition-none", reached ? "opacity-100" : "opacity-35")}
            >
              {!last && (
                <span aria-hidden className="absolute top-8 bottom-0.5 left-[13.5px] w-px overflow-hidden bg-line-strong">
                  <span className={cn("block h-full origin-top bg-accent/60 transition-transform duration-700 ease-out motion-reduce:transition-none", i < step - 1 ? "scale-y-100" : "scale-y-0")} />
                </span>
              )}
              <span
                aria-hidden
                className={cn(
                  "grid size-7 place-items-center rounded-md border transition-colors duration-500 motion-reduce:transition-none",
                  current ? "border-accent bg-accent-soft text-link" : reached ? "border-line-strong bg-surface-3 text-fg-muted" : "border-line bg-surface-2 text-fg-faint"
                )}
              >
                <Icon className="size-3.5" />
              </span>
              <div className={cn("flex min-w-0 flex-col gap-1 pt-0.5", !last && "pb-4")}>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span className="text-[14px] font-medium text-fg">{item.text}</span>
                  <StatusTag tone={item.tone} stamp={item.kind === "tag"}>
                    {item.tag}
                  </StatusTag>
                </div>
                <p className="text-[12px] text-fg-faint">
                  <span className="font-mono tabular-nums">{item.time}</span>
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
