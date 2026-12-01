import { defineField, defineType } from "sanity";

export const blogPageType = defineType({
  name: "blogPage",
  title: "Blog Sayfası",
  type: "document",
  groups: [
    { name: "hero", title: "Sayfa üstü" },
    { name: "content", title: "Sayfa İçeriği" },
    { name: "labels", title: "Metinler" },
    { name: "seo", title: "SEO Ayarları" },
  ],
  fields: [
    // Page Hero Group
    defineField({
      name: "heroTitle",
      title: "Sayfa başlığı (üst alan)",
      type: "string",
      group: "hero",
      description: "Sayfanın en üstündeki büyük başlık. Boş bırakılırsa Sayfa Başlığı kullanılır.",
      initialValue: "Blog",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Kısa açıklama (üst alan)",
      type: "text",
      rows: 2,
      group: "hero",
      description: "Başlığın altındaki kısa açıklama.",
      initialValue: "Kapıda ödeme operasyonu, kargo takibi ve iade yönetimi üzerine yazılar.",
    }),
    defineField({
      name: "heroImage",
      title: "Üst alan arka plan görseli",
      type: "image",
      group: "hero",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Metni", type: "string" })],
      description: "İsteğe bağlı. Yüklenmezse sitenin koyu arka planı kullanılır.",
    }),
    // Content Group
    defineField({
      name: "pageTitle",
      title: "Sayfa Başlığı",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
      initialValue: "Blog",
    }),
    defineField({ name: "pageSubtitle", title: "Alt Başlık / Kısa Yazı", type: "text", rows: 3, group: "content" }),
    defineField({
      name: "ctaLabel",
      title: "Boş liste buton metni",
      type: "string",
      group: "content",
      description: "Henüz yazı yokken gösterilen buton. Boş bırakılırsa buton gizlenir.",
      initialValue: "Demo talep edin",
    }),
    defineField({ name: "ctaLink", title: "Boş liste buton linki", type: "string", group: "content", initialValue: "/demo" }),
    // Labels Group
    defineField({ name: "allLabel", title: "Tüm kategoriler filtresi", type: "string", group: "labels", initialValue: "Tümü" }),
    defineField({ name: "filterLabel", title: "Kategori filtresi erişilebilirlik etiketi", type: "string", group: "labels", description: "Ekran okuyucular için.", initialValue: "Kategoriye göre filtrele" }),
    defineField({ name: "emptyTitle", title: "Yazı yokken başlık", type: "string", group: "labels", initialValue: "Henüz yayınlanmış yazı yok" }),
    defineField({
      name: "emptyText",
      title: "Yazı yokken açıklama",
      type: "text",
      rows: 2,
      group: "labels",
      initialValue: "İlk yazılarımız hazırlanıyor. Bu sürede Notrixa'nın siparişlerinizi nasıl takip ettiğini bir demo görüşmesinde gösterebiliriz.",
    }),
    defineField({ name: "readingTimeSuffix", title: "Okuma süresi eki", type: "string", group: "labels", description: "Sayının arkasına eklenir, örn. \"4 dk okuma\".", initialValue: "dk okuma" }),
    defineField({ name: "backLabel", title: "Yazıdan listeye dönüş linki", type: "string", group: "labels", initialValue: "Tüm yazılar" }),
    defineField({ name: "relatedTitle", title: "İlgili yazılar başlığı", type: "string", group: "labels", initialValue: "İlgili yazılar" }),
    defineField({ name: "tagsLabel", title: "Etiketler başlığı", type: "string", group: "labels", initialValue: "Etiketler" }),
    // SEO Group
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
});
