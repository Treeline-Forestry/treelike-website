import Link from "next/link";

export default function NotFound() {
  return (
    <article className="page-hero">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>That page is not on the Treeline Forestry preview.</p>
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
