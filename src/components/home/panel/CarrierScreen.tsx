import { carrierMock as m } from "@/content/panel";
import { cn } from "@/lib/utils";
import { formatDecimal, formatNumber, formatPercent } from "./format";
import { Meter, MockCard, ScreenHeader, tdClass, thClass } from "./parts";
import type { ScreenProps } from "./screens";

const lineColors = ["var(--accent)", "var(--ok)", "var(--warn)"];
const Y_MIN = 84;
const Y_MAX = 96;
const yTicks = [86, 90, 94];
const toY = (v: number) => ((Y_MAX - v) / (Y_MAX - Y_MIN)) * 100;

export function CarrierScreen({ title, description }: ScreenProps) {
  const best = Math.max(...m.carriers.map((c) => c.delivery));

  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      {/* flex-1 + h-full table: the screen stretches to the tour's shared height instead of leaving a blank band. */}
      <div className="grid flex-1 gap-3 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface-2">
          <table className="h-full w-full text-[12.5px]">
            <thead className="border-b border-line">
              <tr>
                <th scope="col" className={thClass}>{m.columns.carrier}</th>
                <th scope="col" className={cn(thClass, "hidden text-right @xl:table-cell")}>{m.columns.shipped}</th>
                <th scope="col" className={thClass}>{m.columns.delivery}</th>
                <th scope="col" className={cn(thClass, "text-right")}>{m.columns.returns}</th>
                <th scope="col" className={cn(thClass, "hidden text-right @2xl:table-cell")}>{m.columns.days}</th>
                <th scope="col" className={cn(thClass, "hidden text-right @3xl:table-cell")}>{m.columns.branch}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {m.carriers.map((c) => {
                const returns = 100 - c.delivery;
                return (
                  <tr key={c.name}>
                    <td className={cn(tdClass, "font-medium text-fg")}>{c.name}</td>
                    <td className={cn(tdClass, "hidden text-right font-mono text-fg-muted @xl:table-cell")}>{formatNumber(c.shipped)}</td>
                    <td className={cn(tdClass, "w-full min-w-[110px]")}>
                      <span className="flex items-center gap-2.5">
                        {/* Scale from 80% so the differences between carriers are visible. */}
                        <Meter value={((c.delivery - 80) / 20) * 100} tone={c.delivery === best ? "ok" : "accent"} className="flex-1" />
                        <span className="w-[46px] text-right font-mono text-fg">{formatPercent(c.delivery)}</span>
                      </span>
                    </td>
                    <td className={cn(tdClass, "text-right font-mono", returns >= 10 ? "text-warn" : "text-fg-muted")}>{formatPercent(returns)}</td>
                    <td className={cn(tdClass, "hidden text-right font-mono text-fg-muted @2xl:table-cell")}>
                      {formatDecimal(c.days)} <span className="text-fg-faint">{m.daysSuffix}</span>
                    </td>
                    <td className={cn(tdClass, "hidden text-right font-mono @3xl:table-cell", c.branch >= 10 ? "text-warn" : "text-fg-muted")}>{c.branch}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <MockCard title={m.trendTitle} className="hidden @4xl:flex @4xl:flex-col" bodyClassName="flex flex-1 flex-col">
          <div className="relative ml-8 min-h-[150px] flex-1">
            {yTicks.map((t) => (
              <span key={t} aria-hidden className="absolute inset-x-0 border-t border-dashed border-line" style={{ top: `${toY(t)}%` }}>
                <span className="absolute -top-2 -left-8 font-mono text-[10px] text-fg-faint">%{t}</span>
              </span>
            ))}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
              {m.trend.map((line, i) => (
                <polyline
                  key={line.carrier}
                  fill="none"
                  stroke={lineColors[i]}
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  points={line.values.map((v, x) => `${(x / (line.values.length - 1)) * 100},${toY(v)}`).join(" ")}
                />
              ))}
            </svg>
            {m.trend.map((line, i) => (
              <span
                key={line.carrier}
                aria-hidden
                className="absolute size-2 -translate-1/2 rounded-full ring-2 ring-surface-2"
                style={{ left: "100%", top: `${toY(line.values[line.values.length - 1])}%`, background: lineColors[i] }}
              />
            ))}
          </div>
          <div className="mt-2 ml-8 flex justify-between font-mono text-[10px] text-fg-faint">
            <span>{m.trendWeeks[0]}</span>
            <span>{m.trendWeeks[m.trendWeeks.length - 1]}</span>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-fg-muted">
            {m.trend.map((line, i) => (
              <li key={line.carrier} className="flex items-center gap-1.5">
                <span aria-hidden className="h-0.5 w-3 rounded-full" style={{ background: lineColors[i] }} />
                {m.carriers[line.carrier].name}
              </li>
            ))}
          </ul>
        </MockCard>
      </div>
    </div>
  );
}
