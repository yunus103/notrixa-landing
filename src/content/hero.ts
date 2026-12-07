// Sample data for the home hero's line network. The flow is a representative animation, not live data,
// is labelled as such on the page, and so lives in code rather than Sanity.

import type { Stage } from "@/components/site/Station";

export type HeroStationId = "start" | "onay" | "bin" | "kargo" | "yola" | "dag" | "sube" | "sup" | "end";

/** Station names on the map, with an optional sub-label under the name. */
export const heroStations: Record<HeroStationId, { label: string; note?: string }> = {
  start: { label: "Sipariş düştü" },
  onay: { label: "Onay araması", note: "Ekibimiz arar" },
  bin: { label: "Ayıklandı", note: "Sahte, iptal, mükerrer" },
  kargo: { label: "Kargoya verildi" },
  yola: { label: "Yola çıktı", note: "WhatsApp bilgilendirme" },
  dag: { label: "Dağıtımda", note: "WhatsApp bilgilendirme" },
  sube: { label: "Şubeye döndü" },
  sup: { label: "Süpervizör araması" },
  end: { label: "Teslim edildi" },
};

/** Line legend drawn on the map. */
export const heroLines: { stage: Stage; label: string; name: string }[] = [
  { stage: 1, label: "1. aşama", name: "Onay & Çıkış" },
  { stage: 2, label: "2. aşama", name: "Teslimat & İletişim" },
  { stage: 3, label: "3. aşama", name: "Süpervizör" },
];

/** Call results shown in a bubble when an order reaches a call station. */
export const heroOutcomes = {
  onay: ["Onaylandı", "Adres düzeltildi", "Daire no eklendi", "Telefon güncellendi", "Ulaşılamadı, WhatsApp gitti", "18:00'de yeniden aranacak"],
  cut: ["Sahte sipariş ayıklandı", "Müşteri iptal etti", "Mükerrer sipariş"],
  sup: ["Şubeden yarın alacak", "Tekrar dağıtım ayarlandı", "Adres netleşti, yeniden çıktı"],
};

export type HeroCounterId = "del" | "cut" | "res";

export const heroCounters: { id: HeroCounterId; stage: Stage; label: string }[] = [
  { id: "del", stage: 2, label: "Teslim edildi" },
  { id: "cut", stage: 1, label: "Kargoya çıkmadan ayıklandı" },
  { id: "res", stage: 3, label: "Şubeden kurtarıldı" },
];

export const heroNetwork = {
  mapLabel: "Siparişlerin hattaki akışı",
  /** Below lg the map scrolls sideways; shown until the visitor scrolls it. */
  scrollHint: "Hattın devamı",
  since: "Bu sayfayı açtığınızdan beri, temsili akış",
  /** Shown next to a filled call disc. */
  callLegend: "Ekibimizin müşterinizi aradığı noktalar",
};
