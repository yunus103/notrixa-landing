import { cn } from "@/lib/utils";

const layouts = {
  // Title left, lead right on desktop (prototype default)
  split: "grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end md:gap-8",
  left: "flex flex-col gap-5",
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

export function SectionHeader({ title, lead, align = "split", children, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-[clamp(36px,5vw,64px)]", layouts[align], className)}>
      <h2 className="max-w-[18ch] text-[clamp(30px,4vw,54px)] leading-[1.04] font-semibold tracking-[-0.035em]">{title}</h2>
      {(lead || children) && (
        <div className={cn("flex flex-col gap-6", align === "center" && "items-center")}>
          {lead && <p className="max-w-[46ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
