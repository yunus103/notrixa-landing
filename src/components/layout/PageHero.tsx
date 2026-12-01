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

/** Shared header for inner pages: breadcrumbs, h1, lead, on the night spotlight with a faint grid. */
export function PageHero({ title, subtitle, backgroundImage, breadcrumbs, children, compact, contentClassName, className }: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden border-b border-line bg-spot", className)}>
      {backgroundImage?.asset && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <SanityImage image={backgroundImage} fill sizes="100vw" quality={80} className="object-cover opacity-25" priority />
          <div className="absolute inset-0 bg-linear-to-b from-bg/40 via-bg/70 to-bg" />
        </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[64px_64px] bg-position-[center_top] [mask-image:radial-gradient(70%_90%_at_50%_0%,#000_20%,transparent_75%)]"
      />

      <Container className="pt-[clamp(40px,6vw,88px)] pb-[clamp(44px,6.5vw,96px)]">
        <div className={contentClassName}>
          <Breadcrumbs items={breadcrumbs} className="mb-[clamp(28px,4vw,48px)]" />
          <h1
            className={cn(
              "text-chrome pb-[0.08em] font-semibold text-balance",
              compact
                ? "text-[clamp(30px,4.2vw,52px)] leading-[1.08] tracking-[-0.035em]"
                : "max-w-[22ch] text-[clamp(36px,5.4vw,72px)] leading-[1.03] tracking-[-0.04em]"
            )}
          >
            {title}
          </h1>
          {subtitle && <p className="mt-5 max-w-[60ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-pretty text-fg-muted">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
