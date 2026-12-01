import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { SetupSection as SetupSectionData } from "@/types";

// Stub: replaced by the designed section.
export function SetupSection({ data }: { data: SetupSectionData }) {
  return (
    <Section id="entegrasyonlar">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
