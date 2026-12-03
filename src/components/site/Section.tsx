import { cn } from "@/lib/utils";
import { Container } from "./Container";

// Colour bands. "signal" and "label" re-theme every token inside them (see .band-* in theme.css), so children
// keep using bg-bg / text-fg / border-line and adapt. Rhythm: ink → signal or label → ink; never two light bands
// in a row, at most two signal bands per page.
const backgrounds = {
  /** Ink. The default page ground. */
  default: "",
  /** Ink, one step lifted. Separates two neighbouring ink sections. */
  raised: "border-y border-line bg-surface-1",
  /** Drenched signal yellow. Big statements, the product story, final CTA. */
  signal: "band-signal bg-bg text-fg",
  /** Label white. Dense reading: tables, pricing, FAQ. */
  label: "band-label bg-bg text-fg",
};

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  background?: keyof typeof backgrounds;
  /** false renders children full-bleed, without the Container. */
  contained?: boolean;
  className?: string;
  containerClassName?: string;
}

export function Section({ id, children, background = "default", contained = true, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn("relative py-[clamp(72px,10vw,140px)]", backgrounds[background], className)}>
      {contained ? <Container className={containerClassName}>{children}</Container> : children}
    </section>
  );
}
