'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { IntroFX } from '@/components/seo/IntroFX';
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/lib/projects-data';
import { ArrowLeft, ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { trackProjectView, trackCTAClick } from '@/utils/analytics';
import { getProjectContent } from '@/lib/project-content';
import { getProjectExtra } from '@/lib/project-extra';

// Result placeholders are only drawn while developing; on the live site an unfilled slot renders nothing.
const SHOW_PLACEHOLDERS = process.env.NODE_ENV === 'development';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RecentWork } from '@/components/seo/RecentWork';
import { RichText } from '@/components/seo/RichText';
import { getGroupForProject, relatedProjects } from '@/lib/related-work';

/** These project images are drawn mockups, so their alt text must not call them screenshots. */
const ILLUSTRATIONS = new Set(['emotion-detector', 'event-push-app', 'inventory-billing', 'restaurant-site', 'vendor-portal', 'ecommerce-platform', 'chatbot-rag', 'trading-bot']);

/** Alt text describing what the real screenshots show. */
const SCREENSHOT_ALT: Record<string, string> = {
  'stay-strong-gym': 'Stay Strong Gym homepage with the gym name, the line “Stay Strong, Stay Healthy” and a Book Your Free Session button',
  'rising-star-of-islam': 'The Rising Star of Islam homepage headed “Excellence in Islamic Education”, with Apply Now and Learn More buttons',
  'pizza-mahal': 'Pizza Mahal homepage headed “Royal Taste, Majestic Experience”, with a pizza photo, an Order Now button and menu categories',
};

interface ProjectDetailContentProps {
  slug: string;
}

export const ProjectDetailContent = ({ slug }: ProjectDetailContentProps) => {
  const [showPreviewMessage, setShowPreviewMessage] = useState(false);
  const project = projects.find(p => p.slug === slug);
  const content = project ? getProjectContent(project.slug) : undefined;
  const extra = project ? getProjectExtra(project.slug) : undefined;
  const group = project ? getGroupForProject(project.slug) : undefined;

  React.useEffect(() => {
    if (project) {
      trackProjectView(project.name);
    }
  }, [project]);

  const handlePreviewClick = () => {
    setShowPreviewMessage(true);
    window.setTimeout(() => setShowPreviewMessage(false), 3000);
  };

  if (!project) {
    notFound();
  }

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-24"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <IntroFX tone="light" className="left-1/2 top-0 h-[34rem] w-screen -translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
        <Breadcrumbs
          trail={[
            { name: 'Projects', path: '/projects' },
            { name: project.name, path: '/projects/' + project.slug },
          ]}
          className="mb-8"
        />
        <Link href="/projects" className="inline-flex items-center gap-2 text-text-secondary hover:text-acid-cyan transition-colors mb-12 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Projects
        </Link>

        <div className="mb-16">
          <span className="text-xs font-mono text-acid-cyan uppercase tracking-[0.2em] block mb-4">
            Case Study — {project.category}
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-text-primary mb-8">
            {extra?.h1 ?? project.name}
          </h1>
          <div className="flex flex-wrap gap-3">
            {project.stack.map((tech, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-bg-raised border border-bg-stroke text-text-muted text-xs font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden border border-bg-stroke mb-24 shadow-2xl">
          <Image src={project.image} alt={extra?.imageAlt ?? SCREENSHOT_ALT[project.slug] ?? (ILLUSTRATIONS.has(project.slug) ? `Illustrative mockup for the ${project.name} project, not a screenshot` : `The ${project.name} project built by Devtimize`)} fill sizes="100vw" className="object-cover" priority />
        </div>

        <div className="grid lg:grid-cols-3 gap-16 mb-24">
          <div className="lg:col-span-2 space-y-12">
            {content && (
              <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div className="p-5 bg-bg-surface border border-bg-stroke rounded-2xl">
                  <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Client type</p>
                  <p className="text-text-primary font-bold">{content.clientType}</p>
                </div>
                {content.location && (
                  <div className="p-5 bg-bg-surface border border-bg-stroke rounded-2xl">
                    <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Location</p>
                    <p className="text-text-primary font-bold">{content.location}</p>
                  </div>
                )}
                <div className="p-5 bg-bg-surface border border-bg-stroke rounded-2xl">
                  <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Delivered by</p>
                  <p className="text-text-primary font-bold">Devtimize</p>
                </div>
              </div>
            )}

            {extra && (
              <div>
                <h2 className="font-display text-3xl font-bold text-text-primary mb-6">About the business</h2>
                <div className="space-y-5 text-xl text-text-secondary leading-relaxed">
                  {extra.context.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            )}

            {content && (
              <div>
                <h2 className="font-display text-3xl font-bold text-text-primary mb-6">The problem</h2>
                <p className="text-xl text-text-secondary leading-relaxed">{content.problem}</p>
              </div>
            )}

            {content && (
              <div>
                <h2 className="font-display text-3xl font-bold text-text-primary mb-6">What we built and why</h2>
                <p className="text-xl text-text-secondary leading-relaxed">{content.approach}</p>
                {extra && (
                  <div className="mt-8 space-y-6">
                    {extra.decisions.map((d) => (
                      <div key={d.title}>
                        <h3 className="font-display text-xl font-bold text-text-primary mb-2">{d.title}</h3>
                        <p className="text-lg text-text-secondary leading-relaxed">{d.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div>
              <h2 className="font-display text-3xl font-bold text-text-primary mb-6">Overview</h2>
              <p className="text-xl text-text-secondary leading-relaxed">
                {project.longDesc}
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold text-text-primary mb-6">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 text-text-secondary">
                    <CheckCircle2 size={20} className="text-jade shrink-0 mt-1" />
                    <span>
                      <strong className="text-text-primary">{feature}</strong>
                      {extra?.featureNotes[i] && <span className="block mt-1">{extra.featureNotes[i]}</span>}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-bg-surface border border-bg-stroke rounded-3xl">
              <h2 className="font-display text-3xl font-bold text-text-primary mb-6">Results</h2>
              {content?.results && content.results.length > 0 ? (
                <ul className="space-y-3 text-lg text-text-secondary leading-relaxed list-disc pl-6">
                  {content.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-lg text-text-secondary leading-relaxed">{project.outcome}</p>
              )}
              {extra && <p className="mt-4 text-lg text-text-secondary leading-relaxed"><RichText text={extra.outcomeNote} /></p>}
              {SHOW_PLACEHOLDERS && (
                <p className="mt-4 rounded-xl border-2 border-dashed border-signal/60 bg-signal/5 p-4 text-sm text-text-secondary">
                  Placeholder, not shown on the live site: <code className="font-mono">{'{{PROJECT_RESULT_' + project.slug + '}}'}</code>
                </p>
              )}
              {/* TODO(Shoaib): add verified results (traffic, enquiries, time saved) to lib/project-content.ts */}
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold text-text-primary mb-6">Tech stack</h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                {project.name} was built with {project.stack.join(', ')}.
              </p>
              {extra && <p className="mt-4 text-lg text-text-secondary leading-relaxed"><RichText text={extra.stackNote} /></p>}
              {/* TODO(Shoaib): add 1-2 more screenshots per project (with descriptive alt text) and a short note on why this stack was chosen. */}
            </div>

            {(content || group) && (
              <div>
                <h2 className="font-display text-2xl font-bold text-text-primary mb-6">Related services and guides</h2>
                <div className="flex flex-wrap gap-3">
                  {[
                    ...(group?.industry ? [group.industry] : []),
                    ...(group ? [group.service] : []),
                    ...(content?.related ?? []),
                  ]
                    .filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i)
                    .map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
              <h3 className="text-xs font-mono text-text-muted uppercase tracking-widest mb-6">Project Details</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Client</p>
                  <p className="text-text-primary font-bold">{project.client || 'Confidential'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Category</p>
                  <p className="text-text-primary font-bold">{project.category}</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Technologies</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.stack.map(tech => (
                      <span key={tech} className="text-[11px] font-mono text-acid-cyan">#{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              {project?.livePreview ? (
                <a
                  href={project.livePreview}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-full mt-10 inline-flex py-4 bg-bg-raised border border-bg-stroke rounded-xl text-text-primary font-bold hover:border-acid-cyan transition-all items-center justify-center gap-2"
                >
                  Live Preview <ExternalLink size={18} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handlePreviewClick}
                  className="w-full mt-10 py-4 bg-bg-raised border border-bg-stroke rounded-xl text-text-primary font-bold hover:border-acid-cyan transition-all flex items-center justify-center gap-2"
                >
                  Live Preview <ExternalLink size={18} />
                </button>
              )}
              {showPreviewMessage && (
                <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                  Live preview is not available for this project. The restaurant website preview is available, and for any other demo or project details please contact us or WhatsApp Shoaib.
                </div>
              )}
            </div>

            <div className="p-8 bg-bg-surface border border-bg-stroke rounded-3xl text-center">
              <h4 className="font-display text-xl font-bold text-text-primary mb-4">Interested in a similar solution?</h4>
              <Link 
                href="/contact" 
                onClick={() => trackCTAClick('Let\'s Talk', `project_detail_${project.slug}`)}
                className="inline-flex items-center gap-2 text-acid-cyan font-bold hover:gap-4 transition-all"
              >
                Let's Talk <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        <RecentWork
          heading="Related projects"
          projects={relatedProjects(project.slug, 4)}
          className="mb-16"
          bare
        />

        <div className="flex justify-between items-center pt-12 border-t border-bg-stroke">
          <Link href={'/projects/' + prevProject.slug} className="text-text-secondary hover:text-acid-cyan transition-colors flex items-center gap-2">
            <ArrowLeft size={18} /> {prevProject.name}
          </Link>
          <Link href={'/projects/' + nextProject.slug} className="text-text-secondary hover:text-acid-cyan transition-colors flex items-center gap-2">
            {nextProject.name} <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
