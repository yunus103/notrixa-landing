import { Check, Minus } from "lucide-react";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { cn } from "@/lib/utils";
import type { ComparisonSection as ComparisonSectionData } from "@/types";

// One <table> serves both layouts: from md up it is a three-column grid with the
// Notrixa column as a tinted band. Below md the header becomes a one-line legend
// and each row a compact entry: criterion, Notrixa answer, in-house answer muted
// underneath (flex `order` swaps the two answers without duplicating markup).
const band = "border-x border-accent/30 bg-accent/[0.07]";
const checkMark = <Check aria-hidden className="mt-[4px] size-4 shrink-0 text-[#9db6ff]" strokeWidth={2.25} />;
const minusMark = <Minus aria-hidden className="mt-[5px] size-3.5 shrink-0 text-fg-faint max-md:mt-[3px] max-md:size-3" strokeWidth={2} />;

export function ComparisonSection({ data }: { data: ComparisonSectionData }) {
  const rows = data.rows ?? [];
  if (rows.length === 0) return null;

  const labels = data.columnLabels;

  return (
    <Section id="karsilastirma" className="py-[clamp(56px,7vw,104px)]">
      <SectionHeader title={data.title} lead={data.intro} />

      <table className="w-full border-separate border-spacing-0 text-[15px] leading-relaxed max-md:block">
        <thead className="max-md:block">
          <tr className="max-md:flex max-md:flex-wrap max-md:gap-x-5 max-md:gap-y-1 max-md:border-b max-md:border-line max-md:pb-3">
            <th scope="col" className="w-[24%] pr-6 pb-4 text-left align-bottom text-[13px] font-medium text-fg-faint max-md:hidden">
              {labels?.criterion}
            </th>
            <th
              scope="col"
              className="w-[36%] pr-8 pb-4 text-left align-bottom text-[15px] font-medium text-fg-muted max-md:order-2 max-md:flex max-md:w-auto max-md:items-center max-md:gap-1.5 max-md:p-0 max-md:text-[13px]"
            >
              <span className="md:hidden">{minusMark}</span>
              {labels?.inHouse}
            </th>
            <th
              scope="col"
              className={cn(
                "rounded-t-2xl border-t px-6 pt-5 pb-4 text-left align-bottom text-[17px] font-semibold tracking-[-0.01em] text-fg",
                band,
                "max-md:order-1 max-md:flex max-md:items-center max-md:gap-1.5 max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:text-[13px] max-md:font-medium"
              )}
            >
              <span className="md:hidden">{checkMark}</span>
              {labels?.notrixa}
            </th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((row, i) => {
            const last = i === rows.length - 1;
            return (
              <tr key={row._key} className="max-md:flex max-md:flex-col max-md:gap-1 max-md:border-b max-md:border-line max-md:py-3">
                <th
                  scope="row"
                  className="py-5 pr-6 text-left align-top font-medium text-fg max-md:order-1 max-md:p-0 max-md:text-[13px] max-md:text-fg-faint md:border-t md:border-line"
                >
                  {row.label}
                </th>
                <td className="py-5 pr-8 align-top text-fg-muted max-md:order-3 max-md:p-0 max-md:text-[13px] max-md:leading-snug md:border-t md:border-line">
                  <span className="flex gap-3 max-md:gap-2">
                    {minusMark}
                    <span>{row.inHouse}</span>
                  </span>
                </td>
                <td
                  className={cn(
                    "px-6 py-5 align-top text-fg",
                    band,
                    "md:border-t md:border-t-accent/15",
                    last && "md:rounded-b-2xl md:border-b",
                    "max-md:order-2 max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:leading-snug"
                  )}
                >
                  <span className="flex gap-3 max-md:gap-2">
                    {checkMark}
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
