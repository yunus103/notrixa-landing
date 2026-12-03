import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/ButtonLink";
import { FAQ } from "@/components/ui/FAQ";
import type { FaqSection as FaqSectionData } from "@/types";

export function FaqSection({ data }: { data: FaqSectionData }) {
  const items = data.items ?? [];
  if (items.length === 0) return null;

  return (
    <Section id="sss">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start">
          <SectionHeader title={data.title} lead={data.intro} align="left" className="mb-0" />
          {data.contactButton && <ButtonLink button={data.contactButton} variant="secondary" className="mt-6" />}
        </div>
        <FAQ items={items} showAllLabel={data.showAllLabel} />
      </div>
    </Section>
  );
}
