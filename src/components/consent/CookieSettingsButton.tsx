"use client";

import { openConsentPreferences } from "@/lib/consent";

/** Lets visitors change or withdraw their cookie choice (reopens the banner). */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openConsentPreferences}
      className="-my-3 rounded-md py-3 text-xs text-fg-faint transition-colors hover:text-fg"
    >
      {label}
    </button>
  );
}
