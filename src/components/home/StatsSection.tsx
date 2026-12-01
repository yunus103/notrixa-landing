import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import type { StatsSection as StatsData } from "@/types";

interface StatsSectionProps {
  stats?: StatsData;
  carriers: string[];
  carriersTitle?: string;
}

export function StatsSection({ stats, carriers, carriersTitle }: StatsSectionProps) {
  const items = stats?.items ?? [];

  return (
    <section className="relative">
      {carriers.length > 0 && (
        <div className="border-y border-line bg-surface-1/40">
          <Container className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-8 md:py-[18px]">
            {carriersTitle && <p className="flex-none text-[13px] text-fg-muted">{carriersTitle}</p>}
            <div className="marquee min-w-0 flex-1" style={{ "--marquee-duration": `${Math.max(carriers.length * 4, 24)}s` } as React.CSSProperties}>
              <ul className="marquee-track gap-2.5 pr-2.5">
                {[...carriers, ...carriers].map((carrier, i) => (
                  <li
                    key={i}
                    aria-hidden={i >= carriers.length || undefined}
                    className="flex h-9 flex-none items-center rounded-[10px] border border-line bg-surface-2/70 px-4 text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap text-fg-muted"
                  >
                    {carrier}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      )}

      {items.length > 0 && (
        <Container className="py-[clamp(32px,4.5vw,60px)]">
          <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
            {items.map((item, i) => (
              <div
                key={item._key}
                className={cn(
                  // column-reverse packs to the bottom by default; justify-end keeps values top-aligned across cells.
                  "flex flex-col-reverse justify-end gap-2.5 border-line pr-4",
                  i % 2 === 1 && "border-l pl-5 sm:pl-8",
                  i > 0 && "md:border-l md:pl-8 lg:pl-10"
                )}
              >
                <dt className="max-w-[22ch] text-sm leading-snug text-fg-muted sm:text-[15px]">{item.label}</dt>
                {/* Values without digits are owner placeholders (e.g. "XX.XXX"): shown muted, not as real figures. */}
                <dd
                  className={cn(
                    "font-mono text-[clamp(28px,3.6vw,48px)] leading-none font-medium tracking-[-0.04em] tabular-nums",
                    /\d/.test(item.value) ? "text-chrome" : "text-fg-faint/70"
                  )}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          {stats?.footnote && <p className="mt-7 text-[12.5px] leading-relaxed text-fg-faint">{stats.footnote}</p>}
        </Container>
      )}
    </section>
  );
}
