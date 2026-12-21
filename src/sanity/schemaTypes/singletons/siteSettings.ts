import { defineField, defineType } from "sanity";
import { Settings, Building2, Phone, PanelTop, Cookie, ChartLine, Scale } from "lucide-react";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Ayarları",
  type: "document",
  icon: Settings,
  groups: [
    { name: "general", title: "Genel", icon: Building2, default: true },
    { name: "contact", title: "İletişim", icon: Phone },
    { name: "header", title: "Üst ve alt alan", icon: PanelTop },
    { name: "cookies", title: "Çerez bildirimi", icon: Cookie },
    { name: "legal", title: "Yasal metinler", icon: Scale },
    { name: "tracking", title: "SEO ve analitik", icon: ChartLine },
  ],
  fields: [
    // ─── General ───────────────────────────────────────────────────────────
    defineField({
      name: "siteName",
      title: "Site adı",
      type: "string",
      group: "general",
      description: "Tarayıcı sekmesinde ve arama sonuçlarında görünür.",
      validation: (Rule) => Rule.required(),
      initialValue: "Notrixa",
    }),
    defineField({
      name: "siteTagline",
      title: "Kısa tanım",
      type: "string",
      group: "general",
      description: "Ana sayfanın arama sonuçlarındaki başlığında site adının yanında görünür.",
      initialValue: "Kapıda Ödeme Sipariş Onayı ve İade Önleme",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      group: "general",
      description: "Şeffaf arka planlı SVG veya PNG yükleyin. Yatay logo için önerilen boyut 400×120 piksel.",
      fields: [defineField({ name: "alt", title: "Görsel açıklaması", type: "string", description: "Ör. Notrixa" })],
    }),
    defineField({
      name: "favicon",
      title: "Sekme ikonu (favicon)",
      type: "image",
      group: "general",
      description: "Tarayıcı sekmesinde görünen küçük ikon. 512×512 piksel kare görsel yükleyin.",
    }),

    // ─── Contact ───────────────────────────────────────────────────────────
    defineField({
      name: "contactInfo",
      title: "İletişim bilgileri",
      type: "object",
      group: "contact",
      description: "Footer'da, iletişim sayfasında ve WhatsApp butonunda kullanılır.",
      fields: [
        defineField({ name: "email", title: "E-posta", type: "string", initialValue: "info@notrixa.com" }),
        defineField({ name: "phone", title: "Telefon", type: "string", description: "Sitede görüneceği şekilde yazın. Ör. 0850 123 45 67" }),
        defineField({
          name: "whatsappNumber",
          title: "WhatsApp numarası",
          type: "string",
          description: "Ülke koduyla, boşluksuz yazın. Ör. +905001234567. Boş bırakılırsa sağ alttaki WhatsApp butonu görünmez.",
        }),
        defineField({ name: "address", title: "Adres", type: "text", rows: 3 }),
        defineField({
          name: "mapIframe",
          title: "Harita kodu",
          type: "text",
          rows: 4,
          description: "Google Maps'te Paylaş > Haritayı yerleştir adımındaki HTML kodunu yapıştırın. İsteğe bağlı.",
        }),
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Sosyal medya hesapları",
      type: "array",
      group: "contact",
      of: [{ type: "socialLink" }],
    }),

    // ─── Header & footer ───────────────────────────────────────────────────
    defineField({
      name: "loginButton",
      title: "Giriş butonu",
      type: "linkButton",
      group: "header",
      description: "Üst menüde satıcı paneline giden buton.",
      initialValue: { label: "Giriş", href: "https://call.notrixa.com" },
    }),
    defineField({
      name: "headerCta",
      title: "Üst menü ana butonu",
      type: "linkButton",
      group: "header",
      description: "Üst menünün sağındaki öne çıkan buton.",
      initialValue: { label: "Ön görüşme talep edin", href: "/demo" },
    }),
    defineField({
      name: "skipLinkLabel",
      title: "İçeriğe geç bağlantısı",
      type: "string",
      group: "header",
      description: "Klavyeyle gezinenler için sayfanın en üstünde, yalnızca odaklanınca görünen bağlantının yazısı.",
      initialValue: "İçeriğe geç",
    }),
    defineField({
      name: "footerText",
      title: "Footer açıklaması",
      type: "text",
      rows: 3,
      group: "header",
      description: "Footer'da logonun altında görünen kısa tanıtım metni.",
      initialValue:
        "Kapıda ödemeyle satış yapan e-ticaret markaları için sipariş onayı, kargo takibi ve iade önleme hizmeti.",
    }),

    // ─── Cookies ───────────────────────────────────────────────────────────
    defineField({
      name: "cookieBanner",
      title: "Çerez bildirimi",
      type: "object",
      group: "cookies",
      description: "Ziyaretçiye ilk girişte gösterilen çerez onayı. Analitik araçları yalnızca ziyaretçi kabul ederse çalışır.",
      fields: [
        defineField({ name: "title", title: "Bildirim başlığı", type: "string", initialValue: "Çerez tercihiniz" }),
        defineField({
          name: "text",
          title: "Bildirim metni",
          type: "text",
          rows: 3,
          initialValue:
            "Sitemizin nasıl kullanıldığını anlamak için analitik çerezler kullanıyoruz. Kabul etmezseniz yalnızca sitenin çalışması için gereken çerezler kullanılır.",
        }),
        defineField({ name: "acceptLabel", title: "Kabul butonu", type: "string", initialValue: "Kabul et" }),
        defineField({ name: "rejectLabel", title: "Reddet butonu", type: "string", initialValue: "Reddet" }),
        defineField({
          name: "settingsLabel",
          title: "Çerez tercihleri linki",
          type: "string",
          description: "Footer'da görünür; ziyaretçi seçimini değiştirmek için bildirimi yeniden açar.",
          initialValue: "Çerez tercihleri",
        }),
        defineField({ name: "policyLink", title: "Çerez politikası linki", type: "linkButton", initialValue: { label: "Çerez Politikası", href: "/cerez-politikasi" } }),
      ],
    }),

    // ─── Legal pages ───────────────────────────────────────────────────────
    defineField({
      name: "legalLabels",
      title: "Yasal metin sayfaları",
      type: "object",
      group: "legal",
      description: "Yasal metin sayfalarında (KVKK, çerez politikası vb.) ortak kullanılan yazılar. Metinlerin kendisi 'Yasal metinler' bölümündedir.",
      fields: [
        defineField({ name: "versionLabel", title: "Sürüm etiketi", type: "string", initialValue: "Sürüm" }),
        defineField({ name: "updatedLabel", title: "Güncelleme tarihi etiketi", type: "string", initialValue: "Son güncelleme" }),
        defineField({ name: "otherDocsTitle", title: "Diğer metinler başlığı", type: "string", initialValue: "Diğer yasal metinler" }),
      ],
    }),

    // ─── SEO & tracking ────────────────────────────────────────────────────
    defineField({
      name: "defaultSeo",
      title: "Varsayılan SEO",
      type: "object",
      group: "tracking",
      description: "Bir sayfanın kendi SEO alanı boşsa bu değerler kullanılır.",
      fields: [
        defineField({
          name: "metaTitle",
          title: "Arama sonucu başlığı",
          type: "string",
          validation: (Rule) => Rule.max(60),
          initialValue: "Notrixa | Kapıda Ödeme Sipariş Onayı ve İade Önleme",
        }),
        defineField({
          name: "metaDescription",
          title: "Arama sonucu açıklaması",
          type: "text",
          rows: 3,
          validation: (Rule) => Rule.max(160),
          initialValue:
            "Kapıda ödemeli siparişleri kargoya vermeden önce arayıp onaylıyor, sahte ve mükerrer siparişleri ayıklıyor, şubede bekleyen kargoyu takip ediyoruz.",
        }),
      ],
    }),
    defineField({
      name: "defaultOgImage",
      title: "Paylaşım görseli",
      type: "image",
      group: "tracking",
      description: "Site linki WhatsApp, LinkedIn gibi yerlerde paylaşıldığında görünen görsel. 1200×630 piksel.",
    }),
    defineField({
      name: "gaId",
      title: "Google Analytics kimliği",
      type: "string",
      group: "tracking",
      description: "G- ile başlayan kimlik. Ör. G-XXXXXXXXXX",
    }),
    defineField({
      name: "gtmId",
      title: "Google Tag Manager kimliği",
      type: "string",
      group: "tracking",
      description: "GTM- ile başlayan kimlik. Analytics'i Tag Manager üzerinden kuruyorsanız yalnızca bunu doldurun.",
    }),
    defineField({
      name: "metaPixelId",
      title: "Meta Pixel kimliği",
      type: "string",
      group: "tracking",
      description: "Meta Events Manager'daki sayısal Pixel kimliği. Ziyaretçi çerezleri kabul ettikten sonra yüklenir.",
    }),
    defineField({
      name: "googleSearchConsoleId",
      title: "Google Search Console doğrulama kodu",
      type: "string",
      group: "tracking",
      description: "Search Console'un verdiği meta etiketindeki content değeri.",
    }),
  ],
  preview: { prepare: () => ({ title: "Site Ayarları" }) },
});
