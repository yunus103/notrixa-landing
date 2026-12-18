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

const navItem = defineArrayMember({
  type: "object",
  name: "navItem",
  title: "Link",
  fields: [
    defineField({ name: "label", title: "Görünen ad", type: "string", validation: (Rule) => Rule.required() }),
    hrefField,
    defineField({ name: "openInNewTab", title: "Yeni sekmede aç", type: "boolean", initialValue: false }),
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
        "Sayfanın üstündeki menü. Sürükleyerek sıralayabilirsiniz. 'Giriş' ve 'Ön görüşme talep edin' butonları Site Ayarları'ndan yönetilir.",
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
    defineField({
      name: "legalLinks",
      title: "Yasal linkler (footer alt satırı)",
      type: "array",
      description: "Footer'ın en alt satırında, telif yazısının yanında görünen yasal metin linkleri.",
      of: [navItem],
      initialValue: keyed("navItem", [
        { label: "KVKK Aydınlatma Metni", href: "/kvkk-aydinlatma-metni" },
        { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
        { label: "Çerez Politikası", href: "/cerez-politikasi" },
        { label: "Kullanım Koşulları", href: "/kullanim-kosullari" },
        { label: "Hizmet Sözleşmesi", href: "/hizmet-sozlesmesi" },
        { label: "Veri İşleme Sözleşmesi", href: "/veri-isleme-sozlesmesi" },
      ]),
    }),
  ],
  preview: { prepare: () => ({ title: "Menüler" }) },
});
