import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { GOOGLE_REVIEW_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leave a Review",
  description:
    "Share your experience working with Twinkle and Blink Services. Leave a Google review or send us private feedback.",
  // Utility page — keep it out of search results.
  robots: { index: false, follow: false },
};

function Stars() {
  return (
    <div className="flex justify-center gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-9 w-9 fill-amber-400">
          <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 21.2l1.4-6.8L2.2 9.7l6.9-.7z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewPage() {
  return (
    <div className="gradient-mesh-navy bg-white">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
        <Reveal>
          <Stars />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-brand-navy-dark">
            How was your experience?
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Thank you for working with Twinkle and Blink Services. A quick Google review
            helps other Nigerian businesses find compliance support they can trust — and
            it means a great deal to our small team.
          </p>

          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-cta mt-10 inline-block rounded-md px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-navy/20 transition-transform duration-200 hover:scale-[1.03] active:scale-95"
          >
            Leave a Google Review
          </a>

          <p className="mt-8 text-sm text-slate-500">
            Prefer to share something privately, or had an issue we should fix?{" "}
            <Link href="/contact" className="font-medium text-brand-navy hover:underline">
              Send us private feedback
            </Link>{" "}
            — we read every message.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
