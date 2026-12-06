import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { buttonStyles } from "@/components/site/ButtonLink";
import { SanityImage } from "@/components/ui/SanityImage";
import { RichText } from "@/components/ui/RichText";
import Link from "next/link";
import { SanityImage as SanityImageType } from "@/types";
import type { PortableTextBlock } from "@portabletext/react";

interface AboutSectionProps {
  title?: string;
  subtitle?: string;
  text?: PortableTextBlock[];
  image?: SanityImageType;
  ctaLabel?: string;
  ctaLink?: string;
}

export function AboutSection({ title, subtitle, text, image, ctaLabel, ctaLink }: AboutSectionProps) {
  const displayTitle = title || "Hakkımızda";
  const displayCtaLabel = ctaLabel || "Devamını Oku";
  const displayCtaLink = ctaLink || "/hakkimizda";

  return (
    <Section containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <SectionHeader title={displayTitle} lead={subtitle} className="mb-8" />
        {text && text.length > 0 && <RichText value={text} className="text-fg-muted" />}
        <div className="pt-8">
          <Link href={displayCtaLink} prefetch={false} className={buttonStyles({ size: "lg" })}>
            {displayCtaLabel}
          </Link>
        </div>
      </div>

      {image && (
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface-2 sm:aspect-[3/2] lg:aspect-[3/4]">
            <SanityImage image={image} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>
      )}
    </Section>
  );
}
