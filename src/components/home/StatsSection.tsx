import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import type { StatsSection as StatsData } from "@/types";

// Ink strip between the return-cost calculator and HowItWorks: four heavy signal-yellow figures, ruled apart like columns on a manifest.
export function StatsSection({ stats }: { stats: StatsData }) {
  const items = stats.items ?? [];
  if (items.length === 0) return null;

  return (
    <section className="relative">
      <Container className="py-[clamp(36px,4.5vw,64px)]">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-0">
          {items.map((item) => (
            // dt stays first in the DOM for the dl structure; flex-col-reverse puts the figure on top.
            <div key={item._key} className="flex min-w-0 flex-col-reverse justify-end gap-3 lg:border-l-[1.5px] lg:border-line lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className="max-w-[26ch] text-[14px] leading-snug text-fg-muted sm:text-[15px]">{item.label}</dt>
              {/* Values without digits are owner placeholders (e.g. "XX.XXX"): shown quiet, not as real figures. */}
              <dd
                className={cn(
                  "leading-none tabular-nums",
                  /\d/.test(item.value)
                    ? "text-[clamp(34px,4.6vw,64px)] font-extrabold tracking-[-0.03em] text-signal [font-stretch:110%]"
                    : "text-[clamp(22px,2.4vw,32px)] font-bold text-fg-faint"
                )}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
        {stats.footnote && <p className="mt-8 text-[12.5px] leading-relaxed text-fg-faint">{stats.footnote}</p>}
      </Container>
    </section>
  );
}
