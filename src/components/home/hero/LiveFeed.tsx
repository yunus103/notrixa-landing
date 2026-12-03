import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/site/StatusTag";
import { initialFeed, type FeedEntry } from "@/content/hero";

const firstLiveId = initialFeed[0].id;

// Absolutely positioned so the list length never stretches the rail; the rail sets the height.
export function LiveFeed({ entries }: { entries: FeedEntry[] }) {
  return (
    <div className="relative min-h-[86px] flex-1">
      <ul className="mask-fade-b absolute inset-0 overflow-hidden">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className={cn(
              "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-line px-3 py-2 text-[12px]",
              entry.id > firstLiveId && "animate-slide-in"
            )}
          >
            <span className="truncate">
              <span className="font-mono tabular-nums">#{entry.id}</span>{" "}
              <span className="text-[11px] text-fg-muted">{entry.city}</span>
            </span>
            <StatusTag tone={entry.tone} className="h-5 px-1.5 text-[11px]">
              {entry.label}
            </StatusTag>
          </li>
        ))}
      </ul>
    </div>
  );
}
