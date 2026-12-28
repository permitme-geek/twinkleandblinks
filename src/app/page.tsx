import type { Metadata } from "next";
import Link from "next/link";
import HeroIllustration from "@/components/HeroIllustration";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import CaseStudies from "@/components/CaseStudies";
import {
  MetadataIcon,
  GovernanceIcon,
  AmlIcon,
  RegulatoryIcon,
  ForensicsIcon,
  OilGasIcon,
  BankIcon,
  FintechIcon,
  GovContractorIcon,
  GlobalEnterpriseIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

const SERVICES = [
  {
    title: "Metadata Intelligence",
    body: "We map where your critical business data lives, how it flows, and what it means — the foundation every audit and compliance obligation rests on.",
    Icon: MetadataIcon,
  },
  {
    title: "Data Governance",
    body: "Frameworks aligned to the NDPA, CBN guidelines, and SEC rules, plus GDPR and ISO 27001 — policy, stewardship, and staff training included.",
    Icon: GovernanceIcon,
  },
  {
    title: "AML/CFT Compliance",
    body: "Programme reviews, transaction monitoring design, KYC optimisation, SAR support, and NFIU/CBN gap assessments.",
    Icon: AmlIcon,
  },
  {
    title: "Regulatory Compliance Consulting",
    body: "From CAC post-registration to NUPRC, NMDPRA, tax, and SEC reporting — what you owe regulators, and the systems to deliver it.",
    Icon: RegulatoryIcon,
  },
  {
    title: "Digital Forensics",
    body: "Forensic-grade investigation of data breaches, fraud, and insider threats — analysis that withstands regulatory and legal scrutiny.",
    Icon: ForensicsIcon,
  },
];

const AUDIENCES = [
  {
    title: "Oil & Gas Operators and Vendors",
    body: "Newly registered vendors and operators managing NUPRC and NMDPRA requirements, local content, and the certificates every tender asks for.",
    Icon: OilGasIcon,
  },
  {
    title: "Banks and Financial Institutions",
    body: "AML/CFT programmes built or upgraded to meet CBN and GIABA expectations, with transaction monitoring and KYC that hold up to examination.",
    Icon: BankIcon,
  },
  {
    title: "Fintechs",
    body: "Compliance infrastructure that scales with product velocity — KYC flows, SAR processes, and data governance that won't slow down launches.",
    Icon: FintechIcon,
  },
  {
    title: "Government Contractors",
    body: "Multi-agency reporting and procurement compliance for firms managing procurement, tax, pension, and sector-regulator obligations at once.",
    Icon: GovContractorIcon,
  },
  {
    title: "Global Enterprises Entering Nigeria",
    body: "A trusted local compliance partner with international standards fluency, for enterprises that need Nigerian market depth without sacrificing GDPR/ISO rigor.",
    Icon: GlobalEnterpriseIcon,
  },
];

const STATS = [
  { value: "5", label: "Core service lines, one team" },
  { value: "10+", label: "Years of leadership experience" },
  { value: "3", label: "Industry focus areas" },
  { value: "Free", label: "First consultation" },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <section className="gradient-mesh-navy relative border-b border-surface-border bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-red">
              Intelligence &amp; Compliance Consulting
            </p>
            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-brand-navy-dark sm:text-5xl">
              Govern your data. Meet your obligations. Protect your integrity.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              Twinkle and Blink Services helps organisations in Nigeria and across Africa
              govern their data and meet regulatory obligations — with the practitioner
              depth of those who&apos;ve worked inside the industries they advise, and the
              standards fluency of a European-based operation.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/book"
                className="gradient-cta rounded-md px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-navy/20 transition-transform duration-200 hover:scale-[1.03] hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/services"
                className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:scale-[1.03] hover:border-brand-navy hover:text-brand-navy active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                Explore Services
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="glass-panel rounded-2xl p-3 shadow-xl shadow-brand-navy/10">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      <section className="gradient-navy-dark relative border-b border-surface-border">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <div className="glass-panel-dark rounded-xl px-4 py-6 text-center">
                  <p className="text-3xl font-bold text-white sm:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="text-center text-2xl font-bold text-brand-navy-dark">
            Five service lines, one practitioner-led approach
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 70}>
              <div className="group h-full rounded-xl border border-surface-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg hover:shadow-brand-navy/10">
                <service.Icon className="h-12 w-12 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 text-lg font-semibold text-brand-navy-dark">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600">{service.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-surface-border bg-surface-muted">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-red">
              Who We Serve
            </p>
            <h2 className="mt-3 text-center text-2xl font-bold text-brand-navy-dark">
              Built for the organisations carrying real regulatory weight
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((audience, i) => (
              <Reveal key={audience.title} delay={i * 70}>
                <div className="group h-full rounded-xl border border-surface-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg hover:shadow-brand-navy/10">
                  <audience.Icon className="h-12 w-12 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-4 text-lg font-semibold text-brand-navy-dark">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600">{audience.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CaseStudies />

      <section className="border-t border-surface-border bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal>
            <div className="rounded-2xl border border-surface-border bg-surface-muted p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-xl">
                <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
                  Free Download
                </p>
                <h2 className="mt-2 text-2xl font-bold text-brand-navy-dark">
                  The SME Compliance Starter Kit
                </h2>
                <p className="mt-3 text-slate-600">
                  Just registered a company in Nigeria? Get a first-year checklist across
                  CAC, tax, NSITF, PENCOM, ITF, and SCUML — free, straight to your inbox.
                </p>
              </div>
              <Link
                href="/resources/sme-compliance-starter-kit"
                className="mt-6 inline-block shrink-0 rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95 lg:mt-0"
              >
                Get the Free Kit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="gradient-navy-dark relative overflow-hidden border-t border-surface-border">
        <div className="gradient-mesh-navy absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center">
          <Reveal>
            <div className="glass-panel-dark mx-auto rounded-2xl p-10 sm:p-12">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Africa-rooted. Europe-anchored. Practitioner-led.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-200">
                You engage principals, not junior associates — every engagement gets
                senior attention from people who&apos;ve sat inside the institutions
                they now advise.
              </p>
              <Link
                href="/book"
                className="mt-8 inline-block rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-[1.03] hover:bg-brand-red-dark active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a Free Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
