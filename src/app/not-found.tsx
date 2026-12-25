import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">404</p>
      <h1 className="mt-3 text-4xl font-bold text-brand-navy-dark">We couldn&apos;t find that page.</h1>
      <p className="mt-4 text-slate-600">It may have moved, or the address may be mistyped.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="gradient-cta rounded-md px-6 py-3 text-sm font-semibold text-white">
          Go to the homepage
        </Link>
        <Link href="/insights" className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700">
          Read our insights
        </Link>
      </div>
    </div>
  );
}
