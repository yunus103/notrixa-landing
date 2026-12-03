import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/utils";
import type { ReferencesSection as ReferencesSectionData } from "@/types";

type Reference = NonNullable<ReferencesSectionData["items"]>[number];

export function ReferencesSection({ data }: { data: ReferencesSectionData }) {
  const items = data.items ?? [];
  if (items.length === 0) return null;

  // Brands with a quote get a quote block; the rest form the logo row, so no brand is shown twice.
  const quoted = items.filter((item) => item.quote);
  const logoOnly = items.filter((item) => !item.quote);

  return (
    <Section id="referanslar">
      <SectionHeader title={data.title} lead={data.intro} />

      {quoted.length > 0 && (
        <div className={cn("grid gap-x-10 gap-y-10 md:grid-cols-2", quoted.length >= 3 && "xl:grid-cols-3")}>
          {quoted.map((item) => (
            <QuoteCard key={item._key} item={item} />
          ))}
        </div>
      )}

      {logoOnly.length > 0 && (
        <ul className={cn("flex flex-wrap items-center gap-x-12 gap-y-8", quoted.length > 0 && "mt-14 border-t-2 border-fg pt-10")}>
          {logoOnly.map((item) => (
            <li key={item._key} className="flex h-10 min-w-0 max-w-full items-center">
              <BrandMark item={item} size="lg" />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function QuoteCard({ item }: { item: Reference }) {
  return (
    <figure className="flex flex-col justify-between gap-8 border-t-2 border-fg pt-6">
      <blockquote className="text-[clamp(19px,1.7vw,24px)] leading-[1.4] font-semibold tracking-[-0.014em] text-fg [font-stretch:104%]">
        <p className="whitespace-pre-line">{item.quote}</p>
      </blockquote>
      <figcaption className="flex items-center justify-between gap-4">
        {(item.person || item.role) && (
          <div className="min-w-0">
            {item.person && <div className="truncate text-[15px] font-bold">{item.person}</div>}
            {item.role && <div className="mt-0.5 truncate text-sm text-fg-muted">{item.role}</div>}
          </div>
        )}
        <BrandMark item={item} size="sm" />
      </figcaption>
    </figure>
  );
}

function BrandMark({ item, size }: { item: Reference; size: "sm" | "lg" }) {
  if (item.logo?.asset) {
    return (
      <SanityImage
        image={item.logo}
        alt={item.brand}
        // Own aspect ratio: a fixed box makes the CDN crop wide wordmarks.
        width={Math.round(80 * (item.logo.asset.metadata?.dimensions?.aspectRatio ?? 3))}
        height={80}
        fit="max"
        className={cn("w-auto max-w-full object-contain opacity-80 brightness-0 invert", size === "lg" ? "h-8" : "h-6")}
      />
    );
  }

  // Typographic fallback until a logo is uploaded: monogram tile + brand name.
  return (
    <span className={cn("flex max-w-full min-w-0 shrink-0 items-center gap-2.5 text-fg-muted", size === "lg" && "gap-3")}>
      <span
        aria-hidden
        className={cn(
          "grid shrink-0 place-items-center rounded-sm bg-accent font-extrabold text-on-accent",
          size === "lg" ? "size-8 text-sm" : "size-7 text-xs"
        )}
      >
        {item.brand.trim().charAt(0).toLocaleUpperCase("tr-TR")}
      </span>
      <span className={cn("truncate font-extrabold tracking-[-0.01em] [font-stretch:108%]", size === "lg" ? "text-[17px]" : "text-sm")}>{item.brand}</span>
    </span>
  );
}
