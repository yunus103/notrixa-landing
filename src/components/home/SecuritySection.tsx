import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { SecuritySection as SecuritySectionData } from "@/types";

// Stub: replaced by the designed section.
export function SecuritySection({ data }: { data: SecuritySectionData }) {
  return (
    <Section id="guvenlik">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
