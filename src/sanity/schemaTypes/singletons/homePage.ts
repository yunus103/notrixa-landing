import { defineArrayMember, defineField, defineType } from "sanity";
import {
  Home,
  ChartColumn,
  TriangleAlert,
  Route,
  LayoutDashboard,
  Plug,
  Quote,
  ShieldCheck,
  Tag,
  CircleHelp,
  Megaphone,
  Newspaper,
  Search,
} from "lucide-react";
import { keyed } from "../../lib/keyed";

const enabled = (initialValue = true) =>
  defineField({
    name: "enabled",
    title: "Bu bölümü sitede göster",
    type: "boolean",
    description: "Kapatırsanız bölüm sitede görünmez. Yazdığınız içerik silinmez, istediğiniz zaman tekrar açabilirsiniz.",
    initialValue,
  });

const sectionTitle = (initialValue: string) =>
  defineField({
    name: "title",
    title: "Başlık",
    type: "string",
    description: "Bölümün ana başlığı.",
    validation: (Rule) => Rule.required(),
    initialValue,
  });

const sectionIntro = (initialValue: string) =>
  defineField({ name: "intro", title: "Açıklama", type: "text", rows: 3, description: "Başlığın altındaki açıklama metni.", initialValue });

const titleDescriptionItem = (name: string, title: string) =>
  defineArrayMember({
    type: "object",
    name,
    title,
    fields: [
      defineField({ name: "title", title: "Başlık", type: "string", validation: (Rule) => Rule.required() }),
      defineField({ name: "description", title: "Açıklama", type: "text", rows: 3 }),
    ],
    preview: { select: { title: "title", subtitle: "description" } },
  });

export const homePageType = defineType({
  name: "homePage",
  title: "Ana Sayfa",
  type: "document",
  icon: Home,
  groups: [
    { name: "hero", title: "Giriş", icon: Home, default: true },
    { name: "stats", title: "Rakamlar", icon: ChartColumn },
    { name: "problem", title: "Sorun", icon: TriangleAlert },
    { name: "howItWorks", title: "Nasıl çalışır", icon: Route },
    { name: "panel", title: "Panel", icon: LayoutDashboard },
    { name: "setup", title: "Kurulum ve entegrasyonlar", icon: Plug },
    { name: "references", title: "Referanslar", icon: Quote },
    { name: "security", title: "Güvenlik", icon: ShieldCheck },
    { name: "pricing", title: "Fiyatlandırma", icon: Tag },
    { name: "faq", title: "SSS", icon: CircleHelp },
    { name: "finalCta", title: "Son çağrı", icon: Megaphone },
    { name: "blog", title: "Blog", icon: Newspaper },
    { name: "seo", title: "SEO", icon: Search },
  ],
  fields: [
    // ─── Hero ──────────────────────────────────────────────────────────────
    defineField({
      name: "hero",
      title: "Giriş bölümü",
      description: "Sayfayı açan ziyaretçinin ilk gördüğü alan.",
      type: "object",
      group: "hero",
      fields: [
        defineField({
          name: "title",
          title: "Ana başlık",
          type: "text",
          rows: 2,
          description: "Sayfanın en büyük başlığı. Kısa ve net tutun.",
          validation: (Rule) => Rule.required(),
          initialValue: "Kapıda ödemeli siparişlerinizi arayıp onaylıyor, teslim edilene kadar takip ediyoruz.",
        }),
        defineField({
          name: "titleHighlight",
          title: "Başlıkta vurgulanacak kısım",
          type: "string",
          description: "Ana başlıkta öne çıkarmak istediğiniz kelimeleri başlıkta yazdığınız şekliyle aynen girin. Boş bırakabilirsiniz.",
          initialValue: "teslim edilene kadar",
        }),
        defineField({
          name: "subtitle",
          title: "Açıklama",
          type: "text",
          rows: 4,
          description: "Başlığın altındaki paragraf.",
          initialValue:
            "Sahte ve iptal siparişleri kargoya çıkmadan ayıklıyor, yoldaki müşterinizi bilgilendiriyor, şubeye dönen gönderiler için müşterinize yeniden ulaşıyoruz. Her siparişin sonucunu ve maliyetinize etkisini panelinizden canlı izlersiniz.",
        }),
        defineField({
          name: "primaryButton",
          title: "Ana buton",
          type: "linkButton",
          initialValue: { label: "Demo talep edin", href: "/demo" },
        }),
        defineField({
          name: "secondaryButton",
          title: "İkinci buton",
          type: "linkButton",
          initialValue: { label: "Süreci inceleyin", href: "/#nasil-calisir" },
        }),
        defineField({
          name: "integrationsLabel",
          title: "Entegrasyon satırı yazısı",
          type: "string",
          description: "Giriş bölümünün altında, platform adlarının önünde görünür. Platformlar 'Kurulum ve entegrasyonlar' sekmesinden gelir.",
          initialValue: "Entegre çalışır",
        }),
      ],
    }),

    // ─── Stats ─────────────────────────────────────────────────────────────
    defineField({
      name: "stats",
      title: "Rakamlar şeridi",
      description: "Giriş bölümünün altındaki sonuç rakamları. Yalnızca gerçek ve doğrulanabilir verileri girin.",
      type: "object",
      group: "stats",
      fields: [
        enabled(),
        defineField({
          name: "items",
          title: "Rakamlar",
          type: "array",
          description: "En iyi görünüm için 4 rakam girin.",
          validation: (Rule) => Rule.max(4),
          of: [
            defineArrayMember({
              type: "object",
              name: "statItem",
              title: "Rakam",
              fields: [
                defineField({ name: "value", title: "Değer", type: "string", description: "Ör. 48.912, %91,4, 6,8x", validation: (Rule) => Rule.required() }),
                defineField({ name: "label", title: "Açıklama", type: "string", description: "Rakamın altında yazan kısa açıklama.", validation: (Rule) => Rule.required() }),
              ],
              preview: { select: { title: "value", subtitle: "label" } },
            }),
          ],
          initialValue: keyed("statItem", [
            { value: "XX.XXX", label: "İşlenen kapıda ödeme siparişi" },
            { value: "%XX", label: "Ortalama teslimat oranı" },
            { value: "X.XXX", label: "Önlenen iade" },
            { value: "X,Xx", label: "Ortalama ROI" },
          ]),
        }),
        defineField({
          name: "footnote",
          title: "Kaynak notu",
          type: "string",
          description: "Rakamların kaynağı ve dönemi. Ör. 'Notrixa panelindeki canlı veriler, Haziran–Kasım 2026'.",
          initialValue: "Notrixa panelindeki canlı veriler, [dönem].",
        }),
      ],
    }),

    // ─── Problem ───────────────────────────────────────────────────────────
    defineField({
      name: "problem",
      title: "Sorun bölümü",
      description: "Kapıda ödemede iadenin satıcıya maliyetini anlatan bölüm.",
      type: "object",
      group: "problem",
      fields: [
        enabled(),
        sectionTitle("Kapıda ödemede her iade size üç kez maliyet çıkarır."),
        sectionIntro("Kapıda reddedilen ya da şubede bekleyip geri dönen her sipariş için gidiş-dönüş kargo ücreti ödersiniz, siparişi hazırlamak için harcanan emek boşa gider ve o müşteriyi getiren reklam bütçesi karşılıksız kalır."),
        defineField({
          name: "costs",
          title: "Maliyet kalemleri",
          type: "array",
          description: "Bir iadenin satıcıya çıkardığı maliyetler. En iyi görünüm için 3 kalem girin.",
          of: [titleDescriptionItem("costItem", "Maliyet kalemi")],
          initialValue: keyed("costItem", [
            { title: "Gidiş-dönüş kargo", description: "Teslim edilmeyen gönderinin hem gidiş hem dönüş ücreti size yansır." },
            { title: "Operasyon maliyeti", description: "Paketleme, depo ve iade kabul işlemleri teslim edilmeyen sipariş için de yapılır." },
            { title: "Boşa giden reklam yatırımı", description: "Siparişi getiren reklam harcaması, teslimat olmadığında karşılıksız kalır." },
          ]),
        }),
        defineField({
          name: "causes",
          title: "İadenin sebepleri",
          type: "array",
          description: "Kısa maddeler halinde iade sebepleri.",
          of: [defineArrayMember({ type: "string" })],
          initialValue: [
            "Sahte ve mükerrer siparişler",
            "Ulaşılamayan müşteriler",
            "Kapıda fikir değiştiren müşteriler",
            "Şubede bekleyip süresi dolan gönderiler",
          ],
        }),
      ],
    }),

    // ─── How it works ──────────────────────────────────────────────────────
    defineField({
      name: "howItWorks",
      title: "Nasıl çalışır bölümü",
      description: "Hizmetin üç aşamasını anlatan bölüm. Etkileşimli sipariş senaryoları sitenin kodunda tanımlıdır.",
      type: "object",
      group: "howItWorks",
      fields: [
        enabled(),
        sectionTitle("Siparişiniz mağazanıza düştüğü andan teslim edilene kadar üç aşamada ilerler."),
        sectionIntro("Her aşamada ekibimiz müşterinizle iletişime geçer, sonucu mağazanıza ve panelinize yazar."),
        defineField({
          name: "stages",
          title: "Aşamalar",
          type: "array",
          description: "Hizmetin aşamaları. Sırası sitede görünen sıradır.",
          of: [titleDescriptionItem("stage", "Aşama")],
          initialValue: keyed("stage", [
            {
              title: "Onay & Çıkış",
              description:
                "Müşteriniz aranır; sipariş onaylanır, adres ve telefon düzeltilir, iptal ve sahte siparişler kargoya çıkmadan ayıklanır. Ulaşılamayan müşteriye WhatsApp mesajı gider, erteleyen müşteri istediği saatte yeniden aranır.",
            },
            {
              title: "Teslimat & İletişim",
              description:
                "Kargonuz takip numarasıyla izlenir. Müşterinize kargonun yola çıktığı ve dağıtıma çıktığı WhatsApp ile bildirilir. Takip numarası girilmeden kargolanan sipariş için size anında uyarı düşer.",
            },
            {
              title: "Süpervizör",
              description:
                "Teslim edilemeyip şubeye dönen gönderi otomatik olarak bu aşamaya alınır. Ekibimiz müşterinize ulaşır, şubeden teslim alma ya da tekrar dağıtım ayarlar. Şubede bekleme süresi geri sayımla izlenir.",
            },
          ]),
        }),
        defineField({
          name: "scenariosIntro",
          title: "Senaryolar açıklaması",
          type: "string",
          description: "Senaryo seçicinin üstündeki kısa yönlendirme.",
          initialValue: "Bir senaryo seçin, siparişin yolculuğunu adım adım izleyin.",
        }),
        defineField({
          name: "storeTitle",
          title: "Mağazaya geri yazma başlığı",
          type: "string",
          initialValue: "Sonuçlar mağazanızdaki siparişin üzerine yazılır.",
        }),
        defineField({
          name: "storeText",
          title: "Mağazaya geri yazma açıklaması",
          type: "text",
          rows: 4,
          initialValue:
            "Ekibinizin ayrı bir ekran açmasına gerek kalmaz. Her siparişte durumu gösteren tek bir etiket, sipariş notunda işlem geçmişi ve düzeltilen adres yer alır. İsterseniz müşterinin iptal ettiği sipariş mağazanızda da iptal edilir; Shopify'da onaylanmayan siparişin kargolanması kilitlenebilir.",
        }),
        defineField({
          name: "storeTags",
          title: "Mağazadaki etiketler",
          type: "array",
          description: "Mağazadaki siparişe yazılan etiket örnekleri.",
          of: [defineArrayMember({ type: "string" })],
          initialValue: [
            "Notrixa: Onaylandı",
            "Notrixa: Ulaşılamadı",
            "Notrixa: WP Bekliyor",
            "Notrixa: Ertelendi",
            "Notrixa: İptal - GÖNDERME",
          ],
        }),
      ],
    }),

    // ─── Panel ─────────────────────────────────────────────────────────────
    defineField({
      name: "panel",
      title: "Panel bölümü",
      description: "Satıcı panelini ve ölçülen değeri (Toplam Katkı, ROI) anlatan bölüm.",
      type: "object",
      group: "panel",
      fields: [
        enabled(),
        sectionTitle("Siparişlerinizi, aramaları ve kargoyu tek panelden canlı izlersiniz."),
        sectionIntro("Panel, ekibimizin her siparişte yaptığı işi ve bunun işletmenize etkisini gösterir. Kendi ekibinize kullanıcı açabilir, sipariş üzerinden bize talep iletebilirsiniz."),
        defineField({
          name: "screens",
          title: "Panel ekranları",
          type: "array",
          description: "Tanıtılacak panel ekranları. Görsel olarak panelden alınmış ekran görüntüsü yükleyebilirsiniz; gerçek müşteri verisi içermemesine dikkat edin.",
          of: [
            defineArrayMember({
              type: "object",
              name: "panelScreen",
              title: "Ekran",
              fields: [
                defineField({ name: "title", title: "Ekran adı", type: "string", validation: (Rule) => Rule.required() }),
                defineField({ name: "description", title: "Açıklama", type: "text", rows: 3 }),
                defineField({
                  name: "image",
                  title: "Ekran görüntüsü",
                  type: "image",
                  options: { hotspot: true },
                  fields: [defineField({ name: "alt", title: "Görsel açıklaması", type: "string", description: "Görme engelli ziyaretçiler ve arama motorları için kısa açıklama." })],
                }),
              ],
              preview: { select: { title: "title", subtitle: "description", media: "image" } },
            }),
          ],
          initialValue: keyed("panelScreen", [
            { title: "Genel Bakış", description: "Günün sipariş, kargo ve arama özeti; Toplam Katkı, ROI ve teslimat oranı; sipariş hunisi." },
            { title: "Sipariş detayı", description: "Her arama sonucu, not, kargo olayı ve mağazaya yazılanlar tek zaman çizelgesinde." },
            { title: "Kargo Analizi", description: "Kargo firması başına teslim, iade ve teslim süresi." },
            { title: "Ürün Analizi", description: "Ürün ve varyant başına satış, iade ve sahte sipariş oranı." },
            { title: "Harita Analizi", description: "İl bazında sipariş, teslim ve iade metrikleri." },
            { title: "Finans ve Raporlar", description: "Ciro, maliyet, katkı ve ROI; PDF, Excel ve CSV dönem raporları." },
          ]),
        }),
        defineField({
          name: "metricsTitle",
          title: "Ölçüm başlığı",
          type: "string",
          initialValue: "Hizmetin size kazandırdığını ölçeriz.",
        }),
        defineField({
          name: "metrics",
          title: "Ölçülen değerler",
          type: "array",
          of: [titleDescriptionItem("metric", "Ölçüm")],
          initialValue: keyed("metric", [
            {
              title: "Toplam Katkı",
              description:
                "Kargoya çıkmadan ayıklanan iptal ve sahte siparişlerde önlenen operasyon maliyeti ile şubeden kurtarılan siparişlerde korunan reklam yatırımının toplamı.",
            },
            { title: "ROI", description: "Toplam Katkı'nın ödediğiniz hizmet bedeline oranı." },
            {
              title: "Teslimat oranı",
              description: "Teslim edilen siparişlerin, teslim ve iade olan siparişlerin toplamına oranı. Kargoya çıkmamış siparişler hesaba katılmaz.",
            },
          ]),
        }),
        defineField({
          name: "metricsFootnote",
          title: "Ölçüm dipnotu",
          type: "text",
          rows: 2,
          initialValue:
            "Bir sipariş, yalnızca ekibimiz müşteriye ulaştıktan sonra teslim edildiyse “iade önlendi” sayılır. Kendiliğinden teslim olan gönderiler bu sayıma girmez.",
        }),
      ],
    }),

    // ─── Setup & integrations ──────────────────────────────────────────────
    defineField({
      name: "setup",
      title: "Kurulum ve entegrasyonlar bölümü",
      type: "object",
      group: "setup",
      fields: [
        enabled(),
        sectionTitle("Kurulumu ekibimiz yönetir, sizden yalnızca bir onay beklenir."),
        sectionIntro("Mağazanıza kod eklemeniz ya da bir uygulama ayarlamanız gerekmez. Kurulum linkini onayladığınız anda kapıda ödemeli siparişleriniz panele düşmeye başlar."),
        defineField({
          name: "steps",
          title: "Kurulum adımları",
          type: "array",
          of: [titleDescriptionItem("setupStep", "Adım")],
          initialValue: keyed("setupStep", [
            {
              title: "Kurulum linkini onaylayın",
              description: "Shopify için mağazanıza özel uygulamayı, ikas için kurulum linkini size iletiriz. Onaylamanız yeterlidir.",
            },
            {
              title: "Ayarları birlikte yapalım",
              description: "Hangi ödeme yöntemlerinin kapıda ödeme sayılacağını, mesaj ve takip kurallarını mağazanıza göre ayarlarız.",
            },
            {
              title: "Siparişler panele düşer",
              description: "Ödemesi kapıda alınacak her sipariş saniyeler içinde panele gelir ve ekibimiz aramaya başlar.",
            },
          ]),
        }),
        defineField({ name: "integrationsTitle", title: "Entegrasyonlar başlığı", type: "string", initialValue: "Mağaza altyapınız" }),
        defineField({
          name: "integrations",
          title: "Entegrasyonlar",
          type: "array",
          description: "Desteklenen mağaza altyapıları. Giriş bölümündeki entegrasyon satırı da bu listeden gelir.",
          of: [
            defineArrayMember({
              type: "object",
              name: "integration",
              title: "Entegrasyon",
              fields: [
                defineField({ name: "name", title: "Platform adı", type: "string", validation: (Rule) => Rule.required() }),
                defineField({
                  name: "status",
                  title: "Durum",
                  type: "string",
                  options: { list: [{ title: "Canlı", value: "live" }, { title: "Yakında", value: "soon" }], layout: "radio" },
                  initialValue: "live",
                }),
                defineField({
                  name: "logo",
                  title: "Logo",
                  type: "image",
                  description: "Şeffaf arka planlı SVG veya PNG. Boş bırakılırsa platform adı yazı olarak görünür.",
                  fields: [defineField({ name: "alt", title: "Görsel açıklaması", type: "string" })],
                }),
              ],
              preview: {
                select: { title: "name", status: "status", media: "logo" },
                prepare: ({ title, status, media }) => ({ title, subtitle: status === "soon" ? "Yakında" : "Canlı", media }),
              },
            }),
          ],
          initialValue: keyed("integration", [
            { name: "Shopify", status: "live" },
            { name: "ikas", status: "live" },
            { name: "Nestro", status: "live" },
            { name: "Ticimax", status: "soon" },
          ]),
        }),
        defineField({ name: "carriersTitle", title: "Kargo firmaları başlığı", type: "string", initialValue: "Takip edilen kargo firmaları" }),
        defineField({
          name: "carriers",
          title: "Kargo firmaları",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
          initialValue: ["Aras", "HepsiJET", "Yurtiçi", "MNG", "DHL eCommerce TR", "Sürat", "PTT", "Sendeo", "Kolay Gelsin", "ASE", "Eli Express"],
        }),
        defineField({
          name: "carriersNote",
          title: "Kargo notu",
          type: "string",
          initialValue: "Kargo takibi için ayrıca bir hesap açmanız ya da ayar yapmanız gerekmez.",
        }),
      ],
    }),

    // ─── References ────────────────────────────────────────────────────────
    defineField({
      name: "references",
      title: "Referanslar bölümü",
      description: "Bizimle çalışan markalar ve yorumları. Yalnızca izin alınmış marka ad ve logolarını kullanın.",
      type: "object",
      group: "references",
      fields: [
        enabled(),
        sectionTitle("Kapıda ödemeyle satış yapan markalar Notrixa ile çalışıyor."),
        defineField({
          name: "items",
          title: "Referanslar",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "reference",
              title: "Referans",
              fields: [
                defineField({ name: "brand", title: "Marka adı", type: "string", validation: (Rule) => Rule.required() }),
                defineField({
                  name: "logo",
                  title: "Marka logosu",
                  type: "image",
                  fields: [defineField({ name: "alt", title: "Görsel açıklaması", type: "string" })],
                }),
                defineField({ name: "quote", title: "Yorum", type: "text", rows: 3, description: "Boş bırakılırsa yalnızca logo görünür." }),
                defineField({ name: "person", title: "Yorumu yapan kişi", type: "string" }),
                defineField({ name: "role", title: "Unvanı", type: "string" }),
              ],
              preview: { select: { title: "brand", subtitle: "person", media: "logo" } },
            }),
          ],
          initialValue: keyed("reference", [
            { brand: "Marka adı", quote: "Müşteri yorumu buraya gelecek.", person: "Ad Soyad", role: "Unvan" },
            { brand: "Marka adı", quote: "Müşteri yorumu buraya gelecek.", person: "Ad Soyad", role: "Unvan" },
          ]),
        }),
      ],
    }),

    // ─── Security ──────────────────────────────────────────────────────────
    defineField({
      name: "security",
      title: "Güvenlik bölümü",
      type: "object",
      group: "security",
      fields: [
        enabled(),
        sectionTitle("Sizin ve müşterilerinizin verileri korunur."),
        defineField({
          name: "items",
          title: "Güvenlik maddeleri",
          type: "array",
          of: [titleDescriptionItem("securityItem", "Madde")],
          initialValue: keyed("securityItem", [
            { title: "Marka bazında veri ayrımı", description: "Her satıcı yalnızca kendi markasının verisini görür; bu ayrım sunucu tarafında zorlanır." },
            { title: "İki adımlı doğrulama", description: "Panel girişinde iki adımlı doğrulamayı açabilirsiniz; yönetici hesaplarında zorunludur." },
            { title: "Şifreli saklama", description: "Şifreler tuzlanarak özetlenir; mağaza erişim anahtarları AES-256-GCM ile şifrelenir." },
            { title: "Değiştirilemeyen işlem geçmişi", description: "Her işlem kimin, ne zaman yaptığıyla kaydedilir; kayıtlar silinemez ve düzenlenemez." },
            { title: "Avrupa Birliği'nde barındırma", description: "Uygulama ve veritabanı AB'deki veri merkezlerinde çalışır." },
          ]),
        }),
      ],
    }),

    // ─── Pricing ───────────────────────────────────────────────────────────
    defineField({
      name: "pricing",
      title: "Fiyatlandırma bölümü",
      description: "Fiyat kesinleşmediyse bu bölümü kapalı tutun.",
      type: "object",
      group: "pricing",
      fields: [
        enabled(),
        sectionTitle("Yalnızca kapıda ödemeli siparişleriniz için ödersiniz."),
        sectionIntro("Ücretlendirme sipariş başınadır. Ön ödemeli siparişler panele alınmaz ve ücretlendirilmez."),
        defineField({ name: "priceLabel", title: "Fiyat etiketi", type: "string", description: "Fiyatın üstündeki küçük yazı.", initialValue: "Sipariş başı" }),
        defineField({ name: "price", title: "Fiyat", type: "string", description: "Ör. 25 ₺", initialValue: "XX ₺" }),
        defineField({ name: "priceNote", title: "Fiyat notu", type: "string", description: "Fiyatın yanındaki not. Ör. + KDV" }),
        defineField({
          name: "includes",
          title: "Fiyata dahil olanlar",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
          initialValue: [
            "Sipariş onay araması",
            "Ulaşılamayan müşteriye WhatsApp mesajı",
            "Kargo takibi ve müşteri bilgilendirme",
            "Şubeye dönen kargo için 3. aşama",
            "Sonuçların mağazanıza yazılması",
            "Panel, raporlar ve dışa aktarma",
          ],
        }),
        defineField({
          name: "notes",
          title: "Ek açıklama",
          type: "text",
          rows: 3,
          initialValue:
            "Kargoya çıkmadan önce müşteri ödeme yapıp siparişi ön ödemeye çevirirse ve ekibimiz o siparişte işlem yapmadıysa ücret düşülür.",
        }),
        defineField({ name: "button", title: "Buton", type: "linkButton", initialValue: { label: "Teklif alın", href: "/demo" } }),
      ],
    }),

    // ─── FAQ ───────────────────────────────────────────────────────────────
    defineField({
      name: "faq",
      title: "Sıkça sorulan sorular",
      type: "object",
      group: "faq",
      fields: [
        enabled(),
        sectionTitle("Sıkça sorulan sorular"),
        defineField({
          name: "items",
          title: "Sorular",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "faqItem",
              title: "Soru",
              fields: [
                defineField({ name: "question", title: "Soru", type: "string", validation: (Rule) => Rule.required() }),
                defineField({ name: "answer", title: "Cevap", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
              ],
              preview: { select: { title: "question", subtitle: "answer" } },
            }),
          ],
          initialValue: keyed("faqItem", [
            {
              question: "Hangi siparişler panele alınır?",
              answer:
                "Yalnızca ödemesi kapıda alınacak siparişler; nakit ve kartla kapıda ödeme dahil. Hangi ödeme yöntemlerinin kapıda ödeme sayılacağını mağazanıza göre ayarlarız. Ön ödemeli siparişler alınmaz ve ücretlendirilmez.",
            },
            {
              question: "Kurulum için teknik bilgi gerekir mi?",
              answer: "Hayır. Kurulumu ekibimiz yönetir; sizden yalnızca kurulum linkini onaylamanız beklenir. Mağazanıza kod eklenmez.",
            },
            {
              question: "Mağazamda ne değişir?",
              answer:
                "Her siparişe durumu gösteren tek bir etiket yazılır, sipariş notuna işlem geçmişi eklenir ve düzeltilen adres siparişe işlenir. İsterseniz müşterinin iptal ettiği sipariş mağazanızda da iptal edilir.",
            },
            {
              question: "Müşterilerime hangi numaradan mesaj gider?",
              answer:
                "Mesajlar Notrixa çağrı merkezi numarasından, Meta onaylı şablonlarla gönderilir. Her mesaj türünü markanız için ayrı ayrı kapatabilirsiniz; aynı siparişe aynı mesaj yalnızca bir kez gider.",
            },
            {
              question: "Hangi kargo firmalarının gönderilerini takip ediyorsunuz?",
              answer:
                "Aras, HepsiJET, Yurtiçi, MNG, DHL eCommerce TR, Sürat, PTT, Sendeo, Kolay Gelsin, ASE ve Eli Express. Trendyol Express, Scotty, Kargoist ve Jetizz gönderileri şu an takip edilemiyor.",
            },
            {
              question: "Aramalar kaydediliyor mu?",
              answer: "Hayır, arama kaydı tutulmaz. Her aramanın sonucu ve ekip notu, kimin ne zaman girdiğiyle birlikte işlem geçmişine yazılır.",
            },
            {
              question: "Ticimax kullanıyorum, birlikte çalışabilir miyiz?",
              answer: "Ticimax entegrasyonu yakında hazır olacak. Demo formundan talebinizi iletirseniz sizinle iletişime geçeriz.",
            },
            {
              question: "Sonuçları nasıl takip ederim?",
              answer:
                "Panelinizde her siparişin aşamasını, arama sonuçlarını, kargo durumunu ve raporları canlı görürsünüz. Toplam Katkı ve ROI, hizmetin işletmenize etkisini gösterir.",
            },
          ]),
        }),
      ],
    }),

    // ─── Final CTA ─────────────────────────────────────────────────────────
    defineField({
      name: "finalCta",
      title: "Son çağrı bölümü",
      description: "Sayfanın sonunda ziyaretçiyi demo talebine yönlendiren alan.",
      type: "object",
      group: "finalCta",
      fields: [
        enabled(),
        sectionTitle("Kapıda ödeme iadelerinizi birlikte azaltalım."),
        defineField({ name: "text", title: "Açıklama", type: "text", rows: 3, initialValue: "Mağazanızı ve sipariş hacminizi konuşalım; sürecin sizin için nasıl işleyeceğini panel üzerinde gösterelim." }),
        defineField({ name: "primaryButton", title: "Ana buton", type: "linkButton", initialValue: { label: "Demo talep edin", href: "/demo" } }),
        defineField({ name: "secondaryButton", title: "İkinci buton", type: "linkButton", initialValue: { label: "İletişime geçin", href: "/iletisim" } }),
      ],
    }),

    // ─── Blog ──────────────────────────────────────────────────────────────
    defineField({
      name: "blog",
      title: "Blog bölümü",
      description: "Ana sayfada son blog yazılarını gösterir. Yazı eklenene kadar kapalı tutun.",
      type: "object",
      group: "blog",
      fields: [
        enabled(false),
        sectionTitle("Kapıda ödeme ve e-ticaret operasyonu üzerine yazılar"),
        defineField({
          name: "featuredPosts",
          title: "Öne çıkan yazılar",
          type: "array",
          description: "Boş bırakılırsa en son yayınlanan 3 yazı gösterilir.",
          of: [defineArrayMember({ type: "reference", to: [{ type: "blogPost" }] })],
          validation: (Rule) => Rule.max(3),
        }),
      ],
    }),

    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Ana Sayfa" }) },
});
