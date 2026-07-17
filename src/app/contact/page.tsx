import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

const description =
  "Talk to Twinkle and Blink Services about your data governance and compliance needs. Call +234 806 313 3133, email info@twinkleandblinks.com, or visit our Lagos office in Lekki Phase 1.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | Twinkle and Blink Services", description },
};

export default function ContactPage() {
  return (
    <div className="gradient-mesh-navy bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">Contact</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
            Let&apos;s talk about your data governance and compliance needs.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Tell us a bit about your organisation and what you&apos;re navigating, and a
            principal will follow up directly — no junior associates, no generic
            packages.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-3">
          <Reveal className="lg:col-span-2" delay={80}>
            <div className="rounded-2xl border border-surface-border bg-white p-8 shadow-sm">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="glass-panel space-y-6 rounded-xl p-6 shadow-md shadow-brand-navy/5">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Phone
                </h2>
                <a
                  href="tel:+2348063133133"
                  className="mt-2 block text-lg font-medium text-brand-navy-dark transition-colors duration-200 hover:text-brand-navy"
                >
                  +234 806 313 3133
                </a>
              </div>

              <div className="border-t border-surface-border pt-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </h2>
                <a
                  href="mailto:info@twinkleandblinks.com"
                  className="mt-2 block text-lg font-medium text-brand-navy-dark transition-colors duration-200 hover:text-brand-navy"
                >
                  info@twinkleandblinks.com
                </a>
              </div>

              <div className="border-t border-surface-border pt-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Office
                </h2>
                <p className="mt-2 text-lg font-medium text-brand-navy-dark">
                  4th Floor, Polystar Building
                  <br />
                  Maruwa Bus Stop, Lekki Phase 1
                  <br />
                  Lagos, Nigeria
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
