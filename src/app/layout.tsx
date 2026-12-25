import type { Metadata } from "next";
import { Lexend, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import CookieConsent from "@/components/CookieConsent";
import AnnouncementBar from "@/components/AnnouncementBar";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

const lexend = Lexend({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Data Governance, Compliance & AML Advisory`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "compliance consulting Lagos",
    "compliance consulting Nigeria",
    "CAC compliance Lagos",
    "BPP procurement compliance Nigeria",
    "NSITF compliance Nigeria",
    "PENCOM compliance Nigeria",
    "ITF compliance Nigeria",
    "SCUML registration Nigeria",
    "SME compliance Nigeria",
    "procurement compliance Nigeria",
    "data governance Nigeria",
    "AML CFT compliance Nigeria",
    "regulatory compliance consulting Nigeria",
    "metadata intelligence",
    "NDPA compliance",
    "CBN compliance advisory",
    "digital forensics Nigeria",
    "Twinkle and Blink",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Data Governance, Compliance & AML Advisory`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Data Governance, Compliance & AML Advisory`,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${sourceSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <a href="#main" className="skip-link">Skip to content</a>
        <StructuredData />
        <AnnouncementBar />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
