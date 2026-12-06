import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import { resultColor } from "./tones";
import type { Scenario } from "@/types";

// Desktop only, under the scenario tabs: where the selected order ends up once its route is played.
export function ScenarioOutcome({ scenario, finished }: { scenario: Scenario; finished: boolean }) {
  if (!scenario.result) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
      <p className="text-sm font-semibold text-fg">
        {mockLabels.result} <span className="font-mono text-fg-faint">{scenario.orderNo}</span>
      </p>
      {finished ? (
        <span className={cn("status-chip", resultColor[scenario.resultTone ?? "neutral"])}>{scenario.result}</span>
      ) : (
        <span className="status-chip text-fg-faint">{mockLabels.resultPending}</span>
      )}
    </div>
  );
}
