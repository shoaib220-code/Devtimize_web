'use client';

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';
import { Calendar, Clock, User, ArrowLeft, RefreshCw } from 'lucide-react';
import { notFound } from 'next/navigation';
import { relatedPosts } from '@/lib/related-work';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { addHeadingIds, wordCount } from '@/lib/blog-utils';
import { blogRelated } from '@/lib/related-links';
import { FaqSection } from '@/components/seo/FaqSection';

interface BlogPostContentProps {
  slug: string;
}

const FOUNDER = 'Shoaib Liaqat';

const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const BlogPostContent = ({ slug }: BlogPostContentProps) => {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const { html, toc } = addHeadingIds(post.content);
  const showToc = wordCount(post.content) > 800 && toc.length >= 3;
  const related = blogRelated(post.slug);
  const moreFromCategory = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category && p.indexable !== false)
    .slice(0, 1);
  const updated = post.updated ?? post.date;
  const byFounder = post.author === FOUNDER;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
        <Breadcrumbs
          trail={[
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
          className="mb-8"
        />
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-text-muted uppercase tracking-widest hover:text-acid-cyan transition-colors mb-12"
        >
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        <div className="mb-12">
          <span className="px-3 py-1 bg-acid-cyan/10 text-acid-cyan text-[10px] font-mono uppercase tracking-wider rounded-full mb-6 inline-block">
            {post.category}
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-text-primary mb-8 leading-tight">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm font-mono text-text-muted border-y border-bg-stroke py-6">
            <div className="flex items-center gap-2">
              <User size={16} className="text-acid-cyan" aria-hidden="true" />
              <Link href="/about" rel="author" className="text-text-primary hover:text-acid-cyan transition-colors">{post.author}</Link>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-acid-cyan" aria-hidden="true" />
              <span>
                Published <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
            </div>
            {updated && (
              <div className="flex items-center gap-2">
                <RefreshCw size={16} className="text-acid-cyan" aria-hidden="true" />
                <span>
                  Last updated <time dateTime={updated}>{formatDate(updated)}</time>
                </span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-acid-cyan" aria-hidden="true" />
              {post.readTime}
            </div>
          </div>
        </div>

        {showToc && (
          <nav aria-label="Table of contents" className="mb-12 p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
            <h2 className="font-display text-xl font-bold text-text-primary mb-4">In this article</h2>
            <ol className="list-decimal pl-5 space-y-2 text-text-secondary">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="hover:text-acid-cyan transition-colors">
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="prose prose-invert prose-acid max-w-none text-text-secondary" dangerouslySetInnerHTML={{ __html: html }} />

        {post.faqs && post.faqs.length > 0 && <FaqSection faqs={post.faqs} heading="Quick answers" className="!px-0 mt-16" />}

        {/* Contextual internal links: one location/market page, one service page, one related article */}
        <aside className="mt-16 p-8 bg-bg-surface border border-bg-stroke rounded-3xl">
          <h2 className="font-display text-xl font-bold text-text-primary mb-4">Keep reading</h2>
          <ul className="space-y-3 text-text-secondary">
            <li>
              Looking for <Link href={related.location.href} className="text-acid-cyan hover:underline">{related.location.label}</Link>?
            </li>
            <li>
              Explore our <Link href={related.service.href} className="text-acid-cyan hover:underline">{related.service.label}</Link>.
            </li>
            {moreFromCategory.map((p) => (
              <li key={p.slug}>
                Related article: <Link href={`/blog/${p.slug}`} className="text-acid-cyan hover:underline">{p.title}</Link>
              </li>
            ))}
            <li>
              See real results in our <Link href="/blog/parker-electrical-solutions-seo-case-study" className="text-acid-cyan hover:underline">Parker Electrical Solutions SEO case study</Link>.
            </li>
          </ul>
        </aside>

        {/* Related posts */}
        <section className="mt-8" aria-label="Related posts">
          <h2 className="font-display text-xl font-bold text-text-primary mb-4">Related posts</h2>
          <ul className="space-y-3">
            {relatedPosts(post.slug, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-acid-cyan hover:underline">{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Author box */}
        <aside className="mt-8 p-8 bg-bg-surface border border-bg-stroke rounded-3xl flex gap-6 items-start" aria-label="About the author">
          <div className="w-14 h-14 rounded-full bg-acid-cyan/10 border border-acid-cyan/30 flex items-center justify-center text-acid-cyan font-display font-bold shrink-0" aria-hidden="true">
            {post.author
              .split(' ')
              .map((w) => w[0])
              .slice(0, 2)
              .join('')}
          </div>
          <div>
            <p className="font-display text-lg font-bold text-text-primary">{post.author}</p>
            {byFounder ? (
              <p className="text-text-secondary text-sm leading-relaxed mt-1">
                Founder of Devtimize. A computer science graduate (BSCS, Baba Guru Nanak University), Shoaib builds websites, mobile apps, SEO and AI automation for clients in Kuwait, the UK and beyond.{' '}
                <Link href="/about" className="text-acid-cyan hover:underline">More about Devtimize and its founder</Link>.
              </p>
            ) : (
              <p className="text-text-secondary text-sm leading-relaxed mt-1">
                Written for the Devtimize blog. Devtimize is a founder-led studio building websites, SEO and AI automation for clients in Kuwait, the UK and beyond.{' '}
                <Link href="/about" className="text-acid-cyan hover:underline">About Devtimize</Link>.
              </p>
            )}
          </div>
        </aside>

        <div className="mt-12 pt-12 border-t border-bg-stroke">
          <div className="bg-bg-surface border border-bg-stroke p-10 rounded-3xl text-center">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Have a project in mind?</h2>
            <p className="text-text-secondary mb-8 max-w-xl mx-auto">
              Whether it&apos;s a trading bot, a custom chatbot, or a full-scale web application, we&apos;re here to help you build it.
            </p>
            <Link
              href="/contact"
              className="inline-flex h-12 px-8 items-center justify-center bg-acid-cyan text-bg-dark font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-xl"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
