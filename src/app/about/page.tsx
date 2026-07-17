import type { Metadata } from "next";
import { OilGasIcon, BankIcon, FintechIcon, GovContractorIcon, GlobalEnterpriseIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const description =
  "Twinkle and Blink Services is a boutique intelligence and compliance consulting firm founded in Nigeria and operating from Europe — practitioner-led data governance, regulatory compliance, and AML/CFT advisory for organisations across Africa.";

export const metadata: Metadata = {
  title: "About Us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Twinkle and Blink Services", description },
};

const PERSONAS = [
  {
    title: "The newly registered operator",
    role: "Founder or Head of Operations at a new oil & gas, fintech, or government-contracting entity",
    Icon: OilGasIcon,
    body: "You've just incorporated and don't yet know the full shape of your first CAC, FIRS, and sector-specific compliance cycle. We map every obligation before it becomes a missed deadline.",
  },
  {
    title: "The compliance lead without a team",
    role: "Head of Compliance or Risk at a regulated SME or mid-market firm",
    Icon: BankIcon,
    body: "You're the entire compliance function, and Big Four fees aren't realistic. We act as your senior advisory bench without the retainer of a full department.",
  },
  {
    title: "The fintech building under pressure",
    role: "COO or Head of Risk at a growth-stage fintech",
    Icon: FintechIcon,
    body: "Product velocity can't outrun your AML/CFT obligations. We build KYC and monitoring infrastructure that scales with you and satisfies CBN and GIABA expectations.",
  },
  {
    title: "The multi-agency contractor",
    role: "CFO or Compliance Director at a government contractor",
    Icon: GovContractorIcon,
    body: "NUPRC, NIMASA, and the Ministry of Finance each want something different from you, on different timelines. We consolidate that into one reporting calendar you can actually run against.",
  },
  {
    title: "The global entrant",
    role: "Regional Director or Country Manager opening Nigerian operations",
    Icon: GlobalEnterpriseIcon,
    body: "You know GDPR and ISO 27001 cold, but Nigerian regulatory reality is a different terrain. We translate between the two so nothing gets lost in the gap.",
  },
];

const DIFFERENTIATORS = [
  {
    title: "Practitioner-led, not theory-driven",
    body: "Our team has sat inside the institutions we now advise — banks, energy firms, government-linked enterprises. We understand compliance from the inside out.",
  },
  {
    title: "Africa-rooted, Europe-anchored",
    body: "Operating from Italy with Nigerian market expertise, we bridge international compliance standards and local regulatory realities — a combination no purely local or purely international firm can match.",
  },
  {
    title: "Intelligence-first approach",
    body: "Most compliance consultants work from checklists. We work from data. Our metadata intelligence capability finds compliance gaps buried in undocumented data flows and legacy systems.",
  },
  {
    title: "Boutique accountability",
    body: "You engage principals, not junior associates. Every engagement gets senior attention, not delegation to a team you never met.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
              Who We Are
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
              A boutique intelligence and compliance consulting firm.
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Twinkle and Blink Services operates at the intersection of data governance,
              regulatory compliance, and financial integrity. Founded in Nigeria and now
              operating from Europe, the firm brings a rare combination of African market
              depth and global standards-alignment to its clients — making it uniquely
              equipped to serve organisations navigating complex regulatory environments
              across both jurisdictions.
            </p>
            <p className="mt-4 text-lg text-slate-600">
              Our leadership draws on over a decade of direct experience in Nigerian
              banking (GTBank, Wema Bank, Renmoney), oil and gas business development,
              and enterprise data practice — giving us a practitioner&apos;s
              understanding of the real-world compliance challenges our clients face,
              not just the theoretical frameworks around them.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-brand-navy-dark">Who We Serve</h2>
          <p className="mt-4 text-slate-600">
            We work with the people directly accountable for compliance outcomes —
            not procurement teams shopping for the cheapest checklist.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {PERSONAS.map((persona, i) => (
            <Reveal key={persona.title} delay={i * 60}>
              <div className="group h-full rounded-xl border border-surface-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg hover:shadow-brand-navy/10">
                <persona.Icon className="h-10 w-10 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-3 font-semibold text-brand-navy-dark">{persona.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-red">
                  {persona.role}
                </p>
                <p className="mt-2 text-sm text-slate-600">{persona.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h2 className="text-2xl font-bold text-brand-navy-dark">How We&apos;re Different</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {DIFFERENTIATORS.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <div className="h-full rounded-xl border border-surface-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-navy/10">
                <h3 className="font-semibold text-brand-navy-dark">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
