import { cn } from "@/lib/utils";
import { panelChrome } from "@/content/panel";

/** Page header inside the mock screen: screen name, its description and the period chip. */
export function ScreenHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[15px] font-bold tracking-[-0.012em] text-fg [font-stretch:104%] @3xl:text-[17px]">{title}</p>
        {description && <p className="mt-1 max-w-[62ch] text-[12.5px] leading-normal text-fg-muted @3xl:text-[13px]">{description}</p>}
      </div>
      <span className="hidden shrink-0 rounded-sm border border-line-strong px-2 py-1 text-[11.5px] font-medium text-fg-muted @xl:inline-block">{panelChrome.period}</span>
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

/**
 * A titled block inside the panel window. Flat on purpose: the window is the only box,
 * blocks are separated by a hairline under their title instead of nested cards.
 */
export function MockCard({ title, meta, children, className, bodyClassName }: MockCardProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5 text-[12.5px]">
        <span className="truncate font-semibold text-fg">{title}</span>
        {meta && <span className="shrink-0 text-[11px] text-fg-faint">{meta}</span>}
      </div>
      <div className={cn("pt-3.5", bodyClassName)}>{children}</div>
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

// Flat tables: first/last cells sit flush with the block edges.
export const thClass = "px-3 py-2 text-left text-[11px] font-medium whitespace-nowrap text-fg-faint first:pl-0 last:pr-0";
export const tdClass = "px-3 py-2.5 align-middle whitespace-nowrap first:pl-0 last:pr-0";

export const toneDot = { ok: "bg-ok", warn: "bg-warn", bad: "bg-bad", accent: "bg-accent", neutral: "bg-fg-faint" };
