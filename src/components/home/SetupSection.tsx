import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Station } from "@/components/site/Station";
import { MonoLabel } from "@/components/site/MonoLabel";
import { MarqueeTrack } from "@/components/site/MarqueeTrack";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/utils";
import { monoLogoClass } from "@/components/site/monoLogo";
import type { Carrier, Integration, SanityImage as SanityImageData, SetupSection as SetupSectionData } from "@/types";

export function SetupSection({ data }: { data: SetupSectionData }) {
  const steps = data.steps ?? [];
  const integrations = data.integrations ?? [];
  const carriers = data.carriers ?? [];

  return (
    <Section id="entegrasyonlar" background="raised">
      <SectionHeader title={data.title} lead={data.intro} />

      {steps.length > 0 && (
        // A short branch line: three stations of stage 1, joined by the line. Vertical on mobile, horizontal from md.
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={step._key} className="relative min-w-0 pl-10 md:pt-12 md:pl-0">
                <Station stage={1} kind={last ? "terminal" : "stop"} reached={!last} className="absolute top-1 left-0 md:top-0" />
                {!last && (
                  <span
                    aria-hidden
                    className="absolute top-6 bottom-[-44px] left-[8.5px] w-[3px] bg-stage-1 md:top-[8.5px] md:right-[-2rem] md:bottom-auto md:left-5 md:h-[3px] md:w-auto"
                  />
                )}
                <h3 className="type-h3 text-fg">{step.title}</h3>
                {step.description && <p className="mt-2.5 max-w-[42ch] text-[15.5px] leading-relaxed text-fg-muted">{step.description}</p>}
              </li>
            );
          })}
        </ol>
      )}

      {(integrations.length > 0 || data.setupNote) && (
        <div className="mt-[clamp(48px,6vw,88px)] grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div>
            {data.integrationsTitle && <h3 className="type-h3 text-fg">{data.integrationsTitle}</h3>}
            {data.setupNote && <p className="mt-3 max-w-[52ch] text-[15.5px] leading-relaxed text-fg-muted">{data.setupNote}</p>}
          </div>
          {integrations.length > 0 && (
            // Hairline grid: every cell draws its left edge 1px outside itself; overflow-hidden clips the outer column's edge.
            <ul className="grid grid-cols-2 overflow-hidden border-t border-line-strong sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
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

/**
 * Size a logo by visual area rather than height: a wide wordmark at a fixed
 * height dwarfs a compact one. Height is clamped so extreme ratios stay sane.
 */
function logoSize(logo: SanityImageData, area: number, minH: number, maxH: number) {
  const ratio = logo.asset.metadata?.dimensions?.aspectRatio ?? 3;
  const height = Math.min(maxH, Math.max(minH, Math.sqrt(area / ratio)));
  return { width: Math.round(height * ratio), height: Math.round(height) };
}

interface MonoLogoProps {
  logo: SanityImageData;
  alt: string;
  area: number;
  keepWhiteDetails?: boolean;
  className?: string;
}

function MonoLogo({ logo, alt, area, keepWhiteDetails, className }: MonoLogoProps) {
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
        className={cn("block h-auto w-full object-contain", monoLogoClass(keepWhiteDetails), className)}
      />
    </span>
  );
}

function IntegrationTile({ item, soonLabel }: { item: Integration; soonLabel?: string }) {
  const soon = item.status === "soon";

  return (
    <li className="relative -ml-px flex h-20 items-center justify-center border-b border-l border-line px-4 sm:h-24">
      {item.logo?.asset ? (
        <MonoLogo logo={item.logo} alt={item.name} area={4800} keepWhiteDetails={item.keepWhiteDetails} className={soon ? "opacity-40" : "opacity-80"} />
      ) : (
        <span className={cn("text-[clamp(17px,1.6vw,21px)] font-extrabold tracking-[-0.02em]", soon ? "text-fg-faint" : "text-fg")}>
          {item.name}
        </span>
      )}
      {soon && <MonoLabel className="absolute top-2.5 right-2.5">{soonLabel}</MonoLabel>}
    </li>
  );
}

function CarrierMarquee({ carriers, title, note }: { carriers: Carrier[]; title?: string; note?: string }) {
  return (
    <div className="mt-[clamp(32px,4vw,48px)] flex flex-col gap-4 border-t border-line-strong pt-6 lg:flex-row lg:items-center lg:gap-10">
      {(title || note) && (
        <div className="flex-none lg:w-[min(30%,320px)]">
          {title && <p className="text-[16px] font-bold text-fg">{title}</p>}
          {note && <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">{note}</p>}
        </div>
      )}
      <div className="marquee min-w-0 flex-1" style={{ "--marquee-duration": `${Math.max(carriers.length * 4, 28)}s` } as React.CSSProperties}>
        <MarqueeTrack className="items-center gap-10 pr-10">
          {[...carriers, ...carriers].map((carrier, i) => (
            <li key={`${carrier._key}-${i}`} aria-hidden={i >= carriers.length || undefined} className="flex h-10 flex-none items-center">
              {carrier.logo?.asset ? (
                <MonoLogo logo={carrier.logo} alt={carrier.name} area={3900} className="opacity-70" />
              ) : (
                <span className="text-[17px] font-extrabold tracking-[-0.01em] whitespace-nowrap text-fg-muted">
                  {carrier.name}
                </span>
              )}
            </li>
          ))}
        </MarqueeTrack>
      </div>
    </div>
  );
}
