import { FileDown } from "lucide-react";
import { financeMock as m } from "@/content/panel";
import { cn } from "@/lib/utils";
import { formatLira } from "./format";
import { MockCard, ScreenHeader } from "./parts";
import type { ScreenProps } from "./screens";

const rowClass = "flex items-baseline justify-between gap-3 py-2 text-[12.5px]";

export function FinanceScreen({ title, description }: ScreenProps) {
  const chartMax = Math.max(...m.weeks.map((w) => w.contribution)) * 1.1;

  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      <div className="grid gap-3 @2xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface-2">
          <div className="px-3.5 pt-3 pb-1 @3xl:px-4">
            <p className="text-[11px] text-fg-faint">{m.revenueTitle}</p>
            <ul className="divide-y divide-line">
              {m.revenue.map((row) => (
                <li key={row.label} className={rowClass}>
                  <span className="truncate text-fg-muted">{row.label}</span>
                  <span className={cn("font-mono", row.value < 0 ? "text-fg-muted" : "text-fg")}>{formatLira(row.value)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line px-3.5 pt-3 pb-1 @3xl:px-4">
            <p className="text-[11px] text-fg-faint">{m.contributionTitle}</p>
            <ul className="divide-y divide-line">
              {m.contribution.map((row) => (
                <li key={row.label} className={rowClass}>
                  <span className="min-w-0">
                    <span className="block truncate text-fg-muted">{row.label}</span>
                    <span className="hidden truncate font-mono text-[11px] text-fg-faint @xl:block">{row.hint}</span>
                  </span>
                  <span className="font-mono text-ok">{formatLira(row.value, true)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] border-t border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-accent-soft">
            <div className="px-3.5 py-3 @3xl:px-4">
              <p className="text-[12px] text-fg-muted">{m.totalLabel}</p>
              <p className="mt-1 font-mono text-[20px] leading-none font-medium tracking-[-0.02em] text-fg @3xl:text-[22px]">{formatLira(m.total)}</p>
            </div>
            <div className="border-l border-[color-mix(in_oklab,var(--accent)_35%,transparent)] px-3.5 py-3 text-right @3xl:px-4">
              <p className="text-[12px] text-fg-muted">{m.roiLabel}</p>
              <p className="mt-1 font-mono text-[20px] leading-none font-medium tracking-[-0.02em] text-fg @3xl:text-[22px]">{m.roi}</p>
            </div>
          </div>
        </div>

        <div className="hidden min-w-0 content-start gap-3 @2xl:grid">
          <MockCard title={m.chartTitle} meta={m.chartUnit}>
            <div aria-hidden className="flex h-[118px] items-end gap-[6%] border-b border-line @4xl:h-[132px]">
              {m.weeks.map((w, i) => (
                <span key={i} className="flex h-full flex-1 items-end gap-[2px]">
                  <span className="flex-1 rounded-t-[3px] bg-accent" style={{ height: `${(w.contribution / chartMax) * 100}%` }} />
                  <span className="flex-1 rounded-t-[3px] bg-fg-faint/70" style={{ height: `${(w.fee / chartMax) * 100}%` }} />
                </span>
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg-muted">
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-[2px] bg-accent" />
                {m.chartSeries.contribution}
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-[2px] bg-fg-faint/70" />
                {m.chartSeries.fee}
              </li>
            </ul>
          </MockCard>

          <MockCard title={m.reportsTitle} className="hidden @3xl:block" bodyClassName="p-0 @3xl:p-0">
            <ul className="divide-y divide-line">
              {m.reports.map((report) => (
                <li key={report} className="flex items-center justify-between gap-3 px-4 py-2.5 text-[12.5px]">
                  <span className="flex items-center gap-2 text-fg">
                    <FileDown aria-hidden className="size-3.5 text-fg-faint" />
                    {report}
                  </span>
                  <span className="flex gap-1">
                    {m.reportFormats.map((f) => (
                      <span key={f} className="rounded-[6px] border border-line px-1.5 py-0.5 font-mono text-[10.5px] text-fg-muted">
                        {f}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </MockCard>
        </div>
      </div>
    </div>
  );
}
