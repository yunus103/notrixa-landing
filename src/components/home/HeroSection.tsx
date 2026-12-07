import { ButtonLink } from "@/components/site/ButtonLink";
import { Container } from "@/components/site/Container";
import { MonoLabel } from "@/components/site/MonoLabel";
import { monoLogoClass } from "@/components/site/monoLogo";
import { cn } from "@/lib/utils";
import { SanityImage } from "@/components/ui/SanityImage";
import { HeroNetwork } from "./hero/HeroNetwork";
import type { HeroSection as HeroData, Integration } from "@/types";

// Turkish typesetting rule: a word of 1–3 letters ("biz", "ve", "bu") never ends a line alone,
// so it is glued to the next word with a no-break space. Balance alone left "arıyoruz," orphaned.
const NBSP = String.fromCharCode(0xa0);
const glueShortWords = (text: string) => text.replace(/(^|\s)(\S{1,3}) (?=\S)/g, `$1$2${NBSP}`);

// The highlighted words get a thick carmine (stage 3) rule. skip-ink off so ç/ş/ğ don't break it.
function HeroTitle({ title, highlight }: { title: string; highlight?: string }) {
  const text = glueShortWords(title);
  const mark = highlight ? glueShortWords(highlight) : "";
  const at = mark ? text.indexOf(mark) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="underline decoration-stage-3 decoration-[0.13em] underline-offset-[0.07em] [text-decoration-skip-ink:none]">{mark}</span>
      {text.slice(at + mark.length)}
    </>
  );
}

// Logos render as single-colour silhouettes; a missing logo falls back to a wordmark of the same height.
// Above the fold on desktop, so loaded eagerly.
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
      priority
      className={cn("h-6 w-auto max-w-[140px] object-contain", monoLogoClass(item.keepWhiteDetails))}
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

// lg+: headline left, lead and actions right, the line network full width underneath, filling one laptop
// screen (1280x800 and up). Below lg everything stacks and the map scrolls sideways.
export function HeroSection({ hero, integrations = [], soonLabel }: HeroSectionProps) {
  if (!hero) return null;

  const integrationsRow = integrations.length > 0 && (
    <div>
      {hero.integrationsLabel && <p className="mb-2.5 text-[13px] font-medium text-fg-muted">{hero.integrationsLabel}</p>}
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-fg">
        {integrations.map((item) => (
          <li key={item._key} className="flex items-center gap-2">
            <IntegrationLogo item={item} />
            {item.status === "soon" && <MonoLabel>{soonLabel}</MonoLabel>}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="relative overflow-x-clip bg-bg text-fg">
      <Container className="flex flex-col pt-8 pb-5 sm:pt-12 lg:min-h-[calc(100svh-var(--header-h))] lg:pt-[clamp(16px,3.5svh,48px)] lg:pb-[clamp(12px,2.2svh,24px)]">
        <div className="grid gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-x-[6vw]">
          <h1 className="type-display text-fg">
            <HeroTitle title={hero.title} highlight={hero.titleHighlight} />
          </h1>
          <div>
            {hero.subtitle && <p className="type-lead max-w-[46ch] text-fg-muted">{hero.subtitle}</p>}
            {(hero.primaryButton || hero.secondaryButton) && (
              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap lg:[@media(max-height:820px)]:mt-5">
                {hero.primaryButton && <ButtonLink button={hero.primaryButton} variant="primary" size="lg" className="w-full min-[420px]:w-auto" />}
                {hero.secondaryButton && <ButtonLink button={hero.secondaryButton} variant="secondary" size="lg" className="w-full min-[420px]:w-auto" />}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 lg:mt-auto lg:pt-[clamp(12px,2.5svh,32px)]">
          <HeroNetwork sampleNote={hero.sampleDataNote} aside={integrationsRow || undefined} />
        </div>
      </Container>
    </section>
  );
}
