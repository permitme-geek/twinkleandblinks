// Safe GA4 event helper. Only fires if gtag is present — which, per our
// consent gating, means the visitor accepted analytics cookies. No-ops otherwise.
type GtagParams = Record<string, unknown>;

export function trackEvent(name: string, params: GtagParams = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", name, params);
  }
}
