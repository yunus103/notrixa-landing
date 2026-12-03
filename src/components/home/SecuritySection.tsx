import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { SecuritySection as SecuritySectionData } from "@/types";

// Deliberately plain "technical sheet": a heavy title and a ruled definition list. No icons, cards or badges;
// the weight of the type carries it.
export function SecuritySection({ data }: { data: SecuritySectionData }) {
  const items = data.items ?? [];

  return (
    <Section id="guvenlik" background="raised">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-16">
        <SectionHeader title={data.title} lead={data.intro} className="mb-0" />

        {items.length > 0 && (
          <dl className="divide-y divide-line-strong border-t-2 border-fg">
            {items.map((item) => (
              <div key={item._key} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:gap-10">
                <dt className="type-h3 text-fg">{item.title}</dt>
                {item.description && <dd className="max-w-[60ch] text-[16px] leading-relaxed text-fg-muted">{item.description}</dd>}
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  );
}
