import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import type { StatsSection as StatsData } from "@/types";

export function StatsSection({ stats }: { stats: StatsData }) {
  const items = stats.items ?? [];
  if (items.length === 0) return null;

  return (
    <section className="relative border-y border-line">
      <Container className="py-[clamp(32px,4.5vw,56px)]">
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {items.map((item, i) => (
            <div
              key={item._key}
              className={cn(
                // Value then label on one baseline; dt stays first in the DOM for the dl structure.
                "grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5 border-line py-5",
                i > 0 && "border-t",
                i === 1 && "sm:border-t-0"
              )}
            >
              <dt className="col-start-2 row-start-1 max-w-[30ch] text-[15px] leading-snug text-fg-muted">{item.label}</dt>
              {/* Values without digits are owner placeholders (e.g. "XX.XXX"): shown quiet, not as real figures. */}
              <dd
                className={cn(
                  "col-start-1 row-start-1 leading-none tabular-nums",
                  /\d/.test(item.value)
                    ? "text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.02em] text-fg"
                    : "text-[clamp(22px,2.2vw,28px)] font-normal text-fg-faint"
                )}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
        {stats.footnote && <p className="mt-5 text-[12.5px] leading-relaxed text-fg-faint">{stats.footnote}</p>}
      </Container>
    </section>
  );
}
