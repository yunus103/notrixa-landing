import { defineArrayMember, defineField, defineType } from "sanity";
import { keyed } from "../../lib/keyed";

// Portable Text initialValue: every block and span needs its own _key.
const paragraphs = (texts: string[]) =>
  texts.map((text, i) => ({
    _type: "block",
    _key: `p${i}`,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `p${i}s`, text, marks: [] }],
  }));

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "Hakkımızda",
  type: "document",
  groups: [
    { name: "hero", title: "Sayfa üstü" },
    { name: "content", title: "Sayfa İçeriği" },
    { name: "values", title: "İlkeler" },
    { name: "team", title: "Ekip" },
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
      initialValue: "Hakkımızda",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Kısa açıklama (üst alan)",
      type: "text",
      rows: 3,
      group: "hero",
      description: "Başlığın altındaki kısa tanıtım metni.",
      initialValue:
        "Notrixa, kapıda ödemeyle satış yapan e-ticaret markaları için siparişleri arayarak onaylayan, kargoyu takip eden ve iadeleri önlemeye çalışan bir çağrı merkezi hizmetidir.",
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
      initialValue: "Hakkımızda",
    }),
    defineField({
      name: "missionTitle",
      title: "Ne yaptığımız: başlık",
      type: "string",
      group: "content",
      initialValue: "Ne yapıyoruz",
    }),
    defineField({
      name: "missionText",
      title: "Ne yaptığımız: metin",
      type: "text",
      rows: 5,
      group: "content",
      description: "Sayfada büyük puntoyla gösterilen ana açıklama.",
      initialValue:
        "Kapıda ödemeli siparişlerinizi kargoya çıkmadan önce müşterinizi arayarak teyit ediyoruz. Kargo yoldayken müşterinizi bilgilendiriyor, şubeye dönen gönderilerde müşterinize yeniden ulaşıp teslimatı kurtarmaya çalışıyoruz. Yaptığımız her işlemi ve sonucunu panelden canlı izliyorsunuz.",
    }),
    defineField({
      name: "storyTitle",
      title: "Detaylı içerik: başlık",
      type: "string",
      group: "content",
      initialValue: "Neden yönetilen bir hizmet",
    }),
    defineField({
      name: "body",
      title: "Detaylı içerik",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
      initialValue: paragraphs([
        "Kapıda ödemede her iade; gidiş ve dönüş kargosu, operasyon ve boşa giden reklam bütçesi demektir. Sahte siparişler, ulaşılamayan müşteriler ve şubede bekleyip geri dönen kargolar bu maliyetin büyük kısmını oluşturur.",
        "Notrixa kendi başınıza kullandığınız bir yazılım değildir. Aramaları, WhatsApp mesajlarını ve iade önleme işini ekibimiz yürütür; yazılımımız bu işi düzenler ve ölçer. Siz siparişlerinizi, her aramanın sonucunu, kargo durumunu ve raporları panelden takip edersiniz.",
        "Mağazanızı Shopify, ikas veya Nestro üzerinden kurulum linkiyle bağlarsınız. Sonuçlar mağazanızda siparişin üzerine etiket ve not olarak yazılır; kargo takibi için ayrı bir hesap açmanız gerekmez.",
      ]),
    }),
    defineField({
      name: "mainImage",
      title: "Görsel",
      type: "image",
      group: "content",
      options: { hotspot: true },
      description: "İsteğe bağlı. Detaylı içeriğin yanında gösterilir.",
      fields: [defineField({ name: "alt", title: "Alt Metni", type: "string" })],
    }),
    // Values Group
    defineField({
      name: "valuesTitle",
      title: "Başlık",
      type: "string",
      group: "values",
      initialValue: "Nasıl çalışıyoruz",
    }),
    defineField({
      name: "values",
      title: "İlkeler",
      type: "array",
      group: "values",
      description: "Boş bırakılırsa bu bölüm gizlenir.",
      of: [
        defineArrayMember({
          type: "object",
          name: "aboutValue",
          title: "İlke",
          fields: [
            defineField({ name: "title", title: "Başlık", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", title: "Açıklama", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
      initialValue: keyed("aboutValue", [
        {
          title: "Ölçülebilir sonuç",
          description:
            "Bir iadeyi yalnızca ekibimiz müşterinize gerçekten ulaştıktan sonra teslim edildiyse önlenmiş sayarız. Raporlarınızdaki her sonuç bu kurala göre hesaplanır.",
        },
        {
          title: "Değiştirilemeyen kayıt",
          description:
            "Girilen her sonuç kimin, ne zaman girdiğiyle işlem geçmişine yazılır. Bu kayıtlar silinemez ve düzenlenemez.",
        },
        {
          title: "Verinize özen",
          description:
            "Her satıcı yalnızca kendi markasının verisini görür. Mağaza erişim anahtarları şifreli saklanır, arama kaydı tutulmaz.",
        },
        {
          title: "Teknik yük yok",
          description:
            "Mağazanızı kurulum linkiyle bağlarsınız. Kod yazmanız ya da kargo takibi için ayrı bir hesap açmanız gerekmez.",
        },
      ]),
    }),
    // Team Group
    defineField({
      name: "teamTitle",
      title: "Başlık",
      type: "string",
      group: "team",
      initialValue: "Ekibimiz",
    }),
    defineField({
      name: "teamText",
      title: "Açıklama",
      type: "text",
      rows: 3,
      group: "team",
    }),
    defineField({
      name: "team",
      title: "Ekip üyeleri",
      type: "array",
      group: "team",
      description: "Boş bırakılırsa ekip bölümü gizlenir.",
      of: [
        defineArrayMember({
          type: "object",
          name: "teamMember",
          title: "Ekip üyesi",
          fields: [
            defineField({ name: "name", title: "Ad Soyad", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "role", title: "Görevi", type: "string" }),
            defineField({
              name: "photo",
              title: "Fotoğraf",
              type: "image",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", title: "Alt Metni", type: "string" })],
            }),
          ],
          preview: { select: { title: "name", subtitle: "role", media: "photo" } },
        }),
      ],
    }),
    // SEO Group
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
});
