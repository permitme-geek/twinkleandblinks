import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/lib/proof";

export default function CaseStudies() {
  if (CASE_STUDIES.length === 0) return null;

  return (
    <section className="border-t border-surface-border bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-red">
            Case Studies
          </p>
          <h2 className="mt-3 text-center text-2xl font-bold text-brand-navy-dark">
            Real engagements, real outcomes
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {CASE_STUDIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <article className="flex h-full flex-col rounded-xl border border-surface-border p-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-red">
                  {c.sector}
                </p>
                {c.metric && (
                  <p className="mt-3 text-3xl font-bold text-brand-navy">{c.metric}</p>
                )}
                <h3 className="mt-3 font-semibold text-brand-navy-dark">{c.client}</h3>
                <p className="mt-3 text-sm text-slate-600">
                  <span className="font-medium text-slate-700">Challenge:</span> {c.challenge}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  <span className="font-medium text-slate-700">Outcome:</span> {c.outcome}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
