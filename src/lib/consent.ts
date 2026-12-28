export type Consent = "granted" | "denied" | null;

const KEY = "cookie-consent";
const EVENT = "cookie-consent-change";
// Fallback when the browser blocks storage.
let memory: Consent = null;

export function readConsent(): Consent {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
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

/** Expires Google Analytics cookies on this host and its parent domain. */
export function clearAnalyticsCookies() {
  const domain = location.hostname.replace(/^www\./, "");
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!name.startsWith("_ga")) continue;
    for (const d of ["", `; domain=.${domain}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${d}`;
    }
  }
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
