import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { FinalCtaSection as FinalCtaSectionData } from "@/types";

// Stub: replaced by the designed section.
export function FinalCtaSection({ data }: { data: FinalCtaSectionData }) {
  return (
    <Section id="iletisime-gecin">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
