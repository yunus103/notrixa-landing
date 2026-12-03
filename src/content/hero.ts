// Mock data for the hero product window. It imitates the Notrixa panel and is
// clearly labelled as sample data, so it lives in code rather than Sanity.

export const heroWindow = {
  url: "call.notrixa.com",
  mapTitle: "Harita",
  mapLabel: "Türkiye haritası üzerinde örnek sipariş hareketleri",
  liveLabel: "Canlı",
  feedTitle: "Son işlemler",
  feedPeriod: "bugün",
};

// ─── Focal story: one order moving through Notrixa ─────────────────────────

/** 0 arrives, 1 team calls, 2 confirmed and written to the store, 3 WhatsApp sent, 4 shipped. */
export type FlowPhase = 0 | 1 | 2 | 3 | 4;

/** How long each phase stays on screen before the next one (ms). One loop is about 8 s. */
export const flowDurations: Record<FlowPhase, number> = { 0: 1100, 1: 2000, 2: 1500, 3: 1300, 4: 2600 };

export const heroOrder = {
  id: 10482,
  customer: "Ayşe K.",
  initials: "AK",
  city: "Bursa",
  amount: "1.249 ₺",
};

export const heroStore = {
  title: "Mağaza siparişleri",
  caption: "Kapıda ödeme",
  columns: { order: "Sipariş", customer: "Müşteri", amount: "Tutar", tag: "Etiket" },
  brandTag: "Notrixa",
  /** Tag on the focal order for each phase. From phase 2 on it is the Notrixa write-back. */
  tags: { new: "Yeni", calling: "Aranıyor", confirmed: "Onaylandı" },
};

export interface StoreRow {
  id: number;
  customer: string;
  city: string;
  amount: string;
  tag: string;
  tone: "ok" | "warn" | "bad" | "accent";
}

// Older orders under the focal row, already processed and tagged by Notrixa.
export const storeRows: StoreRow[] = [
  { id: 10481, customer: "Mehmet D.", city: "Trabzon", amount: "849 ₺", tag: "Şubede takipte", tone: "warn" },
  { id: 10480, customer: "Zeynep A.", city: "İzmir", amount: "1.120 ₺", tag: "Onaylandı", tone: "accent" },
  { id: 10479, customer: "Burak Y.", city: "Ankara", amount: "2.390 ₺", tag: "Teslim edildi", tone: "ok" },
  { id: 10478, customer: "Can T.", city: "Konya", amount: "640 ₺", tag: "Fake sipariş", tone: "bad" },
  { id: 10477, customer: "Elif S.", city: "Antalya", amount: "1.475 ₺", tag: "Teslim edildi", tone: "ok" },
  { id: 10476, customer: "Hakan B.", city: "Kayseri", amount: "910 ₺", tag: "İade önlendi", tone: "ok" },
  { id: 10475, customer: "Selin K.", city: "İstanbul", amount: "1.860 ₺", tag: "Teslim edildi", tone: "ok" },
];

export const heroCall = {
  title: "Onay araması",
  caller: "Notrixa ekibi",
  queued: "Sırada",
  calling: "Ekibimiz arıyor",
  confirmed: "Onaylandı",
  outcome: "Görüşme 0:42, adres düzeltildi",
};

export interface FlowStep {
  label: string;
  time: string;
  /** Phase from which the step counts as done. */
  doneAt: FlowPhase;
}

export const heroTimeline = {
  title: "Siparişin yolculuğu",
  steps: [
    { label: "Sipariş alındı", time: "14:06", doneAt: 0 },
    { label: "Ekibimiz aradı", time: "14:09", doneAt: 2 },
    { label: "Onaylandı, mağazanıza yazıldı", time: "14:10", doneAt: 2 },
    { label: "WhatsApp gönderildi", time: "14:10", doneAt: 3 },
    { label: "Kargoya verildi, takipte", time: "16:32", doneAt: 4 },
  ] satisfies FlowStep[],
  whatsappMessage: "“Siparişiniz onaylandı, yarın kargoda.”",
};

export interface HeroNotice {
  title: string;
  text: string;
}

export const heroNotices: { confirmed: HeroNotice; whatsapp: HeroNotice } = {
  confirmed: {
    title: "Sipariş #10482 onaylandı",
    text: "Etiket mağazanızdaki siparişe yazıldı.",
  },
  whatsapp: {
    title: "WhatsApp gönderildi",
    text: heroTimeline.whatsappMessage,
  },
};

// ─── Supporting context: map and live feed ─────────────────────────────────

export type FeedTone = "ok" | "warn" | "bad" | "neutral";

export interface FeedEvent {
  label: string;
  tone: FeedTone;
  /** Relative frequency in the random live feed. */
  weight: number;
}

export const feedEvents: FeedEvent[] = [
  { label: "Onaylandı", tone: "ok", weight: 4 },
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
  { id: 10487, time: "14:11", city: "İstanbul", label: "Onaylandı", tone: "ok" },
  { id: 10486, time: "14:10", city: "Gaziantep", label: "Teslim edildi", tone: "ok" },
  { id: 10485, time: "14:09", city: "İzmir", label: "WP Bekliyor", tone: "warn" },
  { id: 10484, time: "14:08", city: "Ankara", label: "İade önlendi", tone: "ok" },
  { id: 10483, time: "14:07", city: "Konya", label: "Bilgilendirildi", tone: "neutral" },
  { id: 10482, time: "14:06", city: "Bursa", label: "Onaylandı", tone: "ok" },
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
