import { cn } from "@/lib/utils";

const layouts = {
  // Default: title with the lead stacked below.
  left: "flex flex-col gap-4",
  // Title left, lead right on desktop. Use sparingly, not as the default rhythm.
  split: "grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end md:gap-8",
  center: "flex flex-col items-center gap-4 text-center",
};

interface SectionHeaderProps {
  title: string;
  lead?: string;
  align?: keyof typeof layouts;
  /** Extra content under the lead, e.g. buttons. */
  children?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, lead, align = "left", children, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-[clamp(32px,4.5vw,56px)]", layouts[align], className)}>
      <h2 className="max-w-[22ch] text-[clamp(30px,calc(2.4vw+10px),48px)] leading-[1.05] font-semibold tracking-[-0.025em] text-fg">{title}</h2>
      {(lead || children) && (
        <div className={cn("flex flex-col gap-6", align === "center" && "items-center")}>
          {lead && <p className="max-w-[60ch] text-base leading-relaxed text-fg-muted lg:text-[17px]">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
