import type { Scenario } from "@/types";

// Demo data for the interactive order journey. Kept in code on purpose: it
// imitates the product UI rather than being marketing copy, so editors never
// need to touch it. Tags mirror the real outcome names in the Notrixa panel.
export const scenarios: Scenario[] = [
  {
    _key: "recovered",
    title: "Şubeye dönen kargo kurtarılır",
    summary: "Teslim edilemeyip şubeye dönen gönderi için müşteriye yeniden ulaşılır.",
    orderNo: "#10482",
    orderTotal: "1.249,90 ₺",
    carrier: "Aras 7341 0092 1188",
    result: "Teslim edildi",
    resultTone: "ok",
    events: [
      { _key: "e1", stage: 1, time: "14:02", text: "Sipariş mağazadan alındı", tag: "Yeni", tone: "neutral" },
      { _key: "e2", stage: 1, time: "14:09", text: "Müşteri arandı, adres düzeltildi", tag: "Onaylandı", tone: "ok" },
      { _key: "e3", stage: 1, time: "14:09", text: "Mağazadaki siparişe etiket yazıldı", tag: "Notrixa: Onaylandı", tone: "ok" },
      { _key: "e4", stage: 2, time: "2. gün 09:40", text: "Kargo yola çıktı, müşteriye WhatsApp gitti", tag: "Bilgilendirildi", tone: "neutral" },
      { _key: "e5", stage: 2, time: "3. gün 11:15", text: "Dağıtımda teslim edilemedi, şubeye döndü", tag: "Şubede", tone: "warn" },
      { _key: "e6", stage: 3, time: "3. gün 11:20", text: "Sipariş 3. aşamaya alındı", tag: "Şubede 3 gün", tone: "warn" },
      { _key: "e7", stage: 3, time: "3. gün 15:05", text: "Müşteriye ulaşıldı, tekrar dağıtım ayarlandı", tag: "Tekrar dağıtım", tone: "ok" },
      { _key: "e8", stage: 3, time: "4. gün 13:30", text: "Sipariş teslim edildi", tag: "İade önlendi", tone: "ok" },
    ],
  },
  {
    _key: "fake",
    title: "Sahte sipariş kargoya çıkmadan ayıklanır",
    summary: "Siparişi vermediğini söyleyen müşteri tespit edilir, sipariş kargoya çıkmaz.",
    orderNo: "#10517",
    orderTotal: "2.380,00 ₺",
    carrier: "Kargoya verilmedi",
    result: "Kargoya çıkmadı",
    resultTone: "bad",
    events: [
      { _key: "e1", stage: 1, time: "10:21", text: "Sipariş mağazadan alındı", tag: "Yeni", tone: "neutral" },
      { _key: "e2", stage: 1, time: "10:21", text: "Aynı ad ve telefonla 24 saatte ikinci sipariş", tag: "Muhtemel çift giriş", tone: "warn" },
      { _key: "e3", stage: 1, time: "10:30", text: "Müşteri arandı, siparişi vermediğini söyledi", tag: "Fake sipariş", tone: "bad" },
      { _key: "e4", stage: 1, time: "10:31", text: "Mağazadaki siparişe etiket yazıldı", tag: "Notrixa: İptal - GÖNDERME", tone: "bad" },
      { _key: "e5", stage: 1, time: "10:31", text: "Sipariş mağazada iptal edildi", tag: "İptal", tone: "bad" },
    ],
  },
  {
    _key: "unreachable",
    title: "Ulaşılamayan müşteriye WhatsApp ile ulaşılır",
    summary: "Telefonu açmayan müşteri WhatsApp mesajına döner, sipariş onaylanır.",
    orderNo: "#10533",
    orderTotal: "849,00 ₺",
    carrier: "Yurtiçi 2290 4417 0063",
    result: "Teslim edildi",
    resultTone: "ok",
    events: [
      { _key: "e1", stage: 1, time: "16:45", text: "Sipariş mağazadan alındı", tag: "Yeni", tone: "neutral" },
      { _key: "e2", stage: 1, time: "16:52", text: "Müşteri arandı, ulaşılamadı", tag: "Ulaşılamadı", tone: "warn" },
      { _key: "e3", stage: 1, time: "16:53", text: "Müşteriye WhatsApp mesajı gönderildi", tag: "WP Bekliyor", tone: "warn" },
      { _key: "e4", stage: 1, time: "Ertesi gün 10:12", text: "Müşteri mesaja döndü, arama saati verdi", tag: "Ertelendi", tone: "neutral" },
      { _key: "e5", stage: 1, time: "Ertesi gün 14:00", text: "Verilen saatte arandı, sipariş onaylandı", tag: "Onaylandı", tone: "ok" },
      { _key: "e6", stage: 2, time: "2. gün 09:15", text: "Kargo yola çıktı, müşteriye WhatsApp gitti", tag: "Bilgilendirildi", tone: "neutral" },
      { _key: "e7", stage: 2, time: "3. gün 12:40", text: "Sipariş teslim edildi", tag: "Teslim edildi", tone: "ok" },
    ],
  },
];

// Events where the Notrixa team phones the customer, keyed by scenario and event _key.
// The order player draws them as filled "call" stations.
export const callEvents: Record<string, string[]> = {
  recovered: ["e2", "e7"],
  fake: ["e3"],
  unreachable: ["e2", "e5"],
};

// Single store order shown beside the final call to action.
export const ctaOrder = {
  orderNo: "#18480",
  customer: "Zeynep A.",
  city: "İzmir",
  total: "1.249,90 ₺",
  tag: "Notrixa: Onaylandı",
};

// Field labels of the mocked Notrixa order view and store admin row.
export const mockLabels = {
  order: "Sipariş",
  total: "Tutar",
  carrier: "Kargo",
  inProgress: "İşlemde",
  history: "İşlem geçmişi",
  upNext: "Sırada",
  store: "Mağaza paneli",
  payment: "Ödeme",
  cod: "Kapıda ödeme",
  tag: "Etiket",
  tags: "Notrixa etiketleri",
  writtenByNotrixa: "Notrixa yazdı",
  note: "Sipariş notu",
  sample: "Örnek verilerle gösterilmektedir",
  result: "Sonuç",
  resultPending: "Sonuç bekleniyor",
  stage: "aşama",
  legend: { call: "Ekibimiz müşteriyi arar", stop: "Durak" },
} as const;
