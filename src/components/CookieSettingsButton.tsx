"use client";

import { GA_ID } from "@/lib/site";
import { clearAnalyticsCookies, readConsent, writeConsent } from "@/lib/consent";

export default function CookieSettingsButton({ className }: { className?: string }) {
  function reset() {
    const wasGranted = readConsent() === "granted";
    writeConsent(null);
    if (wasGranted) {
      // Stop the already-loaded analytics script, then reload without it.
      (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;
      clearAnalyticsCookies();
      window.location.reload();
    }
  }
  return (
    <button type="button" onClick={reset} className={className}>
      Cookie settings
    </button>
  );
}
