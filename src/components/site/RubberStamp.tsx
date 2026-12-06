import { cn } from "@/lib/utils";

const tones = {
  ok: "text-ok",
  bad: "text-bad",
  ink: "text-fg",
};

const sizes = {
  sm: "gap-1.5 px-2.5 py-1 text-[12px]!",
  md: "gap-2 px-3.5 py-1.5 text-[14px]!",
  lg: "gap-2.5 px-5 py-2.5 text-[clamp(16px,1.6vw,20px)]!",
};

interface RubberStampProps {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  /** Small second line, e.g. who confirmed it. */
  note?: string;
  /** Kept so existing callers compile; the stamp is now a flat chip and no longer rotates. */
  rotate?: number;
  /** Kept so existing callers compile; the chip no longer animates. */
  slam?: boolean;
  className?: string;
}

/**
 * Outcome marker (Onaylandı, Fake sipariş, Teslim edildi): a status chip outlined in the tone colour.
 * Name kept from the earlier rubber-stamp motif so callers keep working.
 */
export function RubberStamp({ children, tone = "ok", size = "md", note, className }: RubberStampProps) {
  return (
    <span className={cn("status-chip", tones[tone], sizes[size], className)}>
      <span aria-hidden className="live-dot" />
      <span>{children}</span>
      {note && <span className="text-[0.85em] font-medium opacity-80">{note}</span>}
    </span>
  );
}
