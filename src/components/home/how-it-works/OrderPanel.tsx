"use client";

import { stageBg, stageText, type Stage } from "@/components/site/Station";
import { callEvents, mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import { OrderRoute } from "./OrderRoute";
import { resultColor } from "./tones";
import { Timeline } from "./Timeline";
import type { Scenario, TitleDescription } from "@/types";

interface OrderPanelProps {
  scenario: Scenario;
  stages: TitleDescription[];
  /** Number of events revealed so far. */
  step: number;
  reduceMotion: boolean;
  id: string;
  labelledBy: string;
  /** Player controls rendered in the panel footer. */
  controls?: React.ReactNode;
}

// One order zoomed in from the hero network: its route on the line, then the same steps as a readable log.
export function OrderPanel({ scenario, stages, step, reduceMotion, id, labelledBy, controls }: OrderPanelProps) {
  const events = scenario.events ?? [];
  const finished = step >= events.length;
  const currentStage: Stage = events[step - 1]?.stage ?? 1;
  const calls = new Set(callEvents[scenario._key] ?? []);

  return (
    <div role="tabpanel" id={id} aria-labelledby={labelledBy} className="rounded-[2px] border border-line bg-surface-2">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
        <p className="text-sm text-fg-muted">
          {mockLabels.order} <span className="font-mono font-semibold text-fg">{scenario.orderNo}</span>
        </p>
        <dl className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-xs">
          <div className="flex gap-1.5">
            <dt className="text-fg-faint">{mockLabels.total}</dt>
            <dd className="font-semibold text-fg tabular-nums">{scenario.orderTotal}</dd>
          </div>
          <div className="flex min-w-0 gap-1.5">
            <dt className="text-fg-faint">{mockLabels.carrier}</dt>
            <dd className="truncate font-mono text-fg-muted">{scenario.carrier}</dd>
          </div>
        </dl>
        <span className="ml-auto">
          {finished && scenario.result ? (
            <span className={cn("status-chip", resultColor[scenario.resultTone ?? "neutral"])}>{scenario.result}</span>
          ) : (
            <span className="status-chip text-fg-muted">{mockLabels.inProgress}</span>
          )}
        </span>
      </div>

      <div className="border-b border-line px-4 pt-4 pb-3 sm:px-5">
        <p className={cn("mb-3 flex items-center gap-2 text-sm font-bold transition-colors duration-300", stageText[currentStage])}>
          <span aria-hidden className={cn("h-1.5 w-6 rounded-full transition-colors duration-300", stageBg[currentStage])} />
          <span className="tabular-nums">
            {currentStage}. {mockLabels.stage}
          </span>
          <span className="text-fg">{stages[currentStage - 1]?.title}</span>
        </p>
        <OrderRoute events={events} step={step} calls={calls} scenarioKey={scenario._key} />
      </div>

      <Timeline key={`timeline-${scenario._key}`} events={events} step={step} calls={calls} reduceMotion={reduceMotion} />

      {controls && <div className="border-t border-line px-4 py-2.5 sm:px-5">{controls}</div>}
    </div>
  );
}
