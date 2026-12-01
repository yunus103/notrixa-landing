import type { StatsSection } from "@/types";

export function StatsStrip({ stats }: { stats?: StatsSection }) {
  if (!stats?.enabled || !stats.items?.length) return null;

  return (
    <section aria-label="Sonuçlar" className="border-b border-ink">
      <dl className="grid grid-cols-2 lg:grid-cols-4">
        {stats.items.map((item, i) => (
          <div
            key={item._key}
            className={[
              "flex flex-col-reverse gap-3 border-rule px-5 py-8 sm:px-8 md:px-10 lg:py-10 xl:px-14",
              i % 2 === 0 ? "border-r" : "",
              i < 2 ? "border-b lg:border-b-0" : "",
              i === 1 ? "lg:border-r" : "",
            ].join(" ")}
          >
            <dt className="text-sm leading-snug text-ink-2">{item.label}</dt>
            <dd className="font-mono text-[2rem] leading-none font-medium tracking-[-0.03em] sm:text-5xl">{item.value}</dd>
          </div>
        ))}
      </dl>
      {stats.footnote && (
        <p className="border-t border-rule px-5 py-3 font-mono text-[11px] text-ink-2 sm:px-8 md:px-10 xl:px-14">{stats.footnote}</p>
      )}
    </section>
  );
}
