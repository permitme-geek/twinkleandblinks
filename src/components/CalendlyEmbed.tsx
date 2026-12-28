"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CALENDLY_URL } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const SCRIPT_ID = "calendly-widget-script";
const WIDGET_URL = `${CALENDLY_URL}?primary_color=235076`;

type CalendlyWindow = Window & {
  Calendly?: { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void };
};

export default function CalendlyEmbed() {
  const [load, setLoad] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") {
        trackEvent("booking_scheduled", { method: "calendly" });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const el = container.current;
    if (!load || !el) return;
    // Initialise explicitly so the calendar also appears on a return visit.
    const init = () => {
      el.replaceChildren();
      (window as CalendlyWindow).Calendly?.initInlineWidget({ url: WIDGET_URL, parentElement: el });
    };
    if ((window as CalendlyWindow).Calendly) {
      init();
      return;
    }
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", init);
    return () => script.removeEventListener("load", init);
  }, [load]);

  return (
    <div className="rounded-xl border border-surface-border bg-white">
      {load ? (
        <div ref={container} style={{ minWidth: "280px", height: "700px" }} />
      ) : (
        <div className="p-10 text-center">
          <p className="mx-auto max-w-md text-slate-600">
            Our scheduler is provided by Calendly, which sets its own cookies when it loads.{" "}
            <Link href="/privacy" className="text-brand-navy underline">Privacy notice</Link>
          </p>
          <button type="button" onClick={() => setLoad(true)} className="gradient-cta mt-6 min-h-11 rounded-md px-6 py-3 text-sm font-semibold text-white">
            Show available times
          </button>
        </div>
      )}
      <p className="border-t border-surface-border p-4 text-center text-sm text-slate-500">
        Calendar not appearing?{" "}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-brand-navy underline">
          Book directly on Calendly
        </a>
      </p>
    </div>
  );
}
