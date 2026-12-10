import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Treeline Forestry" },
  description: "That page is not on the Treeline Forestry site.",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <article className="page-hero">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>That page is not on the Treeline Forestry site.</p>
        <p>
          <Link href="/">Home</Link>
          {" · "}
          <Link href="/services">Services</Link>
          {" · "}
          <Link href="/contact">Contact</Link>
        </p>
      </div>
    </article>
  );
}
