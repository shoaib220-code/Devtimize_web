'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Tilt } from '@/components/Tilt';

export interface ProjectCard {
  slug: string;
  name: string;
  category: string;
  desc: string;
  image: string;
  stack: string[];
}

export function ProjectsGrid({ projects }: { projects: ProjectCard[] }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? projects : projects.filter((p) => p.category === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${cat === c ? 'border-ink bg-ink text-paper' : 'border-line bg-card text-muted hover:border-ink hover:text-ink'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
              <Link href={`/projects/${p.slug}`} className="group block">
                <Tilt className="rounded-3xl"><div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-card shadow-[0_20px_40px_-28px_rgba(18,19,22,0.5)]">
                  <Image src={p.image} alt={`${p.name}: ${p.desc}`} fill sizes="(min-width:1024px) 26rem, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-medium text-paper backdrop-blur">{p.category}</span>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-signal text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={20} /></span>
                </div></Tilt>
                <h3 className="font-display mt-4 text-2xl font-bold group-hover:text-signal-deep">{p.name}</h3>
                <p className="mt-1 line-clamp-2 text-muted">{p.desc}</p>
                <p className="mt-3 font-mono text-xs text-muted">{p.stack.slice(0, 4).join(' · ')}</p>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
