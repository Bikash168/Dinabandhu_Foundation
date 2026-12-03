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
  ArrowRight
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import { PILLARS } from '@/data/foundationData';

function WhatWeDoContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'health';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['health', 'environment', 'skills'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const currentPillar = PILLARS.find((p) => p.id === activeTab) || PILLARS[0];

  const pillarPhotos: Record<
    string,
    Array<{ src: string; title: string; subtitle: string }>
  > = {
    health: [
      {
        src: '/images/pillars/pillar-health.jpg',
        title: 'Community Yoga & Holistic Wellness Program',
        subtitle:
          'Mindfulness, physical well-being and daily health awareness across campus & centers'
      },
      {
        src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
        title: 'Mobile Diagnostic Clinic in Action',
        subtitle: 'Preventive doctor screenings across coastal hamlets'
      }
    ],
    environment: [
      {
        src: '/images/pillars/pillar-environment.jpg',
        title: 'Solar Clean Energy Rooftop Generation',
        subtitle:
          'Decentralized solar renewable infrastructure and clean power adoption'
      },
      {
        src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
        title: 'Youth Mangrove & Forest Afforestation',
        subtitle: 'Restoring natural cyclone protection in coastal belt'
      }
    ],
    skills: [
      {
        src: '/images/pillars/pillar-skill.jpg',
        title: 'Academic Technical Library & Higher Skill Hub',
        subtitle:
          'State-of-the-art educational infrastructure empowering students with industry knowledge'
      },
      {
        src: '/images/drive/photo_38_IMG_20250712_125403.jpg',
        title: 'Women SHG Skill & Stitching Hub',
        subtitle: 'Garment manufacturing & self-reliance training'
      }
    ]
  };

  const activePhotos = pillarPhotos[activeTab] || pillarPhotos.health;

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="WHAT WE DO • 24 FOCUS TRACKS"
        title="Empowering People. Protecting Nature. Building a Healthier Future."
        subtitle="At Dinabandhu Foundation, we believe that a healthier society, a sustainable environment, and a skilled population are the foundations of meaningful development. Our work is centred around three interconnected pillars across 24 specialized grassroots focus areas."
      />

      {/* 2. Interactive Pillar Selector Tabs */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center py-2.5 sm:py-3 gap-2 sm:gap-4 px-2">
            {PILLARS.map((p) => {
              const isActive = activeTab === p.id;
              const isHealth = p.id === 'health';
              const isEnv = p.id === 'environment';
              const Icon = isHealth ? Heart : isEnv ? Leaf : GraduationCap;

              let activeColorClasses = '';
              if (isActive) {
                if (isHealth)
                  activeColorClasses =
                    'bg-[#193B8A] text-white shadow-lg shadow-[#193B8A]/25 scale-105';
                else if (isEnv)
                  activeColorClasses =
                    'bg-[#0B1B38] text-[#D6AD60] shadow-lg border border-[#D6AD60]/40 scale-105';
                else
                  activeColorClasses =
                    'bg-[#0504A5] text-white shadow-lg shadow-[#0504A5]/25 scale-105';
              } else {
                activeColorClasses =
                  'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:bg-blue-50';
              }

              return (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(p.id)}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 ${activeColorClasses}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>
                    Pillar {p.pillarNumber}: {p.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Pillar Spotlight in Asymmetric Curved Shell */}
      <section className="py-10 sm:py-14 bg-[#F4F7FB] bg-texture-grid-light border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="zoom-in">
            <div className="bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 border-t-[3px] border-t-[#D6AD60] shadow-[0_12px_35px_-12px_rgba(11,27,56,0.1)]">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-slate-100">
                <div className="space-y-1.5">
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-[#9A7B3E] uppercase tracking-[0.16em] bg-[#FFF8EB] px-3 py-1 rounded-full border border-[#D6AD60]/40 inline-block">
                    PILLAR {currentPillar.pillarNumber} SPECIFICATION
                  </span>
                  <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#0B1B38] mt-2">
                    {currentPillar.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mt-1 leading-relaxed">
                    {currentPillar.shortDesc}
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

              {/* Mission & Vision in Swept Scallop Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-6 sm:pt-8">
                <div className="bg-[#F4F7FB] p-5 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-slate-200 border-l-4 border-l-[#193B8A] shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#193B8A] block mb-1.5">
                    OUR MISSION
                  </span>
                  <p className="text-xs sm:text-sm text-[#0B1B38] font-medium leading-relaxed">
                    {currentPillar.mission}
                  </p>
                </div>
                <div className="bg-[#F4F7FB] p-5 rounded-tr-2xl rounded-bl-2xl rounded-tl-sm rounded-br-sm border border-slate-200 border-l-4 border-l-[#D6AD60] shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block mb-1.5">
                    OUR VISION
                  </span>
                  <p className="text-xs sm:text-sm text-[#0B1B38] font-medium leading-relaxed">
                    {currentPillar.vision}
                  </p>
                </div>
              </div>

              {/* Real Field Action Photos for This Pillar */}
              <div className="pt-6 sm:pt-8 border-t border-slate-100 mt-6 sm:mt-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B1B38]">
                    Live Documentation: {currentPillar.name} in Action
                  </span>
                  <Link
                    href="/media?tab=gallery"
                    className="text-xs font-bold text-[#8E6F3E] hover:text-[#0B1B38] flex items-center gap-1"
                  >
                    <span>View More in Gallery</span>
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
        </div>
      </section>

      {/* 4. 8 Focus Areas with Distinct Pillar-Specific Shapes */}
      <section className="py-12 sm:py-20 bg-white bg-texture-dots-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10 sm:mb-14">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  GROUND LEVEL INTERVENTIONS
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] tracking-tight">
                8 Dedicated Focus Areas Under {currentPillar.name}
              </h3>
              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-500">
                Each focus area features structured community campaigns, trained
                local volunteers, and measurable grassroots impact.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {currentPillar.focusAreas.map((fa, idx) => {
              const isHealth = activeTab === 'health';
              const isEnv = activeTab === 'environment';

              const shapeClass = isHealth
                ? 'rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-sm border-l-4 border-l-[#193B8A]'
                : isEnv
                ? 'rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm border-l-4 border-l-[#D6AD60]'
                : 'rounded-2xl rounded-tr-none border-t-[3px] border-t-[#193B8A]';

              return (
                <ScrollReveal
                  key={fa.number}
                  animation="fade-up"
                  delay={idx * 50}
                  className="h-full"
                >
                  <div
                    className={`bg-white hover:bg-[#F4F7FB]/70 ${shapeClass} p-5 sm:p-6 border border-slate-200/80 hover:border-[#193B8A]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full group`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-[#193B8A] uppercase tracking-widest bg-[#EEF4FF] px-2.5 py-0.5 rounded-full">
                          FOCUS {fa.number}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#D6AD60]" />
                      </div>

                      <h4 className="font-serif text-base font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                        {fa.title}
                      </h4>

                      <p className="text-xs text-slate-500 italic">
                        {fa.tagline}
                      </p>

                      <div className="pt-2.5 border-t border-slate-100">
                        <span className="text-[10px] font-bold text-[#9A7B3E] uppercase tracking-wider block mb-1.5">
                          Key Activities:
                        </span>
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
              );
            })}
          </div>

          {/* Bottom Switcher Navigation */}
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-2xl text-white flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 shadow-xl border border-white/15 border-l-4 border-l-[#D6AD60] relative overflow-hidden">
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div className="text-center sm:text-left relative z-10">
                <span className="text-[10px] sm:text-xs text-[#D6AD60] font-bold uppercase tracking-[0.16em] block">
                  EXPLORE ANOTHER PILLAR
                </span>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">
                  Discover our work across all 3 developmental dimensions.
                </p>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                {PILLARS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActiveTab(p.id);
                      window.scrollTo({ top: 250, behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      activeTab === p.id
                        ? 'bg-[#D6AD60] text-[#0B1B38] shadow-md scale-105'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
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
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-slate-500 text-sm">
          Loading focus areas...
        </div>
      }
    >
      <WhatWeDoContent />
    </Suspense>
  );
}
