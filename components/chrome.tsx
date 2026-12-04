import Image from "next/image";
import Link from "next/link";
import { serviceCards } from "@/lib/content";
import { business, gbpProfileUrl, gbpReviewUrl, publishedTowns, requestCta, trustFlags } from "@/lib/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/fuel-mitigation-defensible-space", label: "Fuel Mitigation" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function UtilityBar() {
  return (
    <div className="utility">
      <div className="utility-inner">
        <span>Serving {business.area}</span>
        <a href={business.phoneTel}>{business.phoneDisplay}</a>
      </div>
    </div>
  );
}

export function Header() {
  const cta = requestCta();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo">
          <Image src="/images/logo.png" alt="Treeline Forestry" width={210} height={42} />
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="call-link" href={business.phoneTel}>
            Call
          </a>
          <Link className="btn" href="/request-service">
            {cta}
          </Link>
        </div>
        <details className="mobile-nav">
          <summary>Menu</summary>
          <nav aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href="/request-service">{cta}</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function TrustBar() {
  const flags = trustFlags();
  const items = [
    flags.insured ? "Insured" : null,
    flags.cert ? "ISA certification confirmed" : null,
    flags.freeEstimates ? "Free estimates" : null,
  ].filter(Boolean);
  if (items.length === 0) return null;
  return (
    <p className="trust">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </p>
  );
}

export function Footer() {
  const review = gbpReviewUrl();
  const profile = gbpProfileUrl();
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Image src="/images/logo-stacked.png" alt="" width={168} height={158} />
          <p>
            <strong>{business.legalName}</strong>
            <br />
            {business.area}
          </p>
          <p>
            <a href={business.phoneTel}>{business.phoneDisplay}</a>
          </p>
          {business.emails.map((email) => (
            <p key={email}>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          ))}
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {serviceCards.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Service area</h2>
          <ul>
            <li>
              <Link href="/service-areas">All service areas</Link>
            </li>
            {publishedTowns.map((town) => (
              <li key={town.slug}>
                <Link href={`/service-areas/${town.slug}`}>{town.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/reviews">Reviews</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/request-service">{requestCta()}</Link>
            </li>
            <li>
              <a href={business.facebook}>Facebook</a>
            </li>
            {profile ? (
              <li>
                <a href={profile}>Google Business Profile</a>
              </li>
            ) : null}
            {review ? (
              <li>
                <a href={review}>Review us on Google</a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="wrap fine">
        <p>© {new Date().getFullYear()} Treeline Forestry. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function StickyCta() {
  return (
    <div className="sticky-cta">
      <a className="call" href={business.phoneTel}>
        Call
      </a>
      <Link className="go" href="/request-service">
        {requestCta()}
      </Link>
    </div>
  );
}
