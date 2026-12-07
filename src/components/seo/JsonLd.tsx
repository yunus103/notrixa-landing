import { getSiteUrl } from "@/lib/utils";
import { urlForImage } from "@/sanity/lib/image";
import type { SiteSettings, BlogPost, SocialLink, Service, Project, PricingSection } from "@/types";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps CMS text like "</script>" from closing the tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const organizationId = () => `${getSiteUrl()}/#organization`;

// The Sanity logo when set, otherwise the bundled brand file. Both are absolute URLs.
function logoUrl(settings?: SiteSettings) {
  return settings?.logo?.asset?.url || `${getSiteUrl()}/brand/logo-full.png`;
}

export function organizationJsonLd(settings?: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: settings?.siteName,
    url: getSiteUrl(),
    logo: logoUrl(settings),
    ...(settings?.contactInfo?.phone && { telephone: settings.contactInfo.phone }),
    ...(settings?.contactInfo?.email && { email: settings.contactInfo.email }),
    ...(settings?.contactInfo?.address && {
      address: { "@type": "PostalAddress", streetAddress: settings.contactInfo.address },
    }),
    sameAs: settings?.socialLinks?.map((s: SocialLink) => s.url).filter(Boolean) || [],
  };
}

export function websiteJsonLd(settings?: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings?.siteName,
    url: getSiteUrl(),
    publisher: { "@id": organizationId() },
    ...(settings?.siteTagline && { alternateName: settings.siteTagline }),
  };
}

// "1.250,50 ₺" -> 1250.5; anything non-numeric (e.g. a placeholder) yields undefined.
function parseTryPrice(value?: string) {
  const normalized = value?.replace(/[^\d.,]/g, "").replace(/\./g, "").replace(",", ".");
  const price = normalized ? Number(normalized) : NaN;
  return Number.isFinite(price) && price > 0 ? price : undefined;
}

/** The company's own service on the home page. Offers appear only when the price is shown on the page. */
export function homeServiceJsonLd(settings?: SiteSettings, pricing?: PricingSection, description?: string) {
  const price = pricing?.showPrice ? parseTryPrice(pricing.price) : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: settings?.siteTagline || settings?.siteName,
    ...(settings?.siteTagline && { serviceType: settings.siteTagline }),
    ...(description && { description }),
    url: getSiteUrl(),
    provider: { "@id": organizationId() },
    areaServed: { "@type": "Country", name: "TR" },
    ...(price && {
      offers: {
        "@type": "Offer",
        price,
        priceCurrency: "TRY",
        ...(pricing?.priceLabel && {
          priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "TRY", unitText: pricing.priceLabel },
        }),
      },
    }),
  };
}

export function articleJsonLd(post?: BlogPost, settings?: SiteSettings) {
  const url = `${getSiteUrl()}/blog/${post?.slug?.current}`;
  const image = urlForImage(post?.mainImage)?.width(1200).height(630).url();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post?.title,
    datePublished: post?.publishedAt,
    dateModified: post?._updatedAt || post?.publishedAt,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(image && { image: [image] }),
    author: { "@id": organizationId() },
    publisher: {
      "@type": "Organization",
      "@id": organizationId(),
      name: settings?.siteName,
      logo: { "@type": "ImageObject", url: logoUrl(settings) },
    },
    description: post?.excerpt,
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbListJsonLd(items: { label: string; href: string }[]) {
  const siteUrl = getSiteUrl();
  const allItems = items.filter((item) => item.href !== "/");

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href.startsWith("http") ? item.href : `${siteUrl}${item.href}`,
    })),
  };
}

export function serviceJsonLd(service?: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service?.title,
    url: `${getSiteUrl()}/hizmetler/${service?.slug?.current}`,
    ...(service?.mainImage?.asset?.url && { image: service.mainImage.asset.url }),
  };
}

export function projectJsonLd(project?: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project?.title,
    url: `${getSiteUrl()}/projeler/${project?.slug?.current}`,
    ...(project?.mainImage?.asset?.url && { image: project.mainImage.asset.url }),
  };
}
