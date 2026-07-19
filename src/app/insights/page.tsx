import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getAllPosts } from "@/lib/posts";

const description =
  "Practical compliance insights for Nigerian businesses — CAC, SCUML, NSITF, PENCOM, ITF, BPP, AML/CFT, and data governance guidance from practitioner-led advisers.";

export const metadata: Metadata = {
  title: "Insights",
  description,
  alternates: { canonical: "/insights" },
  openGraph: { url: "/insights", title: "Insights | Twinkle and Blink Services", description },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function InsightsPage() {
  const posts = getAllPosts();

  return (
    <div>
      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
              Insights
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
              Compliance intelligence, made practical.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Clear, practitioner-led guidance on the obligations that trip up Nigerian
              businesses — from SCUML and BPP to the employer trio of NSITF, PENCOM,
              and ITF.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 70}>
              <Link
                href={`/insights/${post.slug}`}
                className="group flex h-full flex-col rounded-xl border border-surface-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg hover:shadow-brand-navy/10"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-red">
                  {post.category}
                </p>
                <h2 className="mt-3 text-xl font-bold text-brand-navy-dark group-hover:text-brand-navy">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm text-slate-600">{post.description}</p>
                <p className="mt-5 text-xs text-slate-400">
                  {formatDate(post.date)} · {post.readMinutes} min read
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
