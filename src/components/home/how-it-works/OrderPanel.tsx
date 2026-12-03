"use client";

import { StatusTag } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { StageExplainer } from "./StageExplainer";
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

export function OrderPanel({ scenario, stages, step, reduceMotion, id, labelledBy, controls }: OrderPanelProps) {
  const events = scenario.events ?? [];
  const finished = step >= events.length;
  const currentStage = events[step - 1]?.stage ?? 1;

  return (
    <div role="tabpanel" id={id} aria-labelledby={labelledBy} className="overflow-hidden rounded-lg border border-line bg-surface-2 shadow-window">
      {/* Mobile: order and status on the first line, facts below. Wider: one line. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-line px-4 py-3 sm:px-5">
        <p className="order-1 font-mono text-sm">
          <span className="font-sans text-fg-faint">{mockLabels.order}</span> <span className="font-medium text-fg">{scenario.orderNo}</span>
        </p>
        <dl className="order-3 flex w-full min-w-0 flex-wrap gap-x-4 gap-y-1 text-xs sm:order-2 sm:w-auto">
          <div className="flex gap-1.5">
            <dt className="text-fg-faint">{mockLabels.total}</dt>
            <dd className="font-mono text-fg-muted tabular-nums">{scenario.orderTotal}</dd>
          </div>
          <div className="flex min-w-0 gap-1.5">
            <dt className="text-fg-faint">{mockLabels.carrier}</dt>
            <dd className="truncate font-mono text-fg-muted">{scenario.carrier}</dd>
          </div>
        </dl>
        <span className="order-2 ml-auto sm:order-3">
          {finished && scenario.result ? (
            <StatusTag tone={scenario.resultTone ?? "neutral"} dot className="text-xs">
              {scenario.result}
            </StatusTag>
          ) : (
            <StatusTag tone="neutral" dot className="text-xs">
              {mockLabels.inProgress}
            </StatusTag>
          )}
        </span>
      </div>

      <StageExplainer key={`stages-${scenario._key}`} stages={stages} current={currentStage} />

      <Timeline key={`timeline-${scenario._key}`} events={events} step={step} reduceMotion={reduceMotion} />

      {controls && <div className="border-t border-line px-4 py-2.5 sm:px-5">{controls}</div>}
    </div>
  );
}
