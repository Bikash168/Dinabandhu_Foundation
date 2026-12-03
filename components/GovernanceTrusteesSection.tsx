'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface TrusteeCard {
  initials: string;
  photo?: string;
  name: string;
  role: string;
  bio: string;
}

const TRUSTEE_CARDS: TrusteeCard[] = [
  {
    initials: 'SD',
    name: 'Mrs. Shovana Devi',
    role: 'FOUNDER',
    bio: 'Conceptualised Dinabandhu Foundation in 1999 in memory of her late husband, Sri Dinabandhu Panigrahi.'
  },
  {
    initials: 'BP',
    photo: '/images/bb-panigrahi.jpg',
    name: 'Dr. B.B. Panigrahi, IRS (Retd.)',
    role: 'TRUSTEE',
    bio: "Governing Trustee of Dinabandhu Foundation, guiding the Trust's mission and accountability."
  },
  {
    initials: 'SP',
    photo: '/images/smitarani-panigrahi.jpg',
    name: 'Mrs. Smita Panigrahi',
    role: 'TRUSTEE',
    bio: "Governing Trustee of Dinabandhu Foundation, guiding the Trust's mission and accountability."
  },
  {
    initials: 'DP',
    photo: '/images/dinabandhu-panigrahi.jpg',
    name: '(Late) Sri Dinabandhu Panigrahi',
    role: 'GUIDING INSPIRATION • 1917–1997',
    bio: 'Commonwealth Scholar, University of Leeds (1946). His legacy of community schools and adult literacy guides the Foundation.'
  }
];

export default function GovernanceTrusteesSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-hidden">
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                OUR MANAGEMENT &amp; BOARD OF TRUSTEES
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-3">
              Governed with Vision, Integrity and Accountability
            </h2>

            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] mx-auto my-4" />

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Registered under the Indian Trust Act 1882 and certified under
              Sections 12AA &amp; 80G.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Trustee Dome-Crest Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {TRUSTEE_CARDS.map((card, idx) => (
            <ScrollReveal key={card.name} animation="fade-up" delay={idx * 70} className="h-full">
              <div className="h-full bg-white rounded-t-[5.5rem] rounded-b-2xl p-6 pt-8 sm:p-7 sm:pt-9 text-center border border-slate-100 border-t-[4px] border-t-[#D6AD60] shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col items-center group">
                {/* Portrait or Navy Circular Initials Medallion with Gold Border */}
                {card.photo ? (
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-[#0F2761] border-2 border-[#D6AD60] ring-4 ring-[#D6AD60]/20 shadow-md group-hover:scale-105 group-hover:ring-[#D6AD60]/40 transition-all duration-300">
                    <Image
                      src={card.photo}
                      alt={card.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full bg-[#0F2761] border-2 border-[#D6AD60] ring-4 ring-[#D6AD60]/15 text-white font-serif text-2xl font-bold flex items-center justify-center shadow-md group-hover:scale-105 group-hover:ring-[#D6AD60]/35 transition-all duration-300">
                    {card.initials}
                  </div>
                )}

                {/* Name */}
                <h3 className="font-serif text-base sm:text-[17px] font-bold text-[#0B1B38] leading-snug mt-5 group-hover:text-[#193B8A] transition-colors">
                  {card.name}
                </h3>

                {/* Role */}
                <span className="block text-[10px] font-bold tracking-[0.14em] text-[#193B8A] uppercase mt-1.5 leading-relaxed">
                  {card.role}
                </span>

                {/* Bio */}
                <p className="text-xs text-slate-500 leading-relaxed mt-3">
                  {card.bio}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Outlined Pill CTA */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="mt-10 sm:mt-12 text-center">
            <Link
              href="/about#governance"
              className="inline-flex items-center gap-2 border border-[#193B8A]/65 hover:bg-[#193B8A] text-[#0B1B38] hover:text-white font-semibold text-xs sm:text-[13px] px-6 py-2.5 sm:py-3 rounded-full bg-white shadow-sm hover:shadow-md transition-all group"
            >
              <span>Read Our Heritage &amp; Governance</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>

      <SectionDivider variant="step-gold" fillColor="#0B1B38" accentGold />
    </section>
  );
}
