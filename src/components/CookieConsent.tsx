"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { GA_ID } from "@/lib/site";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

export default function CookieConsent() {
  // "unknown" during server rendering, so the banner never flashes for returning visitors.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => "unknown" as const);

  return (
    <>
      {consent === "granted" && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === null && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[100] border-t border-surface-border bg-white/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              We use cookies to understand how visitors use our site and improve it. No
              analytics run until you accept.{" "}
              <Link href="/privacy" className="text-brand-navy underline">
                Privacy notice
              </Link>
            </p>
            <div className="flex flex-shrink-0 gap-3">
              <button
                type="button"
                onClick={() => writeConsent("denied")}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-navy hover:text-brand-navy"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => writeConsent("granted")}
                className="gradient-cta rounded-md px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
