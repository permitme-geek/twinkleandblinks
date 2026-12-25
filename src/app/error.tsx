"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-brand-navy-dark">Something went wrong.</h1>
      <p className="mt-4 text-slate-600">
        Please try again, or call us on{" "}
        <a href="tel:+2348063133133" className="text-brand-navy underline">+234 806 313 3133</a>.
      </p>
      <button type="button" onClick={reset} className="gradient-cta mt-8 rounded-md px-6 py-3 text-sm font-semibold text-white">
        Try again
      </button>
    </div>
  );
}
