import { Check } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { PricingSection as PricingSectionData } from "@/types";

export function PricingSection({ data }: { data: PricingSectionData }) {
  const includes = data.includes ?? [];

  return (
    <Section id="fiyatlandirma" background="spot">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <div>
          <SectionHeader title={data.title} lead={data.intro} align="left" className="mb-0" />
          {data.notes && (
            <p className="mt-8 max-w-[52ch] border-l border-line-strong pl-4 text-sm leading-relaxed text-fg-muted">{data.notes}</p>
          )}
        </div>

        <div className="overflow-hidden rounded-3xl border border-line-strong bg-surface-2 shadow-window">
          <div className="bg-accent-glow p-6 sm:p-9">
            {data.priceLabel && <p className="text-[15px] text-fg-muted">{data.priceLabel}</p>}
            {data.price && (
              <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-chrome text-[clamp(56px,7vw,88px)] leading-[0.95] font-medium tracking-[-0.05em]">{data.price}</span>
                {data.priceNote && <span className="font-mono text-sm text-fg-muted">{data.priceNote}</span>}
              </p>
            )}
            {data.button && <ButtonLink button={data.button} size="lg" arrow className="mt-8 w-full" />}
          </div>

          {includes.length > 0 && (
            <ul className="grid gap-x-6 gap-y-3.5 border-t border-line bg-surface-1 p-6 sm:grid-cols-2 sm:p-9">
              {includes.map((item, i) => (
                <li key={`${i}-${item}`} className="flex gap-3 text-[15px] leading-snug">
                  <span aria-hidden className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-ok/12 text-ok">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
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
