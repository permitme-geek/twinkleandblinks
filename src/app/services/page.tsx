import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import {
  MetadataIcon,
  GovernanceIcon,
  AmlIcon,
  RegulatoryIcon,
  ForensicsIcon,
} from "@/components/icons";

const description =
  "Five core service lines for SMEs and government contractors in Lagos and across Nigeria: Metadata Intelligence, Data Governance, AML/CFT Compliance (incl. SCUML), and Regulatory Compliance Consulting covering CAC, BPP, NSITF, PENCOM, and ITF.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services | Twinkle and Blink Services", description },
};

const REGULATORY_BODIES = [
  { abbr: "CAC", name: "Corporate Affairs Commission", desc: "Post-registration compliance and corporate filings" },
  { abbr: "BPP", name: "Bureau of Public Procurement", desc: "Procurement compliance for government contracts" },
  { abbr: "NSITF", name: "Nigeria Social Insurance Trust Fund", desc: "Employee compensation scheme registration" },
  { abbr: "PENCOM", name: "National Pension Commission", desc: "Pension scheme registration and compliance" },
  { abbr: "ITF", name: "Industrial Training Fund", desc: "Training contribution compliance" },
  { abbr: "SCUML", name: "Special Control Unit Against Money Laundering", desc: "AML registration for designated non-financial businesses" },
  { abbr: "NRS", name: "Nigeria Revenue Service (formerly FIRS)", desc: "Tax compliance and reporting" },
  { abbr: "CBN", name: "Central Bank of Nigeria", desc: "Financial sector regulatory guidelines" },
  { abbr: "SEC", name: "Securities and Exchange Commission", desc: "Capital markets reporting" },
  { abbr: "NUPRC", name: "Nigerian Upstream Petroleum Regulatory Commission", desc: "Upstream oil and gas requirements" },
  { abbr: "NMDPRA", name: "Nigerian Midstream and Downstream Petroleum Regulatory Authority", desc: "Midstream and downstream permits and licensing" },
];

const SERVICES = [
  {
    title: "Metadata Intelligence",
    Icon: MetadataIcon,
    body: "We help organisations understand, map, and govern the data they hold — identifying where critical business data lives, how it flows, and what it means. This includes metadata cataloguing, data lineage analysis, and enterprise information architecture advisory. In regulated industries like oil and gas, banking, and government contracting, clean metadata is the foundation of every audit, every report, and every compliance obligation.",
    deliverables: [
      "Full data inventory and lineage map across core business systems",
      "Metadata catalogue with ownership and stewardship assignments",
      "Information architecture recommendations for audit readiness",
    ],
  },
  {
    title: "Data Governance",
    Icon: GovernanceIcon,
    body: "We design and implement data governance frameworks that align with both Nigerian regulatory requirements (the Nigeria Data Protection Act, CBN guidelines, SEC rules) and international standards (GDPR, ISO 27001). This includes policy development, data stewardship models, governance committee design, and staff training — helping organisations build the internal capability to sustain compliance beyond the engagement.",
    deliverables: [
      "Written data governance policy mapped to NDPA, CBN, SEC, GDPR, and ISO 27001",
      "Governance committee charter and data steward role definitions",
      "Staff training sessions and an internal compliance playbook",
    ],
  },
  {
    title: "AML/CFT Compliance",
    Icon: AmlIcon,
    body: "We provide Anti-Money Laundering and Counter-Financing of Terrorism advisory for financial institutions, fintechs, oil and gas companies, and government contractors. Services include compliance programme reviews, transaction monitoring framework design, Know Your Customer (KYC) process optimisation, Suspicious Activity Report (SAR) support, and NFIU/CBN regulatory gap assessments.",
    deliverables: [
      "AML/CFT programme review with a prioritised remediation roadmap",
      "Transaction monitoring rules and thresholds tuned to your risk profile",
      "KYC process redesign and SAR filing support documentation",
    ],
  },
  {
    title: "Regulatory Compliance Consulting",
    Icon: RegulatoryIcon,
    body: "From CAC post-registration compliance obligations to NUPRC and NMDPRA requirements, Nigeria Revenue Service tax compliance, and SEC reporting — we help Lagos and Nigeria-based businesses understand what they owe to regulators and build the systems to deliver it consistently. We also support compliance with the Bureau of Public Procurement (BPP) for businesses bidding on government contracts, NSITF employee compensation registration, PENCOM pension scheme compliance, ITF training contributions, and SCUML registration for designated non-financial businesses handling AML obligations. Particular focus is placed on newly registered entities and SMEs navigating their first compliance cycle, and government contractors managing multi-agency reporting obligations.",
    deliverables: [
      "Regulatory obligations map specific to your sector and entity type",
      "Compliance calendar covering CAC, tax, NUPRC, NMDPRA, BPP, NSITF, PENCOM, ITF, SCUML, and SEC deadlines",
      "BPP procurement compliance and bid documentation support for government contracts",
      "NSITF, PENCOM, and ITF registration and ongoing contribution compliance",
      "SCUML registration support for designated non-financial businesses",
      "Multi-agency reporting templates for government contractors and SMEs",
    ],
  },
  {
    title: "Digital Forensics",
    Icon: ForensicsIcon,
    body: "We support organisations in investigating data breaches, fraud incidents, and insider threats — providing forensic-grade analysis of digital evidence that can withstand regulatory and legal scrutiny. This service is increasingly critical in Nigeria's financial and energy sectors where cyber-enabled fraud is rising.",
    deliverables: [
      "Forensic investigation report admissible to regulators and courts",
      "Chain-of-custody documentation for all digital evidence",
      "Incident root-cause analysis and remediation recommendations",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
              What We Do
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
              Five core service lines, built on practitioner depth.
            </h1>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="space-y-8">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 60}>
              <div className="group rounded-xl border border-surface-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg hover:shadow-brand-navy/10">
                <div className="flex items-start gap-4">
                  <service.Icon className="h-12 w-12 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                  <div>
                    <h2 className="text-lg font-semibold text-brand-navy-dark">{service.title}</h2>
                    <p className="mt-2 text-sm text-slate-600">{service.body}</p>
                  </div>
                </div>
                <div className="mt-5 border-t border-surface-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    What you get
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden="true" className="text-brand-red">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-16 rounded-xl border border-surface-border bg-surface-muted p-8">
            <h2 className="text-xl font-bold text-brand-navy-dark">
              Regulatory bodies we help you navigate in Lagos and across Nigeria
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              SMEs, government contractors, and financial institutions in Lagos and
              across Nigeria rely on us to stay compliant with these agencies:
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {REGULATORY_BODIES.map((body) => (
                <div
                  key={body.abbr}
                  className="rounded-lg border border-surface-border bg-white p-4"
                >
                  <p className="font-semibold text-brand-navy-dark">{body.abbr}</p>
                  <p className="mt-1 text-xs text-slate-500">{body.name}</p>
                  <p className="mt-2 text-xs text-slate-600">{body.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-16 rounded-xl border border-surface-border bg-surface-muted p-8 text-center">
            <h2 className="text-xl font-bold text-brand-navy-dark">
              Looking for support specific to your industry?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              We tailor our work to the obligations your sector faces in Nigeria.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/solutions/fintech-compliance-nigeria" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-navy hover:text-brand-navy">
                Fintech
              </Link>
              <Link href="/solutions/oil-and-gas-compliance-nigeria" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-navy hover:text-brand-navy">
                Oil &amp; Gas
              </Link>
              <Link href="/solutions/sme-compliance-nigeria" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-navy hover:text-brand-navy">
                SMEs
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="gradient-cta inline-block rounded-md px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-navy/20 transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>

      <Faq />
    </div>
  );
}
