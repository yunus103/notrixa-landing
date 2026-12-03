import { cn } from "@/lib/utils";
import { NotrixaStamp } from "./NotrixaStamp";

const tones = {
  ok: "bg-ok-soft text-ok",
  warn: "bg-warn-soft text-warn",
  bad: "bg-bad-soft text-bad",
  accent: "bg-accent text-on-accent",
  neutral: "bg-surface-3 text-fg-muted",
};

export type StatusTone = keyof typeof tones;

interface StatusTagProps {
  children: React.ReactNode;
  tone?: StatusTone;
  /** Static dot before the label (never animated). */
  dot?: boolean;
  /** Notrixa logo stamp before the label: marks a status Notrixa wrote back to the store. */
  stamp?: boolean;
  className?: string;
}

export function StatusTag({ children, tone = "neutral", dot, stamp, className }: StatusTagProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-sm px-2 text-[12.5px] leading-none font-semibold whitespace-nowrap",
        stamp && "pl-1",
        tones[tone],
        className
      )}
    >
      {stamp && <NotrixaStamp size={16} />}
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
