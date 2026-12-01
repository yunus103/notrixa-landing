"use client";

import { useSyncExternalStore } from "react";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { getConsent, subscribeConsent } from "@/lib/consent";

interface ConsentAnalyticsProps {
  gaId?: string;
  gtmId?: string;
}

// Analytics scripts load only after the visitor accepts cookies (KVKK).
export function ConsentAnalytics({ gaId, gtmId }: ConsentAnalyticsProps) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);

  if (consent !== "granted") return null;

  return (
    <>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </>
  );
}
