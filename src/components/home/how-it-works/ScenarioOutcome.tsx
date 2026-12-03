import { StatusTag } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { NotrixaStamp } from "@/components/site/NotrixaStamp";
import type { Scenario } from "@/types";

const legendDots = {
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
} as const;

// Fills the scenario column on desktop: where the selected order ends up, plus a key for the timeline colours.
export function ScenarioOutcome({ scenario, finished }: { scenario: Scenario; finished: boolean }) {
  return (
    <div className="rounded-lg border border-line bg-surface-2 p-4">
      {scenario.result && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
          <p className="text-sm text-fg-muted">
            {mockLabels.result} <span className="font-mono text-fg-faint">{scenario.orderNo}</span>
          </p>
          {finished ? (
            <StatusTag tone={scenario.resultTone ?? "neutral"} dot className="text-xs">
              {scenario.result}
            </StatusTag>
          ) : (
            <StatusTag tone="neutral" className="text-xs">
              {mockLabels.resultPending}
            </StatusTag>
          )}
        </div>
      )}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3.5">
        {mockLabels.legend.map((item) => (
          <li key={item.tone} className="flex items-center gap-2 text-xs text-fg-muted">
            {item.tone === "accent" ? (
              <NotrixaStamp size={14} />
            ) : (
              <span aria-hidden className={`mx-[3px] size-2 flex-none rounded-full ${legendDots[item.tone]}`} />
            )}
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
