import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const description =
  "Engagement models scoped to where you are in your compliance journey — Compliance Gap Assessment, Advisory Retainer, and Enterprise Programme, with direct access to principals, not junior associates.";

export const metadata: Metadata = {
  title: "Pricing",
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { url: "/pricing", title: "Pricing | Twinkle and Blink Services", description },
};

const TIERS = [
  {
    name: "Compliance Gap Assessment",
    description: "For newly registered entities navigating their first compliance cycle.",
    features: [
      "Regulatory obligations mapping (CAC, FIRS, sector-specific)",
      "Metadata & data flow review",
      "Findings report with prioritised remediation plan",
    ],
  },
  {
    name: "Advisory Retainer",
    description: "Ongoing governance and compliance support for SMEs and mid-market firms.",
    features: [
      "Data governance framework design & maintenance",
      "AML/CFT programme review and monitoring",
      "Direct access to principals, not junior associates",
      "Quarterly regulatory gap assessments",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise Programme",
    description: "For financial institutions, government contractors, and multinational entrants.",
    features: [
      "Multi-agency reporting & procurement compliance",
      "Full AML/CFT programme build-out",
      "Digital forensics & incident response capability",
      "Dedicated senior advisory team",
    ],
  },
];

export default function PricingPage() {
  return (
    <div>
      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-red">
              Engagement Models
            </p>
            <h1 className="mt-3 text-center text-4xl font-bold tracking-tight text-brand-navy-dark">
              Engagements scoped to where you are in your compliance journey.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
              As a boutique advisory firm, we scope every engagement to the client. Tell
              us about your organisation and we&apos;ll put together a proposal — no
              generic packages, no junior associates.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 90}>
              <div
                className={`relative flex h-full flex-col rounded-xl border p-8 transition-all duration-300 ${
                  tier.highlighted
                    ? "border-brand-navy shadow-xl shadow-brand-navy/15 hover:-translate-y-1"
                    : "border-surface-border shadow-sm hover:-translate-y-1 hover:shadow-md"
                }`}
              >
                {tier.highlighted && (
                  <span className="gradient-cta absolute -top-3 left-8 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-md">
                    Most Requested
                  </span>
                )}
                <h2 className="text-lg font-semibold text-brand-navy-dark">{tier.name}</h2>
                <p className="mt-2 text-sm text-slate-500">{tier.description}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-600">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span aria-hidden="true" className="text-brand-red">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-8 rounded-md px-4 py-2 text-center text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${
                    tier.highlighted
                      ? "gradient-cta text-white shadow-md shadow-brand-navy/20"
                      : "border border-slate-300 text-slate-700 hover:border-brand-navy hover:text-brand-navy"
                  }`}
                >
                  Request a Quote
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
