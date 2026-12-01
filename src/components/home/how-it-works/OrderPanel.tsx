"use client";

import { motion } from "framer-motion";
import { StatusTag, type StatusTone } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import type { Scenario, ScenarioEvent } from "@/types";

const dotTones: Record<StatusTone, string> = {
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
  accent: "bg-accent",
  neutral: "bg-fg-faint",
};

// Tags written back to the store get the accent tone so the sync step stands out.
function eventTone(event: ScenarioEvent): StatusTone {
  return event.tag?.startsWith("Notrixa:") ? "accent" : (event.tone ?? "neutral");
}

interface OrderPanelProps {
  scenario: Scenario;
  stageNames: string[];
  /** Number of events revealed so far. */
  step: number;
  id: string;
  labelledBy: string;
  /** Player controls rendered in the panel footer. */
  controls?: React.ReactNode;
}

export function OrderPanel({ scenario, stageNames, step, id, labelledBy, controls }: OrderPanelProps) {
  const events = scenario.events ?? [];
  const finished = step >= events.length;
  const currentStage = events[step - 1]?.stage ?? 1;

  return (
    <div role="tabpanel" id={id} aria-labelledby={labelledBy} className="overflow-hidden rounded-2xl border border-line bg-surface-1 shadow-window">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-3.5 sm:px-5">
        <p className="font-mono text-sm">
          <span className="text-fg-faint">{mockLabels.order}</span> <span className="font-medium text-fg">{scenario.orderNo}</span>
        </p>
        {finished && scenario.result ? (
          <StatusTag tone={scenario.resultTone ?? "neutral"} dot className="text-xs">
            {scenario.result}
          </StatusTag>
        ) : (
          <StatusTag tone="accent" dot className="text-xs">
            {mockLabels.inProgress}
          </StatusTag>
        )}
      </div>

      <dl className="grid grid-cols-2 border-b border-line sm:grid-cols-3">
        <div className="px-4 py-3 sm:px-5">
          <dt className="text-xs text-fg-faint">{mockLabels.total}</dt>
          <dd className="mt-1 font-mono text-[13px] text-fg">{scenario.orderTotal}</dd>
        </div>
        <div className="border-l border-line px-4 py-3 sm:px-5">
          <dt className="text-xs text-fg-faint">{mockLabels.carrier}</dt>
          <dd className="mt-1 font-mono text-[13px] break-words text-fg">{scenario.carrier}</dd>
        </div>
        <div className="col-span-2 border-t border-line px-4 py-3 sm:col-span-1 sm:border-t-0 sm:border-l sm:px-5">
          <dt className="text-xs text-fg-faint">{mockLabels.stage}</dt>
          <dd className="mt-1 text-[13px] text-fg">
            <span className="font-mono text-fg-faint">{currentStage}</span> {stageNames[currentStage - 1]}
          </dd>
        </div>
      </dl>

      <ol className="grid grid-cols-3 gap-2 border-b border-line px-4 py-4 sm:gap-3 sm:px-5">
        {stageNames.map((name, i) => {
          const stage = i + 1;
          const reached = stage <= currentStage;
          return (
            <li key={name} aria-current={stage === currentStage ? "step" : undefined}>
              <span className="block h-1 overflow-hidden rounded-full bg-surface-4">
                <span className={cn("block h-full rounded-full bg-accent transition-[width] duration-500", reached ? "w-full" : "w-0")} />
              </span>
              <span className={cn("mt-2 block text-xs leading-snug", stage === currentStage ? "text-fg" : reached ? "text-fg-muted" : "text-fg-faint")}>{name}</span>
            </li>
          );
        })}
      </ol>

      <div className="px-4 py-5 sm:px-5">
        <p className="mb-4 text-xs text-fg-faint">{mockLabels.history}</p>
        <ol key={scenario._key}>
          {events.map((event, i) => {
            const shown = i < step;
            const tone = eventTone(event);
            return (
              <li key={event._key} className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 pb-5 last:pb-0">
                {i < events.length - 1 && <span aria-hidden className="absolute top-5 bottom-0 left-[9.5px] w-px bg-line-strong" />}
                <span aria-hidden className="grid h-5 place-items-center">
                  <span
                    className={cn(
                      "size-2.5 rounded-full ring-4 ring-surface-1 transition-colors duration-300",
                      shown ? dotTones[tone] : "border border-line-strong bg-surface-1"
                    )}
                  />
                </span>
                {shown ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                    className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-fg-faint">{event.time}</p>
                      <p className="mt-1 text-sm leading-snug text-fg">{event.text}</p>
                    </div>
                    {event.tag && (
                      <StatusTag tone={tone} className="self-start text-xs sm:mt-0.5">
                        {event.tag}
                      </StatusTag>
                    )}
                  </motion.div>
                ) : (
                  <div aria-hidden className="flex flex-col gap-2 pt-1">
                    <span className="h-2.5 w-16 rounded-full bg-surface-3" />
                    <span className="h-3 w-3/5 rounded-full bg-surface-3/70" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {controls && <div className="border-t border-line px-4 py-3 sm:px-5">{controls}</div>}
    </div>
  );
}
