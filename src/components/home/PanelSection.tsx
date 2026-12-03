import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { SanityImage } from "@/components/ui/SanityImage";
import { panelChrome } from "@/content/panel";
import type { PanelSection as PanelSectionData } from "@/types";
import { MetricsStrip } from "./panel/MetricsStrip";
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
  const hasStrip = Boolean(data.metricsTitle || metrics.length > 0 || data.metricsFootnote || data.sampleNote);

  return (
    <Section id="panel" className="pb-[clamp(48px,6vw,88px)]">
      <SectionHeader title={data.title} lead={data.intro} />

      {items.length > 0 && <PanelTour items={items} label={data.title} host={panelChrome.host} workspace={panelChrome.workspace} />}

      {hasStrip && <MetricsStrip title={data.metricsTitle} metrics={metrics} footnote={data.metricsFootnote} sampleNote={data.sampleNote} />}
    </Section>
  );
}
