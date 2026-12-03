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

/** Shared header for inner pages: a calm band with breadcrumbs, h1 and lead. */
export function PageHero({ title, subtitle, backgroundImage, breadcrumbs, children, compact, contentClassName, className }: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden border-b border-line bg-surface-1", className)}>
      {backgroundImage?.asset && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <SanityImage image={backgroundImage} fill sizes="100vw" quality={80} className="object-cover opacity-25" priority />
          <div className="absolute inset-0 bg-linear-to-b from-bg/40 via-bg/70 to-bg" />
        </div>
      )}
      <Container className="pt-[clamp(32px,5vw,64px)] pb-[clamp(40px,5.5vw,72px)]">
        <div className={contentClassName}>
          <Breadcrumbs items={breadcrumbs} className="mb-[clamp(24px,3.5vw,40px)]" />
          <h1
            className={cn(
              "font-semibold tracking-[-0.022em] text-balance text-fg",
              compact
                ? "text-[clamp(30px,3.6vw,44px)] leading-[1.1]"
                : "max-w-[24ch] text-[clamp(34px,4vw,52px)] leading-[1.06]"
            )}
          >
            {title}
          </h1>
          {subtitle && <p className="mt-5 max-w-[60ch] text-[clamp(16px,1.25vw,18px)] leading-relaxed text-pretty text-fg-muted">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
