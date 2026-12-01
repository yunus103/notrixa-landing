"use client";

import { openConsentPreferences } from "@/lib/consent";

/** Lets visitors change or withdraw their cookie choice (reopens the banner). */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openConsentPreferences}
      className="-my-2 rounded-md py-2 font-mono text-xs text-fg-faint transition-colors hover:text-fg"
    >
      {label}
    </button>
  );
}
