import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/utils";
import type { ReferencesSection as ReferencesSectionData } from "@/types";

type Reference = NonNullable<ReferencesSectionData["items"]>[number];

export function ReferencesSection({ data }: { data: ReferencesSectionData }) {
  const items = data.items ?? [];
  if (items.length === 0) return null;

  // Brands with a quote get a card; the rest form the logo strip, so no brand is shown twice.
  const quoted = items.filter((item) => item.quote);
  const logoOnly = items.filter((item) => !item.quote);

  return (
    <Section id="referanslar" background="raised">
      <SectionHeader title={data.title} lead={data.intro} />

      {quoted.length > 0 && (
        <div className={cn("grid gap-4 md:grid-cols-2", quoted.length >= 3 && "xl:grid-cols-3")}>
          {quoted.map((item) => (
            <QuoteCard key={item._key} item={item} />
          ))}
        </div>
      )}

      {logoOnly.length > 0 && (
        <ul
          className={cn(
            "flex flex-wrap justify-center gap-3",
            quoted.length > 0 && "mt-4"
          )}
        >
          {logoOnly.map((item) => (
            <li
              key={item._key}
              className="flex h-24 min-w-0 basis-[calc(50%-6px)] items-center justify-center rounded-xl border border-line bg-surface-2/60 px-5 sm:h-28 sm:basis-[calc(33.333%-8px)] lg:basis-[calc(20%-9.6px)]"
            >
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
    <figure className="flex flex-col justify-between gap-10 rounded-2xl border border-line bg-surface-2 p-6 sm:p-8">
      <blockquote className="relative text-[clamp(17px,1.5vw,20px)] leading-[1.55] tracking-[-0.01em] text-fg">
        <span aria-hidden className="mb-4 block font-mono text-[40px] leading-none text-accent/70">
          &ldquo;
        </span>
        <p className="whitespace-pre-line">{item.quote}</p>
      </blockquote>
      <figcaption className="flex items-center justify-between gap-4 border-t border-line pt-5">
        {(item.person || item.role) && (
          <div className="min-w-0">
            {item.person && <div className="truncate text-[15px] font-medium">{item.person}</div>}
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
        width={240}
        height={80}
        fit="max"
        className={cn("w-auto max-w-full object-contain opacity-80", size === "lg" ? "h-8" : "h-6")}
      />
    );
  }

  // Typographic fallback until a logo is uploaded: monogram tile + brand name.
  return (
    <span className={cn("flex max-w-full min-w-0 shrink-0 items-center gap-2.5 text-fg-muted", size === "lg" && "gap-3")}>
      <span
        aria-hidden
        className={cn(
          "grid shrink-0 place-items-center rounded-md border border-line-strong bg-surface-3 font-mono font-medium text-fg",
          size === "lg" ? "size-8 text-sm" : "size-7 text-xs"
        )}
      >
        {item.brand.trim().charAt(0).toLocaleUpperCase("tr-TR")}
      </span>
      <span className={cn("truncate font-semibold tracking-[-0.015em]", size === "lg" ? "text-[17px]" : "text-sm")}>{item.brand}</span>
    </span>
  );
}
