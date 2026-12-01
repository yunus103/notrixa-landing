// Demo data for the panel screen tour. Kept in code on purpose: it imitates the
// product UI (sample numbers, column labels) rather than being marketing copy.
// Figures are internally consistent so the metric examples under the tour
// add up to what the mock screens show.

export type Tone = "ok" | "warn" | "bad" | "accent" | "neutral";

export const panelChrome = {
  host: "call.notrixa.com",
  workspace: "Örnek Mağaza",
  period: "Son 30 gün",
  paths: {
    overview: "/genel-bakis",
    order: "/siparisler/10611",
    carriers: "/analiz/kargo",
    products: "/analiz/urun",
    regions: "/analiz/harita",
    finance: "/finans",
  },
};

export const overviewMock = {
  funnelTitle: "Sipariş hunisi",
  funnel: [
    { label: "Gelen sipariş", value: 5240 },
    { label: "Onaylanan", value: 4012 },
    { label: "Kargoya verilen", value: 3968 },
    { label: "Teslim edilen", value: 3420 },
  ],
  filteredTitle: "Kargoya çıkmadan ayıklanan",
  filtered: [
    { label: "İptal", value: 806, tone: "warn" as Tone },
    { label: "Sahte sipariş", value: 342, tone: "bad" as Tone },
  ],
  filteredNote: "Bu siparişler için kargo ve operasyon maliyeti oluşmadı.",
  suggestionsTitle: "Öneriler",
  suggestions: [
    { tone: "warn" as Tone, text: "Sürat Kargo şubelerinde 14 gönderi bekliyor; 5'inin son günü yarın." },
    { tone: "bad" as Tone, text: "Keten gömlek Bej / L için iade oranı ortalamanın üç katı." },
    { tone: "accent" as Tone, text: "38 sipariş onaylandı ama 2 gündür kargo hareketi yok." },
  ],
};

export const orderMock = {
  orderNo: "#10611",
  status: { label: "Dağıtımda", tone: "accent" as Tone },
  stage: "2. aşama",
  risk: { label: "Düşük risk", tone: "ok" as Tone },
  storeTag: "Notrixa: Onaylandı",
  customerTitle: "Müşteri",
  customer: [
    { label: "Ad", value: "Elif K." },
    { label: "Telefon", value: "0532 *** ** 18" },
    { label: "Adres", value: "Kocasinan, Kayseri" },
  ],
  itemsTitle: "Ürünler",
  items: [
    { name: "Keten gömlek", variant: "Bej / M", price: "649,90 ₺" },
    { name: "Deri kemer", variant: "Kahve / 95", price: "399,00 ₺" },
  ],
  totalLabel: "Kapıda tahsil",
  total: "1.048,90 ₺",
  cargoTitle: "Kargo",
  cargo: { carrier: "MNG Kargo", tracking: "MN 4471 2093 58" },
  timelineTitle: "Zaman çizelgesi",
  filters: ["Tümü", "Aramalar", "Kargo", "Mağaza"],
  events: [
    { kind: "store", time: "11:04", text: "Sipariş mağazadan alındı", tag: "Yeni", tone: "neutral" as Tone },
    { kind: "call", time: "11:12", text: "Müşteri arandı, ulaşılamadı", tag: "Ulaşılamadı", tone: "warn" as Tone },
    { kind: "message", time: "11:13", text: "WhatsApp şablon mesajı gönderildi", tag: "WP Bekliyor", tone: "warn" as Tone },
    { kind: "call", time: "13:40", text: "Müşteri onayladı, bina numarası düzeltildi", tag: "Onaylandı", tone: "ok" as Tone },
    { kind: "store", time: "13:41", text: "Mağazadaki siparişe etiket ve not yazıldı", tag: "Notrixa: Onaylandı", tone: "neutral" as Tone },
    { kind: "cargo", time: "Ertesi gün 10:20", text: "Kargo yola çıktı, müşteri bilgilendirildi", tag: "Yola çıktı", tone: "neutral" as Tone },
    { kind: "cargo", time: "2. gün 08:55", text: "Gönderi dağıtıma çıktı", tag: "Dağıtımda", tone: "accent" as Tone },
  ],
} as const;

export type OrderEventKind = (typeof orderMock.events)[number]["kind"];

export const carrierMock = {
  columns: { carrier: "Kargo firması", shipped: "Gönderi", delivery: "Teslim oranı", returns: "İade", days: "Ort. süre", branch: "Şubede" },
  daysSuffix: "gün",
  carriers: [
    { name: "Aras", shipped: 1184, delivery: 91.9, days: 2.1, branch: 9 },
    { name: "Yurtiçi", shipped: 962, delivery: 93.2, days: 1.9, branch: 6 },
    { name: "MNG", shipped: 641, delivery: 90.8, days: 2.3, branch: 7 },
    { name: "HepsiJET", shipped: 512, delivery: 94.6, days: 1.6, branch: 2 },
    { name: "Sürat", shipped: 233, delivery: 88.7, days: 2.6, branch: 14 },
    { name: "PTT", shipped: 210, delivery: 86.1, days: 3.4, branch: 11 },
  ],
  trendTitle: "Haftalık teslim oranı",
  trendWeeks: ["1. hf", "2. hf", "3. hf", "4. hf", "5. hf", "6. hf", "7. hf", "8. hf"],
  // Three carriers drawn on the trend chart (index into `carriers`).
  trend: [
    { carrier: 3, values: [92.1, 92.8, 93.4, 93.0, 94.1, 94.3, 94.9, 94.6] },
    { carrier: 1, values: [91.0, 91.6, 92.2, 92.0, 92.7, 93.1, 93.0, 93.2] },
    { carrier: 4, values: [85.2, 86.4, 85.9, 87.1, 87.8, 88.0, 88.9, 88.7] },
  ],
};

export const productMock = {
  columns: { product: "Ürün ve varyant", sold: "Satış", returns: "İade oranı", fake: "Sahte" },
  products: [
    { name: "Keten gömlek", variant: "Bej / M", sold: 538, returns: 7.9, fake: 0.9 },
    { name: "Keten gömlek", variant: "Bej / L", sold: 412, returns: 24.1, fake: 1.2 },
    { name: "Deri cüzdan", variant: "Siyah", sold: 361, returns: 4.2, fake: 0.6 },
    { name: "Akıllı saat kordonu", variant: "22 mm", sold: 297, returns: 6.5, fake: 3.8 },
    { name: "Çelik termos", variant: "750 ml", sold: 244, returns: 3.1, fake: 0.4 },
    { name: "Bluetooth kulaklık", variant: "Beyaz", sold: 188, returns: 11.6, fake: 5.9 },
  ],
  // Rates at or above these thresholds are highlighted.
  returnsWarn: 10,
  fakeWarn: 3,
  averageLabel: "Mağaza ortalaması",
  averageReturns: 8.6,
  watchTitle: "Dikkat gerektirenler",
  watch: [
    { tone: "bad" as Tone, title: "Keten gömlek Bej / L", text: "İade oranı %24,1. Müşteriler bedenin dar geldiğini belirtiyor." },
    { tone: "warn" as Tone, title: "Bluetooth kulaklık Beyaz", text: "Sahte sipariş oranı %5,9. Aynı telefonla tekrarlanan siparişler var." },
  ],
};

export const regionMock = {
  legendLow: "Düşük",
  legendHigh: "Yüksek",
  metricLabel: "Teslim oranı",
  columns: { province: "İl", orders: "Sipariş", delivery: "Teslim oranı" },
  // Plates of the provinces listed in the table, with their order counts.
  top: [
    { plate: "34", orders: 1412 },
    { plate: "06", orders: 538 },
    { plate: "35", orders: 471 },
    { plate: "16", orders: 296 },
    { plate: "07", orders: 254 },
    { plate: "42", orders: 203 },
    { plate: "27", orders: 188 },
  ],
  // Tile cartogram: every province sits on a 17 x 8 grid, roughly where it is on the map.
  columnsCount: 17,
  rowsCount: 8,
  provinces: [
    { plate: "01", name: "Adana", col: 9, row: 7, rate: 89.7 },
    { plate: "06", name: "Ankara", col: 7, row: 3, rate: 89.7 },
    { plate: "07", name: "Antalya", col: 5, row: 7, rate: 92.6 },
    { plate: "09", name: "Aydın", col: 3, row: 6, rate: 91.0 },
    { plate: "10", name: "Balıkesir", col: 3, row: 4, rate: 93.0 },
    { plate: "16", name: "Bursa", col: 4, row: 3, rate: 91.9 },
    { plate: "20", name: "Denizli", col: 4, row: 6, rate: 90.5 },
    { plate: "21", name: "Diyarbakır", col: 13, row: 6, rate: 88.8 },
    { plate: "25", name: "Erzurum", col: 14, row: 3, rate: 86.4 },
    { plate: "26", name: "Eskişehir", col: 5, row: 4, rate: 91.7 },
    { plate: "27", name: "Gaziantep", col: 11, row: 7, rate: 87.9 },
    { plate: "31", name: "Hatay", col: 10, row: 7, rate: 88.3 },
    { plate: "33", name: "Mersin", col: 8, row: 7, rate: 90.3 },
    { plate: "34", name: "İstanbul", col: 4, row: 2, rate: 94.0 },
    { plate: "35", name: "İzmir", col: 2, row: 5, rate: 91.5 },
    { plate: "38", name: "Kayseri", col: 9, row: 5, rate: 89.2 },
    { plate: "41", name: "Kocaeli", col: 5, row: 2, rate: 92.8 },
    { plate: "42", name: "Konya", col: 7, row: 6, rate: 93.3 },
    { plate: "44", name: "Malatya", col: 12, row: 5, rate: 89.8 },
    { plate: "45", name: "Manisa", col: 3, row: 5, rate: 92.6 },
    { plate: "52", name: "Ordu", col: 11, row: 2, rate: 91.7 },
    { plate: "55", name: "Samsun", col: 10, row: 2, rate: 88.1 },
    { plate: "58", name: "Sivas", col: 11, row: 4, rate: 91.4 },
    { plate: "61", name: "Trabzon", col: 13, row: 2, rate: 88.0 },
    { plate: "63", name: "Şanlıurfa", col: 12, row: 6, rate: 87.7 },
    { plate: "65", name: "Van", col: 16, row: 5, rate: 86.1 },
    { plate: "22", name: "Edirne", col: 1, row: 1, rate: 92.5 },
    { plate: "59", name: "Tekirdağ", col: 2, row: 2, rate: 94.4 },
    { plate: "17", name: "Çanakkale", col: 1, row: 3, rate: 92.0 },
    { plate: "54", name: "Sakarya", col: 5, row: 3, rate: 92.4 },
    { plate: "14", name: "Bolu", col: 6, row: 3, rate: 92.3 },
    { plate: "67", name: "Zonguldak", col: 6, row: 2, rate: 91.0 },
    { plate: "37", name: "Kastamonu", col: 8, row: 2, rate: 91.1 },
    { plate: "19", name: "Çorum", col: 9, row: 3, rate: 88.6 },
    { plate: "05", name: "Amasya", col: 10, row: 3, rate: 88.3 },
    { plate: "60", name: "Tokat", col: 11, row: 3, rate: 88.7 },
    { plate: "66", name: "Yozgat", col: 9, row: 4, rate: 91.4 },
    { plate: "71", name: "Kırıkkale", col: 7, row: 4, rate: 90.7 },
    { plate: "40", name: "Kırşehir", col: 8, row: 4, rate: 90.0 },
    { plate: "50", name: "Nevşehir", col: 8, row: 5, rate: 91.0 },
    { plate: "68", name: "Aksaray", col: 8, row: 6, rate: 90.6 },
    { plate: "51", name: "Niğde", col: 9, row: 6, rate: 89.8 },
    { plate: "70", name: "Karaman", col: 7, row: 7, rate: 92.4 },
    { plate: "32", name: "Isparta", col: 5, row: 6, rate: 92.9 },
    { plate: "03", name: "Afyonkarahisar", col: 5, row: 5, rate: 90.9 },
    { plate: "43", name: "Kütahya", col: 4, row: 4, rate: 92.5 },
    { plate: "64", name: "Uşak", col: 4, row: 5, rate: 92.5 },
    { plate: "48", name: "Muğla", col: 3, row: 7, rate: 94.4 },
    { plate: "15", name: "Burdur", col: 6, row: 6, rate: 93.1 },
    { plate: "46", name: "Kahramanmaraş", col: 10, row: 6, rate: 89.0 },
    { plate: "02", name: "Adıyaman", col: 11, row: 6, rate: 91.6 },
    { plate: "23", name: "Elazığ", col: 13, row: 5, rate: 87.5 },
    { plate: "24", name: "Erzincan", col: 13, row: 4, rate: 88.7 },
    { plate: "28", name: "Giresun", col: 12, row: 2, rate: 90.5 },
    { plate: "53", name: "Rize", col: 14, row: 2, rate: 87.2 },
    { plate: "08", name: "Artvin", col: 15, row: 2, rate: 88.2 },
    { plate: "36", name: "Kars", col: 16, row: 3, rate: 85.8 },
    { plate: "04", name: "Ağrı", col: 16, row: 4, rate: 88.6 },
    { plate: "12", name: "Bingöl", col: 14, row: 5, rate: 89.9 },
    { plate: "49", name: "Muş", col: 15, row: 5, rate: 88.7 },
    { plate: "13", name: "Bitlis", col: 15, row: 6, rate: 89.8 },
    { plate: "56", name: "Siirt", col: 14, row: 6, rate: 87.4 },
    { plate: "47", name: "Mardin", col: 14, row: 7, rate: 89.5 },
    { plate: "72", name: "Batman", col: 15, row: 7, rate: 88.9 },
    { plate: "73", name: "Şırnak", col: 16, row: 6, rate: 88.4 },
    { plate: "30", name: "Hakkari", col: 17, row: 6, rate: 87.5 },
    { plate: "62", name: "Tunceli", col: 12, row: 4, rate: 90.5 },
    { plate: "29", name: "Gümüşhane", col: 13, row: 3, rate: 91.0 },
    { plate: "69", name: "Bayburt", col: 14, row: 4, rate: 88.7 },
    { plate: "75", name: "Ardahan", col: 16, row: 2, rate: 88.7 },
    { plate: "76", name: "Iğdır", col: 17, row: 3, rate: 85.6 },
    { plate: "11", name: "Bilecik", col: 3, row: 3, rate: 93.1 },
    { plate: "77", name: "Yalova", col: 3, row: 2, rate: 93.1 },
    { plate: "39", name: "Kırklareli", col: 2, row: 1, rate: 95.3 },
    { plate: "74", name: "Bartın", col: 6, row: 1, rate: 92.8 },
    { plate: "78", name: "Karabük", col: 7, row: 2, rate: 90.4 },
    { plate: "18", name: "Çankırı", col: 8, row: 3, rate: 90.5 },
    { plate: "57", name: "Sinop", col: 9, row: 1, rate: 91.2 },
    { plate: "79", name: "Kilis", col: 11, row: 8, rate: 87.7 },
    { plate: "80", name: "Osmaniye", col: 10, row: 8, rate: 89.9 },
    { plate: "81", name: "Düzce", col: 5, row: 1, rate: 90.3 },
  ],
};

export const financeMock = {
  revenueTitle: "Ciro ve maliyet",
  revenue: [
    { label: "Teslim edilen sipariş cirosu", value: 2846300 },
    { label: "Kargo ve iade kargo maliyeti", value: -184900 },
    { label: "Hizmet bedeli", value: -60644 },
  ],
  contributionTitle: "Katkı",
  contribution: [
    { label: "Önlenen operasyon maliyeti", hint: "1.148 iptal ve sahte sipariş × 180 ₺", value: 206640 },
    { label: "Korunan reklam yatırımı", hint: "3. aşamada iadesi önlenen 412 sipariş", value: 205740 },
  ],
  totalLabel: "Toplam Katkı",
  total: 412380,
  roiLabel: "ROI",
  roi: "6,8x",
  chartTitle: "Haftalık katkı ve hizmet bedeli",
  chartUnit: "bin ₺",
  chartSeries: { contribution: "Toplam Katkı", fee: "Hizmet bedeli" },
  weeks: [
    { contribution: 39, fee: 6.8 },
    { contribution: 46, fee: 7.4 },
    { contribution: 43, fee: 7.2 },
    { contribution: 54, fee: 7.9 },
    { contribution: 51, fee: 7.6 },
    { contribution: 59, fee: 8.1 },
    { contribution: 57, fee: 7.7 },
    { contribution: 63, fee: 7.9 },
  ],
  reportsTitle: "Dönem raporları",
  reports: ["Kasım 2026", "Ekim 2026"],
  reportFormats: ["PDF", "Excel", "CSV"],
};

// Worked examples from the mock screens, shown under each metric's formula.
// Matched to the Sanity metric by a keyword in its title.
export const metricExamples = {
  label: "Örnek ekranlarda",
  items: [
    { match: "katkı", example: "206.640 ₺ + 205.740 ₺ = 412.380 ₺" },
    { match: "roi", example: "412.380 ₺ ÷ 60.644 ₺ = 6,8x" },
    { match: "teslimat", example: "3.420 ÷ (3.420 + 322) = %91,4" },
  ],
};
