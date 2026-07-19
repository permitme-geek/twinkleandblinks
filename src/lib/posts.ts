export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  category: string;
  readMinutes: number;
  body: Block[];
};

const DISCLAIMER =
  "This article is general educational guidance, not legal or tax advice. Regulatory requirements, thresholds, and deadlines change and vary by business type — confirm current obligations with the relevant authority or a qualified adviser before acting.";

export const POSTS: Post[] = [
  {
    slug: "cac-annual-returns-nigeria",
    title: "CAC Annual Returns: What Every Nigerian Company Must File (and the Cost of Not)",
    description:
      "What CAC annual returns are, who must file them, what happens if you don't, and how to keep your company in good standing with the Corporate Affairs Commission.",
    date: "2026-07-18",
    category: "Regulatory Compliance",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Incorporating your company was the easy part. Keeping it in good standing is the ongoing obligation most Nigerian business owners forget about — until they need a document from the CAC and discover their company is flagged for non-compliance. Annual returns are the single most common filing that gets missed, and the consequences build quietly year after year.",
      },
      { type: "h2", text: "What is an annual return?" },
      {
        type: "p",
        text: "An annual return is a yearly filing every company and registered business is required to submit to the Corporate Affairs Commission (CAC). It is not a tax return — it does not go to FIRS — and it is not about how much you earned. It is a statutory confirmation that your entity still exists, is operating, and that its records (directors, members, registered address) are up to date.",
      },
      { type: "h2", text: "Who has to file?" },
      {
        type: "ul",
        items: [
          "Private and public limited companies (Ltd, PLC)",
          "Companies limited by guarantee (typically NGOs and non-profits)",
          "Registered business names (enterprises and sole proprietorships)",
          "Incorporated trustees",
        ],
      },
      {
        type: "callout",
        text: "A common myth: 'my company is dormant, so I don't need to file.' Not true. As long as the entity is registered, the annual return obligation continues — even if the business did no trading that year.",
      },
      { type: "h2", text: "What happens if you don't file" },
      {
        type: "p",
        text: "Non-filing does not trigger an immediate knock on the door, which is exactly why it is dangerous — the exposure accumulates silently. Over time, the consequences include:",
      },
      {
        type: "ol",
        items: [
          "Accumulated penalties that grow for each year missed.",
          "Inability to obtain CAC documents (certified true copies, status reports) that banks, partners, and tenders require.",
          "Your company being marked as inactive, and — in persistent cases — being struck off the register entirely.",
          "Delays and complications when you eventually try to update directors, change your address, or wind down.",
        ],
      },
      { type: "h2", text: "How to stay compliant" },
      {
        type: "p",
        text: "The fix is simple discipline: know your filing date, file every year whether or not you traded, and keep your statutory records current so the return is accurate. For a business bidding on contracts or maintaining bank relationships, an up-to-date CAC status is not optional — it is the baseline everyone else checks first.",
      },
      { type: "callout", text: DISCLAIMER },
    ],
  },
  {
    slug: "data-protection-compliance-ndpr-ndpa-nigeria",
    title: "Data Protection Compliance in Nigeria: NDPR, the NDPA, and What Your Business Must Do",
    description:
      "A practical guide to Nigerian data protection compliance — the NDPR, the Nigeria Data Protection Act, the NDPC, and the obligations every business handling personal data must meet.",
    date: "2026-07-17",
    category: "Data Governance",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "If your business collects names, phone numbers, emails, bank details, or any personal information about Nigerians — and almost every business does — you have data protection obligations. Many owners assume this only applies to big tech companies. It does not. Nigeria's data protection regime now has real teeth, and the businesses most exposed are the ones that have never thought about it.",
      },
      { type: "h2", text: "The framework: NDPR, the NDPA, and the NDPC" },
      {
        type: "p",
        text: "Nigeria's data protection landscape rests on two pillars: the Nigeria Data Protection Regulation (NDPR), which set the original standards, and the Nigeria Data Protection Act (NDPA), which elevated data protection into primary law and established the Nigeria Data Protection Commission (NDPC) as the regulator. Together they define how organisations must collect, store, use, and protect personal data.",
      },
      { type: "h2", text: "Who must comply?" },
      {
        type: "p",
        text: "In practice, any organisation that processes the personal data of people in Nigeria is a data controller or processor with obligations. The intensity of those obligations scales with how much data you handle and how sensitive it is — a fintech or hospital carries heavier duties than a small retailer, but neither is exempt.",
      },
      { type: "h2", text: "Core obligations to get right" },
      {
        type: "ul",
        items: [
          "Lawful basis and consent: collect personal data for clear, legitimate purposes and obtain valid consent where required.",
          "Transparency: tell people what data you collect and why, usually through a privacy notice.",
          "Security: protect personal data with appropriate technical and organisational measures.",
          "Data protection roles: larger or higher-risk processors are expected to designate responsibility for compliance internally.",
          "Breach response: have a plan to detect, contain, and report personal data breaches.",
          "Regulatory filings: certain categories of data controllers have periodic compliance obligations to the NDPC.",
        ],
      },
      {
        type: "callout",
        text: "Data protection is where good data governance pays off directly. If you already know what data you hold, where it lives, and who can access it, compliance is mostly documentation. If you don't, that mapping is the first job — and it is exactly what a metadata and data governance engagement delivers.",
      },
      { type: "h2", text: "Why it matters now" },
      {
        type: "p",
        text: "Beyond potential penalties for non-compliance, data protection has become a commercial requirement. Enterprise clients and international partners increasingly demand evidence of a data protection programme before they will work with you. Getting this right is no longer just risk management — it is a condition for doing business with serious counterparties.",
      },
      { type: "callout", text: DISCLAIMER },
    ],
  },
  {
    slug: "aml-cft-compliance-fintech-nigeria",
    title: "AML/CFT Compliance for Nigerian Fintechs: KYC, Monitoring, and What the CBN Expects",
    description:
      "Why fintechs face heightened AML/CFT scrutiny in Nigeria, and how to build a compliance programme — KYC, transaction monitoring, and SAR reporting — that satisfies the CBN and NFIU.",
    date: "2026-07-16",
    category: "AML/CFT Compliance",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "For a Nigerian fintech, compliance is not a back-office function — it is a licence to operate. Regulators treat payment and lending platforms as high-risk for money laundering precisely because they move value fast and at scale. A weak AML/CFT programme is one of the quickest ways to lose a banking partner, fail an examination, or stall a licence. The good news: what regulators expect is well-defined, and a strong programme is a competitive advantage.",
      },
      { type: "h2", text: "Why fintechs draw extra scrutiny" },
      {
        type: "p",
        text: "Speed, scale, and digital onboarding are the fintech advantage — and the AML risk. Accounts open in minutes, funds move instantly, and customers are onboarded without ever being seen in person. That combination is attractive to bad actors, which is why the CBN and the NFIU (Nigeria's financial intelligence unit) hold fintechs to rigorous standards.",
      },
      { type: "h2", text: "The pillars of a credible programme" },
      {
        type: "ol",
        items: [
          "KYC / Customer Due Diligence: verify who your customers are at onboarding, with enhanced checks for higher-risk profiles.",
          "Transaction monitoring: rules and thresholds that flag unusual or suspicious activity in near real time.",
          "Suspicious transaction reporting: a clear process to file STRs/SARs with the NFIU when red flags appear.",
          "Risk assessment: a documented view of your money-laundering risk across products, customers, and channels.",
          "Governance and training: a designated compliance officer, board-level oversight, and staff who know what to watch for.",
        ],
      },
      {
        type: "callout",
        text: "The most expensive mistake is treating monitoring rules as 'set and forget.' Thresholds that made sense at launch generate noise — or miss real risk — as your volumes grow. A programme that isn't tuned to your actual transaction patterns fails exactly when it is tested.",
      },
      { type: "h2", text: "Where fintechs get caught out" },
      {
        type: "p",
        text: "Common gaps include onboarding flows that prioritise conversion over verification, monitoring that produces alerts nobody reviews, and documentation that cannot demonstrate the programme actually works. Examiners do not just ask whether you have a policy — they test whether it operates in practice.",
      },
      { type: "h2", text: "Build it before you need it" },
      {
        type: "p",
        text: "The fintechs that scale smoothly treat AML/CFT as infrastructure built alongside the product, not a scramble ahead of an audit or a licence renewal. Done well, a clean compliance record becomes a selling point with banking partners and investors — turning a regulatory obligation into a growth asset.",
      },
      { type: "callout", text: DISCLAIMER },
    ],
  },
  {
    slug: "scuml-registration-nigeria-guide",
    title: "SCUML Registration in Nigeria: Who Needs It and How to Get It",
    description:
      "A plain-English guide to SCUML registration for Designated Non-Financial Businesses in Nigeria — who it applies to, why it matters, and the steps to register.",
    date: "2026-07-15",
    category: "AML/CFT Compliance",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "If you run a consultancy, a real estate firm, or a business that deals in high-value goods in Nigeria, there is a good chance you are legally required to register with SCUML — and an even better chance nobody told you. SCUML registration is one of the most overlooked compliance obligations for non-financial businesses, and skipping it quietly builds anti-money-laundering exposure that surfaces at the worst possible time: during a bank review, a due-diligence check, or a government contract bid.",
      },
      { type: "h2", text: "What is SCUML?" },
      {
        type: "p",
        text: "SCUML — the Special Control Unit Against Money Laundering — is the unit, operating under the EFCC, responsible for monitoring, supervising, and regulating the activities of Designated Non-Financial Businesses and Professions (DNFBPs) in line with Nigeria's anti-money-laundering and counter-terrorism-financing laws. In practice, it is the body that certifies that your business is registered and reporting as required.",
      },
      { type: "h2", text: "Who needs to register?" },
      {
        type: "p",
        text: "DNFBPs cover a broad range of businesses that handle value outside the traditional banking system. You likely fall in scope if your business is in any of the following:",
      },
      {
        type: "ul",
        items: [
          "Consulting and professional advisory firms",
          "Real estate agents and property developers",
          "Dealers in cars, jewellery, precious stones, and other high-value goods",
          "Hospitality businesses such as hotels and casinos",
          "Accountants, auditors, and tax practitioners (where not otherwise supervised)",
          "Trust and company service providers",
        ],
      },
      {
        type: "callout",
        text: "Rule of thumb: if your business handles significant value and is not already supervised by the CBN, SEC, or NAICOM, you should assume SCUML applies and confirm it — not the other way around.",
      },
      { type: "h2", text: "Why it matters more than most owners think" },
      {
        type: "p",
        text: "Beyond the legal obligation, SCUML registration has become a practical gatekeeper. Banks increasingly ask DNFBPs for evidence of SCUML registration during account opening and periodic reviews. Government agencies and larger corporate clients request it during vendor onboarding. Being unregistered can stall a bank relationship, disqualify you from a contract, or flag you in a partner's due diligence — long before it ever becomes an enforcement issue.",
      },
      { type: "h2", text: "How to register" },
      {
        type: "ol",
        items: [
          "Confirm your DNFBP status and the category your business falls under.",
          "Prepare your incorporation documents (CAC certificate, status report) and business details.",
          "Complete the SCUML registration through the designated portal or office and submit supporting documents.",
          "Obtain your SCUML certificate, and put ongoing transaction reporting and record-keeping in place.",
        ],
      },
      {
        type: "p",
        text: "The registration itself is only the start. SCUML compliance is ongoing: you are expected to keep records and report designated transactions. Registering once and forgetting it leaves you technically non-compliant even with a certificate in hand.",
      },
      { type: "h2", text: "Where firms get stuck" },
      {
        type: "p",
        text: "The two most common failure points are (1) assuming SCUML only applies to banks and financial institutions — it explicitly does not — and (2) treating registration as a one-off checkbox rather than an ongoing reporting obligation. Both are avoidable with a clear compliance calendar and a simple internal process.",
      },
      {
        type: "callout",
        text: DISCLAIMER,
      },
    ],
  },
  {
    slug: "nsitf-pencom-itf-employer-compliance-sme-nigeria",
    title: "NSITF, PENCOM, and ITF: The Employer Compliance Every Nigerian SME Misses",
    description:
      "The three employer obligations — NSITF, PENCOM, and ITF — that newly registered Nigerian SMEs routinely overlook, and what each one actually requires.",
    date: "2026-07-10",
    category: "Regulatory Compliance",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "You have incorporated with the CAC, sorted your TIN, and maybe registered for VAT. From the outside, you look compliant. But the moment you hire staff, three more obligations quietly switch on — NSITF, PENCOM, and ITF — and they are the ones that most often surface as a nasty surprise when you bid for a contract or face a review. Here is what each one is, who it applies to, and what it actually requires.",
      },
      { type: "h2", text: "NSITF — Employees' Compensation Scheme" },
      {
        type: "p",
        text: "The Nigeria Social Insurance Trust Fund administers the Employees' Compensation Scheme, which covers employees for work-related injury, disability, or death. As an employer, you are expected to register and remit a percentage of your monthly payroll into the scheme.",
      },
      {
        type: "ul",
        items: [
          "Register your company with NSITF once you have employees.",
          "Remit the required percentage of monthly payroll.",
          "Keep evidence of remittance — it is commonly requested for compliance certificates and bids.",
        ],
      },
      { type: "h2", text: "PENCOM — Contributory Pension Scheme" },
      {
        type: "p",
        text: "The National Pension Commission regulates the Contributory Pension Scheme. Once you cross the employee threshold, you are required to remit both employer and employee pension contributions into each staff member's Retirement Savings Account.",
      },
      {
        type: "ul",
        items: [
          "Register under the Contributory Pension Scheme.",
          "Ensure each eligible employee has a Retirement Savings Account (RSA).",
          "Remit employer and employee contributions monthly.",
          "Obtain a Pension Compliance Certificate — frequently mandatory for tenders.",
        ],
      },
      { type: "h2", text: "ITF — Industrial Training Fund" },
      {
        type: "p",
        text: "The Industrial Training Fund requires qualifying employers to contribute a percentage of annual payroll toward workforce development. Whether you qualify typically depends on your staff count or turnover reaching the relevant threshold.",
      },
      {
        type: "ul",
        items: [
          "Register with the ITF once you meet the threshold.",
          "Make the annual contribution and file by the deadline.",
          "Obtain your ITF Compliance Certificate for procurement and renewals.",
        ],
      },
      {
        type: "callout",
        text: "The pattern to notice: each of these produces a compliance certificate, and those certificates are exactly what government and large corporate buyers ask for during vendor onboarding. Missing one can quietly disqualify an otherwise strong bid.",
      },
      { type: "h2", text: "Why SMEs miss them" },
      {
        type: "p",
        text: "These obligations do not announce themselves at incorporation. They activate later, when you hire, and there is no single dashboard telling you they now apply. The result is a common and avoidable gap: a growing business that looks compliant but is quietly exposed on three fronts at once. The fix is straightforward — a compliance calendar that maps every obligation to a deadline and an owner.",
      },
      {
        type: "callout",
        text: DISCLAIMER,
      },
    ],
  },
  {
    slug: "bpp-compliance-government-contracts-nigeria",
    title: "Winning Government Contracts: A Guide to BPP Compliance in Nigeria",
    description:
      "What the Bureau of Public Procurement expects from vendors, the compliance documents you need in place before you bid, and how to avoid disqualification.",
    date: "2026-07-04",
    category: "Regulatory Compliance",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Government contracts can transform a business — but the procurement process is unforgiving of paperwork gaps. Many capable Nigerian firms lose bids not on price or capacity, but because a single compliance document was missing or expired. Understanding what the Bureau of Public Procurement (BPP) expects, and getting your house in order before a tender opens, is often the difference between winning and being disqualified on a technicality.",
      },
      { type: "h2", text: "What the BPP does" },
      {
        type: "p",
        text: "The Bureau of Public Procurement sets and enforces the standards for public-sector procurement in Nigeria. Its rules are designed to ensure transparency, competition, and value for money — which means vendors are expected to demonstrate that they are legitimate, tax-compliant, and up to date on their statutory obligations before they can be awarded public contracts.",
      },
      { type: "h2", text: "The compliance stack buyers check" },
      {
        type: "p",
        text: "By the time you submit a bid, a typical set of documents is expected to already be valid. Assembling these under deadline pressure is where firms come unstuck, because several take time to obtain:",
      },
      {
        type: "ul",
        items: [
          "CAC incorporation documents and current status report",
          "Tax Clearance Certificate and evidence of FIRS tax compliance",
          "PENCOM Pension Compliance Certificate",
          "NSITF compliance evidence",
          "ITF Compliance Certificate",
          "Relevant sector registrations and, where applicable, SCUML registration",
        ],
      },
      {
        type: "callout",
        text: "The critical insight: most of these certificates depend on obligations you should already have been meeting monthly or annually. You cannot credibly assemble a clean compliance stack the week a tender drops — the underlying registrations and remittances have to already be in place.",
      },
      { type: "h2", text: "How firms get disqualified" },
      {
        type: "ol",
        items: [
          "An expired certificate — compliance was in place, but lapsed before the bid.",
          "A missing registration the firm did not know applied to it.",
          "Inconsistent business details across documents (name, RC number, address).",
          "Leaving certificate renewal to the last minute and missing the window.",
        ],
      },
      { type: "h2", text: "Getting bid-ready" },
      {
        type: "p",
        text: "The firms that win consistently treat procurement readiness as an always-on state, not a scramble. That means a single compliance calendar covering every agency and renewal date, consistent corporate details across all filings, and a document pack that is kept current — so when a tender opens, you are assembling a bid, not chasing certificates.",
      },
      {
        type: "callout",
        text: DISCLAIMER,
      },
    ],
  },
];

export function getAllPosts(): Post[] {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
