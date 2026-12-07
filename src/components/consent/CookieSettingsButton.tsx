"use client";

import { openConsentPreferences } from "@/lib/consent";

/** Lets visitors change or withdraw their cookie choice (reopens the banner). */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openConsentPreferences}
      className="inline-flex min-h-11 items-center rounded-md text-xs lg:min-h-8 text-fg-faint transition-colors hover:text-fg"
    >
      {label}
    </button>
  );
}
