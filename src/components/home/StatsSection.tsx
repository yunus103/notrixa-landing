import { Container } from "@/components/site/Container";
import type { StatsSection as StatsData } from "@/types";

// Stub: replaced by the designed stats strip + carriers marquee.
export function StatsSection({ stats, carriers }: { stats?: StatsData; carriers: string[] }) {
  return (
    <section aria-label="Rakamlar ve kargo firmaları" className="border-y border-line py-10">
      <Container className="flex flex-col gap-8">
        {stats?.items && stats.items.length > 0 && (
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.items.map((item) => (
              <div key={item._key}>
                <dt className="text-sm text-fg-muted">{item.label}</dt>
                <dd className="mt-1 font-mono text-2xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {carriers.length > 0 && (
          <div className="marquee text-[15px] font-medium text-fg-faint">
            <div className="marquee-track gap-14 pr-14">
              {[...carriers, ...carriers].map((carrier, i) => (
                <span key={i} aria-hidden={i >= carriers.length || undefined}>
                  {carrier}
                </span>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
