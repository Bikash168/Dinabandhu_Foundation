'use client';

import React from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  GraduationCap,
  Leaf,
  Check,
  ArrowRight,
  LucideIcon
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface FocusCard {
  number: string;
  title: string;
  description: string;
  items: string[];
  href: string;
  icon: LucideIcon;
  topBorderClass: string;
  iconBgClass: string;
  shapeClass: string;
}

const FOCUS_CARDS: FocusCard[] = [
  {
    number: '01',
    title: 'Health & Community Well-being',
    description:
      'Promoting community health awareness, preventive care, maternal-child health, clean drinking water and sanitation drives across rural hamlets.',
    items: [
      'Community Health Awareness',
      'Preventive Healthcare',
      'Nutrition & Food Security',
      'Sanitation & Hygiene'
    ],
    href: '/what-we-do?tab=health',
    icon: HeartPulse,
    topBorderClass: 'border-t-[#193B8A]',
    iconBgClass: 'bg-[#193B8A]',
    shapeClass: 'rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-lg rounded-bl-lg'
  },
  {
    number: '02',
    title: 'Education & Skill Development',
    description:
      'Industry-aligned vocational certifications, digital literacy and entrepreneurship training — alongside higher technical education through Trident Academy of Technology.',
    items: [
      'Vocational & Technical Training',
      'Digital Literacy',
      'Entrepreneurship Development',
      'Youth Skill Enhancement'
    ],
    href: '/what-we-do?tab=skills',
    icon: GraduationCap,
    topBorderClass: 'border-t-[#D6AD60]',
    iconBgClass: 'bg-[#0B1B38]',
    shapeClass: 'rounded-t-[2.75rem] rounded-b-xl'
  },
  {
    number: '03',
    title: 'Environment & Sustainability',
    description:
      'Safeguarding nature through climate action, native afforestation, watershed management, renewable energy adoption and waste reduction.',
    items: [
      'Environmental Conservation',
      'Climate Change Awareness',
      'Tree Plantation Initiatives',
      'Waste Management & Recycling'
    ],
    href: '/what-we-do?tab=environment',
    icon: Leaf,
    topBorderClass: 'border-t-[#193B8A]',
    iconBgClass: 'bg-[#193B8A]',
    shapeClass: 'rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-lg rounded-br-lg'
  }
];

export default function CoreFocusAreasSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
      <div
        className="absolute -top-24 right-1/4 w-96 h-96 bg-[#193B8A]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 left-1/4 w-80 h-80 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                CORE FOCUS AREAS
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-3">
              Three Areas. One Purpose: Healthier, Greener, Skilled Communities
            </h2>

            <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto my-4" />

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              We believe that a healthier society, a sustainable environment and
              a skilled population are the foundations of meaningful
              development.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Equal-Height Focus Area Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto">
          {FOCUS_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal
                key={card.number}
                animation="fade-up"
                delay={idx * 80}
                className="h-full"
              >
                <div
                  className={`h-full bg-white ${card.shapeClass} p-6 sm:p-7 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] border border-slate-100 border-t-[3px] ${card.topBorderClass} hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group`}
                >
                  <div>
                    {/* Top Row: Icon Box + Oversized Pale Number */}
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-11 h-11 rounded-xl ${card.iconBgClass} text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-serif text-4xl font-bold text-slate-100 select-none leading-none">
                        {card.number}
                      </span>
                    </div>

                    {/* Card Heading */}
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] mt-5 leading-snug group-hover:text-[#193B8A] transition-colors">
                      {card.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-xs text-slate-500 leading-relaxed mt-2.5">
                      {card.description}
                    </p>

                    {/* Gold Checkmark Focus List */}
                    <ul className="space-y-2 mt-5 text-[11px] sm:text-xs text-slate-700">
                      {card.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#B69148] flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-5 mt-3">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#8E6F3E] hover:text-[#0B1B38] transition-colors group/link"
                    >
                      <span>Explore this area</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <SectionDivider variant="curve-convex" fillColor="#ffffff" />
    </section>
  );
}
