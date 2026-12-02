import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { ServiceDetailContent } from '@/components/ServiceDetailContent';
import { JsonLd } from '@/components/JsonLd';
import { services } from '@/lib/services-data';
import { serviceContent } from '@/lib/service-content';
import { canonicalUrl, serviceSchema } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found',
      description: 'The service you are looking for does not exist.',
    };
  }

  const title = serviceContent[slug]?.metaTitle ?? `${service.title} | Devtimize`;
  const url = canonicalUrl(`/services/${service.slug}`);

  return {
    title: { absolute: title },
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: service.metaDescription,
      url,
      siteName: 'Devtimize',
      locale: 'en_US',
      type: 'website',
      images: ogImage(service.title, `$${service.minPrice}–$${service.maxPrice}`),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: service.metaDescription,
      images: ogImage(service.title, `$${service.minPrice}–$${service.maxPrice}`),
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  return (
    <>
      {service && (
        <JsonLd
          data={serviceSchema({
            name: service.title,
            description: service.metaDescription,
            path: `/services/${service.slug}`,
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Germany', 'France', 'Spain', 'Netherlands', 'Sweden', 'Australia', 'Kuwait'],
            offers: { currency: 'USD', low: Number(service.minPrice), high: Number(service.maxPrice) },
          })}
        />
      )}
      <ServiceDetailContent slug={slug} />
    </>
  );
}
