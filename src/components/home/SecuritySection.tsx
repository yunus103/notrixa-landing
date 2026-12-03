import { Check } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { SecuritySection as SecuritySectionData } from "@/types";

// A checked inspection sheet: each guarantee is set as a poster-sized line with a signal check box ticked in ink.
// One typographic idea, no icon grid or cards; the tick means "in place", which is what each line states.
export function SecuritySection({ data }: { data: SecuritySectionData }) {
  const items = data.items ?? [];

  return (
    <Section id="guvenlik" background="raised">
      <SectionHeader title={data.title} lead={data.intro} />

      {items.length > 0 && (
        <ul className="border-t-2 border-fg">
          {items.map((item) => (
            <li
              key={item._key}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-b-[1.5px] border-line-strong py-5 sm:gap-x-6 lg:grid-cols-[auto_minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-x-10 lg:py-6"
            >
              <span aria-hidden className="mt-0.5 grid size-8 place-items-center rounded-[4px] bg-signal text-ink sm:size-10 lg:mt-0">
                <Check strokeWidth={3.5} className="size-5 sm:size-6" />
              </span>
              <h3 className="text-[clamp(24px,3.4vw,46px)] leading-[1.02] font-extrabold tracking-[-0.03em] text-fg [font-stretch:108%]">{item.title}</h3>
              {item.description && (
                <p className="col-start-2 mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-fg-muted lg:col-start-3 lg:mt-0">{item.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
