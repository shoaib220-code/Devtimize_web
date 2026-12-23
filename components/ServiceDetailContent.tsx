'use client';

import React from 'react';
import { motion } from 'motion/react';
import { IntroFX } from '@/components/seo/IntroFX';
import Link from 'next/link';
import { services, Service } from '@/lib/services-data';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { serviceContent } from '@/lib/service-content';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { RichText } from '@/components/seo/RichText';
import { Section } from '@/components/seo/Sections';
import { FaqSection } from '@/components/seo/FaqSection';
import { RecentWork } from '@/components/seo/RecentWork';
import { serviceWork } from '@/lib/related-work';
import { contactHref, SERVICE_PAGE_CONTACT } from '@/lib/contact-options';

interface ServiceDetailContentProps {
  slug: string;
}

const RELATED_LANDING_PAGES: Record<string, { label: string; href: string }[]> = {
  'web-development': [
    { label: 'Web Development in Kuwait', href: '/web-development-kuwait' },
    { label: 'Web Development in the UK', href: '/web-development-uk' },
    { label: 'SEO Services in Kuwait', href: '/seo-services-kuwait' },
    { label: 'SEO Services in the UK', href: '/seo-services-uk' },
  ],
  'ai-automation': [
    { label: 'AI & Automation — Full Pricing & FAQ', href: '/ai-automation-services' },
  ],
};

export const ServiceDetailContent = ({ slug }: ServiceDetailContentProps) => {
  const service = services.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedLandingPages = RELATED_LANDING_PAGES[slug];
  const content = serviceContent[slug];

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
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.slug}` },
          ]}
          className="mb-8"
        />
        <Link href="/services" className="inline-flex items-center gap-2 text-text-secondary hover:text-acid-cyan transition-colors mb-12 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Services
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <div className="p-4 w-fit rounded-2xl bg-bg-raised border border-bg-stroke text-acid-cyan mb-8">
              {service.icon}
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-text-primary mb-6">
              {service.title}
            </h1>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-acid-cyan/10 border border-acid-cyan/20 text-acid-cyan text-sm font-mono mb-8">
              ${service.minPrice}–${service.maxPrice} typical project cost
            </div>
            <p className="text-xl text-text-primary leading-relaxed mb-4 font-medium">
              {service.desc} Devtimize's {service.title.toLowerCase()} projects typically cost ${service.minPrice}–${service.maxPrice}, depending on scope.
            </p>
            <p className="text-xl text-text-secondary leading-relaxed mb-10">
              {service.longDesc}
            </p>
            <div className="flex flex-wrap gap-3">
              {service.stack.map((tech, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-bg-raised border border-bg-stroke text-text-primary text-sm font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-bg-surface border border-bg-stroke rounded-3xl p-10">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-8">Core Features</h2>
            <ul className="space-y-6">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-4 text-text-secondary">
                  <CheckCircle2 size={24} className="text-jade shrink-0 mt-0.5" />
                  <span className="text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-24">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-12 text-center">Our Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {service.process.map((p, i) => (
              <div key={i} className="relative group">
                <div className="text-6xl font-display font-black text-white/[0.03] absolute -top-8 -left-4 group-hover:text-acid-cyan/5 transition-colors">
                  0{i + 1}
                </div>
                <div className="p-8 bg-bg-surface border border-bg-stroke rounded-2xl relative z-10 h-full">
                  <h3 className="font-display text-xl font-bold text-text-primary mb-4">{p.step}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {content && (
          <div className="mb-24">
            <div className="max-w-4xl mb-16 space-y-4 text-text-secondary text-lg leading-relaxed">
              {content.intro.map((p, i) => (
                <p key={i}><RichText text={p} /></p>
              ))}
            </div>
            {content.sections.map((sec) => (
              <Section key={sec.heading} section={sec} />
            ))}
            <FaqSection faqs={content.faqs} heading={`${service.title} FAQ`} className="px-0 sm:px-0 md:px-0 mx-0 mt-8" />
            <RecentWork heading="Recent work" projects={serviceWork(service.slug)} className="mt-16" bare />
            <div className="mt-12 flex flex-wrap gap-3">
              {content.related.map((l) => (
                <Link key={l.href} href={l.href} className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedLandingPages && (
          <div className="mb-24">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-6 text-center">
              Looking for a Specific Market?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {relatedLandingPages.map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  className="px-5 py-3 bg-bg-surface border border-bg-stroke rounded-xl text-text-secondary hover:text-acid-cyan hover:border-acid-cyan/50 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="bg-grad-brand rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">Ready to start your {service.title} project?</h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Let's discuss your requirements and build something extraordinary together.</p>
            <Link href={contactHref(SERVICE_PAGE_CONTACT[slug] ?? 'other')} className="inline-flex items-center gap-3 px-8 py-4 bg-white text-ink font-bold rounded-xl hover:gap-5 transition-all">
              Get a Free Quote <ArrowRight size={20} />
            </Link>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-10">
            {service.icon}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
