import type { z } from "zod";
import { createFormHandler } from "@/lib/forms/server";
import { demoSchema, demoSchemaWithOptions } from "@/lib/forms/validation";
import { cachedFetch } from "@/sanity/lib/client";
import { demoPageQuery } from "@/sanity/lib/queries";
import type { DemoPage } from "@/types";

const tl = (value: number) => `${value.toLocaleString("tr-TR", { maximumFractionDigits: 0 })} ₺`;

// If Sanity is unreachable, fall back to the length-limited checks instead of rejecting every request.
async function loadSchema(): Promise<z.ZodType<z.output<typeof demoSchema>>> {
  try {
    const form = (await cachedFetch<DemoPage | null>(demoPageQuery, {}, { next: { tags: ["demo"] } }))?.form;
    return form
      ? demoSchemaWithOptions({ platform: form.platformOptions, orders: form.ordersOptions, carriers: form.carrierOptions })
      : demoSchema;
  } catch {
    return demoSchema;
  }
}

export const POST = createFormHandler({
  form: "demo",
  schema: loadSchema,
  subject: "Yeni demo talebi",
  rows: (data) => [
    ["Ad soyad", data.name],
    ["Firma", data.company],
    ["Mağaza adresi", data.storeUrl],
    ["Telefon", data.phone],
    ["E-posta", data.email],
    ["Mağaza altyapısı", data.platform],
    ["Aylık kapıda ödeme siparişi", data.orders],
    ["Kargo firmaları", data.carriers.join(", ")],
    ["Mesaj", data.message],
    ["Aydınlatma metni", "Okundu olarak işaretlendi"],
    ...(data.calc
      ? ([
          ["Hesaplayıcı: aylık sipariş", data.calc.monthlyOrders.toLocaleString("tr-TR")],
          ["Hesaplayıcı: iade oranı", `%${data.calc.returnRate.toLocaleString("tr-TR")}`],
          ["Hesaplayıcı: iade başı maliyet", tl(data.calc.perReturn)],
          ["Hesaplayıcı: aylık kayıp", tl(data.calc.monthlyLoss)],
          ["Hesaplayıcı: yıllık kayıp", tl(data.calc.yearlyLoss)],
        ] satisfies [string, string][])
      : []),
  ],
});
