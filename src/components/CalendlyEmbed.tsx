"use client";

import { useEffect } from "react";
import { CALENDLY_URL } from "@/lib/site";

export default function CalendlyEmbed() {
  useEffect(() => {
    const id = "calendly-widget-script";
    if (document.getElementById(id)) return;
    const s = document.createElement("script");
    s.id = id;
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <>
      <div
        className="calendly-inline-widget rounded-xl border border-surface-border bg-white"
        data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&primary_color=235076`}
        style={{ minWidth: "320px", height: "700px" }}
      />
      <noscript>
        <a href={CALENDLY_URL} className="text-brand-navy underline">
          Book a consultation on Calendly
        </a>
      </noscript>
    </>
  );
}
