'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Heart,
  Leaf,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import { PILLARS } from '@/data/foundationData';

const PILLAR_PHOTOS: Record<
  string,
  Array<{ src: string; title: string; subtitle: string }>
> = {
  health: [
    {
      src: '/images/pillars/pillar-health.jpg',
      title: 'Community Yoga & Holistic Wellness Program',
      subtitle:
        'Mindfulness, physical well-being and daily health awareness across campus & centers',
    },
    {
      src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
      title: 'Mobile Diagnostic Clinic in Action',
      subtitle: 'Preventive doctor screenings across coastal hamlets',
    },
  ],
  environment: [
    {
      src: '/images/pillars/pillar-environment.jpg',
      title: 'Solar Clean Energy Rooftop Generation',
      subtitle:
        'Decentralized solar renewable infrastructure and clean power adoption',
    },
    {
      src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
      title: 'Youth Mangrove & Forest Afforestation',
      subtitle: 'Restoring natural cyclone protection in coastal belt',
    },
  ],
  skills: [
    {
      src: '/images/pillars/pillar-skill.jpg',
      title: 'Academic Technical Library & Higher Skill Hub',
      subtitle:
        'State-of-the-art educational infrastructure empowering students with industry knowledge',
    },
    {
      src: '/images/drive/photo_38_IMG_20250712_125403.jpg',
      title: 'Women SHG Skill & Stitching Hub',
      subtitle: 'Garment manufacturing & self-reliance training',
    },
  ],
};

function WhatWeDoContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [selectedView, setSelectedView] = useState<'all' | 'health' | 'environment' | 'skills'>(
    tabParam && ['health', 'environment', 'skills'].includes(tabParam)
      ? (tabParam as 'health' | 'environment' | 'skills')
      : 'all'
  );

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['health', 'environment', 'skills'].includes(tab)) {
      setSelectedView(tab as 'health' | 'environment' | 'skills');
    } else if (!tab) {
      setSelectedView('all');
    }
  }, [searchParams]);

  const visiblePillars =
    selectedView === 'all' ? PILLARS : PILLARS.filter((p) => p.id === selectedView);

  const tabMeta: Record<string, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
    health: { label: '01 Health', icon: Heart },
    environment: { label: '02 Environment & Sustainability', icon: Leaf },
    skills: { label: '03 Skill Development', icon: GraduationCap },
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="WHAT WE DO • DINABANDHU FOUNDATION"
        title="Empowering People. Protecting Nature. Building a Healthier Future."
        subtitle="At Dinabandhu Foundation, we believe that a healthier society, a sustainable environment, and a skilled population are the foundations of meaningful development. Our work is centred around three interconnected areas: Health, Environment, and Skill Development. Through awareness initiatives, community engagement, educational activities, and capacity-building programmes, we strive to address essential social challenges and create opportunities for lasting change."
      />

      {/* 2. Sticky Pillar Index Bar */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center py-2.5 sm:py-3 gap-2 sm:gap-3 px-2">
            <button
              type="button"
              onClick={() => setSelectedView('all')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                selectedView === 'all'
                  ? 'bg-[#0B1B38] text-[#D6AD60] shadow-lg border border-[#D6AD60]/50 scale-[1.03]'
                  : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:bg-blue-50'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>All 3 Pillars</span>
            </button>

            {PILLARS.map((p) => {
              const isActive = selectedView === p.id;
              const meta = tabMeta[p.id];
              const Icon = meta.icon;

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedView(p.id as 'health' | 'environment' | 'skills')}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                    isActive
                      ? 'bg-[#193B8A] text-white shadow-lg shadow-[#193B8A]/25 scale-[1.03]'
                      : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:bg-blue-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D6AD60]' : 'text-[#193B8A]'}`} />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Pillars + 8 Focus Areas Each (All 3 rendered sequentially in 'all' view) */}
      {visiblePillars.map((pillar, pIndex) => {
        const isHealth = pillar.id === 'health';
        const isEnv = pillar.id === 'environment';
        const activePhotos = PILLAR_PHOTOS[pillar.id] || PILLAR_PHOTOS.health;
        const sectionBg =
          pIndex % 2 === 0
            ? 'bg-[#F4F7FB] bg-texture-grid-light'
            : 'bg-white bg-texture-dots-light';

        const cardShapeClass = isHealth
          ? 'rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-sm border-l-4 border-l-[#193B8A]'
          : isEnv
          ? 'rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm border-l-4 border-l-[#D6AD60]'
          : 'rounded-2xl rounded-tr-none border-t-[3px] border-t-[#193B8A]';

        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`py-14 sm:py-20 ${sectionBg} border-b border-slate-200/70`}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10 sm:space-y-12">
              {/* Pillar Spotlight Shell */}
              <ScrollReveal animation="zoom-in">
                <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 border-t-[3px] border-t-[#D6AD60] shadow-[0_12px_35px_-12px_rgba(11,27,56,0.1)]">
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-slate-100">
                    <div className="space-y-1.5">
                      <span className="text-[10px] sm:text-xs font-mono font-bold text-[#9A7B3E] uppercase tracking-[0.16em] bg-[#FFF8EB] px-3 py-1 rounded-full border border-[#D6AD60]/40 inline-block">
                        PILLAR {pillar.pillarNumber}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] mt-2">
                        {pillar.name}
                      </h2>
                      <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mt-1 leading-relaxed">
                        {pillar.shortDesc}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                      <Link
                        href="/get-involved"
                        className="btn-shine flex-1 sm:flex-none text-center bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition shadow-md"
                      >
                        Support This Pillar
                      </Link>
                      <Link
                        href="/csr-partnerships"
                        className="flex-1 sm:flex-none text-center bg-white hover:bg-blue-50 text-[#0B1B38] font-semibold text-xs px-5 py-2.5 rounded-full border border-[#193B8A]/50 transition"
                      >
                        CSR Collaboration
                      </Link>
                    </div>
                  </div>

                  {/* OUR MISSION & OUR VISION */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-6 sm:pt-8">
                    <div className="bg-[#F4F7FB] p-5 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-slate-200 border-l-4 border-l-[#193B8A] shadow-sm">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#193B8A] block mb-1.5">
                        OUR MISSION
                      </span>
                      <p className="text-xs sm:text-sm text-[#0B1B38] font-medium leading-relaxed">
                        {pillar.mission}
                      </p>
                    </div>
                    <div className="bg-[#F4F7FB] p-5 rounded-tr-2xl rounded-bl-2xl rounded-tl-sm rounded-br-sm border border-slate-200 border-l-4 border-l-[#D6AD60] shadow-sm">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block mb-1.5">
                        OUR VISION
                      </span>
                      <p className="text-xs sm:text-sm text-[#0B1B38] font-medium leading-relaxed">
                        {pillar.vision}
                      </p>
                    </div>
                  </div>

                  {/* Field Action Documentation Photos */}
                  <div className="pt-6 sm:pt-8 border-t border-slate-100 mt-6 sm:mt-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0B1B38]">
                        Field Documentation: {pillar.name}
                      </span>
                      <Link
                        href="/media?tab=gallery"
                        className="text-xs font-bold text-[#8E6F3E] hover:text-[#0B1B38] flex items-center gap-1"
                      >
                        <span>View Gallery</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      {activePhotos.map((photo, i) => (
                        <div
                          key={i}
                          className="group bg-[#F4F7FB] rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition"
                        >
                          <div className="relative aspect-[16/9] w-full bg-[#0B1B38] overflow-hidden">
                            <Image
                              src={photo.src}
                              alt={photo.title}
                              fill
                              sizes="(max-width: 640px) 100vw, 50vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="font-serif font-bold text-[#0B1B38] text-xs sm:text-sm group-hover:text-[#193B8A] transition-colors">
                              {photo.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {photo.subtitle}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* 8 Focus Areas Grid for this Pillar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {pillar.focusAreas.map((fa, idx) => (
                  <ScrollReveal
                    key={`${pillar.id}-${fa.number}`}
                    animation="fade-up"
                    delay={idx * 45}
                    className="h-full"
                  >
                    <div
                      className={`bg-white hover:bg-[#F4F7FB]/80 ${cardShapeClass} p-5 sm:p-6 border border-slate-200/80 hover:border-[#193B8A]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full group`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-[#193B8A] uppercase tracking-widest bg-[#EEF4FF] px-2.5 py-0.5 rounded-full">
                            FOCUS AREA {fa.number}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[#D6AD60]" />
                        </div>

                        <h3 className="font-serif text-base font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                          {fa.title}
                        </h3>

                        <p className="text-xs text-slate-500 leading-relaxed">
                          {fa.tagline}
                        </p>

                        <div className="pt-2.5 border-t border-slate-100">
                          <ul className="space-y-1.5 text-xs text-slate-700">
                            {fa.initiatives.map((item, iIdx) => (
                              <li key={iIdx} className="flex items-start gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* 4. Bottom CTA Banner - Partner With Dinabandhu Foundation */}
      <section className="py-12 sm:py-16 bg-white bg-texture-dots-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="p-6 sm:p-10 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-2xl text-white flex flex-col lg:flex-row justify-between items-center gap-6 shadow-2xl border border-white/15 border-l-4 border-l-[#D6AD60] relative overflow-hidden">
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div className="text-center lg:text-left relative z-10 max-w-2xl space-y-2">
                <span className="text-[10px] sm:text-xs text-[#D6AD60] font-bold uppercase tracking-[0.18em] block">
                  COLLABORATE WITH US
                </span>
                <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  Partner With Dinabandhu Foundation
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Join our mission across Health, Environment &amp; Sustainability,
                  and Skill Development to create measurable, lasting change in
                  communities.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 relative z-10 flex-shrink-0">
                <Link
                  href="/get-involved"
                  className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#e3be74] text-[#0B1B38] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg transition-all"
                >
                  <span>Get Involved</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-full border border-white/25 transition-all"
                >
                  <span>About Us</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default function WhatWeDoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0B1B38] text-sm font-medium">
          Loading focus areas...
        </div>
      }
    >
      <WhatWeDoContent />
    </Suspense>
  );
}
