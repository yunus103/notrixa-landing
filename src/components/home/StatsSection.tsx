import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import type { StatsSection as StatsData } from "@/types";

export function StatsSection({ stats }: { stats: StatsData }) {
  const items = stats.items ?? [];
  if (items.length === 0) return null;

  return (
    <section className="relative border-y border-line">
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
        {stats.footnote && <p className="mt-7 text-[12.5px] leading-relaxed text-fg-faint">{stats.footnote}</p>}
      </Container>
    </section>
  );
}
