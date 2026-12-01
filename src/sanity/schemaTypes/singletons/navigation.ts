import { defineArrayMember, defineField, defineType } from "sanity";
import { Menu } from "lucide-react";
import { keyed } from "../../lib/keyed";

const hrefField = defineField({
  name: "href",
  title: "Gideceği adres",
  type: "string",
  description:
    "Site içi sayfa için / ile başlayın (ör. /blog). Ana sayfadaki bölümler: /#nasil-calisir, /#panel, /#entegrasyonlar, /#fiyatlandirma, /#sss. Başka site için https:// ile yazın.",
  validation: (Rule) => Rule.required(),
});

const subLink = defineArrayMember({
  type: "object",
  name: "navSubItem",
  title: "Alt link",
  fields: [
    defineField({ name: "label", title: "Görünen ad", type: "string", validation: (Rule) => Rule.required() }),
    hrefField,
    defineField({ name: "openInNewTab", title: "Yeni sekmede aç", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

const navItem = defineArrayMember({
  type: "object",
  name: "navItem",
  title: "Link",
  fields: [
    defineField({ name: "label", title: "Görünen ad", type: "string", validation: (Rule) => Rule.required() }),
    hrefField,
    defineField({ name: "openInNewTab", title: "Yeni sekmede aç", type: "boolean", initialValue: false }),
    defineField({
      name: "subLinks",
      title: "Alt linkler",
      type: "array",
      description: "İsteğe bağlı. Doldurursanız bu link açılır menü olur.",
      of: [subLink],
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const navigationType = defineType({
  name: "navigation",
  title: "Menüler",
  type: "document",
  icon: Menu,
  fields: [
    defineField({
      name: "headerLinks",
      title: "Üst menü",
      type: "array",
      description:
        "Sayfanın üstündeki menü. Sürükleyerek sıralayabilirsiniz. 'Giriş' ve 'Demo talep edin' butonları Site Ayarları'ndan yönetilir.",
      of: [navItem],
      initialValue: keyed("navItem", [
        { label: "Nasıl çalışır", href: "/#nasil-calisir" },
        { label: "Panel", href: "/#panel" },
        { label: "Entegrasyonlar", href: "/#entegrasyonlar" },
        { label: "Fiyatlandırma", href: "/#fiyatlandirma" },
        { label: "Blog", href: "/blog" },
        { label: "İletişim", href: "/iletisim" },
      ]),
    }),
    defineField({
      name: "footerLinks",
      title: "Alt menü (footer)",
      type: "array",
      description: "Sayfanın en altındaki linkler.",
      of: [navItem],
      initialValue: keyed("navItem", [
        { label: "Nasıl çalışır", href: "/#nasil-calisir" },
        { label: "Panel", href: "/#panel" },
        { label: "Entegrasyonlar", href: "/#entegrasyonlar" },
        { label: "Fiyatlandırma", href: "/#fiyatlandirma" },
        { label: "SSS", href: "/#sss" },
        { label: "Blog", href: "/blog" },
        { label: "Demo talep edin", href: "/demo" },
        { label: "İletişim", href: "/iletisim" },
      ]),
    }),
  ],
  preview: { prepare: () => ({ title: "Menüler" }) },
});
