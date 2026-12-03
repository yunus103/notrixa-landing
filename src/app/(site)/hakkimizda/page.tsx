import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { aboutPageQuery, pageCtaQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { SanityImage } from "@/components/ui/SanityImage";
import { RichText } from "@/components/ui/RichText";
import { PageHero } from "@/components/layout/PageHero";
import { PageCta } from "@/components/layout/PageCta";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { AboutPage as AboutPageType, FinalCtaSection } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const data = await cachedFetch<AboutPageType>(aboutPageQuery, {}, { next: { tags: ["about"] } });
  return buildMetadata({
    title: data?.heroTitle || data?.pageTitle,
    description: data?.heroSubtitle,
    canonicalPath: "/hakkimizda",
    pageSeo: data?.seo,
  });
}

// Swap in-word hyphens for non-breaking ones so words like "e-ticaret" never split at narrow widths.
const noBreak = (text?: string) => text?.replace(/(\p{L})-(?=\p{L})/gu, "$1‑");

export default async function AboutPage() {
  const [data, cta] = await Promise.all([
    cachedFetch<AboutPageType>(aboutPageQuery, {}, { next: { tags: ["about"] } }),
    cachedFetch<FinalCtaSection | null>(pageCtaQuery, {}, { next: { tags: ["home"] } }),
  ]);

  const values = data?.values?.filter((v) => v.title) ?? [];
  const team = data?.team?.filter((m) => m.name) ?? [];

  return (
    <>
      <PageHero title={noBreak(data?.heroTitle || data?.pageTitle) ?? ""} subtitle={noBreak(data?.heroSubtitle)} backgroundImage={data?.heroImage} />

      {/* Bands: yellow hero, ink mission statement, raised story, label values, ink team, yellow CTA. */}
      {data?.missionText && (
        <Section containerClassName="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-12">
          {data.missionTitle && <h2 className="type-h3 max-w-[16ch] text-fg-muted md:pt-2">{noBreak(data.missionTitle)}</h2>}
          <p className="max-w-[30ch] text-[clamp(26px,3.2vw,46px)] leading-[1.12] font-bold tracking-[-0.02em] text-pretty text-fg [font-stretch:104%] md:col-start-2">
            {noBreak(data.missionText)}
          </p>
        </Section>
      )}

      {(data?.body?.length ?? 0) > 0 && (
        <Section background="raised" containerClassName="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16">
          <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--header-offset)+32px)] lg:transition-[top] lg:duration-300 lg:ease-out motion-reduce:transition-none lg:self-start">
            {data?.storyTitle && <h2 className="type-h2 max-w-[16ch] text-fg">{noBreak(data.storyTitle)}</h2>}
            {data?.mainImage?.asset && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-2 shadow-window">
                <SanityImage image={data.mainImage} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </div>
            )}
          </div>
          <RichText value={data?.body} className="max-w-[68ch]" />
        </Section>
      )}

      {values.length > 0 && (
        // Label band only when the ink team section follows; otherwise it would sit right against the yellow CTA.
        <Section background={team.length > 0 ? "label" : "default"}>
          {data?.valuesTitle && <SectionHeader title={noBreak(data.valuesTitle) ?? ""} align="left" />}
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => (
              <li key={value._key} className="flex flex-col gap-3 border-t-2 border-fg pt-5">
                <h3 className="type-h3 text-fg">{noBreak(value.title)}</h3>
                {value.description && <p className="text-[15.5px] leading-relaxed text-fg-muted">{noBreak(value.description)}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {team.length > 0 && (
        <Section>
          {data?.teamTitle && <SectionHeader title={noBreak(data.teamTitle) ?? ""} lead={noBreak(data.teamText)} />}
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member._key} className="flex flex-col gap-3">
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-lg bg-surface-2 shadow-window">
                  {member.photo?.asset ? (
                    <SanityImage image={member.photo} alt={member.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                  ) : (
                    <span aria-hidden className="text-[clamp(56px,8vw,96px)] leading-none font-extrabold text-fg-faint [font-stretch:112%]">
                      {member.name.charAt(0).toLocaleUpperCase("tr-TR")}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-[16px] font-bold text-fg">{member.name}</p>
                  {member.role && <p className="text-sm text-fg-muted">{member.role}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <PageCta cta={cta} />
    </>
  );
}
