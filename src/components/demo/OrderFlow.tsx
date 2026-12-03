"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { MessageCircle, Phone, PhoneMissed, ShoppingBag, Store, Tag, Truck, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoFlow, type FlowKind } from "@/content/demo";
import { mockLabels } from "@/content/scenarios";
import { StatusTag } from "@/components/site/StatusTag";
import { RubberStamp } from "@/components/site/RubberStamp";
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
// The customer's confirmation is the outcome that gets stamped onto the order label.
const confirmedIndex = demoFlow.steps.findIndex((item) => item.kind === "confirmed");
const confirmedStep = demoFlow.steps[confirmedIndex];

// One sample order walked through step by step. Every step stays in the DOM: upcoming
// ones are only dimmed, so the height never changes and crawlers read the full list.
// Loops while in view, pauses offscreen; reduced motion shows the finished list.
// Renders as one block of the demo page's ink proof panel (the panel draws the frame and rules).
export function OrderFlow({ title }: { title?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const { steps } = demoFlow;
  const { step, reduceMotion } = useJourney(steps.length, { playing: inView, loop: true, stepMs: STEP_MS, holdMs: HOLD_MS });
  const confirmed = step > confirmedIndex;

  return (
    <section ref={ref} aria-labelledby={title ? "demo-flow-title" : undefined} className="p-5 sm:p-7">
      {title && (
        <h2 id="demo-flow-title" className="type-h3 text-fg">
          {title}
        </h2>
      )}

      {/* The sample order as a white label slip. When the customer confirms, the stamp lands on it like real ink
          (multiply keeps the text underneath legible). It stays inside the slip: multiply would vanish on the ink panel. */}
      <div className="band-label relative mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] rounded-[4px] bg-bg px-4 py-4 text-fg">
        <Store aria-hidden className="size-5 text-fg-muted" />
        <span className="flex min-w-0 flex-col gap-1">
          <span className="font-mono text-[14px] font-semibold">{demoFlow.orderNo}</span>
          <span className="truncate text-[14px] text-fg-muted">{demoFlow.customer}</span>
        </span>
        {/* Below sm the total drops under the customer, leaving the right half of the slip free for the stamp. */}
        <span className="col-start-2 mt-1 font-mono text-[15px] font-semibold tabular-nums sm:col-start-auto sm:mt-0">{demoFlow.total}</span>
        {confirmed && confirmedStep && (
          <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 mix-blend-multiply sm:right-[18%]">
            <RubberStamp size="md" rotate={-8} note={confirmedStep.time} slam={!reduceMotion}>
              {confirmedStep.tag}
            </RubberStamp>
          </span>
        )}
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
