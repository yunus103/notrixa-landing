// Carries the visitor's return-cost calculator result to the final CTA and /demo.
// sessionStorage keeps it per tab and never leaves the browser unless the demo form sends it.

export type CalcResult = {
  perReturn: number;
  monthlyLoss: number;
  yearlyLoss: number;
  monthlyOrders: number;
  returnRate: number;
};

const KEY = "notrixa:calc";
const EVENT = "notrixa:calc-change";

export function saveCalcResult(result: CalcResult) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(result));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage blocked: the handoff is a nice-to-have, so fail silently.
  }
}

// Cached so useSyncExternalStore gets a stable reference while storage is unchanged.
let cachedRaw: string | null = null;
let cachedResult: CalcResult | null = null;

export function readCalcResult(): CalcResult | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedResult = raw ? (JSON.parse(raw) as CalcResult) : null;
    }
    return cachedResult;
  } catch {
    return null;
  }
}

// Server snapshot for useSyncExternalStore.
export function readCalcResultOnServer(): CalcResult | null {
  return null;
}

// For useSyncExternalStore: re-read when this tab saves or another tab changes storage.
export function subscribeCalcResult(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
