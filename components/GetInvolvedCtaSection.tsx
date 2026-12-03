'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  HeartHandshake,
  Handshake,
  HandCoins,
  Building2,
  LucideIcon
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface ActionCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: LucideIcon;
}

const ACTION_CARDS: ActionCard[] = [
  {
    title: 'Volunteer With Us',
    description:
      'Join our field teams, youth skilling workshops and community drives, or apply for an internship on the ground.',
    ctaLabel: 'Become a volunteer',
    href: '/get-involved?type=volunteer',
    icon: HeartHandshake
  },
  {
    title: 'Partner With Us',
    description:
      'Collaborate on research and grassroots programmes, or build a long-term partnership across our 10-district network.',
    ctaLabel: 'Explore partnerships',
    href: '/get-involved?type=collaborate',
    icon: Handshake
  },
  {
    title: 'Support Our Mission',
    description:
      'Corporate CSR partners and donors contribute through a 12AA & 80G certified trust with transparent fund execution.',
    ctaLabel: 'Support our work',
    href: '/csr-partnerships',
    icon: HandCoins
  },
  {
    title: 'Contact Our Team',
    description:
      'Questions about programmes, partnerships or volunteering? Reach our Bhubaneswar team Mon–Sat, 10:00 AM – 6:00 PM IST.',
    ctaLabel: 'Get in touch',
    href: '/contact',
    icon: Building2
  }
];

export default function GetInvolvedCtaSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#0B1B38] text-white relative overflow-hidden">
      {/* Background Photo with Deep Navy Translucent Filter */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-environment.jpg"
          alt="Dinabandhu Foundation Solar Clean Energy Infrastructure"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B38]/90 via-[#0E2246]/80 to-[#0B1B38]/95" />
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Centered Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                GET INVOLVED TODAY
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white leading-tight mt-3">
              If You Believe in This Dream, Come Walk With Us
            </h2>

            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#3B82F6] mx-auto my-4" />

            <p className="text-xs sm:text-sm text-slate-200/85 leading-relaxed max-w-xl mx-auto">
              Whether you want to volunteer, partner as a corporate CSR donor,
              collaborate on research or intern on the ground — there is a
              meaningful role for you.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Frosted Navy Glass Action Cards — Diagonal Shield Silhouettes */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {ACTION_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={card.title} animation="fade-up" delay={idx * 70} className="h-full">
                <Link
                  href={card.href}
                  className="h-full bg-[#152647]/80 backdrop-blur-md border border-white/15 rounded-tl-xl rounded-tr-[2.75rem] rounded-bl-[2.75rem] rounded-br-md p-6 text-left hover:border-[#D6AD60]/55 hover:-translate-y-1.5 transition-all duration-300 shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold text-white mt-5 group-hover:text-[#D6AD60] transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-xs text-slate-300/90 leading-relaxed mt-2.5">
                      {card.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#D6AD60] group-hover:text-white mt-5 transition-colors">
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom White CSR Partnership Banner — Ribbon Architectural Cut */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="mt-10 sm:mt-12 max-w-5xl mx-auto bg-white rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-xl p-6 sm:p-8 lg:p-10 shadow-2xl border-l-4 border-l-[#D6AD60]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#9A7B3E] uppercase">
                    SECTION 12AA &amp; 80G CERTIFIED APEX BODY
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38] leading-snug pt-0.5">
                  Partner With Dinabandhu Foundation for CSR &amp; Grassroots
                  Programs
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-2xl">
                  As a registered trust under the Indian Trust Act 1882, we
                  ensure transparent, accountable and high-impact deployment of
                  corporate CSR funds across health, environment, education and
                  skill development in Odisha.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 items-stretch lg:items-end justify-center">
                <Link
                  href="/csr-partnerships"
                  className="btn-shine inline-flex items-center justify-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs sm:text-[13px] px-5 sm:px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all sm:whitespace-nowrap text-center group"
                >
                  <span>Explore CSR Collaboration</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/get-involved"
                  className="inline-flex items-center justify-center border border-[#193B8A]/50 hover:border-[#193B8A] hover:bg-blue-50 text-[#0B1B38] font-semibold text-xs sm:text-[13px] px-5 sm:px-6 py-2.5 rounded-full transition-all sm:whitespace-nowrap text-center"
                >
                  Volunteer / Internship
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <SectionDivider variant="wave" fillColor="#F4F7FB" />
    </section>
  );
}
