// Mock data for the hero stage. It imitates a real order and the store it is written back to,
// is clearly labelled as sample data, and so lives in code rather than Sanity.

/** 0 arrives, 1 team calls, 2 confirmed (stamped) and written to the store, 3 WhatsApp sent, 4 shipped. */
export type FlowPhase = 0 | 1 | 2 | 3 | 4;

/** How long each phase stays on screen before the next one (ms). One loop is about 9 s. */
export const flowDurations: Record<FlowPhase, number> = { 0: 1300, 1: 2200, 2: 1800, 3: 1400, 4: 2600 };

export const heroOrder = {
  id: 10482,
  customer: "Ayşe K.",
  initials: "AK",
  city: "Bursa",
  district: "Nilüfer",
  amount: "1.249 ₺",
  tracking: "7301 4820 1048",
};

/** The shipping-label card the order is drawn as. */
export const heroLabel = {
  kind: "Kapıda ödeme",
  recipient: "Alıcı",
  collect: "Tahsil edilecek",
  tracking: "Takip no",
};

export const heroCall = {
  caller: "Notrixa ekibi",
  queued: "Aranacak",
  calling: "Ekibimiz arıyor",
  confirmed: "Müşteri onayladı",
  outcome: "Adres düzeltildi, 0:42",
};

/** Stamp the team puts on the label once the customer confirms. */
export const heroStamp = {
  label: "Onaylandı",
  note: "Notrixa ekibi 14:09",
};

export const heroStore = {
  title: "Mağaza siparişleriniz",
  brandTag: "Notrixa",
  /** Tag on the order in the merchant's store for each phase. From phase 2 on it is the Notrixa write-back. */
  tags: { new: "Yeni", calling: "Aranıyor", confirmed: "Onaylandı" },
  shipped: "Kargoda",
};

export const heroWhatsapp = {
  sender: "WhatsApp",
  message: "Siparişiniz onaylandı, yarın kargoda.",
};

export type Tone = "ok" | "warn" | "bad" | "neutral";

export interface BackLabel {
  id: number;
  customer: string;
  city: string;
  stamp: string;
  tone: "ok" | "bad";
}

// Already processed orders under the focal one: one delivered, one filtered out as fake.
export const backLabels: BackLabel[] = [
  { id: 10478, customer: "Can T.", city: "Konya", stamp: "Fake sipariş", tone: "bad" },
  { id: 10479, customer: "Burak Y.", city: "Ankara", stamp: "Teslim edildi", tone: "ok" },
];

export interface FeedEntry {
  id: number;
  city: string;
  label: string;
  tone: Tone;
  /** Written back by Notrixa: rendered as "Notrixa: <label>" with the logo stamp. */
  stamp?: boolean;
}

// The ticker under the hero. Fixed list so server and client render the same markup.
export const tickerFeed: FeedEntry[] = [
  { id: 10487, city: "İstanbul", label: "Onaylandı", tone: "ok", stamp: true },
  { id: 10486, city: "Gaziantep", label: "Teslim edildi", tone: "ok" },
  { id: 10485, city: "İzmir", label: "WP Bekliyor", tone: "warn", stamp: true },
  { id: 10484, city: "Ankara", label: "İade önlendi", tone: "ok" },
  { id: 10483, city: "Konya", label: "Ertelendi", tone: "neutral", stamp: true },
  { id: 10481, city: "Trabzon", label: "Şubede takipte", tone: "warn" },
  { id: 10480, city: "Diyarbakır", label: "Onaylandı", tone: "ok", stamp: true },
  { id: 10478, city: "Konya", label: "Fake sipariş", tone: "bad" },
  { id: 10476, city: "Kayseri", label: "İade önlendi", tone: "ok" },
  { id: 10475, city: "Antalya", label: "Teslim edildi", tone: "ok" },
  { id: 10474, city: "Samsun", label: "Onaylandı", tone: "ok", stamp: true },
  { id: 10473, city: "Eskişehir", label: "İptal - GÖNDERME", tone: "bad", stamp: true },
];
