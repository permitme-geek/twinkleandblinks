import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { getAllSectors, getSector } from "@/lib/sectors";
import { SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSectors().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return {
    title: sector.metaTitle,
    description: sector.description,
    keywords: sector.keywords,
    alternates: { canonical: `/solutions/${sector.slug}` },
    openGraph: {
      url: `/solutions/${sector.slug}`,
      title: `${sector.metaTitle} | ${SITE_NAME}`,
      description: sector.description,
    },
  };
}

export default async function SectorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  return (
    <div>
      <section className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
              {sector.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-brand-navy-dark sm:text-5xl">
              {sector.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-600">{sector.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/book"
                className="gradient-cta rounded-md px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-navy/20 transition-transform duration-200 hover:scale-[1.03] active:scale-95"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/resources/sme-compliance-starter-kit"
                className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-brand-navy hover:text-brand-navy"
              >
                Get the Free Starter Kit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-brand-navy-dark">
            The compliance reality for {sector.name.toLowerCase()}
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {sector.painPoints.map((point, i) => (
            <Reveal key={point} delay={i * 60}>
              <div className="flex h-full gap-3 rounded-xl border border-surface-border bg-white p-6 text-slate-700 shadow-sm">
                <span aria-hidden="true" className="mt-0.5 text-brand-red">•</span>
                <span>{point}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-surface-border bg-surface-muted">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <Reveal>
            <h2 className="text-2xl font-bold text-brand-navy-dark">
              What you need to stay on top of
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {sector.obligations.map((ob, i) => (
              <Reveal key={ob.name} delay={i * 60}>
                <div className="h-full rounded-xl border border-surface-border bg-white p-6 shadow-sm">
                  <h3 className="font-semibold text-brand-navy-dark">{ob.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{ob.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-brand-navy-dark">How we help</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {sector.services.map((svc, i) => (
            <Reveal key={svc.title} delay={i * 60}>
              <div className="h-full rounded-xl border border-surface-border bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                <h3 className="font-semibold text-brand-navy-dark">{svc.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{svc.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="gradient-navy-dark relative overflow-hidden border-t border-surface-border">
        <div className="gradient-mesh-navy absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center">
          <Reveal>
            <div className="glass-panel-dark mx-auto rounded-2xl p-10">
              <h2 className="text-2xl font-bold text-white">
                Not sure where your {sector.name.toLowerCase()} business stands?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-200">
                Book a free consultation and we&apos;ll map your specific obligations and
                give you a clear plan.
              </p>
              <Link
                href="/book"
                className="mt-8 inline-block rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-[1.03] hover:bg-brand-red-dark active:scale-95"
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
