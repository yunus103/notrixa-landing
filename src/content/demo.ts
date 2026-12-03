import type { StatusTone } from "@/components/site/StatusTag";

// Demo data for the /demo page. Kept in code on purpose: it imitates the product
// UI (a sample order and panel labels) rather than being marketing copy.
// The order matches #10611 in the panel tour mock (src/content/panel.ts).

export type FlowActor = "store" | "team" | "customer" | "cargo";
export type FlowKind = "order" | "call" | "missed" | "whatsapp" | "confirmed" | "tag" | "cargo";

export const demoFlow = {
  orderNo: "#10611",
  customer: "Elif K., Kayseri",
  total: "1.048,90 ₺",
  actors: {
    store: "Mağazanız",
    team: "Ekibimiz",
    customer: "Müşteriniz",
    cargo: "Kargo",
  } satisfies Record<FlowActor, string>,
  steps: [
    { kind: "order", actor: "store", time: "11:04", text: "Sipariş geldi", tag: "Yeni", tone: "neutral" },
    { kind: "call", actor: "team", time: "11:12", text: "Ekibimiz müşterinizi aradı", detail: "Sipariş, adres ve telefon bilgileri teyit edilir.", tag: "1. aşama", tone: "neutral" },
    { kind: "missed", actor: "team", time: "11:12", text: "Müşteriye ulaşılamadı", tag: "Ulaşılamadı", tone: "warn" },
    { kind: "whatsapp", actor: "team", time: "11:13", text: "WhatsApp mesajı gitti", detail: "Notrixa numarasından şablon mesaj gider, 24 saat dönüş beklenir.", tag: "WP Bekliyor", tone: "warn" },
    { kind: "confirmed", actor: "customer", time: "13:40", text: "Müşteri siparişi onayladı", detail: "Mesaja dönüş yaptı, bina numarası düzeltildi.", tag: "Onaylandı", tone: "ok" },
    { kind: "tag", actor: "store", time: "13:41", text: "Mağazanıza etiket yazıldı", detail: "Sonuç ve zaman çizelgesi sipariş notuna da eklenir.", tag: "Notrixa: Onaylandı", tone: "accent" },
    { kind: "cargo", actor: "cargo", time: "Ertesi gün 10:20", text: "Kargoya verildi", tag: "Yola çıktı", tone: "ok" },
  ] satisfies { kind: FlowKind; actor: FlowActor; time: string; text: string; detail?: string; tag: string; tone: StatusTone }[],
};

// Small captions on the calculator card next to the carried-over inputs.
export const calcMeta = {
  ordersUnit: "sipariş / ay",
  returnRateUnit: "iade oranı",
};

// Mini panel thumbnail beside the "what you'll see in the demo" list.
export const previewMock = {
  host: "call.notrixa.com",
  kpis: [
    { label: "Onay", value: "%76,6" },
    { label: "Teslim", value: "%91,4" },
    { label: "ROI", value: "6,8x" },
  ],
  funnel: [100, 77, 76, 65],
};
