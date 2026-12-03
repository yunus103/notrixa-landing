import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cachedFetch } from "@/sanity/lib/client";
import { contactPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/site/ButtonLink";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { ContactPage as ContactPageType } from "@/types";

async function getContactPage() {
  return cachedFetch<ContactPageType>(contactPageQuery, {}, { next: { tags: ["contact", "layout"] } });
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getContactPage();
  return buildMetadata({
    title: data?.heroTitle || data?.pageTitle,
    description: data?.heroSubtitle || data?.pageSubtitle,
    canonicalPath: "/iletisim",
    pageSeo: data?.seo,
  });
}

// Accepts the stored Google Maps embed code or a bare embed URL; anything else renders no map.
function mapEmbedSrc(value?: string) {
  const raw = value?.match(/src=["']([^"']+)["']/i)?.[1] ?? value?.trim();
  if (!raw) return undefined;
  try {
    const url = new URL(raw.replace(/&amp;/g, "&"));
    const google = url.hostname === "www.google.com" && url.pathname.startsWith("/maps/embed");
    const legacy = url.hostname === "maps.google.com";
    return url.protocol === "https:" && (google || legacy) ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

// wa.me needs the number in international format without "+" or leading zeros; Turkish numbers are often stored as 05XX...
function whatsappHref(number: string) {
  const digits = number.replace(/\D/g, "").replace(/^00/, "");
  const international = digits.startsWith("0") ? `9${digits}` : digits.length === 10 ? `90${digits}` : digits;
  return `https://wa.me/${international}`;
}

interface InfoItem {
  key: string;
  label?: string;
  value: string;
  href?: string;
  external?: boolean;
  icon: React.ReactNode;
}

// Contact lines printed on the yellow band: label small, value big, an ink rule above. No card boxes.
function InfoCard({ item }: { item: InfoItem }) {
  const content = (
    <>
      <span className="flex items-center gap-2 text-[13.5px] font-medium text-fg-muted">
        {item.icon}
        {item.label}
      </span>
      <span className="text-[clamp(18px,1.6vw,22px)] leading-snug font-bold tracking-[-0.012em] break-words whitespace-pre-line text-fg decoration-2 underline-offset-4 [font-stretch:104%] group-hover:underline">
        {/* Long addresses in a narrow column break after "@" rather than mid-word. */}
        {item.key === "email" && item.value.includes("@") ? (
          <>
            {item.value.slice(0, item.value.indexOf("@"))}
            <wbr />
            {item.value.slice(item.value.indexOf("@"))}
          </>
        ) : (
          item.value
        )}
      </span>
    </>
  );
  const classes = "flex h-full flex-col gap-2 border-t-2 border-fg pt-4 pb-2";

  if (!item.href) return <div className={classes}>{content}</div>;
  return (
    <a
      href={item.href}
      {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(classes, "group rounded-[2px]")}
    >
      {content}
    </a>
  );
}

export default async function ContactPage() {
  const data = await getContactPage();
  if (!data) return null;

  const contact = data.contactInfo;
  const labels = data.infoLabels;
  const title = data.heroTitle || data.pageTitle;
  const subtitle = data.heroSubtitle || data.pageSubtitle;
  const showForm = Boolean(data.showForm && data.form);
  const mapSrc = mapEmbedSrc(contact?.mapIframe);

  const items: InfoItem[] = [];
  if (contact?.email)
    items.push({ key: "email", label: labels?.emailLabel, value: contact.email, href: `mailto:${contact.email}`, icon: <Mail aria-hidden className="size-4" /> });
  if (contact?.phone)
    items.push({ key: "phone", label: labels?.phoneLabel, value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`, icon: <Phone aria-hidden className="size-4" /> });
  if (contact?.whatsappNumber)
    items.push({
      key: "whatsapp",
      label: labels?.whatsappLabel,
      value: contact.whatsappNumber,
      href: whatsappHref(contact.whatsappNumber),
      external: true,
      icon: <FaWhatsapp aria-hidden className="size-4" />,
    });
  if (contact?.address) items.push({ key: "address", label: labels?.addressLabel, value: contact.address, icon: <MapPin aria-hidden className="size-4" /> });

  return (
    <>
      <section className="band-signal overflow-x-clip bg-bg text-fg">
        <Container className="pt-[clamp(28px,4.5vw,56px)] pb-[clamp(48px,7vw,104px)]">
          <Breadcrumbs className="mb-[clamp(28px,4vw,48px)]" />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16">
            <div>
              <h1 className="type-h1 max-w-[16ch] text-fg">{title}</h1>
              {subtitle && <p className="type-lead mt-6 max-w-[52ch] text-fg-muted">{subtitle}</p>}
            </div>
            {(data.demoText || data.demoButton?.href) && (
              <div className="flex flex-col items-start gap-4">
                {data.demoText && <p className="max-w-[44ch] text-[15px] leading-relaxed text-fg-muted">{data.demoText}</p>}
                {data.demoButton?.href && <ButtonLink button={data.demoButton} variant="secondary" />}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <ul className="mt-[clamp(40px,6vw,72px)] grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item) => (
                <li key={item.key} className="min-w-0">
                  <InfoCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {(showForm || mapSrc) && (
        <Section containerClassName={cn("grid gap-10", showForm && mapSrc && "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12")}>
          {showForm && data.form && (
            // Forms always sit on label paper, here a white sheet on the ink band.
            <div className="band-label rounded-[4px] bg-bg p-5 text-fg sm:p-8 lg:p-10">
              {data.formTitle && (
                <h2 id="contact-form-title" className="mb-6 text-[clamp(26px,2.6vw,36px)] leading-[1.04] font-extrabold tracking-[-0.024em] sm:mb-8">
                  {data.formTitle}
                </h2>
              )}
              <ContactForm labels={data.form} successMessage={data.successMessage} labelledBy={data.formTitle ? "contact-form-title" : undefined} />
            </div>
          )}

          {mapSrc && (
            <div className="min-h-[320px] overflow-hidden rounded-lg border border-line-strong sm:min-h-[400px]">
              <iframe
                src={mapSrc}
                title={labels?.addressLabel}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full min-h-[320px] w-full border-0 sm:min-h-[400px]"
              />
            </div>
          )}
        </Section>
      )}
    </>
  );
}
