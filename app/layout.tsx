import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import { absoluteUrl, siteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: `${site.name} | ${site.nameAr}`,
    title: site.title,
    description: site.ogDescription,
    url: siteUrl,
    images: [
      {
        url: absoluteUrl(site.ogImage),
        width: site.ogImageWidth,
        height: site.ogImageHeight,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.ogDescription,
    images: [absoluteUrl(site.ogImage)],
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {/* IBM Plex Sans Arabic for editorial Arabic + IBM Plex Mono for Latin and numerals.
            React hoists these links into <head>, keeping the same font loading as the original. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
          precedence="default"
        />

        <ScrollReveal />
        <a className="skip-link" href="#main">
          انتقل للمحتوى
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
