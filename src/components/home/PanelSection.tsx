import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { PanelSection as PanelSectionData } from "@/types";

// Stub: replaced by the designed section.
export function PanelSection({ data }: { data: PanelSectionData }) {
  return (
    <Section id="panel">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
