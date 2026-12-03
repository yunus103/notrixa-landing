import { Check } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { PricingSection as PricingSectionData } from "@/types";

export function PricingSection({ data }: { data: PricingSectionData }) {
  const includes = data.includes ?? [];

  return (
    <Section id="fiyatlandirma" background="raised">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeader title={data.title} lead={data.intro} className="mb-0" />
          {data.notes && <p className="mt-8 max-w-[52ch] border-l border-line-strong pl-4 text-sm leading-relaxed text-fg-muted">{data.notes}</p>}
        </div>

        <div className="border-t border-line-strong pt-6">
          {data.priceLabel && <p className="text-[15px] text-fg-muted">{data.priceLabel}</p>}
          {data.price && (
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[clamp(48px,5.5vw,72px)] leading-none font-semibold tracking-[-0.022em] text-fg tabular-nums">{data.price}</span>
              {data.priceNote && <span className="text-sm text-fg-muted">{data.priceNote}</span>}
            </p>
          )}
          {data.button && <ButtonLink button={data.button} size="lg" arrow className="mt-8" />}

          {includes.length > 0 && (
            <ul className="mt-10 grid gap-x-8 gap-y-3.5 border-t border-line pt-6 sm:grid-cols-2">
              {includes.map((item, i) => (
                <li key={`${i}-${item}`} className="flex gap-3 text-[15px] leading-snug">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ok" strokeWidth={2.25} />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
