"use client";

import { trackEvent } from "@/lib/analytics";
import { GOOGLE_REVIEW_URL } from "@/lib/site";

export default function ReviewButton() {
  return (
    <a
      href={GOOGLE_REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("review_click", { platform: "google" })}
      className="gradient-cta mt-10 inline-block rounded-md px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-navy/20 transition-transform duration-200 hover:scale-[1.03] active:scale-95"
    >
      Leave a Google Review
    </a>
  );
}
