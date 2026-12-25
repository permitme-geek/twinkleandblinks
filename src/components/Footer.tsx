import Image from "next/image";
import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-surface-border bg-brand-navy-dark">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-block rounded-md bg-white px-3 py-2">
              <Image
                src="/logo-transparent.png"
                alt="Twinkle and Blink Services"
                width={900}
                height={218}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Compliance intelligence, built from the inside. Africa-rooted,
              Europe-anchored.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/about" className="transition-colors hover:text-white">About</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">Services</Link></li>
              <li><Link href="/solutions" className="transition-colors hover:text-white">Solutions</Link></li>
              <li><Link href="/insights" className="transition-colors hover:text-white">Insights</Link></li>
              <li><Link href="/pricing" className="transition-colors hover:text-white">Pricing</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-white">Contact</Link></li>
              <li><Link href="/compliance-check" className="transition-colors hover:text-white">Compliance Check</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a href="tel:+2348063133133" className="transition-colors hover:text-white">
                  +234 806 313 3133
                </a>
              </li>
              <li>
                <a href="mailto:info@twinkleandblinks.com" className="transition-colors hover:text-white">
                  info@twinkleandblinks.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Office
            </h3>
            <p className="mt-4 text-sm text-slate-300">
              4th Floor, Polystar Building
              <br />
              Maruwa Bus Stop, Lekki Phase 1
              <br />
              Lagos, Nigeria
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-slate-400">
            © {year} Twinkle and Blink Services. Practitioner-led data governance,
            regulatory compliance, and AML/CFT advisory.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-white">Privacy notice</Link>
            <CookieSettingsButton className="hover:text-white" />
            <a href="/feed.xml" className="hover:text-white">RSS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
