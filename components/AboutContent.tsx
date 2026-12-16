'use client';

import { motion } from 'motion/react';
import { IntroFX } from '@/components/seo/IntroFX';
import Image from 'next/image';
import { projectCount } from '../lib/projects-data';
import { Linkedin, Mail, Award, Rocket, Users } from 'lucide-react';

export const AboutContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <IntroFX tone="light" className="left-1/2 top-0 h-[34rem] w-screen -translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
        {/* Hero Section */}
        <div className="mb-32 max-w-3xl">
          <div>
            <span className="font-mono text-[11px] text-acid-cyan tracking-[0.25em] uppercase block mb-4">
              Our Story
            </span>
            <h1 className="font-display text-3xl sm:text-5xl md:text-7xl font-bold text-text-primary mb-8">
              Built for <span className="gradient-text">home services.</span>
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-8">
              Devtimize builds websites, Google Business Profile and local SEO, and AI receptionists for US home-service businesses such as handymen and electricians, so they get found on Google and stop missing calls. We also build custom web apps, automation and AI tools. The studio was founded in 2024 by Shoaib Liaqat, a computer science graduate, who still plans and builds every project.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-4xl font-bold text-acid-cyan mb-2">2024</h3>
                <p className="text-sm text-text-muted uppercase tracking-widest">Established</p>
              </div>
              <div>
                <h3 className="font-display text-4xl font-bold text-acid-cyan mb-2">{projectCount}+</h3>
                <p className="text-sm text-text-muted uppercase tracking-widest">Projects Shipped</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-16 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Award className="text-acid-cyan" />, title: 'Quality First', desc: 'We never compromise on the integrity of our code. Every line is written with scalability and maintainability in mind.' },
              { icon: <Rocket className="text-acid-cyan" />, title: 'Rapid Delivery', desc: 'We understand that time-to-market is critical. Our agile process ensures fast iterations without sacrificing quality.' },
              { icon: <Users className="text-acid-cyan" />, title: 'Client Centric', desc: 'Your success is our success. We maintain transparent communication and provide ongoing support long after launch.' }
            ].map((value, i) => (
              <div key={i} className="p-10 bg-bg-surface border border-bg-stroke rounded-3xl hover:border-acid-cyan/20 transition-all">
                <div className="mb-6">{value.icon}</div>
                <h3 className="font-display text-2xl font-bold text-text-primary mb-4">{value.title}</h3>
                <p className="text-text-secondary leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founders Detail */}
        <div id="team" className="mb-32">
          <h2 className="font-display text-4xl font-bold text-text-primary mb-16 text-center">The Founder</h2>
          <div className="mx-auto grid max-w-4xl gap-12">
            {[
              {
                name: 'Shoaib Liaqat',
                role: 'Founder & CEO',
                edu: 'BSCS · Baba Guru Nanak University',
                bio: 'Expert in mobile and web ecosystems. Shoaib leads the product engineering efforts, ensuring that every application is built on a solid foundation of modern architecture. Shipped projects include a live-trading bot with backtesting and a Flutter event app with real-time push notifications.',
                skills: ['Flutter', 'MERN', 'React', 'Flask', '.NET'],
                image: '/images/team/shoaib.png',
                linkedin: 'https://pk.linkedin.com/in/shoaib-liaqat-0755363a0',
              }
            ].map((founder, i) => (
              <div key={i} className="bg-bg-surface border border-bg-stroke rounded-3xl p-10 flex flex-col md:flex-row gap-10 items-center md:items-start">
                <div className="relative w-40 h-40 rounded-2xl overflow-hidden shrink-0 border border-bg-stroke">
                  <Image src={founder.image} alt={founder.name} fill sizes="160px" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-text-primary mb-1">{founder.name}</h3>
                  <p className="text-acid-cyan font-mono text-xs uppercase tracking-widest mb-4">{founder.role}</p>
                  <p className="text-sm text-text-muted mb-4">{founder.edu}</p>
                  <p className="text-text-secondary mb-6 leading-relaxed">{founder.bio}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {founder.skills.map(skill => (
                      <span key={skill} className="px-2 py-1 bg-bg-raised border border-bg-stroke rounded text-[10px] text-text-secondary font-mono">{skill}</span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {founder.linkedin && (
                      <a href={founder.linkedin} className="text-text-muted hover:text-acid-cyan transition-colors"><Linkedin size={18} /></a>
                    )}
                    <a href="mailto:devtimize@gmail.com" className="text-text-muted hover:text-acid-cyan transition-colors"><Mail size={18} /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
