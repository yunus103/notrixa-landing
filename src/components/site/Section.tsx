import { cn } from "@/lib/utils";
import { Container } from "./Container";

// Flat tones only. Alternate default/raised between neighbouring sections for rhythm.
// "spot" is a legacy key kept for compatibility; it renders like default.
const backgrounds = {
  default: "",
  raised: "border-y border-line bg-surface-1",
  spot: "",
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
