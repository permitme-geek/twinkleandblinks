import type { Metadata } from "next";
import Link from "next/link";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import Reveal from "@/components/Reveal";

const description =
  "Book a free compliance consultation with Twinkle and Blink Services. We'll map your obligations across CAC, FIRS, NSITF, PENCOM, ITF, and SCUML and give you a clear plan.";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description,
  alternates: { canonical: "/book" },
  openGraph: { url: "/book", title: "Book a Consultation | Twinkle and Blink Services", description },
};

export default function BookPage() {
  return (
    <div className="gradient-mesh-navy bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
            Book a Consultation
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
            Pick a time that works for you.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            In a short call, a principal will map your specific obligations across every
            relevant regulator, tell you what&apos;s urgent, and give you a clear plan —
            no junior associates, no generic packages.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <CalendlyEmbed />
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 text-sm text-slate-500">
            Prefer to reach us directly? Call{" "}
            <a href="tel:+2348063133133" className="text-brand-navy hover:underline">
              +234 806 313 3133
            </a>
            , email{" "}
            <a href="mailto:info@twinkleandblinks.com" className="text-brand-navy hover:underline">
              info@twinkleandblinks.com
            </a>
            , or use the{" "}
            <Link href="/contact" className="text-brand-navy hover:underline">
              contact form
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </div>
  );
}
