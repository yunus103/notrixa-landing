import { MessageCircle, Phone, Store, Truck } from "lucide-react";
import { StatusTag } from "@/components/site/StatusTag";
import { orderMock as m, type OrderEventKind } from "@/content/panel";
import { cn } from "@/lib/utils";
import { MockCard, ScreenHeader } from "./parts";
import type { ScreenProps } from "./screens";

const kindIcons: Record<OrderEventKind, typeof Phone> = { call: Phone, message: MessageCircle, cargo: Truck, store: Store };

// Events hidden on narrow screens so the mobile mock stays short.
const NARROW_HIDDEN = 3;

export function OrderScreen({ title, description }: ScreenProps) {
  return (
    <div className="flex flex-col gap-4">
      <ScreenHeader title={title} description={description} />
      <div className="grid gap-3 @2xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.3fr)]">
        <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface-2">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-3.5 py-3 @3xl:px-4">
            <span className="mr-auto font-mono text-[15px] font-medium text-fg">{m.orderNo}</span>
            <StatusTag tone={m.status.tone} dot>
              {m.status.label}
            </StatusTag>
            <StatusTag>{m.stage}</StatusTag>
          </div>
          <dl className="grid gap-2.5 px-3.5 py-3 text-[12.5px] @3xl:px-4">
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
          <div className="hidden border-t border-line px-3.5 py-3 @xl:block @3xl:px-4">
            <p className="text-[11px] text-fg-faint">{m.itemsTitle}</p>
            <ul className="mt-2 grid gap-1.5 text-[12.5px]">
              {m.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-3">
                  <span className="truncate text-fg">
                    {item.name} <span className="text-fg-faint">{item.variant}</span>
                  </span>
                  <span className="font-mono text-fg-muted">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-3/50 px-3.5 py-3 @3xl:px-4">
            <span className="text-[12px] text-fg-muted">{m.totalLabel}</span>
            <span className="font-mono text-[15px] font-medium text-fg">{m.total}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line px-3.5 py-3 @3xl:px-4">
            <StatusTag tone={m.risk.tone}>{m.risk.label}</StatusTag>
            <StatusTag tone="accent">{m.storeTag}</StatusTag>
          </div>
        </div>

        <MockCard
          title={m.timelineTitle}
          meta={
            <span className="hidden gap-1 @xl:flex">
              {m.filters.map((f, i) => (
                <span key={f} className={cn("rounded-[6px] px-2 py-0.5", i === 0 ? "bg-surface-4 text-fg" : "text-fg-faint")}>
                  {f}
                </span>
              ))}
            </span>
          }
        >
          <ol className="relative">
            {m.events.map((event, i) => {
              const Icon = kindIcons[event.kind];
              const last = i === m.events.length - 1;
              return (
                <li key={`${event.time}-${event.text}`} className={cn("relative grid grid-cols-[26px_minmax(0,1fr)] gap-3 pb-3.5 last:pb-0", i < NARROW_HIDDEN && "hidden @xl:grid")}>
                  {!last && <span aria-hidden className="absolute top-[26px] bottom-0 left-[12.5px] w-px bg-line-strong" />}
                  <span
                    aria-hidden
                    className={cn(
                      "relative grid size-[26px] place-items-center rounded-full border",
                      last ? "border-accent/50 bg-accent-soft text-[#7fa2ff]" : "border-line-strong bg-surface-3 text-fg-muted"
                    )}
                  >
                    <Icon className="size-3" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[12.5px] leading-snug text-fg">{event.text}</span>
                      <StatusTag tone={event.tone} className="hidden @md:inline-flex">
                        {event.tag}
                      </StatusTag>
                    </div>
                    <span className="mt-0.5 block font-mono text-[11px] text-fg-faint">{event.time}</span>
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
