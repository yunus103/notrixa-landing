import { History, KeyRound, Layers, LockKeyhole, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import { Section } from "@/components/site/Section";
import type { SecuritySection as SecuritySectionData } from "@/types";

// Icons follow the item's topic (matched on the Sanity title) so reordering items in Studio keeps them correct.
const topicIcons: [RegExp, LucideIcon][] = [
  [/doğrulama|giriş/i, KeyRound],
  [/şifre|anahtar/i, LockKeyhole],
  [/geçmiş|kayıt|log/i, History],
  [/barındır|sunucu|veri merkez/i, Server],
  [/ayrım|izolasyon|marka/i, Layers],
];

function iconFor(title: string) {
  return topicIcons.find(([pattern]) => pattern.test(title))?.[1] ?? ShieldCheck;
}

export function SecuritySection({ data }: { data: SecuritySectionData }) {
  const items = data.items ?? [];

  return (
    <Section id="guvenlik" className="py-[clamp(48px,6vw,88px)]">
      <div className="grid gap-8 rounded-3xl border border-line bg-[linear-gradient(180deg,var(--surface-2),var(--surface-1))] p-6 sm:p-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,2fr)] lg:gap-12 lg:p-10">
        <div className="flex items-start gap-4 lg:flex-col lg:gap-5">
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl border border-ok/25 bg-ok/10 text-ok">
            <ShieldCheck className="size-5" strokeWidth={1.75} />
          </span>
          <div>
            <h2 className="max-w-[22ch] text-balance text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em]">{data.title}</h2>
            {data.intro && <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-fg-muted">{data.intro}</p>}
          </div>
        </div>

        {/* Fixed-width columns in a centred flex-wrap: a short last row is centred instead of leaving an empty grid cell. */}
        {items.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-6">
            {items.map((item) => {
              const Icon = iconFor(item.title);
              return (
                <li key={item._key} className="flex min-w-0 basis-full gap-3.5 md:basis-[calc(50%-1rem)] xl:basis-[calc((100%-4rem)/3)]">
                  <Icon aria-hidden className="mt-0.5 size-[18px] shrink-0 text-fg-muted" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-medium">{item.title}</h3>
                    {item.description && <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{item.description}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Section>
  );
}
