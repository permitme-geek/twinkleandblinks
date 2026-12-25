import type { Metadata } from "next";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const description =
  "How Twinkle and Blink Services collects, uses, and protects personal data submitted through this website.";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy Notice | Twinkle and Blink Services", description },
};

const h2 = "mt-10 text-xl font-bold text-brand-navy-dark";
const p = "mt-3 text-slate-700";
const ul = "mt-3 list-disc space-y-2 pl-6 text-slate-700";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-brand-navy-dark">Privacy Notice</h1>
      <p className={p}>
        This notice explains what Twinkle and Blink Services does with personal data
        collected through this website, in line with the Nigeria Data Protection Act 2023
        and, where it applies, the GDPR.
      </p>

      <h2 className={h2}>What we collect</h2>
      <ul className={ul}>
        <li>Contact and starter-kit forms: your name, email address, company, and message.</li>
        <li>Bookings: the details you enter into the Calendly scheduler.</li>
        <li>Analytics, only if you accept cookies: pages visited and general device and usage data.</li>
        <li>Technical data such as your IP address, used to deliver the site and limit form abuse.</li>
      </ul>

      <h2 className={h2}>Why we use it</h2>
      <ul className={ul}>
        <li>To answer your enquiry, send the material you asked for, and arrange consultations.</li>
        <li>To send occasional compliance updates if you requested our starter kit. You can opt out at any time.</li>
        <li>To understand and improve the website, with your consent.</li>
        <li>To keep the site secure, as part of our legitimate interests.</li>
      </ul>

      <h2 className={h2}>Who processes it for us</h2>
      <p className={p}>
        We use Vercel (hosting), Supabase (enquiry records), Resend (email), Calendly
        (bookings), and Google Analytics (only with consent). Some of these providers
        process data outside Nigeria. We do not sell your personal data.
      </p>

      <h2 className={h2}>How long we keep it</h2>
      <p className={p}>
        We keep enquiry records only as long as needed to respond, maintain the
        relationship, and meet legal obligations. You can ask us to delete them sooner.
      </p>

      <h2 className={h2}>Your rights</h2>
      <p className={p}>
        You may ask to access, correct, delete, or restrict the use of your personal data,
        object to its use, or withdraw consent. Email{" "}
        <a className="text-brand-navy underline" href="mailto:info@twinkleandblinks.com">
          info@twinkleandblinks.com
        </a>
        . You may also complain to the Nigeria Data Protection Commission.
      </p>

      <h2 className={h2}>Cookies</h2>
      <p className={p}>
        Analytics cookies are set only after you accept them. Change your choice here:{" "}
        <CookieSettingsButton className="text-brand-navy underline" />
      </p>
    </div>
  );
}
