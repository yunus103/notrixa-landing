import { ButtonLink } from "@/components/site/ButtonLink";
import { Container } from "@/components/site/Container";
import { MonoLabel } from "@/components/site/MonoLabel";
import { SanityImage } from "@/components/ui/SanityImage";
import { HeroWindow } from "./hero/HeroWindow";
import type { HeroSection as HeroData, Integration } from "@/types";

// Turkish typesetting rule: a word of 1–3 letters ("biz", "ve", "bu") never ends a line alone,
// so it is glued to the next word with a no-break space. Balance alone left "arıyoruz," orphaned.
const NBSP = String.fromCharCode(0xa0);
const glueShortWords = (text: string) => text.replace(/(^|\s)(\S{1,3}) (?=\S)/g, `$1$2${NBSP}`);

function Highlighted({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{glueShortWords(text)}</>;
  const [before, ...after] = text.split(highlight);
  return (
    <>
      {glueShortWords(before)}
      <span className="text-chrome">{glueShortWords(highlight)}</span>
      {glueShortWords(after.join(highlight))}
    </>
  );
}

// Logos render as light silhouettes; a missing logo falls back to a wordmark tile of the same height.
function IntegrationLogo({ item }: { item: Integration }) {
  return item.logo?.asset ? (
    <SanityImage
      image={item.logo}
      alt={item.name}
      width={240}
      height={64}
      fit="max"
      sizes="120px"
      noBlur
      className="h-6 w-auto max-w-[120px] object-contain brightness-0 invert"
    />
  ) : (
    <span className="flex h-6 items-center text-[15px] font-semibold tracking-[-0.01em]">{item.name}</span>
  );
}

interface HeroSectionProps {
  hero?: HeroData;
  integrations?: Integration[];
  soonLabel?: string;
}

// xl+: copy on the left, product window on the right, sized from the viewport height so the
// whole hero fits one 14" laptop screen. Below xl: copy, window, integrations stacked.
export function HeroSection({ hero, integrations = [], soonLabel }: HeroSectionProps) {
  if (!hero) return null;

  return (
    <section className="relative overflow-x-clip bg-spot pt-6 pb-[clamp(48px,7vw,80px)] sm:pt-10 xl:pt-7 xl:pb-16">
      <Container>
        <div className="grid gap-y-8 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-rows-[auto_1fr] xl:gap-x-12 xl:gap-y-6">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-x-12 xl:block">
            <h1 className="max-w-[22ch] text-[clamp(30px,8vw,44px)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance md:text-[clamp(36px,4.96vw,52px)] lg:max-w-none xl:text-[clamp(40px,3.4vw,56px)] xl:[@media(max-height:800px)]:text-[clamp(38px,3.2vw,48px)]">
              <Highlighted text={hero.title} highlight={hero.titleHighlight} />
            </h1>
            <div className="xl:mt-5 xl:[@media(max-height:800px)]:mt-4">
              {hero.subtitle && (
                <p className="max-w-[58ch] text-[15px] leading-relaxed text-fg-muted sm:text-base xl:text-[16.5px] xl:[@media(max-height:800px)]:text-[15.5px]">
                  {hero.subtitle}
                </p>
              )}
              {(hero.primaryButton || hero.secondaryButton) && (
                <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap xl:[@media(max-height:800px)]:mt-5">
                  {hero.primaryButton && <ButtonLink button={hero.primaryButton} variant="primary" arrow className="w-full min-[420px]:w-auto" />}
                  {hero.secondaryButton && <ButtonLink button={hero.secondaryButton} variant="secondary" className="w-full min-[420px]:w-auto" />}
                </div>
              )}
            </div>
          </div>

          <HeroWindow
            sampleNote={hero.sampleDataNote}
            className="xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:h-[clamp(440px,calc(100svh-var(--header-h)-64px),580px)]"
          />

          {integrations.length > 0 && (
            <div className="mt-2 xl:col-start-1 xl:row-start-2 xl:mt-0 xl:self-end">
              {hero.integrationsLabel && <p className="mb-3 text-[13px] text-fg-faint">{hero.integrationsLabel}</p>}
              <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-fg">
                {integrations.map((item) => (
                  <li key={item._key} className="flex items-center gap-2 opacity-55 transition-opacity duration-200 hover:opacity-100">
                    <IntegrationLogo item={item} />
                    {item.status === "soon" && <MonoLabel>{soonLabel}</MonoLabel>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
