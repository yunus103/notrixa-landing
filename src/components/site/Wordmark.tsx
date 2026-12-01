import { SanityImage } from "@/components/ui/SanityImage";
import type { SanityImage as SanityImageType } from "@/types";

interface WordmarkProps {
  siteName?: string;
  logo?: SanityImageType;
  priority?: boolean;
}

export function Wordmark({ siteName, logo, priority }: WordmarkProps) {
  if (logo?.asset) {
    return <SanityImage image={logo} alt={siteName} width={320} height={80} fit="max" priority={priority} className="h-7 w-auto object-contain object-left" />;
  }
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-[7px] bg-[linear-gradient(145deg,#2a2f38,#0c0e12)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_0_0_1px_rgba(255,255,255,0.08)]"
      >
        <span className="text-chrome text-[15px] font-bold">N</span>
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.01em]">{siteName}</span>
    </span>
  );
}
