import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SiteFooter, SiteHeader } from "@starter/design-system";
import { getSite } from "@/lib/content.ts";
import "./globals.css";

// Fonts are self-hosted by Next and handed to the design system as CSS variables.
// To change a font, swap it here; the tokens in design-system/src/styles.css pick it up.
const body = Geist({ subsets: ["latin"], variable: "--font-body" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const code = Geist_Mono({ subsets: ["latin"], variable: "--font-code" });

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
    alternates: { types: { "application/rss+xml": "/rss.xml" } },
    description: `${site.name}, ${site.role}.`,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <html lang="en" className={`${body.variable} ${serif.variable} ${code.variable}`}>
      <body className="min-h-dvh">
        <SiteHeader name={site.name} links={site.nav} />
        <main>{children}</main>
        <SiteFooter name={site.name} links={site.socials} />
      </body>
    </html>
  );
}
