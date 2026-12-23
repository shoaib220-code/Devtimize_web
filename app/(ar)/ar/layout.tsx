import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import '../../globals.css';
import { Analytics } from '@/components/Analytics';
import { LinkTracking } from '@/components/LinkTracking';

// Separate root layout so the document itself is lang="ar" dir="rtl".
const arabic = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '500', '700'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.devtimize.com'),
  icons: { icon: '/favicon.ico', shortcut: '/favicon.ico' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <Analytics />
      </head>
      <body className={arabic.className}>
        <header data-link-location="header" className="border-b border-line">
          <div className="container-x flex items-center justify-between py-5">
            <Link href="/" className="text-2xl font-bold" dir="ltr">devtimize</Link>
            <Link href="/seo-services-kuwait" hrefLang="en" lang="en" className="font-medium underline underline-offset-4">
              English
            </Link>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-ink py-10 text-paper">
          <div className="container-x flex flex-wrap items-center justify-between gap-4 text-sm">
            <p>Devtimize — مواقع إلكترونية وتحسين محركات البحث</p>
            <a href="mailto:devtimize@gmail.com" dir="ltr" className="underline underline-offset-4">devtimize@gmail.com</a>
          </div>
        </footer>
        <LinkTracking />
      </body>
    </html>
  );
}
