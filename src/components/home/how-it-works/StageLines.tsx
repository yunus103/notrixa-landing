import { Station, stageBg, stageText, type Stage } from "@/components/site/Station";
import { cn } from "@/lib/utils";
import type { TitleDescription } from "@/types";

// The three service stages as three joined line segments: horizontal from lg, vertical below it.
// Bar and disc share one offset on both axes, so the same classes centre the disc on the line either way.
export function StageLines({ stages }: { stages: TitleDescription[] }) {
  return (
    <ol className="grid lg:grid-cols-3">
      {stages.slice(0, 3).map((stage, i) => {
        const n = (i + 1) as Stage;
        return (
          <li key={stage._key} className="relative pb-10 pl-14 last:pb-0 lg:pt-14 lg:pr-[clamp(24px,3vw,48px)] lg:pb-0 lg:pl-0">
            <span
              aria-hidden
              className={cn("absolute top-0 bottom-0 left-3 w-2 lg:top-3 lg:right-0 lg:bottom-auto lg:left-0 lg:h-2 lg:w-auto", stageBg[n])}
            />
            <Station stage={n} size="lg" className="absolute top-0 left-0" />
            <p className={cn("text-[clamp(56px,6vw,96px)] leading-[0.8] font-extrabold tracking-[-0.05em] tabular-nums", stageText[n])}>{n}</p>
            <h3 className="type-h3 mt-4 text-fg">{stage.title}</h3>
            {stage.description && <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-fg-muted">{stage.description}</p>}
          </li>
        );
      })}
    </ol>
  );
}
