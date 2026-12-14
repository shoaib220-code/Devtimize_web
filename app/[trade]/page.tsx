import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ogImage } from '@/lib/og';
import { canonicalUrl } from '@/lib/seo';
import { getTrade, trades } from '@/lib/trades';
import { TradeHomeView } from '@/components/trades/TradeViews';

// Only trades listed in lib/trades/index.ts exist; every other first-level URL stays a 404.
export const dynamicParams = false;
export const generateStaticParams = () => trades.map((t) => ({ trade: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ trade: string }> }): Promise<Metadata> {
  const trade = getTrade((await params).trade);
  if (!trade) return {};
  const path = `/${trade.slug}`;
  return {
    title: { absolute: trade.home.metaTitle },
    description: trade.home.metaDescription,
    alternates: { canonical: canonicalUrl(path) },
    openGraph: {
      title: trade.home.metaTitle,
      description: trade.home.metaDescription,
      url: canonicalUrl(path),
      siteName: 'Devtimize',
      locale: 'en_US',
      type: 'website',
      images: ogImage(`${trade.name} Marketing`, 'Website · Google · AI receptionist'),
    },
    twitter: { card: 'summary_large_image', title: trade.home.metaTitle, description: trade.home.metaDescription, images: ogImage(`${trade.name} Marketing`, 'Website · Google · AI receptionist') },
  };
}

export default async function TradePage({ params }: { params: Promise<{ trade: string }> }) {
  const trade = getTrade((await params).trade);
  if (!trade) notFound();
  return <TradeHomeView trade={trade} />;
}
