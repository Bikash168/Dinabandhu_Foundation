'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import AnimatedCounter from './AnimatedCounter';
import SectionDivider from './SectionDivider';

const HIGHLIGHTS = [
  'Governed by Trustees Dr. B.B. Panigrahi, IRS (Retd.) and Mrs. Smita Panigrahi',
  'World-standard academic delivery combined with rural livelihood upliftment',
  "Dedicated focus on preventive public health, climate resilience and women's self-reliance"
];

const METRICS = [
  { value: '27+', label: 'Years of legacy' },
  { value: '10', label: 'Odisha districts' },
  { value: '200+', label: 'Villages reached' }
];

export default function AboutFounderSection() {
  return (
    <section
      id="hero-next-section"
      className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-hidden"
    >
      {/* Subtle ambient glow accents */}
      <div
        className="absolute top-12 -left-24 w-72 h-72 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-0 w-80 h-80 bg-[#193B8A]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Framed Portrait with Gold Corner Accent & Dark Navy 27+ Legacy Pill */}
          <div className="lg:col-span-5 flex justify-center px-3 sm:px-0">
            <ScrollReveal animation="fade-right" className="w-full">
              <div className="relative w-full max-w-[300px] xs:max-w-[340px] sm:max-w-[390px] mx-auto">
                {/* Top-Left Thin Gold Arch Bracket Decorative Border */}
                <div
                  className="absolute -top-3.5 -left-3.5 w-28 h-28 border-t-2 border-l-2 border-[#D6AD60] rounded-tl-[5.5rem] pointer-events-none z-10"
                  aria-hidden="true"
                />

                {/* Portrait Card — Memorial Cathedral Arch Silhouette */}
                <div className="relative w-full rounded-t-[5.5rem] rounded-b-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-[#f5efe3] aspect-[4/4.3]">
                  <Image
                    src="/images/dinabandhu-panigrahi.jpg"
                    alt="(Late) Sri Dinabandhu Panigrahi (1917–1997) — Visionary Educator from Coastal Odisha"
                    width={500}
                    height={540}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Bottom-Right Floating Dark Navy Legacy Badge */}
                <div className="animate-float-gentle absolute -bottom-4 right-2 sm:-right-5 z-20 bg-[#0B1B38] text-white px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl shadow-2xl border border-[#D6AD60]/30 flex items-center gap-3">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-[#D6AD60] leading-none">
                    <AnimatedCounter value="27+" />
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[11px] font-bold text-white">
                      Years of Legacy
                    </span>
                    <span className="block text-[10px] text-slate-300 mt-0.5">
                      Since 1999 • Bhubaneswar
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Editorial Heritage Narrative, Checklist, Metrics & Guiding Inspiration Box */}
          <div className="lg:col-span-7 space-y-5">
            <ScrollReveal animation="fade-left">
              {/* Eyebrow with gold hairline */}
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#8E6F3E] uppercase">
                  ABOUT DINABANDHU FOUNDATION
                </span>
              </div>

              {/* Serif Section Heading */}
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-[1.18] mt-2.5">
                Inspired by a Visionary Educator from Coastal Odisha
              </h2>

              {/* Main Story Paragraph */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3.5">
                Conceptualised in 1999 by{' '}
                <strong className="text-slate-900 font-semibold">
                  Mrs. Shovana Devi
                </strong>{' '}
                in memory of her late husband{' '}
                <strong className="text-slate-900 font-semibold">
                  (Late) Sri Dinabandhu Panigrahi (1917–1997)
                </strong>{' '}
                — a Commonwealth Scholar at the University of Leeds (1946) from
                Bhadrak — Dinabandhu Foundation transforms lives through formal
                technical education, vocational training and grassroots social
                welfare.
              </p>

              {/* 3 Clean Checklist Rows */}
              <ul className="space-y-2.5 pt-4">
                {HIGHLIGHTS.map((text, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              {/* Inline 3-Stat Strip */}
              <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-3 gap-4 sm:gap-8 max-w-md">
                {METRICS.map((m, idx) => (
                  <div key={idx}>
                    <span className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[#112A63] block leading-none">
                      <AnimatedCounter value={m.value} />
                    </span>
                    <span className="text-[10px] sm:text-xs text-slate-500 block mt-1.5">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Soft Slate "OUR GUIDING INSPIRATION" Ribbon-Tab Callout */}
              <div className="mt-6 bg-[#F4F6FA] rounded-r-2xl rounded-l-sm p-4 sm:p-5 border border-slate-200/70 border-l-4 border-l-[#D6AD60]">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#0B1B38] uppercase">
                    OUR GUIDING INSPIRATION
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-2">
                  Coming from an extremely humble background in the district of
                  Bhadrak, he lost his parents in early childhood — yet earned
                  two Master&apos;s degrees in Education, one from Patna
                  University and one from the University of Leeds as a British
                  Commonwealth Scholar in 1946.
                </p>
              </div>

              {/* Royal Blue Read More CTA Pill */}
              <div className="pt-5">
                <Link
                  href="/about"
                  className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs sm:text-sm px-6 py-2.5 sm:py-3 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 group"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <SectionDivider variant="slant-down" fillColor="#F4F7FB" />
    </section>
  );
}
