import Image from "next/image";
import Link from "next/link";
import { serviceCards } from "@/lib/content";
import { flags, HOURS_LABEL, isaCertDetails } from "@/lib/flags";
import { business, gbpProfileUrl, googleWriteReviewUrl, publishedTowns, requestCta } from "@/lib/site";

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
  const items: { key: string; text: string; href?: string; plain?: boolean; badge?: boolean }[] = [];
  if (flags.trust.insured) {
    items.push({ key: "insured", text: "Fully insured", plain: true });
  }
  if (flags.trust.isaCert) {
    const isa = isaCertDetails();
    if (isa.numbers) items.push({ key: "isa-numbers", text: isa.numbers });
    if (isa.verifyUrl) items.push({ key: "isa-verify", text: "ISA verify", href: isa.verifyUrl });
  }
  if (flags.trust.freeEstimates) {
    items.push({ key: "free-estimates", text: "Free estimate", href: "/request-service", badge: true });
  }
  if (items.length === 0) return null;
  return (
    <p className="trust">
      {items.map((item) => {
        if (item.badge && item.href) {
          return (
            <Link key={item.key} className="trust-badge" href={item.href}>
              {item.text}
            </Link>
          );
        }
        if (item.href) {
          return (
            <a key={item.key} href={item.href}>
              {item.text}
            </a>
          );
        }
        if (item.plain) {
          return (
            <span key={item.key} className="trust-plain">
              {item.text}
            </span>
          );
        }
        return <span key={item.key}>{item.text}</span>;
      })}
    </p>
  );
}

export function Footer() {
  const profile = gbpProfileUrl();
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Image src="/images/logo-stacked.png" alt="Treeline Forestry" width={168} height={158} />
          <p>
            <strong>{business.name}</strong>
            <br />
            {business.area}
          </p>
          <p>
            <a href={business.phoneTel}>{business.phoneDisplay}</a>
          </p>
          {flags.claims.hours ? <p>{HOURS_LABEL}</p> : null}
          {business.emails.map((email) => (
            <p key={email}>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          ))}
        </div>
        <div>
          <h2>Tree Service</h2>
          <ul>
            {serviceCards
              .filter((service) => service.slug !== "plant-health-care")
              .map((service) => (
                <li key={service.slug}>
                  <Link href={`/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
          </ul>
          <h2>Plant Health Care</h2>
          <ul>
            <li>
              <Link href="/plant-health-care">Plant Health Care</Link>
            </li>
            <li>Deep Root Watering</li>
            <li>Specialized Fertilization</li>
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
            <li>
              <a href={googleWriteReviewUrl()} target="_blank" rel="noopener">
                Leave us a Google review
              </a>
            </li>
          </ul>
          <p>
            <a className="btn btn-secondary" href={googleWriteReviewUrl()} target="_blank" rel="noopener">
              Review us on Google
            </a>
          </p>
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
