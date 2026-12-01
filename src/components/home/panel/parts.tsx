import { cn } from "@/lib/utils";
import { panelChrome } from "@/content/panel";

/** Page header inside the mock screen: screen name, its description and the period chip. */
export function ScreenHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[15px] font-semibold tracking-[-0.01em] text-fg @3xl:text-[17px]">{title}</p>
        {description && <p className="mt-1 max-w-[62ch] text-[12.5px] leading-normal text-fg-muted @3xl:text-[13px]">{description}</p>}
      </div>
      <span className="hidden shrink-0 rounded-[7px] border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-fg-muted @xl:inline-block">
        {panelChrome.period}
      </span>
    </div>
  );
}

interface MockCardProps {
  title: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function MockCard({ title, meta, children, className, bodyClassName }: MockCardProps) {
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-xl border border-line bg-surface-2", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-3.5 py-2.5 text-[12.5px] @3xl:px-4">
        <span className="truncate font-medium text-fg">{title}</span>
        {meta && <span className="shrink-0 font-mono text-[11px] text-fg-faint">{meta}</span>}
      </div>
      <div className={cn("p-3.5 @3xl:p-4", bodyClassName)}>{children}</div>
    </div>
  );
}

const meterTones = {
  accent: "bg-accent",
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
  muted: "bg-fg-faint",
};

/** Thin horizontal bar; `value` is 0–100. */
export function Meter({ value, tone = "accent", className }: { value: number; tone?: keyof typeof meterTones; className?: string }) {
  return (
    <span aria-hidden className={cn("block h-1.5 overflow-hidden rounded-full bg-surface-4", className)}>
      <span className={cn("block h-full rounded-full", meterTones[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </span>
  );
}

export const thClass = "px-3 py-2 text-left text-[11px] font-medium whitespace-nowrap text-fg-faint";
export const tdClass = "px-3 py-2.5 align-middle whitespace-nowrap";

export const toneDot = { ok: "bg-ok", warn: "bg-warn", bad: "bg-bad", accent: "bg-accent", neutral: "bg-fg-faint" };
