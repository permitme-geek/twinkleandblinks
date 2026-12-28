import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const description =
  "How Twinkle and Blink Services collects, uses, and protects personal data submitted through this website.";

export const metadata: Metadata = pageMetadata("/privacy", "Privacy Notice", description);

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
        and, where it applies, the GDPR. Twinkle and Blink Services, 4th Floor, Polystar
        Building, Maruwa Bus Stop, Lekki Phase 1, Lagos, is the data controller.
      </p>

      <h2 className={h2}>What we collect</h2>
      <ul className={ul}>
        <li>Contact and starter-kit forms: your name, email address, company, and message.</li>
        <li>Bookings: the details you enter into the Calendly scheduler.</li>
        <li>Analytics, only if you accept cookies: pages visited and general device and usage data.</li>
        <li>Technical data such as your IP address, used to deliver the site and limit form abuse.</li>
      </ul>

      <h2 className={h2}>Why we use it, and our lawful basis</h2>
      <ul className={ul}>
        <li>To answer enquiries and arrange consultations: steps you ask us to take before a contract, and our legitimate interest in replying.</li>
        <li>To send the starter kit you request and follow up about it: your request and our legitimate interest.</li>
        <li>To understand and improve the website: your consent.</li>
        <li>To keep the site secure and limit abuse: our legitimate interest.</li>
      </ul>

      <h2 className={h2}>Who processes it for us</h2>
      <p className={p}>
        We use Vercel (hosting), Supabase (enquiry records), Resend (email), Calendly
        (bookings), Google Analytics (only with consent), and our email service provider. Some of these providers
        process data outside Nigeria. We do not sell your personal data.
      </p>

      <h2 className={h2}>How long we keep it</h2>
      <p className={p}>
        We keep enquiry records only as long as needed to respond, maintain the
        relationship, and meet legal obligations. You can ask us to delete them sooner.
      </p>

      <h2 className={h2}>Your rights</h2>
      <p className={p}>
        You may ask to access, correct, delete, restrict, or receive a portable copy of your personal data,
        object to its use, or withdraw consent. Email{" "}
        <a className="text-brand-navy underline" href="mailto:info@twinkleandblinks.com">
          info@twinkleandblinks.com
        </a>
        . You may also complain to the Nigeria Data Protection Commission.
      </p>

      <h2 className={h2}>Cookies</h2>
      <p className={p}>
        Analytics cookies are set only after you accept them. The booking calendar loads only
        when you ask to see available times, and Calendly then sets its own cookies under its
        privacy policy. Change your analytics choice here:{" "}
        <CookieSettingsButton className="text-brand-navy underline" />
      </p>
    </div>
  );
}
