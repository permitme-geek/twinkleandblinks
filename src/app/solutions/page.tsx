import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getAllSectors } from "@/lib/sectors";

const description =
  "Industry-specific compliance solutions from Twinkle and Blink Services — tailored support for fintechs, oil & gas operators and contractors, and SMEs across Nigeria.";

export const metadata: Metadata = {
  title: "Solutions by Industry",
  description,
  alternates: { canonical: "/solutions" },
  openGraph: { url: "/solutions", title: "Solutions by Industry | Twinkle and Blink Services", description },
};

export default function SolutionsPage() {
  const sectors = getAllSectors();

  return (
    <div>
      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
              Solutions by Industry
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
              Compliance, tailored to your sector.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Every industry carries its own regulatory weight. We tailor our compliance
              work to the specific obligations your sector faces in Nigeria.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {sectors.map((sector, i) => (
            <Reveal key={sector.slug} delay={i * 70}>
              <Link
                href={`/solutions/${sector.slug}`}
                className="group flex h-full flex-col rounded-xl border border-surface-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg hover:shadow-brand-navy/10"
              >
                <h2 className="text-xl font-bold text-brand-navy-dark group-hover:text-brand-navy">
                  {sector.name}
                </h2>
                <p className="mt-3 flex-1 text-sm text-slate-600">{sector.description}</p>
                <span className="mt-5 text-sm font-semibold text-brand-navy">
                  Explore →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
