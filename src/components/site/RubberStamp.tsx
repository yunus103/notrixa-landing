import { cn } from "@/lib/utils";

const tones = {
  ok: "text-ok",
  bad: "text-bad",
  ink: "text-fg",
};

const sizes = {
  sm: "gap-0.5 border-[3px] px-2 py-1 text-[12px]",
  md: "gap-1 border-[5px] px-3 py-1.5 text-[19px]",
  lg: "gap-1.5 border-[7px] px-4 py-2 text-[clamp(26px,3vw,36px)]",
};

interface RubberStampProps {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  /** Small second line, e.g. who stamped it and when. */
  note?: string;
  /** Degrees. Keep between -10 and 10. */
  rotate?: number;
  /** Plays the stamp-slam entrance. Remount (change key) to replay. */
  slam?: boolean;
  className?: string;
}

/**
 * The signature motif: a double-ruled rubber stamp, the mark a person puts on a checked order.
 * Reserve it for outcomes (Onaylandı, Fake sipariş, Teslim edildi), one per view; never as decoration.
 * Colour follows the band through text-ok / text-bad, so it stays legible on ink, yellow and white.
 */
export function RubberStamp({ children, tone = "ok", size = "md", note, rotate = -6, slam, className }: RubberStampProps) {
  return (
    <span
      style={{ "--stamp-rotate": `${rotate}deg`, transform: `rotate(${rotate}deg)` } as React.CSSProperties}
      className={cn(
        "inline-flex flex-col items-center rounded-[6px] border-double border-current leading-none whitespace-nowrap select-none",
        tones[tone],
        sizes[size],
        slam && "animate-stamp",
        className
      )}
    >
      <span className="type-stamp">{children}</span>
      {note && <span className="text-[0.5em] font-semibold tracking-[0.02em] opacity-90">{note}</span>}
    </span>
  );
}
