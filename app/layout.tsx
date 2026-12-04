import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { Footer, Header, StickyCta, UtilityBar } from "@/components/chrome";
import { JsonLd } from "@/components/blocks";
import { rootGraph } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Oswald({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: "Tree Care in Carbondale | Treeline Forestry" },
  description:
    "Treeline Forestry provides tree pruning, removal, plant health care, and fuel mitigation in Carbondale and the Roaring Fork Valley. Call (970) 414-0128.",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Treeline Forestry",
    images: [{ url: "/images/hero.jpg", width: 1600, height: 899, alt: "Climber working in a Roaring Fork Valley tree" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <UtilityBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <JsonLd data={rootGraph()} />
      </body>
    </html>
  );
}
