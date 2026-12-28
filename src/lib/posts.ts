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

const FORENSIC_DISCLAIMER =
  "This article is general educational guidance on metadata and digital forensics, not legal advice on evidentiary admissibility. Metadata findings should be independently verified by qualified counsel before being relied on for legal, insurance, or regulatory purposes.";

export const POSTS: Post[] = [
  {
    slug: "nmdpra-alpas-portal-import-permit-migration",
    title: "NMDPRA Moves Import Permits to ALPAS: What Operators Must Do Before 4 January 2027",
    description:
      "NMDPRA is moving petroleum liquid import and gas import and offtake permits to the ALPAS portal from 4 January 2027. Here is how to get ready.",
    date: "2026-12-08",
    category: "Regulatory Compliance",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "From 4 January 2027, the Nigerian Midstream and Downstream Petroleum Regulatory Authority (NMDPRA) will process petroleum liquid import permits and gas import and offtake permits only through its ALPAS portal. This is a firm cut-over: applications initiated anywhere else will not be processed for these permits. Prepare now, not after your first January cargo is at risk.",
      },
      {
        type: "h2",
        text: "What is changing",
      },
      {
        type: "p",
        text: "NMDPRA has officially notified stakeholders that two familiar portals are giving way to one, at alpas.nmdpra.gov.ng.",
      },
      {
        type: "ul",
        items: [
          "**Petroleum liquids import permits** move from impex.nmdpra.gov.ng to ALPAS.",
          "**Gas import and offtake permits** move from impexgas.nmdpra.gov.ng to ALPAS.",
          "Only applications initiated on ALPAS will be processed for these permits from the go-live date.",
          "IMPEX and IMPEXGas will remain accessible after that date for historical data only.",
          "A test environment is open for familiarisation. Demo applications and data submitted there will not count towards any official permit.",
        ],
      },
      {
        type: "h2",
        text: "Who should act",
      },
      {
        type: "p",
        text: "Importers of petroleum liquids, gas importers and gas offtakers are directly affected. Their compliance, supply, finance and operations teams should all know about the change, as should anyone who prepares or tracks applications on their behalf.",
      },
      {
        type: "h2",
        text: "Your readiness checklist",
      },
      {
        type: "p",
        text: "A new portal can expose old gaps: outdated company records, expired documents and logins held by one person who is on leave. With the year-end break falling just before go-live, complete these steps before go-live.",
      },
      {
        type: "ol",
        items: [
          "**Map your permit pipeline.** List current permits, expiry dates, planned cargoes and applications due in the first quarter of 2027.",
          "**Settle pending applications.** Confirm with NMDPRA how applications still open on IMPEX or IMPEXGas at go-live will be treated.",
          "**Test ALPAS.** Use the test environment in NMDPRA's stakeholder notice, review the User Guide and open the \"Petroleum Products Import & Gas (Offtake) Permit\" section.",
          "**Report problems early.** Send NMDPRA's feedback form to IMPEX1@nmdpra.gov.ng.",
          "**Assign access and responsibility.** Decide who prepares, reviews, pays and submits, and name a backup for each.",
          "**Clean up your records.** Check company details, licences and supporting documents for accuracy and validity, and keep copies of your IMPEX history.",
          "**Speak to your bank.** The IMPEXGas portal currently requires sponsoring banks to upload supporting financial documents directly. Confirm how this will work on ALPAS.",
          "**Watch for imitation sites.** Check every web address and email sender before entering login or payment details.",
        ],
      },
      {
        type: "h2",
        text: "How Twinkle and Blink Services can help",
      },
      {
        type: "p",
        text: "Twinkle and Blink Services helps organisations get their people, documents and data ready before a regulatory change becomes an operational delay. Our support for the ALPAS transition includes:",
      },
      {
        type: "ul",
        items: [
          "**Readiness assessment:** a review of your permits, pending applications, documents and internal responsibilities.",
          "**Document and data clean-up:** organising company records and supporting documents so they are current, consistent and easy to retrieve.",
          "**Transition support:** guiding your team through the test environment and recording issues to raise with NMDPRA.",
          "**Application preparation:** helping you assemble and quality-check submissions after go-live.",
          "**Data governance:** setting access controls, record retention and audit trails around your permit information.",
        ],
      },
      {
        type: "p",
        text: "**Be ready before 4 January. Let Twinkle and Blink Services lead your transition.** Book a free consultation below, call +234 806 313 3133 or email info@twinkleandblinks.com.",
      },
      {
        type: "callout",
        text: "Twinkle and Blink Services is an independent consultancy and is not affiliated with NMDPRA. Permit decisions rest solely with the Authority. This article is based on NMDPRA's official stakeholder notice; follow the Authority's latest instructions.",
      },
    ],
  },
  {
    slug: "hidden-metadata-photos-videos-documents-privacy-risk",
    title: "The Hidden Metadata in Your Photos, Videos, and Documents — and Why It's a Privacy Risk",
    description:
      "Every photo, video, and PDF your business shares carries hidden metadata — GPS coordinates, device details, author names. Here's what it reveals and why it matters for Nigerian businesses.",
    date: "2026-09-08",
    category: "Data Governance",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Most businesses think carefully about what appears in the visible content of a file — the wording of a document, the composition of a photo — and never think about what travels invisibly alongside it. Every photo, video, and PDF carries a second layer of information called metadata, and it routinely reveals far more than the person sharing it realizes.",
      },
      { type: "h2", text: "What is metadata, actually?" },
      {
        type: "p",
        text: "Metadata is data about data — information embedded in a file by the device or software that created it, separate from the visible content. You don't see it when you view the photo or read the document, but it travels with the file everywhere it goes, including when you upload it to a website, email it to a client, or post it on social media.",
      },
      { type: "h2", text: "What it can reveal about you or your business" },
      {
        type: "ul",
        items: [
          "**GPS coordinates** — the exact location where a photo or video was captured, often precise to a few metres.",
          "**Device information** — camera or phone make, model, and sometimes a serial number.",
          "**Timestamps** — precisely when a file was created and last modified.",
          "**Author or owner name** — frequently the real name tied to the device or software account that created the file.",
          "**Software history** — what editing tools touched the file, and when.",
        ],
      },
      { type: "h2", text: "Where this becomes a business risk, not just a personal one" },
      {
        type: "p",
        text: "A business that publishes marketing photos, uploads scanned documents, or shares PDFs with external parties is routinely distributing metadata it never reviewed. A product photo taken at your office can quietly disclose its GPS location. A contract PDF can embed the real name of the staff member who drafted it, tied to their personal device account. None of this is visible on screen — which is exactly why it goes unnoticed until it becomes a problem.",
      },
      {
        type: "callout",
        text: "Personal data isn't limited to what sits in your customer database. Under Nigeria's data protection framework, personal data embedded in ordinary files you distribute — GPS tags, device identifiers, author names — is still personal data, and the same security and minimisation obligations apply to it.",
      },
      { type: "h2", text: "A quick self-check" },
      {
        type: "ol",
        items: [
          "Pick a photo or PDF your business has published or sent externally in the last month.",
          "Check its metadata fields (basic EXIF viewers are freely available; a proper audit uses forensic-grade tooling).",
          "Look specifically for GPS coordinates, device serial numbers, and personal names.",
          "If you find any of these on a file with no legitimate reason to disclose them, that's your answer.",
        ],
      },
      { type: "h2", text: "Fixing it" },
      {
        type: "p",
        text: "The fix itself is simple: strip metadata from files before they leave the organisation, as a standard step before publishing or sending externally — not an afterthought applied only after something goes wrong. For a one-off batch, this can be done directly. For an ongoing publishing workflow, it's worth building into the process itself so it happens by default, not by memory.",
      },
      { type: "callout", text: FORENSIC_DISCLAIMER },
    ],
  },
  {
    slug: "metadata-digital-forensics-file-authenticity-guide",
    title: "Metadata and Digital Forensics: How File Data Verifies Authenticity",
    description:
      "How forensic metadata analysis is used to verify when, where, and how a file was created or modified — and what it can and can't prove.",
    date: "2026-09-08",
    category: "Digital Forensics",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "When a photo's authenticity is in question — was it taken when the sender claims, has it been edited, does its origin match the story attached to it — the answer is often hiding in the file's metadata, not its visible content. Digital forensic metadata analysis is the practice of extracting and interpreting that hidden layer to establish a file's real history.",
      },
      { type: "h2", text: "What forensic metadata analysis actually looks at" },
      {
        type: "ul",
        items: [
          "**Creation vs. modification timestamps** — a mismatch, or a modification date suspiciously close to when the file was submitted, is a signal worth investigating.",
          "**Editing software traces** — metadata often retains a record of what software last touched a file, which is difficult to erase completely without specialised tools.",
          "**Device consistency** — whether the claimed source device matches the device signature embedded in the file.",
          "**GPS and location plausibility** — whether embedded location data is consistent with the claimed circumstances.",
        ],
      },
      { type: "h2", text: "Where this matters for Nigerian businesses" },
      {
        type: "ul",
        items: [
          "**Legal and litigation support** — establishing whether a photo or document is what it claims to be, before it becomes part of a dispute.",
          "**Insurance claims** — confirming when and where a photo was actually taken, a common point of dispute in claims verification.",
          "**Brand and IP protection** — identifying unauthorised use or alteration of original content.",
          "**Corporate security** — auditing outbound files before publication to check for unintended data exposure or signs of tampering.",
        ],
      },
      { type: "h2", text: "What metadata can and can't tell you" },
      {
        type: "p",
        text: "Metadata analysis is genuinely powerful at surfacing strong indicators — inconsistent timestamps, editing software fingerprints, device mismatches. It is not, on its own, definitive proof of intent, and it is not a substitute for a qualified forensic expert's full assessment when the stakes are high. Good forensic reporting is honest about this distinction rather than overstating its conclusions.",
      },
      {
        type: "callout",
        text: "Metadata findings are strong investigative leads, not standalone legal verdicts. Whether a specific finding is admissible or sufficient for your purpose depends on your jurisdiction and the nature of the matter — that judgment call belongs with qualified legal counsel, not the metadata report alone.",
      },
      { type: "h2", text: "Building a basic internal process" },
      {
        type: "ol",
        items: [
          "Before relying on a photo or document as evidence internally, extract and log its metadata rather than taking the file at face value.",
          "Flag any timestamp, device, or location inconsistency for closer review before the file is used in a decision.",
          "For anything destined for legal, insurance, or regulatory use, escalate to a full forensic report rather than an informal check.",
          "Keep the raw extracted metadata alongside your findings — it's what allows an independent party to verify your conclusions later.",
        ],
      },
      { type: "callout", text: FORENSIC_DISCLAIMER },
    ],
  },
  {
    slug: "metadata-hygiene-ndpr-ndpa-data-governance-blind-spot",
    title: "Metadata Hygiene: The NDPA Blind Spot in Your Data Governance Programme",
    description:
      "Most data governance programmes map databases and CRM records as personal data — and overlook that ordinary shared photos and documents carry personal data too, via their metadata.",
    date: "2026-09-08",
    category: "Data Governance",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "If you've mapped your data governance programme against the Nigeria Data Protection Act (NDPA), you've likely inventoried your customer database, your CRM, and your internal HR records as the places personal data lives. Fewer programmes extend that same discipline to the photos, scanned documents, and PDFs the business shares every day — even though those files routinely carry personal data of their own, embedded as metadata.",
      },
      { type: "h2", text: "The obligation most programmes miss" },
      {
        type: "p",
        text: "A product photo, a signed contract scan, or a marketing PDF looks like ordinary business content. But its metadata can contain GPS coordinates, device identifiers, and the real name of whoever created it — all of which qualifies as personal data under the same framework that governs your customer records. A governance programme that only maps structured databases has a blind spot exactly here.",
      },
      { type: "h2", text: "Why this is a real NDPA exposure" },
      {
        type: "ul",
        items: [
          "**Transparency** — you cannot honestly tell people what personal data you process if you don't know what's embedded in the files you distribute.",
          "**Security** — unstripped metadata in files sent to third parties can leak internal staff identities and device details outside your control.",
          "**Data minimisation** — there is rarely a legitimate business reason to retain author names or device identifiers on a public-facing file, which puts them at odds with the minimisation principle by default.",
        ],
      },
      {
        type: "callout",
        text: "As the NDPA guide on this site notes, data protection is where good data governance pays off directly — and the reverse is also true. If your governance programme hasn't mapped file metadata, that gap won't show up until an external party (or a regulator) finds it for you.",
      },
      { type: "h2", text: "A practical fix" },
      {
        type: "ol",
        items: [
          "Inventory the file types your business regularly shares externally — marketing assets, contracts, reports, scanned documents.",
          "Add a metadata-review step to your publishing workflow before any file leaves the organisation, not as a one-off cleanup exercise.",
          "Spot-check periodically rather than assuming a policy is being followed in practice — examiners test whether controls actually operate, not just whether they're written down.",
          "Where the volume is too high to check manually, this is exactly the kind of control worth automating or outsourcing rather than skipping.",
        ],
      },
      { type: "callout", text: FORENSIC_DISCLAIMER },
    ],
  },
  {
    slug: "how-to-choose-a-compliance-consultant-nigeria",
    title: "How to Choose a Compliance Consultant in Nigeria",
    description:
      "What to actually look for when hiring a compliance consultant in Nigeria — practitioner experience, agency coverage, transparency, and the red flags that predict a bad engagement.",
    date: "2026-07-21",
    category: "Regulatory Compliance",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Nigeria has no shortage of firms offering 'compliance services.' Some are one-person operations reselling CAC filing templates. Others are genuine practitioners who have sat inside the institutions they now advise. The difference matters enormously, and it is not always visible from a website or a pitch. Here is what to actually check before you sign an engagement letter.",
      },
      { type: "h2", text: "1. Practitioner experience, not just credentials" },
      {
        type: "p",
        text: "A certificate proves someone passed an exam. It does not prove they have sat across the table from a CBN examiner, built a transaction-monitoring programme that actually caught something, or negotiated a compliance gap with a procurement officer. Ask directly: where has your team worked before this firm? A consultant who has been inside a bank, an energy company, or a regulator brings pattern recognition no course teaches.",
      },
      { type: "h2", text: "2. Coverage across the agencies that actually apply to you" },
      {
        type: "p",
        text: "Many firms specialise narrowly — tax alone, or CAC filings alone — and refer everything else out. That fragments your compliance picture across multiple vendors who don't talk to each other. Ask whether the firm can genuinely cover the full stack relevant to your business: CAC, tax, NSITF, PENCOM, ITF, SCUML, and sector regulators like the CBN or NUPRC where relevant. One coordinated view is worth more than five disconnected ones.",
      },
      { type: "h2", text: "3. Who you actually work with" },
      {
        type: "p",
        text: "It is common for a firm to pitch with senior partners and then delegate the engagement to a junior associate who has never handled your specific obligations. Ask, explicitly: who will be doing the work, day to day, and what is their experience? A boutique firm where you engage principals directly is a meaningfully different experience from a large firm where you are one file among hundreds.",
      },
      { type: "h2", text: "4. Transparency on pricing and scope" },
      {
        type: "p",
        text: "Compliance work should be scoped clearly — what is included, what is not, and what happens if your situation is more complex than expected. Be cautious of quotes that seem too low for the stated scope; they often expand quietly once the engagement starts, or the deliverable is a template rather than a real assessment of your business.",
      },
      { type: "h2", text: "5. Evidence, not just promises" },
      {
        type: "ul",
        items: [
          "Can they describe a specific problem they solved for a client, in enough detail to sound real?",
          "Do they ask about your business before quoting, or do they quote a generic package immediately?",
          "Do they explain **why** an obligation applies to you, or just tell you it does?",
          "Are they upfront about what they don't know, or do they claim expertise in everything?",
        ],
      },
      {
        type: "callout",
        text: "A genuine practitioner will usually ask more questions than they answer in a first conversation. If a firm is ready to quote a full compliance package before understanding your business, treat that as a signal, not a convenience.",
      },
      { type: "h2", text: "The real cost of getting this wrong" },
      {
        type: "p",
        text: "A bad compliance engagement is worse than no engagement, because it creates false confidence. You believe you are covered, stop worrying about it, and the gap surfaces later — at a bank review, a tender, or an audit — when it is far more expensive to fix. Choosing carefully at the start is the cheapest part of the entire process.",
      },
      { type: "callout", text: DISCLAIMER },
    ],
  },
  {
    slug: "nuprc-bpp-nimasa-compliance-checklist-oil-gas-contractors",
    title: "NUPRC, BPP, and NIMASA: A Compliance Checklist for Oil & Gas Contractors",
    description:
      "A practical checklist for Nigerian oil and gas contractors navigating NUPRC vendor requirements, BPP procurement compliance, and NIMASA obligations at the same time.",
    date: "2026-07-20",
    category: "Regulatory Compliance",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "Few sectors in Nigeria stack regulatory obligations as densely as oil and gas. A single contractor can simultaneously answer to NUPRC as an upstream vendor, the Bureau of Public Procurement on a government-linked tender, and NIMASA if any part of the work touches maritime logistics — each with its own registration, its own renewal cycle, and its own paperwork. Here is how to keep all three moving without losing track.",
      },
      { type: "h2", text: "NUPRC: vendor and operator standing" },
      {
        type: "ul",
        items: [
          "Confirm your vendor registration category and that it matches the services you actually provide.",
          "Keep technical and financial capability documentation current — this is what gets checked first during prequalification.",
          "Track renewal windows separately from your other certificates; NUPRC's cycle does not align with CAC or tax deadlines.",
        ],
      },
      { type: "h2", text: "BPP: procurement compliance" },
      {
        type: "ul",
        items: [
          "Maintain a current Tax Clearance Certificate, PENCOM Compliance Certificate, NSITF evidence, and ITF Compliance Certificate — these are checked as a set, not individually.",
          "Keep your CAC status report current; a lapsed annual return can silently invalidate an otherwise strong bid.",
          "Ensure your registered company details are identical across every document — mismatched addresses or RC numbers are a common, avoidable disqualifier.",
        ],
      },
      { type: "h2", text: "NIMASA: where maritime obligations apply" },
      {
        type: "ul",
        items: [
          "Confirm whether your scope of work triggers NIMASA registration — shipping, logistics, or marine support services usually do.",
          "Where Nigerian content obligations apply, keep supporting documentation ready for verification.",
          "Track NIMASA's cycle alongside NUPRC's — contractors in this sector often carry two sets of sector-specific renewals in addition to the standard statutory stack.",
        ],
      },
      {
        type: "callout",
        text: "The failure pattern is almost always the same: each obligation is individually manageable, but tracked in isolation across different people or spreadsheets, something slips. A single consolidated compliance calendar covering all three — plus the underlying CAC, tax, NSITF, PENCOM, and ITF layer — is the only reliable way to stay bid-ready year-round.",
      },
      { type: "h2", text: "Building a calendar that actually works" },
      {
        type: "ol",
        items: [
          "List every obligation across NUPRC, BPP, NIMASA, and the statutory layer in one place, with owners and deadlines.",
          "Set renewal reminders well ahead of expiry — 60 to 90 days, not 60 to 90 hours.",
          "Assign a single point of accountability internally, even if the work is outsourced.",
          "Review the full stack quarterly, not just when a tender is imminent.",
        ],
      },
      { type: "callout", text: DISCLAIMER },
    ],
  },
  {
    slug: "expanding-compliance-nigeria-to-africa",
    title: "Expanding Your Compliance Programme from Nigeria Across Africa: What Changes",
    description:
      "What Nigerian businesses expanding into other African markets need to know about compliance — why 'what worked in Lagos' doesn't automatically transfer, and how to build a programme that scales across jurisdictions.",
    date: "2026-07-19",
    category: "Regulatory Compliance",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "A growing number of Nigerian businesses — fintechs especially, but also professional services and trading firms — are expanding into Ghana, Kenya, and other African markets. The instinct is often to assume that a compliance programme built for Nigeria simply needs light adjustment elsewhere. It does not. Each jurisdiction has its own regulators, its own AML/CFT regime, its own data protection law, and its own procurement rules. Treating them as variations on Nigeria is one of the most common — and most expensive — mistakes in cross-border expansion.",
      },
      { type: "h2", text: "What does not transfer automatically" },
      {
        type: "ul",
        items: [
          "Your Nigerian SCUML or CBN-aligned AML/CFT programme does not satisfy another country's financial intelligence unit — each has its own registration and reporting regime.",
          "NDPA compliance in Nigeria does not equal compliance with Ghana's Data Protection Act, Kenya's Data Protection Act, or any other jurisdiction's framework — the obligations, the regulator, and the penalties all differ.",
          "Corporate registration and annual filing obligations are entirely separate systems — a CAC-equivalent registration is required in each new jurisdiction, on its own timeline.",
          "Local content and procurement rules, where relevant, are jurisdiction-specific and are not satisfied by Nigerian equivalents.",
        ],
      },
      { type: "h2", text: "What does transfer: the discipline, not the detail" },
      {
        type: "p",
        text: "The genuine advantage a Nigerian business carries into a new African market is not a portable compliance programme — it is portable discipline. A firm that has learned to map obligations systematically, build a compliance calendar, and treat regulatory relationships seriously in Lagos will do the same work faster in Accra or Nairobi than a firm starting from zero. The framework travels; the specifics do not.",
      },
      { type: "h2", text: "Building a compliance approach that scales" },
      {
        type: "ol",
        items: [
          "Map the new jurisdiction's regulatory landscape before you operate there, not after — the equivalents of your CAC, tax authority, AML regulator, and data protection authority.",
          "Budget for local registration and local advisory support; assume nothing is a one-time cost that transfers from Nigeria.",
          "Keep a single, consolidated view of obligations across every jurisdiction you operate in, rather than a separate, disconnected process per country.",
          "Bring the discipline that worked at home — a real compliance calendar, not an ad hoc response to problems as they surface.",
        ],
      },
      {
        type: "callout",
        text: "The firms that expand successfully treat each new African market as its own compliance project from day one — resourced, mapped, and tracked — rather than an extension of what already works in Nigeria. That single mindset shift avoids most of the expensive surprises.",
      },
      { type: "h2", text: "Why this matters now" },
      {
        type: "p",
        text: "As African fintech, trade, and services integration deepens, more Nigerian businesses will operate across borders long before they build in-house multi-jurisdiction compliance capability. A practitioner-led adviser with genuine cross-jurisdictional grounding — not just a Nigerian firm applying local knowledge broadly — is what closes that gap credibly.",
      },
      { type: "callout", text: DISCLAIMER },
    ],
  },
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
        text: "An annual return is a yearly filing every company and registered business is required to submit to the Corporate Affairs Commission (CAC). It is not a tax return — it does not go to the Nigeria Revenue Service (formerly FIRS) — and it is not about how much you earned. It is a statutory confirmation that your entity still exists, is operating, and that its records (directors, members, registered address) are up to date.",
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
    title: "Data Protection Compliance in Nigeria: The NDPA, the GAID, and What Your Business Must Do",
    description:
      "A practical guide to Nigerian data protection compliance — the Nigeria Data Protection Act, the GAID, the NDPC, and the obligations every business handling personal data must meet.",
    date: "2026-07-17",
    category: "Data Governance",
    readMinutes: 7,
    body: [
      {
        type: "p",
        text: "If your business collects names, phone numbers, emails, bank details, or any personal information about Nigerians — and almost every business does — you have data protection obligations. Many owners assume this only applies to big tech companies. It does not. Nigeria's data protection regime now has real teeth, and the businesses most exposed are the ones that have never thought about it.",
      },
      { type: "h2", text: "The framework: the NDPA, the GAID, and the NDPC" },
      {
        type: "p",
        text: "The Nigeria Data Protection Act 2023 (NDPA) is the primary law, and the Nigeria Data Protection Commission (NDPC) is the regulator. The Commission's General Application and Implementation Directive (GAID) 2025, in force since 19 September 2025, sets out how the Act applies in practice and replaces the earlier Nigeria Data Protection Regulation (NDPR). If your policies still cite the NDPR, review them against the Act and the GAID.",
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
        text: "You have incorporated with the CAC, sorted your Tax ID, and maybe registered for VAT. From the outside, you look compliant. But the moment you hire staff, three more obligations quietly switch on — NSITF, PENCOM, and ITF — and they are the ones that most often surface as a nasty surprise when you bid for a contract or face a review. Here is what each one is, who it applies to, and what it actually requires.",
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
          "Tax Clearance Certificate and evidence of tax compliance with the Nigeria Revenue Service (formerly FIRS)",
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
