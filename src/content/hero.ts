// Mock data for the hero product window. It imitates the Notrixa panel and is
// clearly labelled as sample data, so it lives in code rather than Sanity.

export const heroWindow = {
  url: "call.notrixa.com",
  mapTitle: "Harita Analizi",
  mapLabel: "Türkiye haritası üzerinde örnek sipariş hareketleri",
  liveLabel: "Canlı",
  feedTitle: "Son işlemler",
  feedPeriod: "bugün",
};

export const heroSidebar = {
  main: ["Genel Bakış", "Tüm Siparişler", "Çağrı Merkezi", "Talepler"],
  groupLabel: "Analiz",
  analysis: ["Harita Analizi", "Kargo Analizi", "Ürün Analizi", "Finans", "Raporlar"],
};

export interface HeroKpi {
  label: string;
  value: string;
  delta: string;
}

// The fourth KPI ("Bugün onaylanan") is rendered live from the feed counter.
export const heroKpis: HeroKpi[] = [
  { label: "Toplam Katkı", value: "412.380 ₺", delta: "+%18 önceki 30 gün" },
  { label: "ROI", value: "6,8x", delta: "+0,9" },
  { label: "Teslimat oranı", value: "%91,4", delta: "+%7,2" },
];

export const heroToday = {
  label: "Bugün onaylanan",
  start: 1284,
  caption: "canlı",
};

export interface HeroNotice {
  title: string;
  text: string;
}

export const heroNotices: { confirmed: HeroNotice; whatsapp: HeroNotice } = {
  confirmed: {
    title: "Sipariş #10482 onaylandı",
    text: "Müşteri arandı, adres düzeltildi. Mağazanızdaki siparişe etiket yazıldı.",
  },
  whatsapp: {
    title: "WhatsApp gönderildi",
    text: "“Kargonuz dağıtıma çıktı, bugün teslim edilecek.”",
  },
};

export type FeedTone = "ok" | "warn" | "bad" | "neutral";

export interface FeedEvent {
  label: string;
  tone: FeedTone;
  /** Relative frequency in the random live feed. */
  weight: number;
}

export const CONFIRMED_LABEL = "Onaylandı";

export const feedEvents: FeedEvent[] = [
  { label: CONFIRMED_LABEL, tone: "ok", weight: 4 },
  { label: "Teslim edildi", tone: "ok", weight: 3 },
  { label: "İade önlendi", tone: "ok", weight: 2 },
  { label: "WP Bekliyor", tone: "warn", weight: 1 },
  { label: "Şubede", tone: "warn", weight: 1 },
  { label: "Fake sipariş", tone: "bad", weight: 1 },
  { label: "Bilgilendirildi", tone: "neutral", weight: 2 },
  { label: "Ertelendi", tone: "neutral", weight: 1 },
];

/** [longitude, latitude] */
export type LonLat = [number, number];

export const cities: Record<string, LonLat> = {
  İstanbul: [28.97, 41.01],
  Ankara: [32.85, 39.93],
  İzmir: [27.14, 38.42],
  Bursa: [29.06, 40.18],
  Antalya: [30.71, 36.89],
  Konya: [32.49, 37.87],
  Adana: [35.32, 37.0],
  Gaziantep: [37.38, 37.07],
  Kayseri: [35.49, 38.73],
  Samsun: [36.33, 41.29],
  Trabzon: [39.72, 41.0],
  Diyarbakır: [40.23, 37.91],
  Erzurum: [41.27, 39.9],
  Eskişehir: [30.52, 39.78],
  Mersin: [34.64, 36.8],
  Van: [43.38, 38.49],
  Malatya: [38.31, 38.35],
  Denizli: [29.09, 37.78],
};

export interface FeedEntry {
  id: number;
  time: string;
  city: string;
  label: string;
  tone: FeedTone;
}

// Fixed first rows (newest first) so server and client render the same markup.
export const initialFeed: FeedEntry[] = [
  { id: 10487, time: "14:11", city: "İstanbul", label: CONFIRMED_LABEL, tone: "ok" },
  { id: 10486, time: "14:10", city: "Gaziantep", label: "Teslim edildi", tone: "ok" },
  { id: 10485, time: "14:09", city: "İzmir", label: "WP Bekliyor", tone: "warn" },
  { id: 10484, time: "14:08", city: "Ankara", label: "İade önlendi", tone: "ok" },
  { id: 10483, time: "14:07", city: "Konya", label: "Bilgilendirildi", tone: "neutral" },
  { id: 10482, time: "14:06", city: "Bursa", label: CONFIRMED_LABEL, tone: "ok" },
  { id: 10481, time: "14:05", city: "Trabzon", label: "Şubede", tone: "warn" },
];

// Stylised Turkey outline and the Marmara Sea, rendered as a dot grid.
export const turkeyOutline: LonLat[] = [
  [26.0, 40.8], [26.6, 41.3], [26.3, 41.75], [26.6, 41.95], [27.5, 42.05], [28.0, 41.95], [28.9, 41.3], [30.2, 41.2],
  [31.4, 41.3], [32.3, 41.75], [33.3, 42.0], [34.9, 42.05], [35.2, 41.75], [35.9, 41.7], [36.4, 41.3], [37.0, 41.2],
  [38.3, 40.95], [39.6, 41.05], [40.5, 41.05], [41.5, 41.5], [42.6, 41.6], [43.4, 41.1], [43.6, 40.6], [43.7, 40.1],
  [44.6, 39.8], [44.8, 39.4], [44.3, 38.9], [44.5, 38.3], [44.3, 37.6], [44.8, 37.2], [44.0, 37.3], [42.8, 37.35],
  [42.3, 37.1], [41.2, 37.1], [40.0, 36.85], [38.8, 36.75], [38.0, 36.85], [36.9, 36.75], [36.65, 36.25], [36.4, 35.85],
  [35.95, 35.95], [35.95, 36.3], [36.15, 36.7], [35.6, 36.6], [34.9, 36.75], [34.1, 36.3], [33.7, 36.15], [32.9, 36.05],
  [32.3, 36.4], [31.6, 36.65], [30.7, 36.85], [30.45, 36.3], [29.6, 36.15], [29.1, 36.55], [28.4, 36.75], [27.9, 36.75],
  [27.3, 36.95], [27.4, 37.4], [27.2, 37.95], [26.5, 38.3], [26.9, 38.7], [26.65, 39.3], [26.1, 39.5], [26.15, 40.05],
  [26.2, 40.4],
];

export const marmaraSea: LonLat[] = [
  [26.7, 40.45], [27.5, 40.95], [28.9, 41.0], [29.4, 40.75], [29.0, 40.4], [27.6, 40.35], [26.9, 40.25],
];
