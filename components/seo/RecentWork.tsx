import Link from 'next/link';
import type { Project } from '@/lib/projects-data';

interface Props {
  heading: string;
  projects: Project[];
  note?: string;
  className?: string;
  /** Skip the page-width wrapper when the parent already provides one. */
  bare?: boolean;
}

/**
 * A short list of project links with each project's own one-line description.
 * Plain server-rendered anchors, so Google finds every linked case study in the raw HTML.
 */
export function RecentWork({ heading, projects, note, className = '', bare = false }: Props) {
  if (projects.length === 0) return null;
  return (
    <section aria-label={heading} className={className}>
      <div className={bare ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 md:px-12'}>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-3">{heading}</h2>
        {note && <p className="text-text-secondary mb-6 max-w-3xl leading-relaxed">{note}</p>}
        <ul className="grid sm:grid-cols-2 gap-4 mt-6">
          {projects.map((p) => (
            <li key={p.slug} className="p-5 bg-bg-surface border border-bg-stroke rounded-2xl">
              <Link href={`/projects/${p.slug}`} className="font-display text-lg font-bold text-text-primary hover:text-acid-cyan transition-colors">
                {p.name}
              </Link>
              <p className="text-sm text-text-secondary leading-relaxed mt-2">{p.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/projects" className="text-acid-cyan hover:underline">See all projects</Link>
        </p>
      </div>
    </section>
  );
}
