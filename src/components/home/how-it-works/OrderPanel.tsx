"use client";

import { RubberStamp } from "@/components/site/RubberStamp";
import { StatusTag } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { StageExplainer } from "./StageExplainer";
import { Timeline } from "./Timeline";
import type { Scenario, TitleDescription, Tone } from "@/types";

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

const stampTones: Record<Tone, "ok" | "bad" | "ink"> = { ok: "ok", bad: "bad", warn: "ink", neutral: "ink" };

// The order drawn as a cash-on-delivery shipping label; when the last step plays, the outcome is stamped on it.
export function OrderPanel({ scenario, stages, step, reduceMotion, id, labelledBy, controls }: OrderPanelProps) {
  const events = scenario.events ?? [];
  const finished = step >= events.length;
  const currentStage = events[step - 1]?.stage ?? 1;

  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={labelledBy}
      className="relative overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-surface-2 shadow-[8px_8px_0_0_var(--ink)]"
    >
      <div className="flex h-10 items-center justify-between gap-3 bg-ink px-4 sm:px-5">
        <span className="type-stamp truncate text-[12.5px] text-signal sm:text-[13.5px]">{mockLabels.cod}</span>
        <p className="flex-none font-mono text-[13px] text-label tabular-nums">
          <span className="font-sans text-label/65">{mockLabels.order}</span> {scenario.orderNo}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b-[1.5px] border-dashed border-line-strong px-4 py-2.5 sm:px-5">
        <dl className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-xs">
          <div className="flex gap-1.5">
            <dt className="text-fg-faint">{mockLabels.total}</dt>
            <dd className="font-mono font-semibold text-fg tabular-nums">{scenario.orderTotal}</dd>
          </div>
          <div className="flex min-w-0 gap-1.5">
            <dt className="text-fg-faint">{mockLabels.carrier}</dt>
            <dd className="truncate font-mono text-fg-muted">{scenario.carrier}</dd>
          </div>
        </dl>
        <span className="ml-auto">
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

      {controls && <div className="border-t-[1.5px] border-dashed border-line-strong px-4 py-2.5 sm:px-5">{controls}</div>}

      {/* Decorative: the status tag above already announces the result. Keyed per scenario so each outcome slams once. */}
      {finished && scenario.result && (
        <span aria-hidden className="pointer-events-none absolute right-[5%] bottom-[22%] mix-blend-multiply">
          <RubberStamp
            key={scenario._key}
            tone={stampTones[scenario.resultTone ?? "neutral"]}
            rotate={-8}
            note={events[events.length - 1]?.time}
            slam={!reduceMotion}
            className="sm:text-[clamp(24px,2.4vw,32px)]"
          >
            {scenario.result}
          </RubberStamp>
        </span>
      )}
    </div>
  );
}
