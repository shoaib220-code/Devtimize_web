import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ogImage } from '@/lib/og';
import { canonicalUrl } from '@/lib/seo';
import { getTrade, trades, SERVICE_SLUGS, type TradeServiceSlug } from '@/lib/trades';
import { TradeServiceView, SERVICE_LABEL } from '@/components/trades/TradeViews';

export const dynamicParams = false;
export const generateStaticParams = () => trades.flatMap((t) => SERVICE_SLUGS.map((service) => ({ trade: t.slug, service })));

const find = async (params: Promise<{ trade: string; service: string }>) => {
  const { trade: ts, service } = await params;
  const trade = getTrade(ts);
  if (!trade || !SERVICE_SLUGS.includes(service as TradeServiceSlug)) return null;
  return { trade, service: service as TradeServiceSlug };
};

export async function generateMetadata({ params }: { params: Promise<{ trade: string; service: string }> }): Promise<Metadata> {
  const hit = await find(params);
  if (!hit) return {};
  const { trade, service } = hit;
  const page = trade.services[service];
  const path = `/${trade.slug}/${service}`;
  const img = ogImage(`${trade.name} ${SERVICE_LABEL[service]}`, 'Devtimize');
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: canonicalUrl(path) },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: canonicalUrl(path), siteName: 'Devtimize', locale: 'en_US', type: 'website', images: img },
    twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription, images: img },
  };
}

export default async function TradeServicePage({ params }: { params: Promise<{ trade: string; service: string }> }) {
  const hit = await find(params);
  if (!hit) notFound();
  return <TradeServiceView trade={hit.trade} service={hit.service} />;
}
