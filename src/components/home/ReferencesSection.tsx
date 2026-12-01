import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { ReferencesSection as ReferencesSectionData } from "@/types";

// Stub: replaced by the designed section.
export function ReferencesSection({ data }: { data: ReferencesSectionData }) {
  return (
    <Section id="referanslar">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
