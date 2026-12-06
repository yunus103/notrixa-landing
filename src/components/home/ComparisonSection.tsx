import { Check, Minus } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { cn } from "@/lib/utils";
import type { ComparisonSection as ComparisonSectionData } from "@/types";

// One <table> serves both layouts: from md up it is a three-column grid where the Notrixa column is tinted with
// the stage-1 colour, capped by a heavy stage-1 rule and carrying an outcome chip.
// Below md the header becomes a one-line legend and each row a compact entry: criterion, Notrixa answer,
// in-house answer muted underneath (flex `order` swaps the two answers without duplicating markup).
const labelColumn = "bg-stage-1-soft";
const checkMark = (
  <span aria-hidden className="mt-[2px] grid size-5 shrink-0 place-items-center rounded-full bg-stage-1 text-bg max-md:mt-[1px] max-md:size-4">
    <Check className="size-3 max-md:size-2.5" strokeWidth={3.5} />
  </span>
);
const minusMark = <Minus aria-hidden className="mt-[5px] size-3.5 shrink-0 text-fg-faint max-md:mt-[3px] max-md:size-3" strokeWidth={2} />;

export function ComparisonSection({ data }: { data: ComparisonSectionData }) {
  const rows = data.rows ?? [];
  if (rows.length === 0) return null;

  const labels = data.columnLabels;

  return (
    <Section id="karsilastirma" background="white" className="overflow-x-clip">
      <SectionHeader title={data.title} lead={data.intro} />

      <table className="w-full border-separate border-spacing-0 text-[15.5px] leading-relaxed max-md:block">
        <thead className="max-md:block">
          <tr className="max-md:flex max-md:flex-wrap max-md:gap-x-5 max-md:gap-y-1 max-md:border-b max-md:border-line-strong max-md:pb-3">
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
                "relative h-16 border-t-[3px] border-t-stage-1 px-6 pb-3 text-left align-bottom",
                labelColumn,
                "max-md:order-1 max-md:flex max-md:h-auto max-md:items-center max-md:gap-1.5 max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:text-[13px] max-md:font-semibold"
              )}
            >
              <span className="md:hidden">{checkMark}</span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="md:text-xl md:font-extrabold">{labels?.notrixa}</span>
                {data.stamp && <span className="status-chip text-stage-1 max-md:hidden">{data.stamp}</span>}
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((row) => (
            <tr key={row._key} className="group max-md:flex max-md:flex-col max-md:gap-1 max-md:border-b max-md:border-line max-md:py-3">
              <th
                scope="row"
                className="py-5 pr-6 text-left align-top font-bold text-fg max-md:order-1 max-md:p-0 max-md:text-[13px] max-md:font-semibold max-md:text-fg-faint md:border-t md:border-line md:group-last:border-b md:group-last:border-line-strong"
              >
                {row.label}
              </th>
              <td className="py-5 pr-8 align-top text-fg-muted max-md:order-3 max-md:p-0 max-md:text-[13px] max-md:leading-snug md:border-t md:border-line md:group-last:border-b md:group-last:border-line-strong">
                <span className="flex gap-3 max-md:gap-2">
                  {minusMark}
                  <span>{row.inHouse}</span>
                </span>
              </td>
              <td
                className={cn(
                  "px-6 py-5 align-top font-medium text-fg",
                  labelColumn,
                  "md:border-t md:border-t-line",
                  "md:group-last:border-b-[3px] md:group-last:border-b-stage-1",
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
