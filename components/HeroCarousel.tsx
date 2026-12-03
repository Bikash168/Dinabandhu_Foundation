'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface HeroSlide {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    number: '01',
    title: 'Health',
    subtitle: 'PREVENTIVE & GRASSROOTS',
    description:
      'Community health awareness, preventive care, maternal-child health, clean drinking water and sanitation across rural hamlets.',
    metricValue: '10,000+',
    metricLabel: 'Lives impacted',
    ctaLabel: 'Explore Health',
    href: '/what-we-do?tab=health',
    image: '/images/hero/hero-health.jpg',
    imageAlt: 'Community Yoga, Meditation and Holistic Health Session'
  },
  {
    number: '02',
    title: 'Environment',
    subtitle: 'CLIMATE & CLEAN ENERGY',
    description:
      'Safeguarding ecosystems through rooftop solar energy adoption, native afforestation, watershed conservation and climate resilience.',
    metricValue: '25,000+',
    metricLabel: 'Saplings & green action',
    ctaLabel: 'Explore Environment',
    href: '/what-we-do?tab=environment',
    image: '/images/hero/hero-environment.jpg',
    imageAlt: 'Rooftop Solar Renewable Energy Array and Climate Action'
  },
  {
    number: '03',
    title: 'Skill Development',
    subtitle: 'LIVELIHOOD & SKILLING',
    description:
      'Empowering Odisha youth and women with industry-aligned technical education, vocational certifications and sustainable green skills.',
    metricValue: '2,000+',
    metricLabel: 'Youth trained in green skills',
    ctaLabel: 'Explore Skill Development',
    href: '/what-we-do?tab=skills',
    image: '/images/hero/hero-skill.jpg',
    imageAlt: 'Students in Technical Academic Library and Skill Development Hub'
  }
];

const SLIDE_DURATION_MS = 5500;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handleScrollExplore = () => {
    const nextSection = document.getElementById('hero-next-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full min-h-[580px] sm:min-h-[620px] lg:min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden bg-[#0B1B38] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Full-Bleed Image Carousel */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.number}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                sizes="100vw"
                priority={idx === 0}
                className={`object-cover object-center ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Lightened Deep Navy Filter Overlays + subtle grain texture */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B38]/75 via-[#0F2347]/45 to-[#0B1B38]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B38]/70 via-transparent to-[#0B1B38]/20" />
        <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 flex-1 flex items-center py-8 sm:py-12 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Column: Eyebrow, Serif Display Heading, Intro & Dual Pill CTAs */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-[#D6AD60]/40 bg-[#0B1B38]/60 backdrop-blur-md text-[9px] xs:text-[10px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.16em] text-slate-100 uppercase shadow-sm max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6AD60] flex-shrink-0" />
              <span className="truncate">DINABANDHU FOUNDATION • EST. 1999 • BHUBANESWAR, ODISHA</span>
            </div>

            <h1 className="font-serif text-[1.75rem] xs:text-3xl sm:text-4xl lg:text-[3rem] xl:text-[3.5rem] font-bold tracking-tight text-white leading-[1.14] drop-shadow-md">
              Nurturing Healthy Communities,{' '}
              <span className="text-[#D6AD60]">Resilient Ecosystems</span> &amp;
              Skilled Lives
            </h1>

            <p className="text-xs xs:text-sm sm:text-base lg:text-[16px] text-slate-100 max-w-xl font-normal leading-relaxed drop-shadow-sm">
              Founded by Mrs. Shovana Devi in memory of (Late) Sri Dinabandhu
              Panigrahi, Dinabandhu Foundation bridges world-standard education
              with grassroots socio-economic empowerment across Health,
              Environment and Skill Development in Odisha.
            </p>

            <div className="pt-1 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-4">
              <Link
                href="/what-we-do"
                className="btn-shine inline-flex items-center justify-center gap-2 bg-[#D6AD60] hover:bg-[#c89d4c] text-[#0B1B38] font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-lg hover:shadow-[#D6AD60]/30 transition-all transform hover:-translate-y-0.5 active:scale-95 text-xs sm:text-sm group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/get-involved"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/60 hover:border-white backdrop-blur-sm transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm"
              >
                <span>Get Involved</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Dynamic Frosted Glass Pillar Card + Floating White Seal */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full pt-6 sm:pt-8 lg:pt-0">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Circular White Seal Stamp Overlapping Top-Right */}
              <div
                className="absolute -top-6 right-2 sm:-top-9 sm:-right-5 z-20 w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-2xl border border-white/80 flex items-center justify-center p-1"
                aria-hidden="true"
              >
                {/* Gently orbiting circular text ring around SDG logo */}
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 w-full h-full pointer-events-none animate-spin-slow"
                >
                  <defs>
                    <path
                      id="heroSealTextPath"
                      d="M 60, 60 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                    />
                  </defs>
                  <text
                    fill="#1e293b"
                    fontSize="7.4"
                    fontWeight="700"
                    letterSpacing="2.1"
                  >
                    <textPath href="#heroSealTextPath" startOffset="0%">
                      DINABANDHU FOUNDATION • EST. 1999 • ODISHA •
                    </textPath>
                  </text>
                </svg>

                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Dinabandhu Foundation Seal"
                    width={56}
                    height={56}
                    className="object-contain w-full h-full"
                    priority
                  />
                </div>
              </div>

              {/* Frosted Glass Pillar Preview Card synced to active slide — swept shield silhouette */}
              <div className="relative z-10 bg-[#182644]/65 backdrop-blur-xl border border-white/15 rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-2xl rounded-bl-md p-6 sm:p-8 shadow-2xl transition-all duration-500">
                <div className="space-y-1.5 pr-12 sm:pr-10">
                  <span className="text-xs font-mono font-semibold text-[#D6AD60] tracking-widest block">
                    {currentSlide.number} / 0{HERO_SLIDES.length}
                  </span>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {currentSlide.title}
                  </h2>

                  <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-sky-300 uppercase">
                    {currentSlide.subtitle}
                  </p>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-slate-200/90 leading-relaxed min-h-[3.75rem]">
                  {currentSlide.description}
                </p>

                <div className="my-5 border-t border-white/15" />

                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#D6AD60] tracking-tight">
                    {currentSlide.metricValue}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300">
                    {currentSlide.metricLabel}
                  </span>
                </div>

                <div className="mt-4">
                  <Link
                    href={currentSlide.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white border-b border-[#D6AD60] pb-1 hover:text-[#D6AD60] transition-colors group"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Carousel Tabs + Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 pb-5 sm:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          {/* 3 Slide Switcher Tabs with Gold Active Line */}
          <div
            className="grid grid-cols-3 gap-2.5 sm:gap-8 w-full sm:max-w-2xl"
            role="tablist"
            aria-label="Hero Focus Areas Carousel"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="text-left group focus:outline-none"
                >
                  {/* Top Progress Track */}
                  <div className="w-full h-[2px] bg-white/20 rounded-full overflow-hidden mb-2.5">
                    <div
                      className={`h-full bg-[#D6AD60] transition-all duration-500 ${
                        isActive ? 'w-2/3 sm:w-3/4 opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </div>
                  <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] xs:text-[11px] sm:text-xs truncate">
                    <span
                      className={`font-mono font-bold ${
                        isActive ? 'text-[#D6AD60]' : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {slide.number}
                    </span>
                    <span
                      className={`font-medium truncate transition-colors ${
                        isActive ? 'text-white font-semibold' : 'text-slate-300/80 group-hover:text-white'
                      }`}
                    >
                      {slide.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Scroll To Explore Mouse Cue */}
          <button
            type="button"
            onClick={handleScrollExplore}
            className="hidden sm:inline-flex items-center gap-2.5 text-[10px] tracking-[0.22em] text-slate-300 hover:text-white uppercase transition-colors flex-shrink-0 focus:outline-none"
          >
            <span className="w-5 h-8 rounded-full border border-white/40 flex justify-center pt-1.5">
              <span className="w-1 h-1.5 rounded-full bg-white/80 animate-bounce" />
            </span>
            <span>SCROLL TO EXPLORE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
