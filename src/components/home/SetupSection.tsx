import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { MonoLabel } from "@/components/site/MonoLabel";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/utils";
import type { Carrier, Integration, SanityImage as SanityImageData, SetupSection as SetupSectionData } from "@/types";

export function SetupSection({ data }: { data: SetupSectionData }) {
  const steps = data.steps ?? [];
  const integrations = data.integrations ?? [];
  const carriers = data.carriers ?? [];

  return (
    <Section id="entegrasyonlar" className="pb-[clamp(48px,6vw,88px)]">
      <SectionHeader title={data.title} lead={data.intro} />

      {steps.length > 0 && (
        <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <li key={step._key} className="relative flex gap-5 md:flex-col md:gap-6">
              {/* Connector: vertical on mobile (left rail), horizontal on desktop (to the next node) */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-12 bottom-[-1.5rem] left-5 w-px bg-line-strong md:top-5 md:right-[-1rem] md:bottom-auto md:left-14 md:h-px md:w-auto md:bg-[linear-gradient(90deg,var(--line-strong),var(--line))]"
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "relative grid size-10 shrink-0 place-items-center rounded-full border font-mono text-sm",
                  i === steps.length - 1 ? "border-accent/60 bg-accent-soft text-[#9db6ff]" : "border-line-strong bg-surface-2 text-fg-muted"
                )}
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-1.5 md:pt-0 md:pr-6">
                <h3 className="text-lg font-semibold tracking-[-0.015em] sm:text-xl">{step.title}</h3>
                {step.description && <p className="mt-2.5 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{step.description}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}

      {(integrations.length > 0 || data.setupNote || carriers.length > 0) && (
        <div className="mt-[clamp(40px,5vw,72px)] overflow-hidden rounded-3xl border border-line bg-surface-1">
          {(integrations.length > 0 || data.setupNote) && (
            <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:p-10">
              <div>
                {data.integrationsTitle && (
                  <h3 className="text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em]">{data.integrationsTitle}</h3>
                )}
                {data.setupNote && (
                  <p className="mt-4 rounded-xl border border-accent/20 bg-accent/[0.06] px-4 py-3.5 text-base leading-relaxed text-fg/90 sm:px-5 sm:py-4 sm:text-[17px]">{data.setupNote}</p>
                )}
              </div>
              {integrations.length > 0 && (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {integrations.map((item) => (
                    <IntegrationTile key={item._key} item={item} soonLabel={data.soonLabel} />
                  ))}
                </ul>
              )}
            </div>
          )}

          {carriers.length > 0 && <CarrierMarquee carriers={carriers} title={data.carriersTitle} note={data.carriersNote} />}
        </div>
      )}
    </Section>
  );
}

// Logos are flattened to one light tone so mixed brand colours read as a calm, even row on the dark surface.
const monoLogo = "brightness-0 invert";

/**
 * Size a logo by visual area rather than height: a wide wordmark at a fixed
 * height dwarfs a compact one. Height is clamped so extreme ratios stay sane.
 */
function logoSize(logo: SanityImageData, area: number, minH: number, maxH: number) {
  const ratio = logo.asset.metadata?.dimensions?.aspectRatio ?? 3;
  const height = Math.min(maxH, Math.max(minH, Math.sqrt(area / ratio)));
  return { width: Math.round(height * ratio), height: Math.round(height) };
}

function MonoLogo({ logo, alt, area, className }: { logo: SanityImageData; alt: string; area: number; className?: string }) {
  const size = logoSize(logo, area, 22, 40);
  return (
    // max-w-full on the wrapper: a logo wider than its slot scales down instead of overflowing.
    <span className="block max-w-full" style={{ width: size.width }}>
      <SanityImage
        image={logo}
        alt={alt}
        width={size.width * 2}
        height={size.height * 2}
        fit="max"
        noBlur
        className={cn("block h-auto w-full object-contain transition-opacity duration-200", monoLogo, className)}
      />
    </span>
  );
}

function IntegrationTile({ item, soonLabel }: { item: Integration; soonLabel?: string }) {
  const soon = item.status === "soon";

  return (
    <li
      className={cn(
        "group relative flex h-24 items-center justify-center rounded-xl border px-4 transition-colors sm:h-28",
        soon ? "border-dashed border-white/20 bg-surface-2/40" : "border-line bg-surface-2 hover:border-line-strong"
      )}
    >
      {item.logo?.asset ? (
        <MonoLogo logo={item.logo} alt={item.name} area={4800} className={soon ? "opacity-45" : "opacity-80 group-hover:opacity-100"} />
      ) : (
        <span className={cn("text-[clamp(17px,1.6vw,21px)] font-semibold tracking-[-0.02em]", soon ? "text-fg-muted" : "text-fg")}>
          {item.name}
        </span>
      )}
      {soon && <MonoLabel className="absolute top-2.5 right-2.5 border-white/20 text-fg-muted">{soonLabel}</MonoLabel>}
    </li>
  );
}

function CarrierMarquee({ carriers, title, note }: { carriers: Carrier[]; title?: string; note?: string }) {
  return (
    <div className="flex flex-col gap-4 border-t border-line bg-surface-2/40 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
      {(title || note) && (
        <div className="flex-none lg:w-[min(30%,320px)]">
          {title && <p className="text-[15px] font-medium text-fg">{title}</p>}
          {note && <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">{note}</p>}
        </div>
      )}
      <div className="marquee min-w-0 flex-1" style={{ "--marquee-duration": `${Math.max(carriers.length * 4, 28)}s` } as React.CSSProperties}>
        <ul className="marquee-track items-center gap-10 pr-10">
          {[...carriers, ...carriers].map((carrier, i) => (
            <li key={`${carrier._key}-${i}`} aria-hidden={i >= carriers.length || undefined} className="flex h-10 flex-none items-center">
              {carrier.logo?.asset ? (
                <MonoLogo logo={carrier.logo} alt={carrier.name} area={3900} className="opacity-80 hover:opacity-100" />
              ) : (
                <span className="text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap text-fg/80 transition-colors duration-200 hover:text-fg">
                  {carrier.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
