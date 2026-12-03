import { Check } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { PricingSection as PricingSectionData } from "@/types";

// The price is printed on a shipping label: ink header strip, big figure, dashed rule, what's included.
export function PricingSection({ data }: { data: PricingSectionData }) {
  const includes = data.includes ?? [];

  return (
    <Section id="fiyatlandirma" background="label">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeader title={data.title} lead={data.intro} className="mb-0" />
          {data.notes && <p className="mt-8 max-w-[52ch] text-[14.5px] leading-relaxed text-fg-muted">{data.notes}</p>}
        </div>

        <div className="mr-2 overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-surface-2 shadow-[8px_8px_0_0_var(--ink)] lg:mr-0 lg:self-start">
          {data.priceLabel && <p className="type-stamp bg-ink px-5 py-3 text-[13px] text-signal sm:px-7">{data.priceLabel}</p>}
          <div className="px-5 pt-6 pb-7 sm:px-7 sm:pt-8">
            {data.price && (
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-[clamp(56px,6.4vw,88px)] leading-[0.9] font-extrabold tracking-[-0.03em] text-fg tabular-nums [font-stretch:106%]">
                  {data.price}
                </span>
                {data.priceNote && <span className="text-[15px] font-medium text-fg-muted">{data.priceNote}</span>}
              </p>
            )}
            {data.button && <ButtonLink button={data.button} size="lg" arrow className="mt-8 w-full sm:w-auto" />}

            {includes.length > 0 && (
              <ul className="mt-8 grid gap-x-8 gap-y-3.5 border-t border-dashed border-line-strong pt-6 sm:grid-cols-2">
                {includes.map((item, i) => (
                  <li key={`${i}-${item}`} className="flex gap-3 text-[15px] leading-snug font-medium">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ok" strokeWidth={2.75} />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
