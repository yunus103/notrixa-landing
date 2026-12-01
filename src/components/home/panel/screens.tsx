import { LayoutDashboard, Map as MapIcon, Package, ReceiptText, Truck, Wallet, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { panelChrome } from "@/content/panel";
import { CarrierScreen } from "./CarrierScreen";
import { FinanceScreen } from "./FinanceScreen";
import { OrderScreen } from "./OrderScreen";
import { OverviewScreen } from "./OverviewScreen";
import { ProductScreen } from "./ProductScreen";
import { RegionScreen } from "./RegionScreen";

export interface ScreenProps {
  title: string;
  description?: string;
}

export type ScreenKind = keyof typeof panelChrome.paths;

export const screens: Record<ScreenKind, { Screen: ComponentType<ScreenProps>; Icon: LucideIcon }> = {
  overview: { Screen: OverviewScreen, Icon: LayoutDashboard },
  order: { Screen: OrderScreen, Icon: ReceiptText },
  carriers: { Screen: CarrierScreen, Icon: Truck },
  products: { Screen: ProductScreen, Icon: Package },
  regions: { Screen: RegionScreen, Icon: MapIcon },
  finance: { Screen: FinanceScreen, Icon: Wallet },
};

// Sanity screens have no key field, so the coded mock is picked by a keyword
// in the editor-facing title. Checked in order: "Sipariş detayı" must win over
// anything else that mentions orders.
const titleKeywords: [ScreenKind, string[]][] = [
  ["order", ["sipariş detay"]],
  ["carriers", ["kargo"]],
  ["products", ["ürün"]],
  ["regions", ["harita", "bölge", "il bazında"]],
  ["finance", ["finans", "rapor"]],
  ["overview", ["genel bakış", "özet"]],
];

export function resolveScreenKind(title: string): ScreenKind | undefined {
  const normalized = title.toLocaleLowerCase("tr");
  return titleKeywords.find(([, keywords]) => keywords.some((k) => normalized.includes(k)))?.[0];
}
