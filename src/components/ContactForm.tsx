"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1 w-full min-h-11 rounded-md border border-slate-300 px-3 py-2 text-base focus:border-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy/30";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }

      setStatus("success");
      trackEvent("generate_lead", { method: "contact_form" });
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-md border border-green-200 bg-green-50 p-6 text-green-800"
      >
        Thanks — your message has been received. Our team will be in touch shortly.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this field empty
          <input name="tb_check" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700">
          Name <span aria-hidden="true" className="text-brand-red">*</span>
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name" maxLength={100}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
          Work Email <span aria-hidden="true" className="text-brand-red">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email" maxLength={254}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-slate-700">
          Company
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization" maxLength={150}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700">
          What are you looking to solve?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={4000}
          className={`${inputClass} min-h-auto`}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="min-h-11 w-full rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-navy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
