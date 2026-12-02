import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, type Crumb } from '@/lib/seo';

/** Visible breadcrumb trail + BreadcrumbList JSON-LD (Home is added automatically). */
export function Breadcrumbs({ trail, className = '' }: { trail: Crumb[]; className?: string }) {
  const full: Crumb[] = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <>
      <JsonLd data={breadcrumbSchema(full)} />
      <nav aria-label="Breadcrumb" className={`font-mono text-[11px] uppercase tracking-widest text-text-muted ${className}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {full.map((c, i) => {
            const last = i === full.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-text-secondary">{c.name}</span>
                ) : (
                  <>
                    <Link href={c.path} className="hover:text-acid-cyan transition-colors">{c.name}</Link>
                    <ChevronRight size={12} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
