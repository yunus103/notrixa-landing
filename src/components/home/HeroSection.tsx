import { ButtonLink } from "@/components/site/ButtonLink";
import { SanityImage } from "@/components/ui/SanityImage";
import { HeroTicket } from "./HeroTicket";
import type { HeroSection as HeroData, Integration, Scenario } from "@/types";

function Highlighted({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, ...after] = text.split(highlight);
  return (
    <>
      {before}
      <mark className="text-tape">{highlight}</mark>
      {after.join(highlight)}
    </>
  );
}

interface HeroSectionProps {
  hero?: HeroData;
  integrations?: Integration[];
  scenario: Scenario;
  stageNames: string[];
}

export function HeroSection({ hero, integrations = [], scenario, stageNames }: HeroSectionProps) {
  if (!hero) return null;

  return (
    <section className="grid border-b border-ink lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      <div className="flex flex-col justify-between gap-14 px-5 pt-12 pb-10 sm:px-8 md:px-10 lg:border-r lg:border-ink lg:pt-20 lg:pb-12 xl:px-14 xl:pt-24">
        <div>
          <h1 className="max-w-[17ch] text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.03em] sm:text-[3.4rem] xl:text-[4.25rem]">
            <Highlighted text={hero.title} highlight={hero.titleHighlight} />
          </h1>
          {hero.subtitle && <p className="mt-7 max-w-[54ch] text-[17px] leading-relaxed text-ink-2 sm:text-lg">{hero.subtitle}</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            {hero.primaryButton && <ButtonLink button={hero.primaryButton} variant="primary" arrow />}
            {hero.secondaryButton && <ButtonLink button={hero.secondaryButton} variant="secondary" />}
          </div>
        </div>

        {integrations.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-rule pt-6">
            {hero.integrationsLabel && <p className="text-sm text-ink-2">{hero.integrationsLabel}</p>}
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {integrations.map((item) => (
                <li key={item._key} className="flex items-center gap-2">
                  {item.logo?.asset ? (
                    <SanityImage image={item.logo} alt={item.name} width={160} height={48} fit="max" className="h-6 w-auto object-contain" />
                  ) : (
                    <span className="text-[17px] font-semibold tracking-[-0.01em]">{item.name}</span>
                  )}
                  {item.status === "soon" && (
                    <span className="rounded-[2px] border border-rule px-1.5 py-0.5 font-mono text-[10px] text-ink-2 uppercase">Yakında</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center bg-paper-2 bg-ledger px-5 pt-10 pb-16 sm:px-8 lg:px-10 lg:py-16 xl:px-14">
        <HeroTicket scenario={scenario} stageNames={stageNames} />
      </div>
    </section>
  );
}
