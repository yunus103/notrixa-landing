import { Station, type Stage } from "@/components/site/Station";
import { orderMock as m, type OrderEventKind } from "@/content/panel";
import { cn } from "@/lib/utils";
import { MockCard, PanelTag, ScreenHeader } from "./parts";
import type { ScreenProps } from "./screens";

// The timeline reads as the line: calls are filled call stations, the rest plain stops. Cargo events belong to stage 2.
const eventStage = (kind: OrderEventKind): Stage => (kind === "cargo" ? 2 : 1);

// Events hidden on narrow screens so the mobile mock stays short.
const NARROW_HIDDEN = 3;

export function OrderScreen({ title, description }: ScreenProps) {
  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      <div className="grid gap-x-8 gap-y-6 @2xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.3fr)]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 border-b border-line-strong pb-2">
            <span className="mr-auto font-mono text-[16px] font-semibold text-fg">{m.orderNo}</span>
            <PanelTag tone={m.status.tone}>{m.status.label}</PanelTag>
            <PanelTag>{m.stage}</PanelTag>
          </div>
          <dl className="grid gap-2.5 py-3 text-[12.5px]">
            {m.customer.map((row, i) => (
              <div key={row.label} className={cn("flex justify-between gap-3", i === 1 && "hidden @xl:flex")}>
                <dt className="text-fg-faint">{row.label}</dt>
                <dd className="truncate text-right text-fg">{row.value}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-3">
              <dt className="text-fg-faint">{m.cargoTitle}</dt>
              <dd className="truncate text-right text-fg">
                {m.cargo.carrier} <span className="hidden font-mono text-[11.5px] text-fg-muted @xl:inline">{m.cargo.tracking}</span>
              </dd>
            </div>
          </dl>
          <div className="hidden border-t border-line py-3 @xl:block">
            <p className="text-[11px] text-fg-faint">{m.itemsTitle}</p>
            <ul className="mt-2 grid gap-1.5 text-[12.5px]">
              {m.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-3">
                  <span className="truncate text-fg">
                    {item.name} <span className="text-fg-faint">{item.variant}</span>
                  </span>
                  <span className="text-fg-muted tabular-nums">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line py-3">
            <span className="text-[12px] text-fg-muted">{m.totalLabel}</span>
            <span className="text-[16px] font-bold text-fg tabular-nums">{m.total}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
            <PanelTag tone={m.risk.tone}>{m.risk.label}</PanelTag>
            <PanelTag tone="ok">{m.storeTag}</PanelTag>
          </div>
        </div>

        <MockCard
          title={m.timelineTitle}
          meta={
            <span className="hidden gap-1 @xl:flex">
              {m.filters.map((f, i) => (
                <span key={f} className={cn("rounded-sm px-2 py-0.5", i === 0 ? "bg-surface-3 text-fg" : "text-fg-faint")}>
                  {f}
                </span>
              ))}
            </span>
          }
        >
          <ol className="relative">
            {m.events.map((event, i) => {
              const stage = eventStage(event.kind);
              const last = i === m.events.length - 1;
              return (
                <li key={`${event.time}-${event.text}`} className={cn("relative grid grid-cols-[20px_minmax(0,1fr)] gap-3 pb-3 last:pb-0", i < NARROW_HIDDEN && "hidden @xl:grid")}>
                  {!last && <span aria-hidden className="absolute top-[22px] bottom-0 left-[9.5px] w-px bg-line-strong" />}
                  <Station stage={stage} kind={event.kind === "call" ? "call" : "stop"} size="md" className="relative mt-px" />
                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[12.5px] leading-snug text-fg">{event.text}</span>
                      <PanelTag tone={event.tone} className="hidden @md:inline-flex">
                        {event.tag}
                      </PanelTag>
                    </div>
                    <span className="mt-0.5 block text-[11px] text-fg-faint tabular-nums">{event.time}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </MockCard>
      </div>
    </div>
  );
}
