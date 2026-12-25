export type Sector = {
  slug: string;
  name: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  painPoints: string[];
  obligations: { name: string; detail: string }[];
  services: { title: string; detail: string }[];
  keywords: string[];
};

export const SECTORS: Sector[] = [
  {
    slug: "fintech-compliance-nigeria",
    name: "Fintechs",
    metaTitle: "Fintech Compliance in Nigeria",
    description:
      "Compliance support for Nigerian fintechs — CBN guidelines, AML/CFT and KYC, NDPA data protection, and SCUML. Build a programme that satisfies regulators and scales with your product.",
    eyebrow: "Industry Solutions",
    h1: "Compliance that keeps your fintech licensed and scaling.",
    intro:
      "For a Nigerian fintech, compliance is a licence to operate. Regulators treat payment and lending platforms as high-risk, and a weak programme is the fastest way to lose a banking partner or stall a licence. We build compliance infrastructure that satisfies the CBN and NFIU without slowing your product down.",
    painPoints: [
      "Onboarding flows that prioritise conversion over proper KYC verification",
      "Transaction monitoring that generates alerts nobody reviews",
      "Uncertainty about which CBN and NFIU obligations actually apply to your model",
      "Banking partners demanding evidence of an AML/CFT programme before they'll work with you",
    ],
    obligations: [
      { name: "AML/CFT & KYC", detail: "Customer due diligence, transaction monitoring, and suspicious transaction reporting to the NFIU." },
      { name: "CBN Guidelines", detail: "Alignment with the licensing conditions and regulatory guidelines that govern your product category." },
      { name: "Data Protection (NDPA / GAID)", detail: "Lawful processing, consent, security, and breach handling for customer data." },
      { name: "SCUML", detail: "Registration where your activities fall within designated non-financial business categories." },
    ],
    services: [
      { title: "AML/CFT Compliance", detail: "Programme design, transaction monitoring tuned to your volumes, KYC optimisation, and SAR support." },
      { title: "Data Governance", detail: "NDPA-aligned data protection frameworks that hold up to enterprise and partner due diligence." },
      { title: "Regulatory Consulting", detail: "A clear map of your CBN, NFIU, and CAC obligations, with the systems to meet them consistently." },
    ],
    keywords: [
      "fintech compliance Nigeria",
      "CBN compliance fintech",
      "AML CFT fintech Nigeria",
      "KYC compliance Nigeria",
      "NDPA compliance fintech",
    ],
  },
  {
    slug: "oil-and-gas-compliance-nigeria",
    name: "Oil & Gas",
    metaTitle: "Oil & Gas Compliance in Nigeria",
    description:
      "Compliance and vendor-readiness support for Nigerian oil and gas operators and contractors — NUPRC, NMDPRA, NIMASA, local content, procurement, and the statutory certificates every bid requires.",
    eyebrow: "Industry Solutions",
    h1: "Vendor-ready compliance for the energy sector.",
    intro:
      "In oil and gas, compliance is the price of entry — to operate, to bid, and to get paid. Between sector regulators, procurement rules, and statutory obligations, a single missing certificate can cost you a contract. We help operators and contractors build the always-on compliance posture the sector demands.",
    painPoints: [
      "Multi-agency requirements pulling in different directions on different timelines",
      "Statutory certificates expiring just before a major bid",
      "Newly registered vendors unsure what NUPRC, NMDPRA and procurement actually require",
      "Inconsistent corporate details across filings that trip up due diligence",
    ],
    obligations: [
      { name: "NUPRC / NMDPRA", detail: "Requirements for upstream (NUPRC) and midstream and downstream (NMDPRA) petroleum activities, including vendor permits and licensing." },
      { name: "Procurement (BPP)", detail: "Bureau of Public Procurement compliance and the certificate stack every government bid requires." },
      { name: "Statutory Certificates", detail: "CAC, tax clearance, PENCOM, NSITF, and ITF compliance — kept current, not scrambled." },
      { name: "NIMASA & Local Content", detail: "Maritime and Nigerian content obligations where your operations require them." },
    ],
    services: [
      { title: "Regulatory Consulting", detail: "A consolidated compliance calendar across every agency, so you're assembling bids — not chasing certificates." },
      { title: "Metadata Intelligence", detail: "A single source of truth for corporate records so your details are consistent across every filing and bid." },
      { title: "AML/CFT Compliance", detail: "AML programmes and SCUML registration where your business activities require them." },
    ],
    keywords: [
      "oil and gas compliance Nigeria",
      "NUPRC vendor compliance",
      "NMDPRA compliance Nigeria",
      "procurement compliance oil and gas",
      "government contract compliance Nigeria",
    ],
  },
  {
    slug: "sme-compliance-nigeria",
    name: "SMEs",
    metaTitle: "SME Compliance in Nigeria",
    description:
      "Practical, affordable compliance support for Nigerian SMEs — CAC annual returns, tax, NSITF, PENCOM, ITF, and SCUML. Senior advice without Big Four fees.",
    eyebrow: "Industry Solutions",
    h1: "Serious compliance support, built for SME budgets.",
    intro:
      "Most SMEs are partly compliant and don't know which gaps matter most. You can't afford a Big Four engagement, and you shouldn't need one. We give growing Nigerian businesses senior, practitioner-led compliance support — mapping your obligations, closing the gaps, and keeping you bid-ready.",
    painPoints: [
      "Obligations that switch on quietly as you hire, with no dashboard telling you",
      "Looking compliant on the surface while exposed on tax, pensions, or employee schemes",
      "Missing a compliance certificate that quietly disqualifies an otherwise strong bid",
      "No in-house compliance capability and no budget for a full department",
    ],
    obligations: [
      { name: "CAC Annual Returns", detail: "Yearly filings that keep your company active and your documents obtainable." },
      { name: "Tax & VAT (NRS, formerly FIRS)", detail: "TIN, VAT registration and filing, and Companies Income Tax returns." },
      { name: "Employer Schemes", detail: "NSITF, PENCOM, and ITF registration and contributions once you have staff." },
      { name: "SCUML", detail: "Registration if your business is a designated non-financial business or profession." },
    ],
    services: [
      { title: "Regulatory Consulting", detail: "A single compliance calendar mapping every obligation to a deadline and an owner." },
      { title: "Data Governance", detail: "Right-sized policies and record-keeping that grow with your business." },
      { title: "Compliance Gap Assessment", detail: "A fast, prioritised review of where you stand and what to fix first." },
    ],
    keywords: [
      "SME compliance Nigeria",
      "small business compliance Lagos",
      "CAC compliance SME",
      "affordable compliance consulting Nigeria",
      "startup compliance Nigeria",
    ],
  },
];

export function getAllSectors(): Sector[] {
  return SECTORS;
}

export function getSector(slug: string): Sector | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
