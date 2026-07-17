const FAQS = [
  {
    question: "Do you help businesses in Lagos with CAC compliance?",
    answer:
      "Yes. We help newly registered and existing businesses across Lagos and Nigeria meet their Corporate Affairs Commission (CAC) post-registration obligations, including annual returns and statutory filings.",
  },
  {
    question: "Can you support BPP (Bureau of Public Procurement) compliance for government contracts?",
    answer:
      "Yes. We support businesses bidding on government contracts with Bureau of Public Procurement (BPP) compliance, including procurement documentation and vendor registration requirements.",
  },
  {
    question: "Do you assist with NSITF and PENCOM registration for SMEs?",
    answer:
      "Yes. We help SMEs and mid-market firms register and stay compliant with the Nigeria Social Insurance Trust Fund (NSITF) employee compensation scheme and the National Pension Commission (PENCOM) pension scheme.",
  },
  {
    question: "What is SCUML registration, and do you handle it?",
    answer:
      "SCUML (Special Control Unit Against Money Laundering) registration is required for designated non-financial businesses in Nigeria, such as those in real estate, consultancy, and high-value goods. We handle SCUML registration as part of our AML/CFT compliance service.",
  },
  {
    question: "Do you work with SMEs, or only large enterprises?",
    answer:
      "We work extensively with SMEs across Nigeria who need compliance support but cannot afford Big Four engagement fees — that's a core part of our practice, alongside government contractors and financial institutions.",
  },
];

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="border-t border-surface-border bg-surface-muted">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-center text-2xl font-bold text-brand-navy-dark">
          Frequently asked questions
        </h2>
        <div className="mt-10 space-y-6">
          {FAQS.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-surface-border bg-white p-6">
              <h3 className="font-semibold text-brand-navy-dark">{faq.question}</h3>
              <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
