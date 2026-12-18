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
  Columns3,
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

interface CalculatorInputDefaults {
  label: string;
  hint: string;
  /** Only cost inputs appear in the breakdown legend. */
  legendLabel?: string;
  unit: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
}

const calculatorInput = (name: string, title: string, defaults: CalculatorInputDefaults) =>
  defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true, collapsed: true },
    validation: (Rule) => Rule.required(),
    fields: [
      defineField({ name: "label", title: "Etiket", type: "string", validation: (Rule) => Rule.required(), initialValue: defaults.label }),
      defineField({ name: "hint", title: "Açıklama", type: "string", description: "Etiketin altındaki kısa açıklama.", initialValue: defaults.hint }),
      ...(defaults.legendLabel
        ? [
            defineField({
              name: "legendLabel",
              title: "Dağılımdaki kısa adı",
              type: "string",
              validation: (Rule) => Rule.required(),
              initialValue: defaults.legendLabel,
            }),
          ]
        : []),
      defineField({ name: "unit", title: "Birim", type: "string", description: "Ör. ₺, %, adet", initialValue: defaults.unit }),
      defineField({ name: "defaultValue", title: "Başlangıç değeri", type: "number", validation: (Rule) => Rule.required().min(0), initialValue: defaults.defaultValue }),
      defineField({ name: "min", title: "En düşük değer", type: "number", validation: (Rule) => Rule.required().min(0), initialValue: defaults.min }),
      defineField({ name: "max", title: "En yüksek değer", type: "number", validation: (Rule) => Rule.required().min(1), initialValue: defaults.max }),
      defineField({ name: "step", title: "Kaydırıcı adımı", type: "number", validation: (Rule) => Rule.required().positive(), initialValue: defaults.step }),
    ],
  });

// Exported so the dataset patch script appends the same texts the schema defaults to.
export const NEW_FAQ_ITEMS = [
  {
    question: "Kapıda ödeme iadeleri nasıl azaltılır?",
    answer:
      "İlk adım, siparişi kargoya çıkmadan müşteriyle teyit etmektir: adres ve telefon düzeltilir, sahte ve iptal siparişler gönderilmez. Kargo yoldayken müşteriyi bilgilendirmek ve şubeye dönen gönderi için müşteriye yeniden ulaşmak teslim şansını artırır. Notrixa bu üç aşamayı sizin yerinize yürütür ve sonuçlarını panelinizde ölçer.",
  },
  {
    question: "Sahte kapıda ödeme siparişleri nasıl ayıklanır?",
    answer:
      "Ekibimiz her kapıda ödemeli siparişte müşteriyi arayıp siparişi teyit eder. Siparişi vermediğini söyleyen müşterinin siparişi sahte olarak işaretlenir ve kargoya çıkmadan durdurulması için mağazanızdaki siparişe yazılır. Aynı ad ve telefonla 24 saat içinde gelen siparişler de muhtemel çift giriş olarak ayrıca gösterilir.",
  },
  {
    question: "Şubede bekleyen kargolar neden iade olur, nasıl önlenir?",
    answer:
      "Müşteri adreste bulunamadığında ya da teslimat yapılamadığında kargo şubeye döner; gönderi bekleme süresi içinde alınmazsa size iade edilir. Notrixa'da şubeye dönen gönderi otomatik olarak takibe alınır, ekibimiz müşterinize ulaşıp şubeden teslim almayı ya da tekrar dağıtımı ayarlar. Bekleme süresi geri sayımla izlenir ve son günden önce uyarı verilir.",
  },
  {
    question: "Kapıda ödeme iade maliyeti nasıl hesaplanır?",
    answer:
      "Bir iadenin maliyeti; gidiş ve dönüş kargo ücreti, kapıda ödeme hizmet bedeli, siparişi getiren reklam harcaması ve paketleme ile operasyon emeğinin toplamıdır. Bu tutarı aylık iade sayınızla çarptığınızda iadeye giden aylık bütçeyi görürsünüz. Bu sayfadaki iade maliyeti hesaplayıcısına kendi değerlerinizi girerek aylık ve yıllık tutarı hesaplayabilirsiniz.",
  },
  {
    question: "Müşterilerim aranmaktan rahatsız olur mu?",
    answer:
      "Arama, müşterinizin verdiği siparişi teyit etmek ve teslimatı kolaylaştırmak için yapılır; adres ya da teslim zamanıyla ilgili bir sorun varsa müşteri bunu kargo yola çıkmadan iletebilir. Uygun olmadığını söyleyen müşteri, verdiği saatte yeniden aranır. Ulaşılamayan müşteriye ise WhatsApp ile kısa bir mesaj gönderilir.",
  },
  {
    question: "Aramaları hangi saatlerde yapıyorsunuz?",
    answer:
      "Aramalar hafta içi ve cumartesi 09:00–18:00 arasında yapılır. Bu saatler dışında gelen siparişler bir sonraki çalışma saatinde aranır. Müşteriniz başka bir zaman isterse arama o saate ertelenir.",
  },
];

export const homePageType = defineType({
  name: "homePage",
  title: "Ana Sayfa",
  type: "document",
  icon: Home,
  groups: [
    { name: "hero", title: "Giriş", icon: Home, default: true },
    { name: "stats", title: "Rakamlar", icon: ChartColumn },
    { name: "problem", title: "İade maliyeti", icon: TriangleAlert },
    { name: "howItWorks", title: "Nasıl çalışır", icon: Route },
    { name: "panel", title: "Panel", icon: LayoutDashboard },
    { name: "setup", title: "Kurulum ve entegrasyonlar", icon: Plug },
    { name: "comparison", title: "Karşılaştırma", icon: Columns3 },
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
          initialValue: "Kapıda ödemeli iadeleriniz azalsın.",
        }),
        defineField({
          name: "titleHighlight",
          title: "Başlıkta vurgulanacak kısım",
          type: "string",
          description: "Ana başlıkta öne çıkarmak istediğiniz kelimeleri başlıkta yazdığınız şekliyle aynen girin. Boş bırakabilirsiniz.",
          initialValue: "iadeleriniz azalsın",
        }),
        defineField({
          name: "subtitle",
          title: "Açıklama",
          type: "text",
          rows: 4,
          description: "Başlığın altındaki paragraf.",
          initialValue:
            "Siparişi kargoya çıkmadan önce müşterinizi arayıp onaylıyor, kargo yoldayken müşterinizi WhatsApp ile bilgilendiriyor, şubede bekleyen kargonuzu teslim alınana kadar takip ediyoruz. Her siparişin sonucu mağazanızdaki siparişin üzerine yazılır.",
        }),
        defineField({
          name: "primaryButton",
          title: "Ana buton",
          type: "linkButton",
          initialValue: { label: "Ön görüşme talep edin", href: "/demo" },
        }),
        defineField({
          name: "secondaryButton",
          title: "İkinci buton",
          type: "linkButton",
          initialValue: { label: "İade maliyetinizi hesaplayın", href: "#iade-maliyeti" },
        }),
        defineField({
          name: "integrationsLabel",
          title: "Entegrasyon satırı yazısı",
          type: "string",
          description: "Giriş bölümünün altında, platform adlarının önünde görünür. Platformlar 'Kurulum ve entegrasyonlar' sekmesinden gelir.",
          initialValue: "Entegre çalışır",
        }),
        defineField({
          name: "sampleDataNote",
          title: "Örnek veri notu",
          type: "string",
          description: "Giriş bölümündeki panel görselinin yanında görünen not.",
          initialValue: "Örnek verilerle gösterilmektedir",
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
        // Off by default: the starter figures are placeholders until real, verifiable numbers are entered.
        enabled(false),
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
          initialValue: "Notrixa panelindeki canlı verilerden derlenmiştir.",
        }),
      ],
    }),

    // ─── Problem ───────────────────────────────────────────────────────────
    defineField({
      name: "problem",
      title: "İade maliyeti bölümü",
      description: "Kapıda ödemede iadenin satıcıya maliyetini anlatan bölüm ve iade maliyeti hesaplayıcısı.",
      type: "object",
      group: "problem",
      fields: [
        enabled(),
        sectionTitle("Kapıda ödemede her iade size üç kez maliyet çıkarır."),
        sectionIntro("Kapıda reddedilen ya da şubede bekleyip geri dönen her sipariş için gidiş-dönüş kargo ücreti ödersiniz, siparişi hazırlamak için harcanan emek boşa gider ve o müşteriyi getiren reklam bütçesi karşılıksız kalır."),
        calculatorInput("outboundShipping", "Hesaplayıcı: gidiş kargo", {
          label: "Gidiş kargo ücreti",
          hint: "Siparişi müşteriye gönderirken ödediğiniz",
          legendLabel: "Gidiş kargo",
          unit: "₺",
          defaultValue: 90,
          min: 0,
          max: 300,
          step: 5,
        }),
        calculatorInput("returnShipping", "Hesaplayıcı: dönüş kargo", {
          label: "Dönüş kargo ücreti",
          hint: "İade dönerken kargo firmasının kestiği",
          legendLabel: "Dönüş kargo",
          unit: "₺",
          defaultValue: 90,
          min: 0,
          max: 300,
          step: 5,
        }),
        calculatorInput("codFee", "Hesaplayıcı: kapıda ödeme hizmet bedeli", {
          label: "Kapıda ödeme hizmet bedeli",
          hint: "Kargo firmasının tahsilat ücreti",
          legendLabel: "Kapıda ödeme bedeli",
          unit: "₺",
          defaultValue: 25,
          min: 0,
          max: 100,
          step: 1,
        }),
        calculatorInput("adCost", "Hesaplayıcı: reklam maliyeti", {
          label: "Sipariş başı reklam maliyeti",
          hint: "Bir siparişi getirmek için harcadığınız",
          legendLabel: "Reklam",
          unit: "₺",
          defaultValue: 120,
          min: 0,
          max: 600,
          step: 10,
        }),
        calculatorInput("operations", "Hesaplayıcı: paketleme ve operasyon", {
          label: "Paketleme ve operasyon",
          hint: "Kutu, etiket, depo ve iade kabul emeği",
          legendLabel: "Operasyon",
          unit: "₺",
          defaultValue: 30,
          min: 0,
          max: 200,
          step: 5,
        }),
        calculatorInput("monthlyOrders", "Hesaplayıcı: aylık sipariş", {
          label: "Aylık kapıda ödeme siparişi",
          hint: "Ayda aldığınız kapıda ödemeli sipariş sayısı",
          unit: "adet",
          defaultValue: 3000,
          min: 100,
          max: 20000,
          step: 100,
        }),
        calculatorInput("returnRate", "Hesaplayıcı: iade oranı", {
          label: "İade oranınız",
          hint: "Kargoya çıkan siparişlerden geri dönenlerin oranı",
          unit: "%",
          defaultValue: 25,
          min: 1,
          max: 60,
          step: 1,
        }),
        defineField({
          name: "perReturnLabel",
          title: "Sonuç: iade başı maliyet yazısı",
          type: "string",
          validation: (Rule) => Rule.required(),
          initialValue: "Bir iadenin size maliyeti",
        }),
        defineField({
          name: "resultStamp",
          title: "Sonuç: maliyet mührü",
          type: "string",
          description: "İade maliyetinin üstüne basılan kırmızı mühür. Kısa tek kelime.",
          initialValue: "İade",
        }),
        defineField({
          name: "breakdownLabel",
          title: "Sonuç: maliyet dağılımı yazısı",
          type: "string",
          description: "Renkli maliyet çubuğunun başlığı.",
          validation: (Rule) => Rule.required(),
          initialValue: "Maliyetin dağılımı",
        }),
        defineField({
          name: "monthlyLabel",
          title: "Sonuç: aylık kayıp yazısı",
          type: "string",
          validation: (Rule) => Rule.required(),
          initialValue: "Ayda iadeye giden",
        }),
        defineField({
          name: "yearlyLabel",
          title: "Sonuç: yıllık kayıp yazısı",
          type: "string",
          validation: (Rule) => Rule.required(),
          initialValue: "Yılda iadeye giden",
        }),
        defineField({
          name: "detailsLabel",
          title: "Sonuç: detaylı maliyetler yazısı",
          type: "string",
          description: "Mobilde maliyet dağılımını açıp kapatan düğmenin yazısı.",
          initialValue: "Detaylı maliyetler",
        }),
        defineField({
          name: "resultCta",
          title: "Sonuç: buton",
          type: "linkButton",
          description: "Hesaplama sonucunun altında görünen buton.",
          initialValue: { label: "Bu tutarı nasıl düşürdüğümüzü demoda gösterelim", href: "/demo" },
        }),
        defineField({
          name: "footnote",
          title: "Hesaplayıcı dipnotu",
          type: "text",
          rows: 3,
          description: "Hesabın neye dayandığını açıklayan küçük not.",
          initialValue:
            "Hesap yalnızca girdiğiniz değerlerle yapılır ve Notrixa'nın etkisine dair bir tahmin içermez. Ürünün kendisi size geri döndüğü için hesaba katılmaz; hasarlı dönen ürünleriniz varsa gerçek kaybınız daha yüksektir.",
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
          name: "showScenarios",
          title: "Örnek sipariş senaryolarını göster",
          type: "boolean",
          description: "Kapatırsanız senaryo seçici, sipariş oynatıcısı ve mağazaya geri yazma bloğu sitede görünmez. Aşamalar görünmeye devam eder.",
          initialValue: true,
        }),
        defineField({
          name: "scenariosTitle",
          title: "Senaryolar başlığı",
          type: "string",
          description: "Senaryo seçicinin başlığı.",
          initialValue: "Üç örnek sipariş",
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
          name: "sampleNote",
          title: "Örnek veri notu",
          type: "string",
          description: "Panel görünümünün köşesinde, verilerin örnek olduğunu belirten kısa not.",
          initialValue: "Örnek verilerle gösterilmektedir",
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
          of: [
            defineArrayMember({
              type: "object",
              name: "metric",
              title: "Ölçüm",
              fields: [
                defineField({ name: "title", title: "Başlık", type: "string", validation: (Rule) => Rule.required() }),
                defineField({ name: "description", title: "Açıklama", type: "text", rows: 3 }),
                defineField({ name: "formula", title: "Formül", type: "string", description: "Kartın altında gösterilen kısa hesaplama. Ör. Toplam Katkı ÷ Hizmet bedeli" }),
              ],
              preview: { select: { title: "title", subtitle: "formula" } },
            }),
          ],
          initialValue: keyed("metric", [
            {
              title: "Toplam Katkı",
              description:
                "Kargoya çıkmadan ayıklanan iptal ve sahte siparişlerde önlenen operasyon maliyeti ile şubeden kurtarılan siparişlerde korunan reklam yatırımının toplamı.",
              formula: "Önlenen operasyon maliyeti + Korunan reklam yatırımı",
            },
            { title: "ROI", description: "Toplam Katkı'nın ödediğiniz hizmet bedeline oranı.", formula: "Toplam Katkı ÷ Hizmet bedeli" },
            {
              title: "Teslimat oranı",
              description: "Teslim edilen siparişlerin, teslim ve iade olan siparişlerin toplamına oranı. Kargoya çıkmamış siparişler hesaba katılmaz.",
              formula: "Teslim ÷ (Teslim + İade)",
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
        defineField({ name: "soonLabel", title: "Yakında etiketi", type: "string", description: "Henüz yayında olmayan entegrasyonların üzerinde görünür.", initialValue: "Yakında" }),
        defineField({
          name: "steps",
          title: "Kurulum adımları",
          type: "array",
          of: [titleDescriptionItem("setupStep", "Adım")],
          initialValue: keyed("setupStep", [
            {
              title: "Kurulum linkini onaylayın",
              description: "Mağazanız için hazırladığımız kurulum linkini size iletiriz. Onaylamanız yeterlidir.",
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
        defineField({
          name: "setupNote",
          title: "Kurulum süresi notu",
          type: "text",
          rows: 3,
          description: "Kurulumun nasıl ve ne kadar sürede yapıldığını anlatan, tüm altyapılar için ortak açıklama.",
          initialValue:
            "Mağazanızın bağlantısını ekibimiz kurar; sizden yalnızca onay vermeniz beklenir ve birkaç dakika içinde kullanıma hazır olursunuz. Kullandığınız altyapı listede yoksa bize yazın, entegrasyonu birlikte değerlendirelim.",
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
                defineField({
                  name: "keepWhiteDetails",
                  title: "Logodaki beyaz detayları koru",
                  type: "boolean",
                  description:
                    "Logolar sitede tek renge çevrilir. Logonun içinde beyaz çizilmiş bir şekil varsa (ör. Shopify çantasındaki S harfi) açın; bu şekil kaybolmaz.",
                  initialValue: false,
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
          of: [
            defineArrayMember({
              type: "object",
              name: "carrier",
              title: "Kargo firması",
              fields: [
                defineField({ name: "name", title: "Firma adı", type: "string", validation: (Rule) => Rule.required() }),
                defineField({
                  name: "logo",
                  title: "Logo",
                  type: "image",
                  description: "Şeffaf arka planlı SVG veya PNG. Boş bırakılırsa firma adı yazı olarak görünür.",
                  fields: [defineField({ name: "alt", title: "Görsel açıklaması", type: "string" })],
                }),
              ],
              preview: { select: { title: "name", media: "logo" } },
            }),
          ],
          initialValue: keyed(
            "carrier",
            ["Aras", "HepsiJET", "Yurtiçi", "MNG", "DHL eCommerce TR", "Sürat", "PTT", "Sendeo", "Kolay Gelsin", "ASE", "Eli Express"].map((name) => ({ name }))
          ),
        }),
        defineField({
          name: "carriersNote",
          title: "Kargo notu",
          type: "string",
          initialValue: "Kargo takibi için ayrıca bir hesap açmanız ya da ayar yapmanız gerekmez.",
        }),
      ],
    }),

    // ─── Comparison ────────────────────────────────────────────────────────
    defineField({
      name: "comparison",
      title: "Karşılaştırma bölümü",
      description: "Kendi arama ekibiyle çalışmak ile Notrixa'yı karşılaştıran tablo.",
      type: "object",
      group: "comparison",
      fields: [
        enabled(),
        sectionTitle("Kendi arama ekibinizle Notrixa arasındaki fark"),
        sectionIntro("Kapıda ödemeli siparişleri kendi ekibinizle aramak ile bu işi Notrixa'ya bırakmak arasındaki temel farklar."),
        defineField({
          name: "columnLabels",
          title: "Sütun başlıkları",
          type: "object",
          fields: [
            defineField({ name: "criterion", title: "Konu sütunu", type: "string", description: "Boş bırakılabilir.", initialValue: "" }),
            defineField({ name: "inHouse", title: "Kendi ekibiniz sütunu", type: "string", validation: (Rule) => Rule.required(), initialValue: "Kendi ekibiniz" }),
            defineField({ name: "notrixa", title: "Notrixa sütunu", type: "string", validation: (Rule) => Rule.required(), initialValue: "Notrixa" }),
          ],
        }),
        defineField({
          name: "stamp",
          title: "Notrixa sütunu mühür metni",
          type: "string",
          description: "Notrixa sütununun üstüne basılan mühür. Kısa bir sonuç kelimesi olmalı.",
          initialValue: "Onaylandı",
        }),
        defineField({
          name: "rows",
          title: "Satırlar",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "comparisonRow",
              title: "Satır",
              fields: [
                defineField({ name: "label", title: "Konu", type: "string", validation: (Rule) => Rule.required() }),
                defineField({ name: "inHouse", title: "Kendi ekibiniz", type: "text", rows: 2, validation: (Rule) => Rule.required() }),
                defineField({ name: "notrixa", title: "Notrixa", type: "text", rows: 2, validation: (Rule) => Rule.required() }),
              ],
              preview: { select: { title: "label", subtitle: "notrixa" } },
            }),
          ],
          initialValue: keyed("comparisonRow", [
            {
              label: "Personel ve işe alım",
              inHouse: "Arama ekibinin maaşı, işe alımı ve eğitimi sizin sorumluluğunuzdadır.",
              notrixa: "Aramaları Notrixa ekibi yapar; yalnızca panele alınan kapıda ödemeli siparişler için ödersiniz.",
            },
            {
              label: "İzin ve hastalık günleri",
              inHouse: "Çalışan izinli ya da hastayken aramalar aksar, siparişler bekler.",
              notrixa: "Aramalar ekibimiz tarafından yürütülür, tek bir kişinin mesaisine bağlı kalmaz.",
            },
            {
              label: "Ölçüm",
              inHouse: "Hangi aramanın iadeyi önlediği çoğu zaman ölçülmez.",
              notrixa: "Her arama sonucu kayda geçer; teslimat oranı, Toplam Katkı ve ROI panelinizde görünür.",
            },
            {
              label: "Mağazaya kayıt",
              inHouse: "Arama sonuçları mağazadaki siparişlere elle işlenir.",
              notrixa: "Sonuç, mağazanızdaki siparişin üzerine etiket ve notla yazılır.",
            },
            {
              label: "Ulaşılamayan müşteri",
              inHouse: "Tekrar arama ve mesaj takibi ekibin hatırlamasına kalır.",
              notrixa: "Ulaşılamayan müşteriye WhatsApp mesajı gider, erteleyen müşteri verdiği saatte yeniden aranır.",
            },
            {
              label: "Şubede bekleyen kargo",
              inHouse: "Şubeye dönen gönderi çoğu zaman fark edilmeden iade olur.",
              notrixa: "Şubeye dönen kargo takibe alınır, ekibimiz müşterinize ulaşıp teslimi ayarlar.",
            },
            {
              label: "Arama saatleri",
              inHouse: "Ekibinizin mesai saatlerine bağlıdır.",
              notrixa: "Hafta içi ve cumartesi 09:00–18:00",
            },
          ]),
        }),
        defineField({ name: "footnote", title: "Dipnot", type: "string", description: "Tablonun altında görünen küçük not. Boş bırakabilirsiniz." }),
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
        sectionIntro("Notrixa ile kapıda ödemeli siparişlerini yöneten markalardan bazıları."),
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
        sectionIntro("Mağaza ve müşteri verileriniz yalnızca hizmetin gerektirdiği kapsamda işlenir."),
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
        defineField({
          name: "showPrice",
          title: "Fiyatı göster",
          type: "boolean",
          description: "Kapalıyken fiyat yerine aşağıdaki \"fiyat teklifle belirlenir\" metni görünür. Dahil olanlar listesi ve buton her iki durumda da görünür.",
          initialValue: false,
        }),
        defineField({
          name: "priceLabel",
          title: "Fiyat etiketi",
          type: "string",
          description: "Fiyatın üstündeki küçük yazı.",
          initialValue: "Sipariş başı",
          hidden: ({ parent }) => !parent?.showPrice,
        }),
        defineField({
          name: "price",
          title: "Fiyat",
          type: "string",
          description: "Ör. 25 ₺",
          initialValue: "XX ₺",
          hidden: ({ parent }) => !parent?.showPrice,
        }),
        defineField({
          name: "priceNote",
          title: "Fiyat notu",
          type: "string",
          description: "Fiyatın yanındaki not. Ör. + KDV",
          hidden: ({ parent }) => !parent?.showPrice,
        }),
        defineField({
          name: "hiddenPriceTitle",
          title: "Fiyat gizliyken başlık",
          type: "string",
          initialValue: "Fiyat, sipariş hacminize göre belirlenir",
          hidden: ({ parent }) => !!parent?.showPrice,
        }),
        defineField({
          name: "hiddenPriceText",
          title: "Fiyat gizliyken açıklama",
          type: "text",
          rows: 2,
          initialValue: "Aylık sipariş adedinizi paylaşın, size uygun teklifi hazırlayalım.",
          hidden: ({ parent }) => !!parent?.showPrice,
        }),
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
        sectionIntro("Aklınıza takılan başka bir konu varsa ekibimize doğrudan yazabilirsiniz."),
        defineField({ name: "contactButton", title: "İletişim butonu", type: "linkButton", initialValue: { label: "Sorunuzu bize iletin", href: "/iletisim" } }),
        defineField({
          name: "showAllLabel",
          title: "Tüm soruları göster yazısı",
          type: "string",
          description: "Boş bırakılırsa tüm sorular baştan açık listelenir.",
          initialValue: "Tüm soruları göster",
        }),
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
            ...NEW_FAQ_ITEMS,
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
        defineField({
          name: "calcLine",
          title: "Hesaplayıcı sonucu satırı",
          type: "string",
          description:
            "Yalnızca ziyaretçi sayfadaki iade maliyeti hesaplayıcısını kullandıysa görünür. {yearly} yazan yere ziyaretçinin hesapladığı yıllık tutar gelir; bu ifadeyi silmeyin.",
          initialValue: "Hesabınıza göre yılda {yearly} iadeye gidiyor.",
        }),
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
        sectionIntro("Mağaza operasyonu, kargo ve iade yönetimi üzerine pratik yazılar."),
        defineField({ name: "allPostsButton", title: "Tüm yazılar butonu", type: "linkButton", initialValue: { label: "Tüm yazıları görün", href: "/blog" } }),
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
