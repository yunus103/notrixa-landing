import { productMock as m } from "@/content/panel";
import { cn } from "@/lib/utils";
import { formatNumber, formatPercent } from "./format";
import { MockCard, ScreenHeader, toneDot, tdClass, thClass } from "./parts";
import type { ScreenProps } from "./screens";

// Return-rate bars share one 0–30% scale so the store average tick lines up across rows.
const RETURNS_SCALE = 30;

export function ProductScreen({ title, description }: ScreenProps) {
  const avgLeft = `${(m.averageReturns / RETURNS_SCALE) * 100}%`;

  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      <div className="grid gap-x-8 gap-y-6 @4xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <table className="w-full text-[12.5px]">
            <thead className="border-b-[1.5px] border-fg">
              <tr>
                <th scope="col" className={thClass}>{m.columns.product}</th>
                <th scope="col" className={cn(thClass, "hidden text-right @xl:table-cell")}>{m.columns.sold}</th>
                <th scope="col" className={thClass}>{m.columns.returns}</th>
                <th scope="col" className={cn(thClass, "hidden text-right @md:table-cell")}>{m.columns.fake}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {m.products.map((p) => {
                const highReturns = p.returns >= m.returnsWarn;
                return (
                  <tr key={`${p.name}-${p.variant}`} className={cn(highReturns && "bg-[color-mix(in_oklab,var(--warn)_6%,transparent)]")}>
                    <td className={cn(tdClass, "max-w-[120px] @md:max-w-[200px] @xl:max-w-none")}>
                      <span className="block truncate font-medium text-fg">{p.name}</span>
                      <span className="block truncate text-[11.5px] text-fg-faint">{p.variant}</span>
                    </td>
                    <td className={cn(tdClass, "hidden text-right text-fg-muted tabular-nums @xl:table-cell")}>{formatNumber(p.sold)}</td>
                    <td className={cn(tdClass, "w-full min-w-[110px]")}>
                      <span className="flex items-center gap-2.5">
                        <span aria-hidden className="relative block h-2 flex-1 bg-surface-4">
                          <span
                            className={cn("block h-full", highReturns ? "bg-warn" : "bg-accent")}
                            style={{ width: `${Math.min(100, (p.returns / RETURNS_SCALE) * 100)}%` }}
                          />
                          <span className="absolute -top-1 -bottom-1 w-px bg-fg-muted" style={{ left: avgLeft }} />
                        </span>
                        <span className={cn("w-[46px] text-right font-mono font-semibold tabular-nums", highReturns ? "text-warn" : "text-fg")}>{formatPercent(p.returns)}</span>
                      </span>
                    </td>
                    <td className={cn(tdClass, "hidden text-right tabular-nums @md:table-cell", p.fake >= m.fakeWarn ? "text-bad" : "text-fg-muted")}>
                      {formatPercent(p.fake)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="flex items-center gap-2 border-t border-line py-2 text-[11px] text-fg-faint">
            <span aria-hidden className="h-3 w-px bg-fg-muted" />
            {m.averageLabel} <span className="text-fg-muted tabular-nums">{formatPercent(m.averageReturns)}</span>
          </p>
        </div>

        <MockCard title={m.watchTitle} className="hidden @4xl:block" bodyClassName="pt-0">
          <ul className="divide-y divide-line">
            {m.watch.map((w) => (
              <li key={w.title} className="flex gap-2.5 py-3.5">
                <span aria-hidden className={cn("mt-[5px] size-2 shrink-0 rounded-[1px]", toneDot[w.tone])} />
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-medium text-fg">{w.title}</span>
                  <span className="mt-1 block text-[12px] leading-normal text-fg-muted">{w.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </MockCard>
      </div>
    </div>
  );
}
