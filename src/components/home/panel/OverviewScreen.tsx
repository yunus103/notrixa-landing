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
      <div className="grid gap-3 @2xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <MockCard title={m.funnelTitle} className="flex flex-col" bodyClassName="flex flex-1 flex-col">
          <ol className="flex flex-1 flex-col justify-between gap-3.5 @3xl:gap-4">
            {m.funnel.map((step, i) => {
              const share = (step.value / top) * 100;
              const last = i === m.funnel.length - 1;
              return (
                <li key={step.label}>
                  <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
                    <span className="text-fg-muted">{step.label}</span>
                    <span className="font-mono text-fg">
                      {formatNumber(step.value)}
                      {i > 0 && <span className="ml-2 text-[11px] text-fg-faint">{formatPercent(share)}</span>}
                    </span>
                  </div>
                  <span aria-hidden className="mt-1.5 block h-2.5 rounded-[4px] bg-surface-4 @3xl:h-3">
                    <span
                      className={cn("block h-full rounded-[4px]", last ? "bg-ok" : "bg-accent")}
                      style={{ width: `${share}%`, opacity: last ? 1 : 1 - i * 0.16 }}
                    />
                  </span>
                </li>
              );
            })}
          </ol>
        </MockCard>

        <div className="grid min-w-0 content-start gap-3">
          <MockCard title={m.filteredTitle}>
            <p className="font-mono text-[26px] leading-none font-medium tracking-[-0.03em] text-fg @3xl:text-[30px]">{formatNumber(filteredTotal)}</p>
            <span aria-hidden className="mt-3 flex h-2 gap-0.5 overflow-hidden rounded-full">
              {m.filtered.map((f) => (
                <span key={f.label} className={toneDot[f.tone]} style={{ flexGrow: f.value }} />
              ))}
            </span>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
              {m.filtered.map((f) => (
                <li key={f.label} className="flex items-center gap-1.5 text-fg-muted">
                  <span aria-hidden className={cn("size-2 rounded-[3px]", toneDot[f.tone])} />
                  {f.label}
                  <span className="font-mono text-fg">{formatNumber(f.value)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11.5px] leading-normal text-fg-faint">{m.filteredNote}</p>
          </MockCard>

          <MockCard title={m.suggestionsTitle} className="hidden @xl:block" bodyClassName="p-0 @3xl:p-0">
            <ul className="divide-y divide-line">
              {m.suggestions.map((s) => (
                <li key={s.text} className="flex gap-2.5 px-3.5 py-2.5 text-[12px] leading-normal text-fg-muted @3xl:px-4">
                  <span aria-hidden className={cn("mt-[5px] size-1.5 shrink-0 rounded-full", toneDot[s.tone])} />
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
