import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/site/StatusTag";
import { initialFeed, type FeedEntry } from "@/content/hero";

const firstLiveId = initialFeed[0].id;

// The list is absolutely positioned so its length never stretches the card: on desktop the
// card takes the map card's height, on mobile a fixed height of about five rows.
export function LiveFeed({ entries }: { entries: FeedEntry[] }) {
  return (
    <div className="relative h-[216px] lg:h-auto lg:min-h-[220px] lg:flex-1">
      <ul className="mask-fade-b absolute inset-0 overflow-hidden">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className={cn(
              "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-line px-4 py-[11px] text-[13px]",
              entry.id > firstLiveId && "animate-slide-in"
            )}
          >
            <span className="font-mono text-[11.5px] text-fg-faint">{entry.time}</span>
            <span className="truncate">
              <span className="font-mono tabular-nums">#{entry.id}</span>{" "}
              <span className="text-[11.5px] text-fg-muted">{entry.city}</span>
            </span>
            <StatusTag tone={entry.tone}>{entry.label}</StatusTag>
          </li>
        ))}
      </ul>
    </div>
  );
}
