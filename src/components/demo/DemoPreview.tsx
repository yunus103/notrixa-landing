import { Check } from "lucide-react";
import { previewMock } from "@/content/demo";

// Coded miniature of the panel overview: a hint of what the demo walks through, not a readable screen.
function PanelThumb() {
  return (
    <div aria-hidden className="overflow-hidden rounded-xl border border-line bg-bg shadow-window">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface-2 px-2.5 py-1.5">
        <span className="size-1.5 rounded-full bg-surface-4" />
        <span className="size-1.5 rounded-full bg-surface-4" />
        <span className="size-1.5 rounded-full bg-surface-4" />
        <span className="ml-1.5 truncate rounded bg-surface-3 px-1.5 py-px font-mono text-[9px] text-fg-faint">{previewMock.host}</span>
      </div>
      <div className="grid grid-cols-[18px_minmax(0,1fr)] gap-2 p-2">
        <div className="flex flex-col gap-1.5 pt-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={i === 0 ? "h-1.5 rounded-full bg-accent/70" : "h-1.5 rounded-full bg-surface-4"} />
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <div className="grid grid-cols-3 gap-1.5">
            {previewMock.kpis.map((kpi) => (
              <div key={kpi.label} className="min-w-0 rounded-md border border-line bg-surface-2 px-1.5 py-1">
                <div className="truncate text-[8px] text-fg-faint">{kpi.label}</div>
                <div className="truncate font-mono text-[11px] leading-tight text-fg">{kpi.value}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1 rounded-md border border-line bg-surface-2 p-1.5">
            {previewMock.funnel.map((value, i) => (
              <span key={i} className="h-1.5 rounded-full bg-accent" style={{ width: `${value}%`, opacity: 1 - i * 0.18 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DemoPreview({ title, items }: { title?: string; items: string[] }) {
  return (
    <section aria-labelledby={title ? "demo-preview-title" : undefined} className="@container rounded-2xl border border-line bg-surface-1 p-5 sm:p-6">
      {title && (
        <h2 id="demo-preview-title" className="text-[15px] font-semibold text-fg">
          {title}
        </h2>
      )}
      <div className="mt-4 grid gap-5 @md:grid-cols-[minmax(0,1fr)_168px] @md:items-start">
        <ul className="flex flex-col gap-2.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted">
              <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-ok" />
              {item}
            </li>
          ))}
        </ul>
        <div className="order-first max-w-[240px] @md:order-none @md:max-w-none">
          <PanelThumb />
        </div>
      </div>
    </section>
  );
}
