import { ButtonLink } from "@/components/site/ButtonLink";
import { Container } from "@/components/site/Container";
import { MonoLabel } from "@/components/site/MonoLabel";
import { SanityImage } from "@/components/ui/SanityImage";
import { HeroStage } from "./hero/HeroStage";
import { HeroTicker } from "./hero/HeroTicker";
import type { HeroSection as HeroData, Integration } from "@/types";

// Turkish typesetting rule: a word of 1–3 letters ("biz", "ve", "bu") never ends a line alone,
// so it is glued to the next word with a no-break space. Balance alone left "arıyoruz," orphaned.
const NBSP = String.fromCharCode(0xa0);
const glueShortWords = (text: string) => text.replace(/(^|\s)(\S{1,3}) (?=\S)/g, `$1$2${NBSP}`);

// Logos render as ink silhouettes on the yellow band; a missing logo falls back to a wordmark tile of the same height.
function IntegrationLogo({ item }: { item: Integration }) {
  return item.logo?.asset ? (
    <SanityImage
      image={item.logo}
      alt={item.name}
      // Request the logo at its own aspect ratio: a fixed box makes the CDN crop wide wordmarks.
      width={Math.round(48 * (item.logo.asset.metadata?.dimensions?.aspectRatio ?? 3))}
      height={48}
      fit="max"
      sizes="140px"
      noBlur
      className="h-6 w-auto max-w-[140px] object-contain brightness-0"
    />
  ) : (
    <span className="flex h-6 items-center text-[16px] font-extrabold tracking-[-0.01em]">{item.name}</span>
  );
}

interface HeroSectionProps {
  hero?: HeroData;
  integrations?: Integration[];
  soonLabel?: string;
}

// The yellow band. xl+: headline column left, label stack right, both sized from the viewport height so the
// stack and the ticker fit one 14" laptop screen (1280×680). Below xl: copy, stack, integrations stacked.
export function HeroSection({ hero, integrations = [], soonLabel }: HeroSectionProps) {
  if (!hero) return null;

  return (
    <section className="band-signal relative overflow-x-clip bg-bg text-fg">
      <Container className="grid gap-y-12 pt-8 pb-16 sm:pt-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.98fr)] xl:grid-rows-[auto_1fr] xl:gap-x-16 xl:gap-y-6 xl:pt-[clamp(20px,4.5svh,56px)] xl:pb-[clamp(36px,6svh,64px)]">
        <div>
          <h1 className="type-display max-w-[17ch] text-fg xl:max-w-none">{glueShortWords(hero.title)}</h1>
          {hero.subtitle && <p className="type-lead mt-6 max-w-[52ch] text-fg-muted xl:[@media(max-height:760px)]:mt-4">{hero.subtitle}</p>}
          {(hero.primaryButton || hero.secondaryButton) && (
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap xl:[@media(max-height:760px)]:mt-6">
              {hero.primaryButton && <ButtonLink button={hero.primaryButton} variant="primary" size="lg" arrow className="w-full min-[420px]:w-auto" />}
              {hero.secondaryButton && <ButtonLink button={hero.secondaryButton} variant="secondary" size="lg" className="w-full min-[420px]:w-auto" />}
            </div>
          )}
        </div>

        <HeroStage
          sampleNote={hero.sampleDataNote}
          className="h-[clamp(430px,122vw,540px)] sm:h-[560px] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:h-[clamp(430px,calc(100svh-var(--header-h)-150px),600px)]"
        />

        {integrations.length > 0 && (
          <div className="xl:col-start-1 xl:row-start-2 xl:self-end">
            {hero.integrationsLabel && <p className="mb-3 text-[13px] font-medium text-fg-muted">{hero.integrationsLabel}</p>}
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-fg">
              {integrations.map((item) => (
                <li key={item._key} className="flex items-center gap-2">
                  <IntegrationLogo item={item} />
                  {item.status === "soon" && <MonoLabel>{soonLabel}</MonoLabel>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
      <HeroTicker />
    </section>
  );
}
