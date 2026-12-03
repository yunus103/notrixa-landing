import { cn } from "@/lib/utils";

const layouts = {
  // Default: title with the lead stacked below.
  left: "flex flex-col gap-5",
  // Title left, lead right on desktop. Use sparingly, not as the default rhythm.
  split: "grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end md:gap-10",
  center: "flex flex-col items-center gap-5 text-center",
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
    <div className={cn("mb-[clamp(36px,5vw,64px)]", layouts[align], className)}>
      <h2 className="type-h2 max-w-[20ch] text-fg">{title}</h2>
      {(lead || children) && (
        <div className={cn("flex flex-col gap-6", align === "center" && "items-center")}>
          {lead && <p className="type-lead max-w-[60ch] text-fg-muted">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
