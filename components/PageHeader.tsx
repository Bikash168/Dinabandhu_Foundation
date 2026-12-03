'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

/**
 * Consistent sub-page hero banner matching the portal's deep navy, royal blue, and gold theme.
 */
export default function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#0B1B38] bg-texture-dark-grid text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#D6AD60]/40">
      <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      <div
        className="animate-float-gentle absolute -top-20 right-1/4 w-96 h-96 bg-[#22469E]/30 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="animate-float-gentle absolute -bottom-24 left-10 w-72 h-72 bg-[#D6AD60]/12 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <ScrollReveal animation="fade-down">
          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D6AD60]/40 bg-[#0B1B38]/60 backdrop-blur-md text-[10px] sm:text-xs font-bold tracking-[0.16em] text-[#D6AD60] uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0" />
              <span>{eyebrow}</span>
            </span>
            <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              {title}
            </h1>
            <div className="w-12 h-[2px] bg-[#D6AD60]" />
            <p className="text-xs sm:text-base md:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
