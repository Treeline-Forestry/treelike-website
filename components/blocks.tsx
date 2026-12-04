import Image from "next/image";
import Link from "next/link";
import { faqSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import type { Faq } from "@/lib/content";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, index) => (
            <li key={item.href}>
              {index < items.length - 1 ? <Link href={item.href}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}
              {index < items.length - 1 ? " / " : null}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={data} />
    </>
  );
}

export function FaqList({
  faqs,
  title = "Frequently asked questions",
  includeSchema = true,
}: {
  faqs: Faq[];
  title?: string;
  includeSchema?: boolean;
}) {
  return (
    <section className="section">
      <div className="wrap">
        <h2>{title}</h2>
        <div className="faq">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
      {includeSchema ? <JsonLd data={faqSchema(faqs)} /> : null}
    </section>
  );
}

export function Photo({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
