import type { Metadata } from "next";
import ComplianceCheck from "@/components/ComplianceCheck";

const description =
  "Free two-minute check: see which Nigerian compliance obligations are likely to apply to your business, from CAC and tax to PENCOM, ITF, SCUML and data protection.";

export const metadata: Metadata = {
  title: "Free Compliance Check",
  description,
  alternates: { canonical: "/compliance-check" },
  openGraph: { url: "/compliance-check", title: "Free Compliance Check | Twinkle and Blink Services", description },
};

export default function ComplianceCheckPage() {
  return (
    <div>
      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">Free tool</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
            Which obligations apply to your business?
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Answer a few questions and get a first-pass list. No sign-up needed.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 py-12">
        <ComplianceCheck />
      </div>
    </div>
  );
}
