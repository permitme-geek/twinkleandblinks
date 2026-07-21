import Reveal from "@/components/Reveal";
import { TESTIMONIALS } from "@/lib/proof";

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="border-t border-surface-border bg-surface-muted">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-red">
            What Clients Say
          </p>
          <h2 className="mt-3 text-center text-2xl font-bold text-brand-navy-dark">
            Trusted by the organisations carrying real regulatory weight
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 70}>
              <figure className="flex h-full flex-col rounded-xl border border-surface-border bg-white p-8 shadow-sm">
                <div aria-hidden="true" className="text-4xl leading-none text-brand-red">
                  &ldquo;
                </div>
                <blockquote className="mt-2 flex-1 text-slate-700">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-surface-border pt-4">
                  <p className="font-semibold text-brand-navy-dark">{t.name}</p>
                  <p className="text-sm text-slate-500">
                    {t.role}
                    {t.company ? `, ${t.company}` : ""}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
