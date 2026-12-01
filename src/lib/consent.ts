// Cookie consent state shared by the analytics loader and the consent banner.
// Stored in localStorage (not a cookie) so that recording the choice itself
// does not require consent.
export type ConsentValue = "granted" | "denied";

const STORAGE_KEY = "notrixa-consent";
const CHANGE_EVENT = "notrixa-consent-change";

// Storage access throws when site data is blocked (e.g. some private modes); treat it as "no choice yet".
export function getConsent(): ConsentValue | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

// Set from the footer's "cookie preferences" control to show the banner again.
let preferencesOpen = false;

export function isPreferencesOpen() {
  return preferencesOpen;
}

export function openConsentPreferences() {
  preferencesOpen = true;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function setConsent(value: ConsentValue) {
  const previous = getConsent();
  preferencesOpen = false;
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // The choice still applies to this page view via the change event.
  }
  // Loaded GA/GTM scripts cannot be unloaded; a reload starts the page without them.
  if (previous === "granted" && value === "denied") return window.location.reload();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
