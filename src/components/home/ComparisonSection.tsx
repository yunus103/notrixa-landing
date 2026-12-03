import { Check, Minus } from "lucide-react";
import { RubberStamp } from "@/components/site/RubberStamp";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { cn } from "@/lib/utils";
import type { ComparisonSection as ComparisonSectionData } from "@/types";

// One <table> serves both layouts: from md up it is a three-column grid where the Notrixa column is a white
// shipping label (ink outline, dashed internal rules) with an outcome stamp across its top edge.
// Below md the header becomes a one-line legend and each row a compact entry: criterion, Notrixa answer,
// in-house answer muted underneath (flex `order` swaps the two answers without duplicating markup).
const labelColumn = "bg-surface-2 border-x-[1.5px] border-ink";
const checkMark = <Check aria-hidden className="mt-[4px] size-4 shrink-0 text-ok" strokeWidth={2.75} />;
const minusMark = <Minus aria-hidden className="mt-[5px] size-3.5 shrink-0 text-fg-faint max-md:mt-[3px] max-md:size-3" strokeWidth={2} />;

export function ComparisonSection({ data }: { data: ComparisonSectionData }) {
  const rows = data.rows ?? [];
  if (rows.length === 0) return null;

  const labels = data.columnLabels;

  return (
    <Section id="karsilastirma" background="label" className="overflow-x-clip">
      <SectionHeader title={data.title} lead={data.intro} />

      <table className="w-full border-separate border-spacing-0 text-[15.5px] leading-relaxed max-md:block">
        <thead className="max-md:block">
          <tr className="max-md:flex max-md:flex-wrap max-md:gap-x-5 max-md:gap-y-1 max-md:border-b-2 max-md:border-fg max-md:pb-3">
            <th scope="col" className="w-[24%] pr-6 pb-4 text-left align-bottom text-[13px] font-semibold text-fg-faint max-md:hidden">
              {labels?.criterion}
            </th>
            <th
              scope="col"
              className="w-[36%] pr-8 pb-4 text-left align-bottom text-[16px] font-bold text-fg-muted max-md:order-2 max-md:flex max-md:w-auto max-md:items-center max-md:gap-1.5 max-md:p-0 max-md:text-[13px] max-md:font-semibold"
            >
              <span className="md:hidden">{minusMark}</span>
              {labels?.inHouse}
            </th>
            <th
              scope="col"
              className={cn(
                "relative h-16 rounded-t-[4px] border-t-[1.5px] px-6 text-left align-bottom",
                labelColumn,
                "max-md:order-1 max-md:flex max-md:h-auto max-md:items-center max-md:gap-1.5 max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:text-[13px] max-md:font-semibold"
              )}
            >
              <span className="md:hidden">{checkMark}</span>
              <span className="md:text-xl md:font-extrabold">{labels?.notrixa}</span>
              {/* The verdict: the Notrixa column is stamped with an outcome, the ink overlapping the label's top edge. */}
              {data.stamp && (
                <RubberStamp tone="ok" size="md" rotate={-6} className="absolute -top-5 right-4 mix-blend-multiply max-md:hidden">
                  {data.stamp}
                </RubberStamp>
              )}
            </th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((row) => (
            <tr key={row._key} className="group max-md:flex max-md:flex-col max-md:gap-1 max-md:border-b max-md:border-line max-md:py-3">
              <th
                scope="row"
                className="py-5 pr-6 text-left align-top font-bold text-fg max-md:order-1 max-md:p-0 max-md:text-[13px] max-md:font-semibold max-md:text-fg-faint md:border-t md:border-line-strong md:group-last:border-b"
              >
                {row.label}
              </th>
              <td className="py-5 pr-8 align-top text-fg-muted max-md:order-3 max-md:p-0 max-md:text-[13px] max-md:leading-snug md:border-t md:border-line-strong md:group-last:border-b">
                <span className="flex gap-3 max-md:gap-2">
                  {minusMark}
                  <span>{row.inHouse}</span>
                </span>
              </td>
              <td
                className={cn(
                  "px-6 py-5 align-top font-medium text-fg",
                  labelColumn,
                  "md:border-t md:border-t-line-strong md:[border-top-style:dashed]",
                  "md:group-last:rounded-b-[4px] md:group-last:border-b-[1.5px]",
                  "max-md:order-2 max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:leading-snug"
                )}
              >
                <span className="flex gap-3 max-md:gap-2">
                  {checkMark}
                  <span>{row.notrixa}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.footnote && <p className="mt-6 text-[12.5px] leading-relaxed text-fg-faint">{data.footnote}</p>}
    </Section>
  );
}
