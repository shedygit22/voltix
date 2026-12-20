import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - Smart Power & Technology Discovery`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: `${site.name} Editorial Team` }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "portable power stations",
    "solar generators",
    "portable solar panels",
    "home backup power",
    "power banks",
    "solar power station buying guide",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} - Power Smarter. Live Better.`,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} - Power Smarter. Live Better.` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - Power Smarter. Live Better.`,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    other: {
      "p:domain_verify": "c67e25dc82dc68d9fab1a4f870b25f54",
      "mitgo-verification": "95e0d239-4244-46e6-94e2-7e59c7025f3d",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c1b26",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
