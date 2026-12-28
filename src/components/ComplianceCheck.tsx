"use client";

import { useState } from "react";
import Link from "next/link";
import { assess, type Answers, type Staff } from "@/lib/assessment";
import { trackEvent } from "@/lib/analytics";

type Flag = Exclude<keyof Answers, "staff">;

const QUESTIONS: { key: Flag; label: string }[] = [
  { key: "turnover50m", label: "Annual turnover is ₦50 million or more" },
  { key: "personalData", label: "We collect personal data about customers or users" },
  { key: "governmentBids", label: "We bid, or plan to bid, for government contracts" },
  { key: "designatedBusiness", label: "We are in real estate, consultancy, accounting, hotels, supermarkets, car or high-value goods dealing, or company formation services" },
  { key: "financialServices", label: "We are a fintech or financial institution" },
  { key: "oilAndGas", label: "We operate in or supply the oil and gas sector" },
];

const STAFF: { value: Staff; label: string }[] = [
  { value: "none", label: "No employees" },
  { value: "1-2", label: "1 to 2" },
  { value: "3-4", label: "3 to 4" },
  { value: "5+", label: "5 or more" },
];

const INITIAL: Answers = {
  staff: "none",
  turnover50m: false,
  personalData: false,
  governmentBids: false,
  designatedBusiness: false,
  financialServices: false,
  oilAndGas: false,
};

export default function ComplianceCheck() {
  const [answers, setAnswers] = useState<Answers>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const results = assess(answers);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          trackEvent("compliance_check_completed");
        }}
      >
        <fieldset>
          <legend className="font-semibold text-brand-navy-dark">How many people do you employ?</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {STAFF.map((s) => (
              <label key={s.value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-slate-300 px-4 text-sm has-[:checked]:border-brand-navy has-[:checked]:bg-brand-navy-light">
                <input type="radio" name="staff" checked={answers.staff === s.value} onChange={() => setAnswers({ ...answers, staff: s.value })} />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-semibold text-brand-navy-dark">Which of these apply?</legend>
          <div className="mt-3 space-y-3">
            {QUESTIONS.map((q) => (
              <label key={q.key} className="flex cursor-pointer items-start gap-3 text-slate-700">
                <input type="checkbox" className="mt-1.5" checked={answers[q.key]} onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.checked })} />
                {q.label}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="gradient-cta min-h-11 rounded-md px-6 py-3 text-sm font-semibold text-white">
          Show my obligations
        </button>
      </form>

      <div aria-live="polite">
        {submitted ? (
          <div className="rounded-2xl border border-surface-border bg-surface-muted p-8">
            <h2 className="text-xl font-bold text-brand-navy-dark">{results.length} areas to check</h2>
            <ul className="mt-5 space-y-4">
              {results.map((r) => (
                <li key={r.name}>
                  <p className="font-semibold text-brand-navy-dark">{r.name}</p>
                  <p className="text-sm text-slate-600">{r.why}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-500">
              Indicative only, not legal or tax advice. Sector, size and structure can add or remove obligations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/book" className="gradient-cta rounded-md px-5 py-3 text-sm font-semibold text-white">
                Review this with us
              </Link>
              <button type="button" onClick={() => window.print()} className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">
                Print or save
              </button>
            </div>
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-slate-500">
            Your list will appear here. Nothing you select is sent to us or stored.
          </p>
        )}
      </div>
    </div>
  );
}
