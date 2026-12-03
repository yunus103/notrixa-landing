"use client";

import { useSyncExternalStore } from "react";
import { readCalcResult, readCalcResultOnServer, subscribeCalcResult, type CalcResult } from "@/lib/calc-handoff";
import { demoSchema } from "@/lib/forms/validation";

// Storage can hold anything; only a result the API would accept is shown or sent,
// otherwise a hidden invalid field would block the demo form with no visible error.
const isValid = (result: CalcResult | null): result is CalcResult => !!result && demoSchema.shape.calc.safeParse(result).success;

export function useCalcResult(): CalcResult | null {
  const result = useSyncExternalStore(subscribeCalcResult, readCalcResult, readCalcResultOnServer);
  return isValid(result) ? result : null;
}
