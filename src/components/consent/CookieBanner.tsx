"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/site/ButtonLink";
import { getConsent, isPreferencesOpen, setConsent, subscribeConsent, type ConsentValue } from "@/lib/consent";
import { safeHref } from "@/lib/safe-href";
import type { CookieBanner as CookieBannerType } from "@/types";

// Server render and hydration see "pending" (banner hidden); the stored choice is read after hydration.
const getServerSnapshot = () => "pending" as const;
const getServerOpen = () => false;

/** Small non-modal white sheet with a hairline border, shown until the visitor accepts or rejects analytics cookies. */
export function CookieBanner({ banner, avoidFloatingButton }: { banner?: CookieBannerType; avoidFloatingButton?: boolean }) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerSnapshot);
  const reopened = useSyncExternalStore(subscribeConsent, isPreferencesOpen, getServerOpen);
  // Hides the card even when storage is blocked and the choice cannot be persisted.
  const [dismissed, setDismissed] = useState(false);

  if (!banner?.text || !(reopened || (consent === null && !dismissed))) return null;
  const policyHref = safeHref(banner.policyLink?.href);

  const choose = (value: ConsentValue) => {
    setDismissed(true);
    setConsent(value);
  };

  const button = cn(buttonStyles({ variant: "secondary", size: "sm" }), "h-11 flex-1");

  return (
    <div
      // When reopened from the footer, move focus here so keyboard users don't have to find it.
      ref={reopened ? (el) => el?.focus() : undefined}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
      className={cn(
        "band-white fixed right-[max(12px,env(safe-area-inset-right))] left-[max(12px,env(safe-area-inset-left))] z-[60] flex flex-col overflow-hidden rounded-lg border border-line-strong bg-bg text-fg outline-none",
        // Mobile: when the WhatsApp button is shown, sit above it (52px + its 16px offset) so both stay usable.
        avoidFloatingButton ? "bottom-[calc(max(16px,env(safe-area-inset-bottom))+64px)]" : "bottom-[max(12px,env(safe-area-inset-bottom))]",
        // sm+: bottom-left card, clear of the right corner.
        "sm:right-auto sm:bottom-[max(24px,env(safe-area-inset-bottom))] sm:left-[max(24px,env(safe-area-inset-left))] sm:w-[380px]",
        "transition-[opacity,translate] duration-300 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none"
      )}
    >
      <div className="flex flex-col gap-4 p-5">
        <h2 id="cookie-banner-title" className="text-[15px] leading-none font-extrabold tracking-[-0.01em] text-fg">
          {banner.title}
        </h2>
        <p id="cookie-banner-text" className="text-sm leading-relaxed text-fg-muted">
          {banner.text}{" "}
          {policyHref && (
            <Link href={policyHref} prefetch={false} className="font-semibold text-fg underline decoration-fg/45 decoration-[1.5px] underline-offset-[3px] hover:decoration-fg">
              {banner.policyLink?.label}
            </Link>
          )}
        </p>
        {/* Equal weight for both choices: rejecting must be as easy as accepting. */}
        <div className="flex gap-2">
          <button type="button" className={button} onClick={() => choose("denied")}>
            {banner.rejectLabel}
          </button>
          <button type="button" className={button} onClick={() => choose("granted")}>
            {banner.acceptLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
