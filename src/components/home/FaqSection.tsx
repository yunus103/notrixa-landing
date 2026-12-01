import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { FaqSection as FaqSectionData } from "@/types";

// Stub: replaced by the designed section.
export function FaqSection({ data }: { data: FaqSectionData }) {
  return (
    <Section id="sss">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
