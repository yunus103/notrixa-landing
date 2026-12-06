import { cn } from "@/lib/utils";
import { Container } from "./Container";

// Colour bands. "ink" and "white" re-theme every token inside them (see .band-* in theme.css), so children keep
// using bg-bg / text-fg / border-line and adapt. Paper carries most of the page; at most two ink bands per page.
const backgrounds = {
  /** Paper. The default page ground. */
  default: "",
  /** Paper, one step darker. Separates two neighbouring paper sections. */
  raised: "border-y border-line bg-surface-1",
  /** Ink. The product (panel) and the final CTA. */
  ink: "band-ink bg-bg text-fg",
  /** White. Dense reading: tables, pricing, FAQ. */
  white: "band-white bg-bg text-fg",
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
