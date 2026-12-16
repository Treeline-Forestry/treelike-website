import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { Footer, Header, StickyCta, TrustBar, UtilityBar } from "@/components/chrome";
import { JsonLd } from "@/components/blocks";
import { rootGraph } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Oswald({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: "Tree Care in Roaring Fork Valley | Treeline Forestry" },
  description:
    "Professional tree care in the Roaring Fork Valley from Treeline Forestry in Carbondale, CO: pruning, removal, plant health care and wildfire fuel mitigation.",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Treeline Forestry",
    images: [{ url: "/images/hero.jpg", width: 1600, height: 899, alt: "Arborist climbing a tall tree with climbing rope and harness against a blue sky" }],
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
        <div className="wrap">
          <TrustBar />
        </div>
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <JsonLd data={rootGraph()} />
      </body>
    </html>
  );
}
