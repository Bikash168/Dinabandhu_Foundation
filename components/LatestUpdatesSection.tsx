'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface UpdateCard {
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

const UPDATE_CARDS: UpdateCard[] = [
  {
    badge: 'IMPACT',
    title: '2,000+ Young People Trained in Green Skills',
    description:
      'Across Odisha, young people have learned clean energy, water conservation, waste recycling and ecological livelihoods — building a more inclusive and sustainable future.',
    ctaLabel: 'Read impact stories',
    href: '/impact'
  },
  {
    badge: 'MEDIA CORNER',
    title: 'From the Field: 50+ Photographs',
    description:
      'Browse real photographs of our field teams, doctors, youth skilling workshops and coastal afforestation drives in rural communities.',
    ctaLabel: 'Explore the gallery',
    href: '/media?tab=gallery'
  },
  {
    badge: 'RESOURCES',
    title: 'Annual Reports & CSR Compliance',
    description:
      'Review our legal status, CSR compliance information and annual reports — our commitment to transparent, accountable governance.',
    ctaLabel: 'View resources',
    href: '/media?tab=reports'
  }
];

export default function LatestUpdatesSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
      <div
        className="absolute -top-20 left-1/4 w-72 h-72 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Centered Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                LATEST UPDATES
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-3">
              Stories, Updates &amp; Resources
            </h2>

            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#3B82F6] mx-auto my-4" />

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              Recent highlights from our work and the resources behind our
              commitment to transparency.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Editorial Index-Tab Cards with Sharp Top-Left Corner & Blue Top Rule */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {UPDATE_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} animation="fade-up" delay={idx * 80} className="h-full">
              <div className="h-full bg-white rounded-tl-none rounded-tr-3xl rounded-br-md rounded-bl-3xl p-6 sm:p-7 border border-slate-100 border-t-[3px] border-t-[#2563EB] hover:border-t-[#D6AD60] shadow-[0_12px_35px_-12px_rgba(11,27,56,0.08)] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
                <div>
                  <span className="inline-block bg-[#EEF4FF] text-[#193B8A] text-[9px] sm:text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded-full">
                    {card.badge}
                  </span>

                  <h3 className="font-serif text-lg sm:text-[1.15rem] font-bold text-[#0B1B38] leading-snug mt-4 group-hover:text-[#193B8A] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed mt-3">
                    {card.description}
                  </p>
                </div>

                <div className="pt-5 mt-3">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#8E6F3E] hover:text-[#0B1B38] transition-colors group/link"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <SectionDivider variant="curve-concave" fillColor="#0B1B38" accentGold />
    </section>
  );
}
