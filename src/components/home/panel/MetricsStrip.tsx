import { metricExamples } from "@/content/panel";
import type { PanelSection } from "@/types";

type Metric = NonNullable<PanelSection["metrics"]>[number];

interface MetricsStripProps {
  title?: string;
  metrics: Metric[];
  footnote?: string;
  sampleNote?: string;
}

/** Compact "how we calculate" footnote under the panel window: formulas with worked examples from the mock screens. */
export function MetricsStrip({ title, metrics, footnote, sampleNote }: MetricsStripProps) {
  return (
    <div className="mt-4 rounded-2xl border border-line bg-surface-1/60 px-4 py-4 sm:px-5 lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,3fr)] lg:gap-8 lg:px-6 lg:py-5">
      <div className="flex flex-col gap-1.5">
        {title && <h3 className="text-[15px] leading-snug font-semibold tracking-[-0.01em] text-fg">{title}</h3>}
        {sampleNote && <p className="font-mono text-[11px] text-fg-faint">{sampleNote}</p>}
      </div>

      {metrics.length > 0 && (
        <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-3 lg:mt-0">
          {metrics.map((metric) => {
            const normalized = metric.title.toLocaleLowerCase("tr");
            const example = metricExamples.items.find((e) => normalized.includes(e.match));
            return (
              <div key={metric._key} className="min-w-0 border-line sm:not-first:border-l sm:not-first:pl-5 lg:border-l lg:pl-5">
                {/* Descriptions are left out on purpose: the formula is the compact form and keeps the strip short. */}
                <dt className="text-[13.5px] font-medium text-fg">{metric.title}</dt>
                {metric.formula && <dd className="mt-1 font-mono text-[12px] leading-relaxed text-fg-muted">{metric.formula}</dd>}
                {example && <dd className="mt-0.5 font-mono text-[11.5px] leading-relaxed text-fg-faint">{example.example}</dd>}
              </div>
            );
          })}
        </dl>
      )}

      {footnote && <p className="mt-4 border-t border-line pt-3 text-[12.5px] leading-relaxed text-fg-faint lg:col-span-2 lg:mt-4">{footnote}</p>}
    </div>
  );
}
