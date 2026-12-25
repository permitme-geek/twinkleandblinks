import type { Metadata } from "next";
import LeadMagnetForm from "@/components/LeadMagnetForm";
import Reveal from "@/components/Reveal";

const description =
  "Free download: the SME Compliance Starter Kit — a first-year regulatory checklist for newly registered Nigerian companies covering CAC, tax (NRS, formerly FIRS), NSITF, PENCOM, ITF, and SCUML.";

export const metadata: Metadata = {
  title: "Free SME Compliance Starter Kit (Nigeria)",
  description,
  alternates: { canonical: "/resources/sme-compliance-starter-kit" },
  openGraph: {
    url: "/resources/sme-compliance-starter-kit",
    title: "Free SME Compliance Starter Kit | Twinkle and Blink Services",
    description,
  },
};

const INCLUDES = [
  "A first-year checklist for every core regulator",
  "CAC corporate filing and annual return obligations",
  "Tax registration with the Nigeria Revenue Service (formerly FIRS) and VAT/CIT filing basics",
  "NSITF, PENCOM, and ITF registration and contributions",
  "SCUML registration guidance for DNFBPs",
  "A clear next step to close your compliance gaps",
];

export default function StarterKitPage() {
  return (
    <div className="gradient-mesh-navy bg-white">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-20 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
            Free Download
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
            The SME Compliance Starter Kit
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Just registered a company in Nigeria? The first year is when avoidable
            compliance problems begin. This free kit lays out your obligations across
            every core regulator — with a simple checklist you can actually work through.
          </p>
          <ul className="mt-8 space-y-3">
            {INCLUDES.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700">
                <span aria-hidden="true" className="mt-0.5 text-brand-red">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-slate-500">
            Prepared by practitioners who have sat inside Nigerian banks, energy firms,
            and government-linked enterprises.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-surface-border bg-white p-8 shadow-lg shadow-brand-navy/10">
            <h2 className="text-xl font-bold text-brand-navy-dark">
              Get your free copy
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter your details and we&apos;ll send the PDF straight to your inbox.
            </p>
            <div className="mt-6">
              <LeadMagnetForm />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
