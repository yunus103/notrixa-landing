"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { getConsent, subscribeConsent } from "@/lib/consent";

interface ConsentAnalyticsProps {
  gaId?: string;
  gtmId?: string;
  metaPixelId?: string;
}

// Analytics scripts load only after the visitor accepts cookies (KVKK).
export function ConsentAnalytics({ gaId, gtmId, metaPixelId }: ConsentAnalyticsProps) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);

  if (consent !== "granted") return null;

  return (
    <>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {gaId && <GoogleAnalytics gaId={gaId} />}
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(metaPixelId)});fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
