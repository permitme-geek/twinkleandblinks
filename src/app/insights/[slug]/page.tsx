import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import PostBody from "@/components/PostBody";
import { getAllPosts, getPost } from "@/lib/posts";
import { SITE_URL, SITE_NAME, ORGANIZATION } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/insights/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: ORGANIZATION.logo },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/insights/${post.slug}` },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <div className="gradient-mesh-navy border-b border-surface-border bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <Reveal>
            <Link
              href="/insights"
              className="text-sm font-medium text-brand-navy hover:underline"
            >
              ← All insights
            </Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-brand-red">
              {post.category}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-navy-dark">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-slate-400">
              {formatDate(post.date)} · {post.readMinutes} min read
            </p>
          </Reveal>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-6 py-12">
        <PostBody body={post.body} />

        <div className="gradient-cta mt-14 rounded-2xl p-8 text-center sm:p-10">
          <h2 className="text-2xl font-bold text-white">
            Not sure where your business stands?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Book a free consultation and we&apos;ll map your specific obligations, tell
            you what&apos;s urgent, and give you a clear plan.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/book"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-brand-navy-dark transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            >
              Book a Free Consultation
            </Link>
            <Link
              href="/resources/sme-compliance-starter-kit"
              className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              Get the Free Starter Kit
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-surface-border bg-surface-muted">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-xl font-bold text-brand-navy-dark">More insights</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/insights/${r.slug}`}
                  className="group rounded-xl border border-surface-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-navy/10"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-red">
                    {r.category}
                  </p>
                  <h3 className="mt-2 font-bold text-brand-navy-dark group-hover:text-brand-navy">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
