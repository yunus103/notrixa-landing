import { cn } from "@/lib/utils";
import type { Scenario, Tone } from "@/types";

const tagTones: Record<Tone, string> = {
  neutral: "border-rule text-ink-2",
  ok: "border-ok/50 bg-ok/[0.06] text-ok",
  warn: "border-warn/50 bg-warn/[0.07] text-warn",
  bad: "border-bad/50 bg-bad/[0.06] text-bad",
};

const stampTones: Record<Tone, string> = {
  neutral: "border-ink bg-card-paper text-ink",
  ok: "border-ink bg-signal text-ink",
  warn: "border-warn bg-card-paper text-warn",
  bad: "border-bad bg-card-paper text-bad",
};

export function StatusTag({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-block rounded-[2px] border px-1.5 py-0.5 font-mono text-[10.5px] leading-tight whitespace-nowrap", tagTones[tone])}>
      {children}
    </span>
  );
}

interface OrderTicketProps {
  scenario: Scenario;
  stageNames: string[];
  /** How many events are printed so far. Unprinted rows keep their space so the ticket never changes height. */
  visible: number;
  className?: string;
}

// A COD waybill that "prints" a scenario's events one by one.
export function OrderTicket({ scenario, stageNames, visible, className }: OrderTicketProps) {
  const events = scenario.events ?? [];
  const activeStage = events[Math.max(visible - 1, 0)]?.stage ?? 1;
  const stamped = visible >= events.length;

  return (
    <div className={cn("relative w-full max-w-[560px] border border-ink bg-card-paper shadow-[6px_6px_0_var(--ink)]", className)}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] border-b border-ink">
        <dl className="space-y-3 px-4 py-3.5">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-2 uppercase">Sipariş</dt>
            <dd className="mt-0.5 font-mono text-[14px] font-medium">
              {scenario.orderNo} <span className="text-ink-2">/</span> {scenario.orderTotal}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-2 uppercase">Kargo</dt>
            <dd className="mt-0.5 truncate font-mono text-[14px] font-medium">{scenario.carrier}</dd>
          </div>
        </dl>
        <div className="border-l border-ink px-4 py-3.5">
          <p className="font-mono text-[10px] tracking-[0.08em] text-ink-2 uppercase">Kapıda ödeme</p>
          <div aria-hidden className="barcode mt-2 h-10 w-24 sm:w-36" />
        </div>
      </div>

      <ol className="grid grid-cols-3 border-b border-ink font-mono text-[10.5px] leading-tight" aria-label="Aşamalar">
        {stageNames.map((name, i) => {
          const stage = i + 1;
          return (
            <li
              key={name}
              aria-current={stage === activeStage ? "step" : undefined}
              className={cn(
                "border-r border-rule px-1.5 py-2.5 text-center transition-colors duration-300 last:border-r-0",
                stage === activeStage && "bg-graphite text-paper",
                stage < activeStage && "text-ink",
                stage > activeStage && "text-ink-2/70"
              )}
            >
              {stage}. {name}
            </li>
          );
        })}
      </ol>

      <ol>
        {events.map((event, i) => (
          // Ruled lines stay visible so an unfinished ticket reads like a form waiting to be filled.
          <li key={event._key} className="border-b border-dashed border-rule px-4 py-2.5 last:border-b-0">
            <div
              className={cn(
                "grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 transition-[opacity,translate] duration-300 sm:grid-cols-[7.25rem_minmax(0,1fr)_auto] sm:items-center",
                i < visible ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
              )}
            >
              <time className="font-mono text-[11.5px] text-ink-2">{event.time}</time>
              <span className="order-3 col-span-2 text-[14px] leading-snug sm:order-none sm:col-span-1">{event.text}</span>
              {event.tag && (
                <span className="justify-self-end">
                  <StatusTag tone={event.tone}>{event.tag}</StatusTag>
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div aria-hidden className="perforated absolute inset-x-0 -bottom-3" />

      {scenario.result && (
        <p
          className={cn(
            "absolute -bottom-11 right-4 rotate-[-6deg] rounded-[3px] border-2 px-3.5 py-1.5 font-mono text-[13px] font-semibold tracking-[0.12em] uppercase transition-[opacity,scale] duration-300",
            stampTones[scenario.resultTone ?? "ok"],
            stamped ? "scale-100 opacity-100" : "scale-125 opacity-0"
          )}
        >
          {scenario.result}
        </p>
      )}
    </div>
  );
}
