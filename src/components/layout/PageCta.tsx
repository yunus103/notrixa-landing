import { ButtonLink } from "@/components/site/ButtonLink";
import { Section } from "@/components/site/Section";
import type { FinalCtaSection } from "@/types";

/** Closing demo call-to-action for inner pages, a yellow band like the home FinalCta; copy comes from the homepage "Son çağrı" group. */
export function PageCta({ cta }: { cta?: Pick<FinalCtaSection, "title" | "text" | "primaryButton" | "secondaryButton"> | null }) {
  if (!cta?.title) return null;

  return (
    <Section background="signal" className="overflow-x-clip">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <div>
          <h2 className="type-h2 max-w-[18ch] text-fg">{cta.title}</h2>
          {cta.text && <p className="type-lead mt-6 max-w-[52ch] text-fg-muted">{cta.text}</p>}
        </div>
        {(cta.primaryButton?.href || cta.secondaryButton?.href) && (
          <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            {cta.primaryButton?.href && <ButtonLink button={cta.primaryButton} size="lg" arrow className="w-full min-[420px]:w-auto" />}
            {cta.secondaryButton?.href && <ButtonLink button={cta.secondaryButton} variant="secondary" size="lg" className="w-full min-[420px]:w-auto" />}
          </div>
        )}
      </div>
    </Section>
  );
}
