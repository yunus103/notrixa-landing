import { ButtonLink } from "@/components/site/ButtonLink";
import { Container } from "@/components/site/Container";
import { MonoLabel } from "@/components/site/MonoLabel";
import { SanityImage } from "@/components/ui/SanityImage";
import { HeroWindow } from "./hero/HeroWindow";
import type { HeroSection as HeroData, Integration } from "@/types";

function Highlighted({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, ...after] = text.split(highlight);
  return (
    <>
      {before}
      <span className="text-chrome">{highlight}</span>
      {after.join(highlight)}
    </>
  );
}

interface HeroSectionProps {
  hero?: HeroData;
  integrations?: Integration[];
  soonLabel?: string;
}

export function HeroSection({ hero, integrations = [], soonLabel }: HeroSectionProps) {
  if (!hero) return null;

  return (
    <section className="relative overflow-x-clip bg-spot pt-[clamp(48px,8vw,112px)] pb-6 xl:pb-0">
      <Container>
        <div className="grid gap-7 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] xl:items-end xl:gap-[clamp(28px,4vw,64px)]">
          <h1 className="max-w-[14ch] text-[clamp(36px,6.2vw,88px)] leading-[1] font-semibold tracking-[-0.045em] text-balance xl:leading-[0.98]">
            <Highlighted text={hero.title} highlight={hero.titleHighlight} />
          </h1>
          <div>
            {hero.subtitle && (
              <p className="max-w-[46ch] text-base leading-relaxed text-fg-muted sm:text-[17px] xl:text-[18.5px]">{hero.subtitle}</p>
            )}
            {(hero.primaryButton || hero.secondaryButton) && (
              <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap">
                {hero.primaryButton && <ButtonLink button={hero.primaryButton} variant="primary" arrow className="w-full min-[420px]:w-auto" />}
                {hero.secondaryButton && <ButtonLink button={hero.secondaryButton} variant="secondary" className="w-full min-[420px]:w-auto" />}
              </div>
            )}
          </div>
        </div>

        {integrations.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-fg-faint sm:gap-x-[26px]">
            {hero.integrationsLabel && <p>{hero.integrationsLabel}</p>}
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-[26px]">
              {integrations.map((item) => (
                <li key={item._key} className="flex items-center gap-1.5">
                  {item.logo?.asset ? (
                    <SanityImage image={item.logo} alt={item.name} width={160} height={48} fit="max" className="h-5 w-auto object-contain opacity-80" />
                  ) : (
                    <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg-muted">{item.name}</span>
                  )}
                  {item.status === "soon" && <MonoLabel>{soonLabel}</MonoLabel>}
                </li>
              ))}
            </ul>
          </div>
        )}

        <HeroWindow sampleNote={hero.sampleDataNote} />
      </Container>
      {/* Fades the bottom of the product window into the page, as in the prototype. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-[clamp(80px,10vw,140px)] bg-linear-to-b from-transparent to-bg xl:block" />
    </section>
  );
}
