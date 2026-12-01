// Cookie consent state shared by the analytics loader and the consent banner.
// Stored in localStorage (not a cookie) so that recording the choice itself
// does not require consent.
export type ConsentValue = "granted" | "denied";

const STORAGE_KEY = "notrixa-consent";
const CHANGE_EVENT = "notrixa-consent-change";

export function getConsent(): ConsentValue | null {
  const value = window.localStorage.getItem(STORAGE_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function setConsent(value: ConsentValue) {
  window.localStorage.setItem(STORAGE_KEY, value);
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
