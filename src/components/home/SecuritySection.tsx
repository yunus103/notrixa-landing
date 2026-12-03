import { Section } from "@/components/site/Section";
import type { SecuritySection as SecuritySectionData } from "@/types";

// Deliberately plain "technical sheet": a definition list with mono labels, no icons or badges.
export function SecuritySection({ data }: { data: SecuritySectionData }) {
  const items = data.items ?? [];

  return (
    <Section id="guvenlik" className="py-[clamp(48px,6vw,88px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-14">
        <div>
          <h2 className="max-w-[20ch] text-balance text-[clamp(24px,2.6vw,34px)] leading-tight font-semibold tracking-[-0.03em]">{data.title}</h2>
          {data.intro && <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-fg-muted">{data.intro}</p>}
        </div>

        {items.length > 0 && (
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface-1/50">
            {items.map((item) => (
              <div key={item._key} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8 sm:px-6">
                <dt className="font-mono text-[13px] leading-relaxed text-fg">{item.title}</dt>
                {item.description && <dd className="text-[14.5px] leading-relaxed text-fg-muted">{item.description}</dd>}
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  );
}
