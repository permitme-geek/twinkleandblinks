"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1 w-full min-h-11 rounded-md border border-slate-300 px-3 py-2 text-base focus:border-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy/30";

export default function LeadMagnetForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [emailed, setEmailed] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      tb_check: (form.elements.namedItem("tb_check") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const b = await res.json().catch(() => ({}));
        throw new Error(b.error || "Something went wrong.");
      }
      const b = await res.json();
      setDownloadUrl(b.url || "/downloads/sme-compliance-starter-kit.pdf");
      setEmailed(b.emailed === true);
      setStatus("success");
      trackEvent("generate_lead", { method: "lead_magnet" });
      trackEvent("file_download", { file_name: "sme-compliance-starter-kit" });
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6" role="status">
        <p className="font-semibold text-green-800">Your kit is ready.</p>
        <p className="mt-1 text-sm text-green-700">
          {emailed ? "We've also emailed you the link. " : ""}Click below to download now.
        </p>
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy-dark"
        >
          Download the PDF
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this field empty
          <input name="tb_check" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="lm-name" className="block text-sm font-medium text-slate-700">
          Name <span aria-hidden="true" className="text-brand-red">*</span>
        </label>
        <input id="lm-name" name="name" autoComplete="name" maxLength={100} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="lm-email" className="block text-sm font-medium text-slate-700">
          Work Email <span aria-hidden="true" className="text-brand-red">*</span>
        </label>
        <input id="lm-email" name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="lm-company" className="block text-sm font-medium text-slate-700">
          Company
        </label>
        <input id="lm-company" name="company" autoComplete="organization" maxLength={150} className={inputClass} />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="gradient-cta min-h-11 w-full rounded-md px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand-navy/20 transition-transform duration-200 hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send me the free kit"}
      </button>
      <p className="text-xs text-slate-500">
        We&apos;ll use your details to send you the PDF and may follow up about it. See our{" "}
        <a href="/privacy" className="underline">privacy notice</a>.
      </p>
    </form>
  );
}
