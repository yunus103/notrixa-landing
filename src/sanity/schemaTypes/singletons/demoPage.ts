import { defineArrayMember, defineField, defineType } from "sanity";
import { CalendarCheck, FileText, ListChecks, Search } from "lucide-react";

const label = (name: string, title: string, initialValue: string, description?: string) =>
  defineField({ name, title, type: "string", description, initialValue, validation: (Rule) => Rule.required() });

export const demoPageType = defineType({
  name: "demoPage",
  title: "Demo Sayfası",
  type: "document",
  icon: CalendarCheck,
  groups: [
    { name: "content", title: "Sayfa içeriği", icon: FileText, default: true },
    { name: "form", title: "Form", icon: ListChecks },
    { name: "seo", title: "SEO", icon: Search },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Sayfa başlığı",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
      initialValue: "Demo talep edin",
    }),
    defineField({
      name: "intro",
      title: "Açıklama",
      type: "text",
      rows: 3,
      group: "content",
      initialValue:
        "Formu doldurun, mağazanızı ve sipariş hacminizi konuşmak için sizi arayalım. Görüşmede hizmetin sizin için nasıl işleyeceğini panel üzerinde gösteririz.",
    }),
    defineField({
      name: "pointsTitle",
      title: "Maddeler başlığı",
      type: "string",
      group: "content",
      initialValue: "Görüşmede neler konuşacağız",
    }),
    defineField({
      name: "points",
      title: "Maddeler",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "string" })],
      initialValue: [
        "Mağazanızdaki kapıda ödeme sürecini birlikte inceleriz.",
        "Panelde örnek siparişler üzerinden aşamaları gösteririz.",
        "Fiyatlandırmayı sipariş hacminize göre netleştiririz.",
      ],
    }),
    defineField({
      name: "form",
      title: "Form metinleri",
      description: "Formdaki alan adları, seçenekler ve mesajlar.",
      type: "object",
      group: "form",
      fields: [
        label("nameLabel", "Ad soyad alanı", "Ad soyad"),
        label("companyLabel", "Firma alanı", "Firma / marka adı"),
        label("phoneLabel", "Telefon alanı", "Telefon"),
        label("emailLabel", "E-posta alanı", "E-posta"),
        label("platformLabel", "Mağaza altyapısı alanı", "Mağaza altyapınız"),
        defineField({
          name: "platformOptions",
          title: "Mağaza altyapısı seçenekleri",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
          initialValue: ["Shopify", "ikas", "Nestro", "Ticimax", "Diğer"],
        }),
        label("ordersLabel", "Sipariş adedi alanı", "Aylık kapıda ödeme sipariş adedi"),
        defineField({
          name: "ordersOptions",
          title: "Sipariş adedi seçenekleri",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
          initialValue: ["0–500", "500–2.000", "2.000–5.000", "5.000–10.000", "10.000 üzeri"],
        }),
        label("carrierLabel", "Kargo firması alanı", "Kullandığınız kargo firması"),
        label("carrierPlaceholder", "Kargo firması örnek yazısı", "Ör. Aras, Yurtiçi", "Alan boşken içinde soluk görünen yazı."),
        label("messageLabel", "Mesaj alanı", "Eklemek istedikleriniz (isteğe bağlı)"),
        label("consentText", "Onay kutusu metni", "Kişisel verilerimin KVKK Aydınlatma Metni kapsamında işlenmesini kabul ediyorum."),
        label("submitLabel", "Gönder butonu", "Demo talep et"),
        label("successTitle", "Başarı başlığı", "Talebiniz alındı"),
        label("successMessage", "Başarı mesajı", "En kısa sürede sizi arayacağız."),
        label("errorMessage", "Hata mesajı", "Bir sorun oluştu. Lütfen tekrar deneyin ya da info@notrixa.com adresine yazın."),
      ],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Demo Sayfası" }) },
});
