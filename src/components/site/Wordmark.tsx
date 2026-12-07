import { SanityImage } from "@/components/ui/SanityImage";
import type { SanityImage as SanityImageType } from "@/types";
import { NotrixaStamp } from "./NotrixaStamp";

interface WordmarkProps {
  siteName?: string;
  logo?: SanityImageType;
  priority?: boolean;
}

// Rendered height in CSS px; keep in sync with the h-8 class below.
const LOGO_HEIGHT = 32;

export function Wordmark({ siteName, logo, priority }: WordmarkProps) {
  if (logo?.asset) {
    const dimensions = logo.asset.metadata?.dimensions;
    const ratio = dimensions ? dimensions.width / dimensions.height : 4;
    const width = Math.round(LOGO_HEIGHT * ratio);
    return (
      <SanityImage
        image={logo}
        alt={siteName}
        width={width}
        height={LOGO_HEIGHT}
        sizes={`${width}px`}
        fit="max"
        quality={90}
        noBlur
        priority={priority}
        className="h-8 w-auto object-contain object-left"
      />
    );
  }
  return (
    <span className="flex items-center gap-2.5">
      <NotrixaStamp size={28} />
      <span className="text-[19px] font-extrabold tracking-[-0.02em] text-fg">{siteName}</span>
    </span>
  );
}
