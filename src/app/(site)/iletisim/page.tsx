import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cachedFetch } from "@/sanity/lib/client";
import { contactPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { Card } from "@/components/site/Card";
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

function InfoCard({ item }: { item: InfoItem }) {
  const content = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-line bg-surface-3 text-fg-muted transition-colors group-hover:text-fg">
        {item.icon}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        {item.label && <span className="text-[13px] text-fg-faint">{item.label}</span>}
        <span className="text-[15px] font-medium break-words whitespace-pre-line text-fg">{item.value}</span>
      </span>
    </>
  );
  const classes = "group flex min-h-[72px] items-center gap-4 rounded-2xl border border-line bg-surface-2 p-4";

  if (!item.href) return <div className={classes}>{content}</div>;
  return (
    <a
      href={item.href}
      {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(classes, "transition-colors hover:border-line-strong hover:bg-surface-3")}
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
    items.push({ key: "email", label: labels?.emailLabel, value: contact.email, href: `mailto:${contact.email}`, icon: <Mail aria-hidden className="size-[18px]" /> });
  if (contact?.phone)
    items.push({ key: "phone", label: labels?.phoneLabel, value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`, icon: <Phone aria-hidden className="size-[18px]" /> });
  if (contact?.whatsappNumber)
    items.push({
      key: "whatsapp",
      label: labels?.whatsappLabel,
      value: contact.whatsappNumber,
      href: whatsappHref(contact.whatsappNumber),
      external: true,
      icon: <FaWhatsapp aria-hidden className="size-[18px]" />,
    });
  if (contact?.address) items.push({ key: "address", label: labels?.addressLabel, value: contact.address, icon: <MapPin aria-hidden className="size-[18px]" /> });

  return (
    <div className="relative bg-spot">
      <Container
        className={cn(
          "grid gap-12 pt-[clamp(40px,7vw,96px)] pb-[clamp(72px,10vw,140px)]",
          showForm && "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24"
        )}
      >
        <div className={cn("flex flex-col gap-10", showForm && "lg:sticky lg:top-[calc(var(--header-offset)+40px)] lg:transition-[top] lg:duration-300 lg:ease-out motion-reduce:transition-none lg:self-start")}>
          <div className="flex flex-col gap-5">
            <Breadcrumbs className="mb-1" />
            <h1 className="text-chrome max-w-[14ch] pb-1 text-[clamp(36px,5vw,60px)] leading-[1.04] font-semibold tracking-[-0.035em]">{title}</h1>
            {subtitle && <p className="max-w-[46ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{subtitle}</p>}
          </div>

          {items.length > 0 && (
            <ul className={cn("grid gap-3", showForm ? "sm:grid-cols-2 lg:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-4")}>
              {items.map((item) => (
                <li key={item.key} className="min-w-0">
                  <InfoCard item={item} />
                </li>
              ))}
            </ul>
          )}

          {(data.demoText || data.demoButton?.href) && (
            <div className="flex flex-col items-start gap-4 border-t border-line pt-8">
              {data.demoText && <p className="max-w-[44ch] text-sm leading-relaxed text-fg-muted">{data.demoText}</p>}
              {data.demoButton?.href && <ButtonLink button={data.demoButton} variant="secondary" arrow />}
            </div>
          )}
        </div>

        {showForm && data.form && (
          <Card className="p-5 shadow-window sm:p-8 lg:p-10">
            {data.formTitle && (
              <h2 id="contact-form-title" className="mb-6 text-xl font-semibold tracking-[-0.02em] sm:mb-8 sm:text-2xl">
                {data.formTitle}
              </h2>
            )}
            <ContactForm labels={data.form} successMessage={data.successMessage} labelledBy={data.formTitle ? "contact-form-title" : undefined} />
          </Card>
        )}

        {mapSrc && (
          <div className={cn("overflow-hidden rounded-2xl border border-line", showForm && "lg:col-span-2")}>
            <iframe
              src={mapSrc}
              title={labels?.addressLabel}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0 sm:h-[400px]"
            />
          </div>
        )}
      </Container>
    </div>
  );
}
