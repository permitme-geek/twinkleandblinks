import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

/** Page-level openGraph and alternates replace the layout's, so set them all here. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const social = `${title} | ${SITE_NAME}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME };
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: { type: "website", siteName: SITE_NAME, url: path, title: social, description, images: [image] },
    twitter: { card: "summary_large_image", title: social, description, images: [image.url] },
  };
}
