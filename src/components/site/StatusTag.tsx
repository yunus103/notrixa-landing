import { cn } from "@/lib/utils";

const tones = {
  ok: "text-ok bg-[color-mix(in_oklab,var(--ok)_14%,transparent)]",
  warn: "text-warn bg-[color-mix(in_oklab,var(--warn)_14%,transparent)]",
  bad: "text-bad bg-[color-mix(in_oklab,var(--bad)_14%,transparent)]",
  accent: "text-[#7fa2ff] bg-accent-soft",
  neutral: "text-fg-muted bg-surface-3",
};

export type StatusTone = keyof typeof tones;

interface StatusTagProps {
  children: React.ReactNode;
  tone?: StatusTone;
  /** Static dot before the label (never animated). */
  dot?: boolean;
  className?: string;
}

export function StatusTag({ children, tone = "neutral", dot, className }: StatusTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-[3px] font-mono text-[11px] leading-none font-medium whitespace-nowrap",
        tones[tone],
        className
      )}
    >
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
