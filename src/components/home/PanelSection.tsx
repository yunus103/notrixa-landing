import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { SanityImage } from "@/components/ui/SanityImage";
import { metricExamples, panelChrome } from "@/content/panel";
import { cn } from "@/lib/utils";
import type { PanelSection as PanelSectionData } from "@/types";
import { ScreenHeader } from "./panel/parts";
import { PanelTour, type TourItem } from "./panel/PanelTour";
import { resolveScreenKind, screens } from "./panel/screens";

export function PanelSection({ data }: { data: PanelSectionData }) {
  const items: TourItem[] = (data.screens ?? []).flatMap((screen) => {
    const kind = resolveScreenKind(screen.title);
    const hasImage = Boolean(screen.image?.asset);
    // A screen with neither an uploaded image nor a matching mock has nothing to show.
    if (!kind && !hasImage) return [];

    const { Screen, Icon } = kind ? screens[kind] : screens.overview;
    const content =
      hasImage && screen.image ? (
        <div className="flex flex-col gap-4">
          <ScreenHeader title={screen.title} description={screen.description} />
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-2">
            <SanityImage
              image={screen.image}
              alt={screen.title}
              fill
              fit="max"
              sizes="(min-width: 1320px) 1000px, (min-width: 1024px) 75vw, 100vw"
              objectFit="cover"
              className="object-top"
            />
          </div>
        </div>
      ) : (
        <Screen title={screen.title} description={screen.description} />
      );

    return [{ key: screen._key, title: screen.title, path: kind ? panelChrome.paths[kind] : "", icon: <Icon />, content }];
  });

  const metrics = data.metrics ?? [];

  return (
    <Section id="panel" className="pb-[clamp(48px,6vw,88px)]">
      <SectionHeader title={data.title} lead={data.intro} />

      {items.length > 0 && (
        <PanelTour items={items} label={data.title} host={panelChrome.host} workspace={panelChrome.workspace} sampleNote={data.sampleNote} />
      )}

      {(data.metricsTitle || metrics.length > 0) && (
        <div className="mt-[clamp(56px,7vw,96px)]">
          {data.metricsTitle && (
            <h3 className="max-w-[24ch] text-[clamp(22px,2.4vw,30px)] leading-tight font-semibold tracking-[-0.025em]">{data.metricsTitle}</h3>
          )}
          {metrics.length > 0 && (
            <ul className="mt-6 grid gap-4 md:grid-cols-3 md:mt-8">
              {metrics.map((metric) => {
                const normalized = metric.title.toLocaleLowerCase("tr");
                const example = metricExamples.items.find((e) => normalized.includes(e.match));
                return (
                  <li key={metric._key} className="flex flex-col rounded-2xl border border-line bg-surface-2 p-6 lg:p-7">
                    <h4 className="text-lg font-semibold tracking-[-0.015em]">{metric.title}</h4>
                    {metric.description && <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{metric.description}</p>}
                    {(metric.formula || example) && (
                      <div className="mt-auto pt-6">
                        <div className="flex min-h-[7.5rem] flex-col justify-between gap-2 rounded-xl border border-line bg-surface-1 px-4 py-3.5 font-mono text-[12.5px] leading-relaxed">
                          {metric.formula && <p className="text-fg">{metric.formula}</p>}
                          {example && (
                            <p className={cn("text-fg-faint", metric.formula && "border-t border-line pt-2")}>
                              <span className="block text-[11px]">{metricExamples.label}</span>
                              <span className="text-fg-muted">{example.example}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {data.metricsFootnote && <p className="mt-6 max-w-[80ch] text-[13px] leading-relaxed text-fg-faint">{data.metricsFootnote}</p>}
        </div>
      )}
    </Section>
  );
}
