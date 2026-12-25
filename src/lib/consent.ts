export type Consent = "granted" | "denied" | null;

const KEY = "cookie-consent";
const EVENT = "cookie-consent-change";
// Fallback when the browser blocks storage.
let memory: Consent = null;

export function readConsent(): Consent {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === "granted" || stored === "denied" ? stored : memory;
  } catch {
    return memory;
  }
}

export function writeConsent(value: Consent) {
  memory = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
