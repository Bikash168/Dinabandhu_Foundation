'use client';

import React from 'react';
import {
  Binoculars,
  Target,
  Scale,
  HeartHandshake,
  Sprout,
  BookOpenCheck,
  LucideIcon
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface CoreValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const CORE_VALUES: CoreValueItem[] = [
  {
    title: 'Transparency & Accountability',
    description:
      'Transparent, accountable and high-impact deployment of every fund entrusted to us.',
    icon: Scale
  },
  {
    title: 'Inclusive Progress',
    description:
      'Equal access to world-standard opportunities for rural women, tribal youth and underprivileged segments.',
    icon: HeartHandshake
  },
  {
    title: 'Sustainability',
    description:
      'Climate action, native afforestation and green skills that keep progress lasting.',
    icon: Sprout
  },
  {
    title: 'Empowerment Through Learning',
    description:
      'Education and skills that turn potential into dignified, steady livelihoods.',
    icon: BookOpenCheck
  }
];

export default function MissionVisionSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#0B1B38] bg-texture-dark-grid text-white relative overflow-hidden">
      {/* Subtle Grain & Radial Glows matching reference screenshot */}
      <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      <div
        className="animate-float-gentle absolute -top-24 -right-24 w-96 h-96 bg-[#1E40AF]/25 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="animate-float-gentle absolute -bottom-24 -left-24 w-96 h-96 bg-[#D6AD60]/12 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                MISSION &amp; VISION
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white leading-tight mt-3">
              What Drives Everything We Do
            </h2>

            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#3B82F6] mx-auto my-4" />
          </div>
        </ScrollReveal>

        {/* Top 2 Vision & Mission Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Card 1: Our Vision — Swept Left-Wing Silhouette */}
          <ScrollReveal animation="fade-up" delay={60}>
            <div className="h-full bg-[#152544]/80 backdrop-blur-md border border-white/15 rounded-tl-[3rem] rounded-br-xl rounded-tr-2xl rounded-bl-[3rem] p-6 sm:p-8 shadow-xl hover:border-[#D6AD60]/60 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <Binoculars className="w-5 h-5" />
              </div>

              <div className="flex items-center gap-2.5 mt-6">
                <span className="w-5 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#D6AD60] uppercase">
                  OUR VISION
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-[1.35rem] font-bold text-white leading-snug mt-2">
                A Developed Odisha by 2036 and a Viksit Bharat by 2047
              </h3>

              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mt-3">
                A dream that will not come true through buildings and roads
                alone — but through people, and especially through young people
                who are skilled, confident and ready to lead.
              </p>
            </div>
          </ScrollReveal>

          {/* Card 2: Our Mission — Mirror Right-Wing Silhouette */}
          <ScrollReveal animation="fade-up" delay={140}>
            <div className="h-full bg-[#152544]/80 backdrop-blur-md border border-white/15 rounded-tr-[3rem] rounded-bl-xl rounded-tl-2xl rounded-br-[3rem] p-6 sm:p-8 shadow-xl hover:border-[#D6AD60]/60 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                <Target className="w-5 h-5" />
              </div>

              <div className="flex items-center gap-2.5 mt-6">
                <span className="w-5 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#D6AD60] uppercase">
                  OUR MISSION
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-[1.35rem] font-bold text-white leading-snug mt-2">
                Bridging World-Standard Education with Grassroots Empowerment
              </h3>

              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mt-3">
                Nurturing healthy communities, resilient ecosystems and skilled
                lives across Health, Environment and Skill Development — with
                technical education, vocational training and community welfare.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom 4 Core Values */}
        <div className="mt-12 sm:mt-16 max-w-4xl mx-auto">
          <ScrollReveal animation="fade-up" delay={180}>
            <p className="text-center text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#D6AD60] uppercase mb-8">
              OUR CORE VALUES
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <ScrollReveal key={val.title} animation="fade-up" delay={200 + idx * 60}>
                  <div className="group p-4 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-[#D6AD60]/40 transition-all duration-300 h-full">
                    <div className="w-9 h-9 rounded-lg rotate-45 bg-[#1D4ED8] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform mt-1 ml-1">
                      <Icon className="w-4 h-4 -rotate-45" />
                    </div>
                    <h4 className="font-serif text-sm sm:text-[15px] font-bold text-white leading-snug mt-5">
                      {val.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-300/85 leading-relaxed mt-2">
                      {val.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider variant="wave" fillColor="#1B3A86" />
    </section>
  );
}
