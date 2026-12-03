import { overviewMock as m } from "@/content/panel";
import { cn } from "@/lib/utils";
import { formatNumber, formatPercent } from "./format";
import { MockCard, ScreenHeader, toneDot } from "./parts";
import type { ScreenProps } from "./screens";

// Funnel + filtered orders + suggestions; deliberately not the hero's KPI/map/feed composition.
export function OverviewScreen({ title, description }: ScreenProps) {
  const top = m.funnel[0].value;
  const filteredTotal = m.filtered.reduce((sum, f) => sum + f.value, 0);

  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      <div className="grid gap-x-8 gap-y-6 @2xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <MockCard title={m.funnelTitle} className="flex flex-col" bodyClassName="flex flex-1 flex-col">
          <ol className="flex flex-1 flex-col justify-between gap-4 @3xl:gap-5">
            {m.funnel.map((step, i) => {
              const share = (step.value / top) * 100;
              const last = i === m.funnel.length - 1;
              return (
                <li key={step.label}>
                  <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
                    <span className="text-fg-muted">{step.label}</span>
                    <span className="font-mono font-semibold text-fg tabular-nums">
                      {formatNumber(step.value)}
                      {i > 0 && <span className="ml-2 text-[11px] font-normal text-fg-faint">{formatPercent(share)}</span>}
                    </span>
                  </div>
                  {/* Solid ink bars; the delivered step, the outcome, is the only coloured one. */}
                  <span aria-hidden className="mt-1.5 block h-2.5 bg-surface-4 @3xl:h-3">
                    <span className={cn("block h-full", last ? "bg-ok" : "bg-fg")} style={{ width: `${share}%` }} />
                  </span>
                </li>
              );
            })}
          </ol>
        </MockCard>

        <div className="grid min-w-0 content-start gap-6">
          <MockCard title={m.filteredTitle}>
            <p className="font-mono text-[28px] leading-none font-semibold tracking-[-0.03em] text-fg tabular-nums @3xl:text-[34px]">{formatNumber(filteredTotal)}</p>
            <span aria-hidden className="mt-3 flex h-2.5 gap-0.5 overflow-hidden">
              {m.filtered.map((f) => (
                <span key={f.label} className={toneDot[f.tone]} style={{ flexGrow: f.value }} />
              ))}
            </span>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
              {m.filtered.map((f) => (
                <li key={f.label} className="flex items-center gap-1.5 text-fg-muted">
                  <span aria-hidden className={cn("size-2 rounded-[2px]", toneDot[f.tone])} />
                  {f.label}
                  <span className="font-mono font-semibold text-fg tabular-nums">{formatNumber(f.value)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11.5px] leading-normal text-fg-faint">{m.filteredNote}</p>
          </MockCard>

          <MockCard title={m.suggestionsTitle} className="hidden @xl:block" bodyClassName="pt-0">
            <ul className="divide-y divide-line">
              {m.suggestions.map((s) => (
                <li key={s.text} className="flex gap-2.5 py-2.5 text-[12px] leading-normal text-fg-muted">
                  <span aria-hidden className={cn("mt-[5px] size-2 shrink-0 rounded-[1px]", toneDot[s.tone])} />
                  {s.text}
                </li>
              ))}
            </ul>
          </MockCard>
        </div>
      </div>
    </div>
  );
}
