'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';
import { VERTICALS } from '@/data/foundationData';

const STEP_NUMBERS = ['01', '02', '03'];

export default function IntegratedVerticalsSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-hidden">
      <div
        className="absolute top-1/3 -right-24 w-72 h-72 bg-[#193B8A]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-24 w-72 h-72 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                INTEGRATED IMPACT VERTICALS
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-3">
              From Higher Technical Education to Grassroots CSR
            </h2>

            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] mx-auto my-4" />

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              Three synergised verticals address every tier of human capital
              development in Eastern India.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Clean White Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto">
          {VERTICALS.map((v, idx) => {
            const shortName = v.name.replace(' of Technology', '');
            return (
              <ScrollReveal key={v.name} animation="fade-up" delay={idx * 90} className="h-full">
                <div className="h-full drop-shadow-[0_12px_28px_rgba(11,27,56,0.08)] hover:drop-shadow-[0_18px_36px_rgba(11,27,56,0.14)] hover:-translate-y-1.5 transition-all duration-300 group">
                  <div className="h-full bg-white shape-chamfer-tr p-6 sm:p-7 border border-slate-200/80 border-l-4 border-l-[#193B8A] group-hover:border-l-[#D6AD60] transition-colors flex flex-col justify-between relative">
                    {/* Subtle beveled corner fold indicator */}
                    <span
                      className="absolute top-0 right-0 w-7 h-7 bg-gradient-to-bl from-slate-200/80 via-[#D6AD60]/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div>
                    {/* Top Row: Gold Step Number + Official Entity Logo */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#D6AD60] leading-none">
                        {STEP_NUMBERS[idx]}
                      </span>
                      <div className="h-11 sm:h-12 w-28 flex items-center justify-end flex-shrink-0">
                        <Image
                          src={v.logo}
                          alt={`${v.name} Official Logo`}
                          width={140}
                          height={48}
                          className="max-h-11 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    {/* Category Subtitle */}
                    <span className="block text-[10px] font-bold tracking-[0.14em] text-[#193B8A] uppercase mt-5">
                      {v.category}
                    </span>

                    {/* Entity Name */}
                    <h3 className="font-serif text-xl font-bold text-[#0B1B38] mt-1.5 leading-snug group-hover:text-[#193B8A] transition-colors">
                      {v.name}
                    </h3>

                    {/* Tagline */}
                    <p className="text-[11px] font-semibold text-slate-600 mt-1">
                      {v.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-slate-500 leading-relaxed mt-3">
                      {v.description}
                    </p>

                    {/* Highlights with Navy Check Circle */}
                    <ul className="space-y-2 mt-5 text-[11px] sm:text-xs text-slate-700">
                      {v.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Link */}
                  <div className="pt-5 mt-3">
                    <Link
                      href="/about#verticals"
                      className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#8E6F3E] hover:text-[#0B1B38] transition-colors group/link"
                    >
                      <span>Learn about {shortName}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <SectionDivider variant="slant-up" fillColor="#0B1B38" accentGold />
    </section>
  );
}
