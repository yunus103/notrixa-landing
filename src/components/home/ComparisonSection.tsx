import { Check, Minus } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { cn } from "@/lib/utils";
import type { ComparisonSection as ComparisonSectionData } from "@/types";

// One <table> serves both layouts: from md up it is a three-column grid with the
// Notrixa column as a tinted band; below md every row becomes a stacked card
// (criterion, then the two answers) with inline column labels.
const band = "border-x border-accent/30 bg-accent/[0.07]";
const mobileLabel = "mb-1.5 block font-mono text-[11px] text-fg-faint md:hidden";

export function ComparisonSection({ data }: { data: ComparisonSectionData }) {
  const rows = data.rows ?? [];
  if (rows.length === 0) return null;

  const labels = data.columnLabels;

  return (
    <Section id="karsilastirma" className="py-[clamp(56px,7vw,104px)]">
      <SectionHeader title={data.title} lead={data.intro} />

      <table className="w-full border-separate border-spacing-0 text-[15px] leading-relaxed max-md:block">
        <thead className="max-md:sr-only">
          <tr>
            <th scope="col" className="w-[24%] pr-6 pb-4 text-left align-bottom text-[13px] font-medium text-fg-faint">
              {labels?.criterion}
            </th>
            <th scope="col" className="w-[36%] pr-8 pb-4 text-left align-bottom text-[15px] font-medium text-fg-muted">
              {labels?.inHouse}
            </th>
            <th scope="col" className={cn("rounded-t-2xl border-t px-6 pt-5 pb-4 text-left align-bottom text-[17px] font-semibold tracking-[-0.01em] text-fg", band)}>
              {labels?.notrixa}
            </th>
          </tr>
        </thead>
        <tbody className="max-md:flex max-md:flex-col max-md:gap-3">
          {rows.map((row, i) => {
            const last = i === rows.length - 1;
            return (
              <tr key={row._key} className="max-md:block max-md:overflow-hidden max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface-1">
                <th
                  scope="row"
                  className="py-5 pr-6 text-left align-top font-medium text-fg max-md:block max-md:px-4 max-md:pt-4 max-md:pb-2 md:border-t md:border-line"
                >
                  {row.label}
                </th>
                <td className="py-5 pr-8 align-top text-fg-muted max-md:block max-md:px-4 max-md:pt-1 max-md:pb-4 md:border-t md:border-line">
                  <span className={mobileLabel}>{labels?.inHouse}</span>
                  <span className="flex gap-3">
                    <Minus aria-hidden className="mt-[5px] size-3.5 shrink-0 text-fg-faint" strokeWidth={2} />
                    <span>{row.inHouse}</span>
                  </span>
                </td>
                <td
                  className={cn(
                    "px-6 py-5 align-top text-fg max-md:block max-md:border-x-0 max-md:border-t max-md:px-4 max-md:py-4",
                    band,
                    "md:border-t md:border-t-accent/15",
                    last && "md:rounded-b-2xl md:border-b"
                  )}
                >
                  <span className={cn(mobileLabel, "text-[#9db6ff]/80")}>{labels?.notrixa}</span>
                  <span className="flex gap-3">
                    <Check aria-hidden className="mt-[4px] size-4 shrink-0 text-[#9db6ff]" strokeWidth={2.25} />
                    <span>{row.notrixa}</span>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {data.footnote && <p className="mt-6 text-[12.5px] leading-relaxed text-fg-faint">{data.footnote}</p>}
    </Section>
  );
}
