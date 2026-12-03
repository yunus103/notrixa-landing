import { SanityImage } from "@/components/ui/SanityImage";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/site/Container";
import { cn } from "@/lib/utils";
import type { SanityImage as SanityImageType, BreadcrumbItem } from "@/types";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: SanityImageType;
  breadcrumbs?: BreadcrumbItem[];
  /** Extra content under the lead, e.g. article meta or buttons. */
  children?: React.ReactNode;
  /** Smaller title for long headings such as article titles. */
  compact?: boolean;
  /** Width/alignment of the text block, e.g. to line up with a narrow article body. */
  contentClassName?: string;
  className?: string;
}

/** Shared header for inner pages: the drenched yellow band of the home hero, with breadcrumbs, h1 and lead. */
export function PageHero({ title, subtitle, backgroundImage, breadcrumbs, children, compact, contentClassName, className }: PageHeroProps) {
  return (
    <section className={cn("band-signal relative isolate overflow-x-clip bg-bg text-fg", className)}>
      {/* A photo would fight the yellow, so it is printed into it: greyscale, multiplied, faint. No gradient scrim. */}
      {backgroundImage?.asset && (
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <SanityImage image={backgroundImage} fill sizes="100vw" quality={70} className="object-cover opacity-[0.14] mix-blend-multiply grayscale" priority />
        </div>
      )}
      <Container className="pt-[clamp(28px,4.5vw,56px)] pb-[clamp(48px,7vw,104px)]">
        <div className={contentClassName}>
          <Breadcrumbs items={breadcrumbs} className="mb-[clamp(28px,4vw,48px)]" />
          <h1 className={cn("text-fg", compact ? "type-h2 max-w-[24ch]" : "type-h1 max-w-[18ch]")}>{title}</h1>
          {subtitle && <p className="type-lead mt-6 max-w-[56ch] text-pretty text-fg-muted">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
