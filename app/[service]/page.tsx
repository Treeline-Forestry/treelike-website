import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/service-view";
import { detailServices, getDetailService } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return detailServices.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getDetailService(slug);
  if (!service) return {};
  const url = absoluteUrl(`/${service.slug}`);
  return {
    title: { absolute: service.title },
    description: service.description,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.description, url },
  };
}

export default async function ServiceRoute({ params }: Props) {
  const { service: slug } = await params;
  const service = getDetailService(slug);
  if (!service) notFound();
  return <ServiceView service={service} />;
}
