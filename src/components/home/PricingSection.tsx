import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { PricingSection as PricingSectionData } from "@/types";

// Stub: replaced by the designed section.
export function PricingSection({ data }: { data: PricingSectionData }) {
  return (
    <Section id="fiyatlandirma">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
