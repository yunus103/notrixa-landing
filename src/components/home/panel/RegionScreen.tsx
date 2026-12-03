import { regionMock as m } from "@/content/panel";
import { cn } from "@/lib/utils";
import { formatNumber, formatPercent } from "./format";
import { MockCard, ScreenHeader, tdClass, thClass } from "./parts";
import type { ScreenProps } from "./screens";

// Delivery-rate buckets (upper bounds) and how much signal yellow each one mixes in: a printed heatmap on the white sheet.
const buckets = [
  { max: 88, mix: 14 },
  { max: 90, mix: 30 },
  { max: 92, mix: 50 },
  { max: 94, mix: 72 },
  { max: Infinity, mix: 100 },
];
const mixFor = (rate: number) => buckets.find((b) => rate < b.max)!.mix;
const tileColor = (mix: number) => `color-mix(in oklab, var(--signal) ${mix}%, var(--surface-3))`;

// Table rows hidden below the two-column layout so the mobile mock stays short.
const NARROW_ROWS = 4;

export function RegionScreen({ title, description }: ScreenProps) {
  const byPlate = new Map(m.provinces.map((p) => [p.plate, p]));

  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      <div className="grid gap-x-8 gap-y-6 @3xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <MockCard
          title={m.metricLabel}
          meta={
            <span className="flex items-center gap-1.5">
              {m.legendLow}
              <span aria-hidden className="flex gap-0.5">
                {buckets.map((b) => (
                  <span key={b.mix} className="size-2.5 rounded-[2px]" style={{ background: tileColor(b.mix) }} />
                ))}
              </span>
              {m.legendHigh}
            </span>
          }
        >
          {/* Visual summary only; the table next to it carries the same data for screen readers. */}
          <div
            aria-hidden
            className="grid gap-[2px] @2xl:gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${m.columnsCount}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${m.rowsCount}, auto)` }}
          >
            {m.provinces.map((p) => {
              const mix = mixFor(p.rate);
              return (
                <span
                  key={p.plate}
                  title={`${p.name} ${formatPercent(p.rate)}`}
                  className={cn(
                    "grid aspect-square place-items-center rounded-[2px] text-[9px] tabular-nums leading-none @2xl:rounded-sm @4xl:text-[10px]",
                    mix >= 72 ? "font-semibold text-ink" : "text-fg-muted"
                  )}
                  style={{ gridColumn: p.col, gridRow: p.row, background: tileColor(mix) }}
                >
                  <span className="hidden @2xl:inline">{p.plate}</span>
                </span>
              );
            })}
          </div>
        </MockCard>

        <div className="min-w-0">
          <table className="w-full text-[12.5px]">
            <thead className="border-b-[1.5px] border-fg">
              <tr>
                <th scope="col" className={thClass}>{m.columns.province}</th>
                <th scope="col" className={cn(thClass, "text-right")}>{m.columns.orders}</th>
                <th scope="col" className={cn(thClass, "text-right")}>{m.columns.delivery}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {m.top.map((row, i) => {
                const province = byPlate.get(row.plate);
                if (!province) return null;
                return (
                  <tr key={row.plate} className={cn(i >= NARROW_ROWS && "hidden @3xl:table-row")}>
                    <td className={tdClass}>
                      <span className="flex items-center gap-2">
                        <span aria-hidden className="size-2.5 rounded-[2px] ring-1 ring-line-strong ring-inset" style={{ background: tileColor(mixFor(province.rate)) }} />
                        <span className="text-fg">{province.name}</span>
                        <span className="text-[11px] text-fg-faint tabular-nums">{province.plate}</span>
                      </span>
                    </td>
                    <td className={cn(tdClass, "text-right font-mono text-fg-muted tabular-nums")}>{formatNumber(row.orders)}</td>
                    <td className={cn(tdClass, "text-right font-mono font-semibold text-fg tabular-nums")}>{formatPercent(province.rate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
