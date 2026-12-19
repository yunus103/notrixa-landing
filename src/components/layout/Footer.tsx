import Link from "next/link";
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube, FaTiktok, FaPinterest, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/site/Container";
import { Wordmark } from "@/components/site/Wordmark";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import type { Navigation, NavItem, SiteSettings } from "@/types";

const socialIconMap: Record<string, React.ElementType> = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  twitter: FaXTwitter,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
};

// min-h keeps mobile touch targets at 44px; desktop rows shrink back to text height.
const linkClass = "inline-flex min-h-11 items-center rounded-sm text-[14.5px] text-fg-muted transition-colors hover:text-fg lg:min-h-0";

function FooterLink({ item }: { item: NavItem }) {
  return (
    <Link
      href={item.href || "#"}
      prefetch={false}
      target={item.openInNewTab ? "_blank" : undefined}
      rel={item.openInNewTab ? "noopener noreferrer" : undefined}
      className={linkClass}
    >
      {item.label}
    </Link>
  );
}

export function Footer({ settings, navigation }: { settings?: SiteSettings; navigation?: Navigation }) {
  const allLinks = navigation?.footerLinks ?? [];
  // Items with sub-links become their own titled column; plain items share one column.
  const groups = allLinks.filter((item) => item.subLinks?.length);
  const flatLinks = allLinks.filter((item) => !item.subLinks?.length);
  const socialLinks = (settings?.socialLinks ?? []).filter((s) => s.url && socialIconMap[s.platform]);
  const contact = settings?.contactInfo;
  const whatsapp = contact?.whatsappNumber?.replace(/\D/g, "");
  const hasContact = contact?.email || contact?.phone || whatsapp || contact?.address;

  return (
    <footer className="border-t border-line bg-surface-1">
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Link href="/" prefetch={false} aria-label={`${settings?.siteName} ana sayfa`} className="-my-1.5 self-start rounded-md py-1.5">
            <Wordmark siteName={settings?.siteName} logo={settings?.logo} />
          </Link>
          {settings?.footerText && <p className="max-w-[40ch] text-[15px] leading-relaxed text-fg-muted">{settings.footerText}</p>}
          {socialLinks.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = socialIconMap[social.platform];
                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="grid size-11 place-items-center rounded-md border border-line-strong text-fg-muted transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                    >
                      <Icon size={15} />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
          {flatLinks.length > 0 && (
            <nav aria-label="Alt menü" className="col-span-2 sm:col-span-2">
              <ul className="grid grid-cols-2 gap-x-6 lg:gap-y-3">
                {flatLinks.map((item) => (
                  <li key={item.href}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {groups.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <p className="mb-4 text-[15px] font-bold text-fg">{group.label}</p>
              <ul className="flex flex-col lg:gap-3">
                {group.subLinks?.map((item) => (
                  <li key={item.href}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {hasContact && (
            <address className="col-span-2 flex flex-col not-italic lg:gap-3 sm:col-span-1 lg:col-span-2 lg:justify-self-end">
              {contact?.email && (
                <a href={`mailto:${contact.email}`} className={`${linkClass} gap-2.5 break-all`}>
                  <Mail aria-hidden size={15} className="shrink-0 text-fg-faint" />
                  {contact.email}
                </a>
              )}
              {contact?.phone && (
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={`${linkClass} gap-2.5`}>
                  <Phone aria-hidden size={15} className="shrink-0 text-fg-faint" />
                  {contact.phone}
                </a>
              )}
              {whatsapp && (
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2.5`}>
                  <FaWhatsapp aria-hidden size={15} className="shrink-0 text-fg-faint" />
                  {contact?.whatsappNumber}
                </a>
              )}
              {contact?.address && (
                <p className="flex items-start gap-2.5 py-2.5 text-[14.5px] lg:py-0 leading-relaxed whitespace-pre-line text-fg-muted">
                  <MapPin aria-hidden size={15} className="mt-[3px] shrink-0 text-fg-faint" />
                  {contact.address}
                </p>
              )}
            </address>
          )}
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6">
          <p className="text-[13px] text-fg-faint">
            © {new Date().getFullYear()} {settings?.siteName}
          </p>
          {((navigation?.legalLinks?.length ?? 0) > 0 || settings?.cookieBanner?.settingsLabel) && (
            <ul aria-label="Yasal metinler" className="flex flex-wrap items-center gap-x-5">
              {navigation?.legalLinks?.map((item) => (
                <li key={item.href}>
                  <Link href={item.href || "#"} prefetch={false} className="inline-flex min-h-11 items-center rounded-md text-xs lg:min-h-8 text-fg-faint transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
              {settings?.cookieBanner?.settingsLabel && (
                <li>
                  <CookieSettingsButton label={settings.cookieBanner.settingsLabel} />
                </li>
              )}
            </ul>
          )}
        </Container>
      </div>
    </footer>
  );
}
