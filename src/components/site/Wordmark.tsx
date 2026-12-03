import { SanityImage } from "@/components/ui/SanityImage";
import type { SanityImage as SanityImageType } from "@/types";
import { NotrixaStamp } from "./NotrixaStamp";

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
      <NotrixaStamp size={28} />
      <span className="text-[19px] font-extrabold tracking-[-0.02em] text-fg [font-stretch:112%]">{siteName}</span>
    </span>
  );
}
