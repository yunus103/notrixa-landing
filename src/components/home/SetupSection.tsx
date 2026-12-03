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
    <Section id="entegrasyonlar" background="raised">
      <SectionHeader title={data.title} lead={data.intro} />

      {steps.length > 0 && (
        <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <li key={step._key} className="relative flex gap-5 md:flex-col md:gap-5">
              {/* Connector: vertical on mobile (left rail), horizontal on desktop (to the next node) */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-11 bottom-[-1.5rem] left-[17px] w-px bg-line-strong md:top-[17px] md:right-[-1rem] md:bottom-auto md:left-12 md:h-px md:w-auto"
                />
              )}
              <span
                aria-hidden
                className="relative grid size-9 shrink-0 place-items-center rounded-full border border-line-strong bg-surface-1 text-sm font-medium text-fg tabular-nums"
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-1 md:pt-0 md:pr-6">
                <h3 className="text-lg font-semibold tracking-[-0.01em] sm:text-xl">{step.title}</h3>
                {step.description && <p className="mt-2.5 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{step.description}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}

      {(integrations.length > 0 || data.setupNote) && (
        <div className="mt-[clamp(48px,6vw,88px)] grid gap-8 border-t border-line pt-[clamp(32px,4vw,48px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div>
            {data.integrationsTitle && <h3 className="text-lg font-semibold tracking-[-0.01em] sm:text-xl">{data.integrationsTitle}</h3>}
            {data.setupNote && <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-fg-muted">{data.setupNote}</p>}
          </div>
          {integrations.length > 0 && (
            // Hairline grid: every cell draws its left edge 1px outside itself; overflow-hidden clips the outer column's edge.
            <ul className="grid grid-cols-2 overflow-hidden border-t border-line sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {integrations.map((item) => (
                <IntegrationTile key={item._key} item={item} soonLabel={data.soonLabel} />
              ))}
            </ul>
          )}
        </div>
      )}

      {carriers.length > 0 && <CarrierMarquee carriers={carriers} title={data.carriersTitle} note={data.carriersNote} />}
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
        className={cn("block h-auto w-full object-contain", monoLogo, className)}
      />
    </span>
  );
}

function IntegrationTile({ item, soonLabel }: { item: Integration; soonLabel?: string }) {
  const soon = item.status === "soon";

  return (
    <li className="relative -ml-px flex h-20 items-center justify-center border-b border-l border-line px-4 sm:h-24">
      {item.logo?.asset ? (
        <MonoLogo logo={item.logo} alt={item.name} area={4800} className={soon ? "opacity-40" : "opacity-80"} />
      ) : (
        <span className={cn("text-[clamp(17px,1.6vw,21px)] font-semibold tracking-[-0.02em]", soon ? "text-fg-muted" : "text-fg")}>
          {item.name}
        </span>
      )}
      {soon && <MonoLabel className="absolute top-2.5 right-2.5">{soonLabel}</MonoLabel>}
    </li>
  );
}

function CarrierMarquee({ carriers, title, note }: { carriers: Carrier[]; title?: string; note?: string }) {
  return (
    <div className="mt-[clamp(32px,4vw,48px)] flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:items-center lg:gap-10">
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
                <MonoLogo logo={carrier.logo} alt={carrier.name} area={3900} className="opacity-70" />
              ) : (
                <span className="text-[17px] font-semibold tracking-[-0.01em] whitespace-nowrap text-fg-muted">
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
