import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Request Received | Treeline Forestry" },
  description: "Treeline Forestry received your service request.",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const stored = status === "saved" || status === "saved-notified";
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Thank you", href: "/thank-you" },
            ]}
          />
          <h1>TREEmendous!</h1>
          {stored ? (
            <p className="lead">Expect an email or call from us very soon. We look forward to connecting with you!</p>
          ) : (
            <p className="lead">
              This preview did not save or email the request, because Supabase is not connected yet. Call{" "}
              <a href={business.phoneTel}>{business.phoneDisplay}</a> if you need Treeline now.
            </p>
          )}
          {status === "saved" ? (
            <p className="note">
              The request was saved. Email notification is not connected until the owners choose a provider and set
              the email env vars.
            </p>
          ) : null}
          <p>
            For emergencies, call <a href={business.phoneTel}>{business.phoneDisplay}</a>.
          </p>
          <p>
            <Link href="/">Home</Link>
          </p>
        </div>
      </header>
    </article>
  );
}
