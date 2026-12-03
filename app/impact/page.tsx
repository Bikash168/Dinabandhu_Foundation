'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Award,
  Sun,
  Droplets,
  Recycle,
  Sprout,
  Scale,
  ArrowRight,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import AnimatedCounter from '@/components/AnimatedCounter';

const IMPACT_STATS = [
  { value: '2,000+', label: 'YOUTH SKILLED IN ODISHA', animate: true },
  { value: '4 Core Pillars', label: 'UN SDG ALIGNMENT', animate: false },
  { value: '2036', label: 'DEVELOPED ODISHA VISION', animate: false },
  { value: '2047', label: 'VIKSIT BHARAT MILESTONE', animate: false },
];

const GREEN_SKILL_AREAS = [
  {
    label: 'Clean Energy',
    icon: Sun,
    shape: 'rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm',
  },
  {
    label: 'Water Conservation',
    icon: Droplets,
    shape: 'rounded-tr-2xl rounded-bl-2xl rounded-tl-sm rounded-br-sm',
  },
  {
    label: 'Waste Management',
    icon: Recycle,
    shape: 'rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm',
  },
  {
    label: 'Earth-Friendly Farming',
    icon: Sprout,
    shape: 'rounded-tr-2xl rounded-bl-2xl rounded-tl-sm rounded-br-sm',
  },
  {
    label: 'Gender Equity',
    icon: Scale,
    shape: 'rounded-t-2xl rounded-b-lg',
  },
];

const IMPACT_SDGS = [
  {
    sdg: 'SDG 1',
    title: 'Zero Poverty (SDG 1)',
    description:
      'Equipping youth with market-relevant skills that lead to steady, honest livelihoods.',
    color: '#E5243B',
  },
  {
    sdg: 'SDG 10',
    title: 'Reduced Inequalities (SDG 10)',
    description:
      'Ensuring rural youth, women, and underserved communities receive equal opportunities.',
    color: '#DD1367',
  },
  {
    sdg: 'SDG 3',
    title: 'Good Health & Well-Being (SDG 3)',
    description:
      'Empowering families to build safer, cleaner, healthier, and happier lives.',
    color: '#4C9F38',
  },
  {
    sdg: 'SDG 13',
    title: 'Climate Action (SDG 13)',
    description:
      'Inspiring young stewards to protect the soil, water, and ecosystems we all depend on.',
    color: '#3F7E44',
  },
];

const MARQUEE_ITEMS = [
  '✦ GREEN LIVELIHOODS',
  '✦ RURAL YOUTH EMPOWERMENT',
  '✦ CLEAN SOLAR ENERGY',
  '✦ WATER STEWARDSHIP',
  '✦ ZERO WASTE COMMUNITIES',
  '✦ REGENERATIVE AGRICULTURE',
  '✦ WOMEN LEADERSHIP',
  '✦ DEVELOPED ODISHA 2036',
  '✦ VIKSIT BHARAT 2047',
  '✦ UN SUSTAINABLE DEVELOPMENT GOALS',
];

export default function ImpactPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'green-skills' | 'health' | 'women'
  >('all');

  const stories = [
    {
      category: 'green-skills',
      name: 'Ranjan Barik',
      district: 'Bhadrak',
      trade: 'Solar Rooftop & Energy Technician',
      title: 'From Unemployed Youth to Certified Solar Micro-Entrepreneur',
      quote:
        'I used to think I had to migrate to a metropolitan city to find work. After learning green skills and solar maintenance through Dinabandhu Foundation, I now manage rooftop solar systems in 6 neighboring villages and earn a steady livelihood right from my home district.',
      impactMetric: 'Monthly earnings ₹18,000+ • 45 Solar Installations Supported',
      sdg: 'SDG 1 & SDG 13',
    },
    {
      category: 'women',
      name: 'Puspalata Mohanty',
      district: 'Puri',
      trade: 'Apparel Design & Self-Help Group Leader',
      title: 'Transforming Coastal Women into Self-Sustaining Producers',
      quote:
        'Before the skill training, most women in our village had no personal savings. Today, our 12-member SHG produces school uniforms and eco-friendly cloth bags, supplying local cooperatives. We speak with pride and confidence in our families and panchayat meetings.',
      impactMetric:
        '12 Women in SHG Earning • 100% Repayment on Micro-Credit',
      sdg: 'SDG 5 & SDG 10',
    },
    {
      category: 'health',
      name: 'Sanatan Nayak & Community',
      district: 'Ganjam',
      trade: 'Preventive Health & Safe Drinking Water Drive',
      title:
        'Tackling Chronic Water-Borne Illness Through Village Health Education',
      quote:
        'Every monsoon our village struggled with water contamination and diarrhea among children. The mobile screening camp and clean water education conducted by Dinabandhu Foundation helped us identify water pipeline leaks, test our borewell quality, and adopt household chlorination.',
      impactMetric:
        '65% Reduction in Seasonal Water-borne Cases • 400+ Families Screened',
      sdg: 'SDG 3: Good Health',
    },
    {
      category: 'green-skills',
      name: 'Subrat Jena',
      district: 'Balasore',
      trade: 'Organic Composting & Agro-Waste Recycling',
      title: 'Turning Agricultural Residue into Bio-Fertilizer Income',
      quote:
        'Burning crop stubble was depleting our soil and polluting the air. With training in vermicomposting and decentralized waste management, we turned 25 tons of biomass into organic compost for vegetable farmers in our panchayat.',
      impactMetric:
        '25 Metric Tons Bio-Waste Diverted • 60 Local Farmers Benefited',
      sdg: 'SDG 12 & SDG 13',
    },
  ];

  const filteredStories =
    selectedCategory === 'all'
      ? stories
      : stories.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="EMPOWERING RURAL YOUTH ACROSS ODISHA • 2,000+ LIVES TRANSFORMED"
        title="Every Young Person in Odisha Deserves a Fair Chance to Thrive"
        subtitle="Across small villages and underserved communities, young men and women hold boundless energy and untapped potential. By equipping youth side by side with practical green skills, we turn local talent into dignified livelihoods, resilient families, and a thriving future."
      />

      {/* 2. Key Metrics & Driving Impact Strip */}
      <section className="py-8 sm:py-12 bg-[#1B3A86] bg-gradient-to-r from-[#22469E] via-[#1B3A86] to-[#132963] text-white border-b-2 border-[#D6AD60]/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10 space-y-6">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#D6AD60]/50 text-xs font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#D6AD60]" />
              <span>Driving Impact In:</span>
              <strong className="text-[#D6AD60]">Women&rsquo;s Self-Reliance</strong>
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
            {IMPACT_STATS.map((stat, idx) => (
              <ScrollReveal key={stat.label} animation="fade-up" delay={idx * 60} className="h-full">
                <div className="h-full p-5 sm:p-6 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 hover:border-[#D6AD60]/60 hover:-translate-y-1 transition-all shadow-lg flex flex-col justify-center">
                  <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#D6AD60] block leading-tight">
                    {stat.animate ? <AnimatedCounter value={stat.value} /> : stat.value}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.14em] text-slate-100 uppercase block mt-2">
                    {stat.label}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Section 01 & Section 02 Narratives */}
      <section className="py-14 sm:py-20 bg-white bg-texture-dots-light border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10 sm:space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* 01 • GRASSROOTS OPPORTUNITY & GREEN SKILLS */}
            <ScrollReveal animation="fade-right" className="h-full">
              <div className="h-full p-6 sm:p-9 bg-[#F4F7FB] border border-slate-200/80 border-t-[3px] border-t-[#193B8A] rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl shadow-lg space-y-5 relative overflow-hidden">
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#193B8A] uppercase bg-white px-3.5 py-1 rounded-full border border-[#193B8A]/20 inline-block">
                  01 • GRASSROOTS OPPORTUNITY &amp; GREEN SKILLS
                </span>
                <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#0B1B38] leading-snug">
                  Hands-On Skills That Open Doors to Real Work
                </h2>
                <div className="space-y-3.5 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                  <p>
                    Many talented young people in rural Odisha come from families
                    struggling to make ends meet and have never been shown what is
                    possible. We bridge that gap with practical, future-ready
                    training.
                  </p>
                  <p>
                    By training young men and young women side by side, we ensure
                    progress is inclusive, equitable, and rooted in shared
                    community growth.
                  </p>
                </div>

                {/* 5 Key Green Skill Domains */}
                <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {GREEN_SKILL_AREAS.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.label}
                        className={`flex items-center gap-2 px-3 py-2.5 bg-white ${skill.shape} border border-slate-200 shadow-sm text-xs font-semibold text-[#0B1B38]`}
                      >
                        <Icon className="w-4 h-4 text-[#193B8A] flex-shrink-0" />
                        <span>{skill.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* 02 • HUMAN IMPACT & SELF-RELIANCE */}
            <ScrollReveal animation="fade-left" className="h-full">
              <div className="h-full p-6 sm:p-9 bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white border border-white/15 border-t-[3px] border-t-[#D6AD60] rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-xl rounded-br-xl shadow-2xl space-y-5 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                <div className="space-y-5 relative z-10">
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#D6AD60] uppercase bg-white/10 px-3.5 py-1 rounded-full border border-[#D6AD60]/30 inline-block">
                    02 • HUMAN IMPACT &amp; SELF-RELIANCE
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug">
                    Real Change Seen in Homes &amp; Villages
                  </h2>
                  <div className="space-y-3.5 text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed">
                    <p>
                      True transformation is measured in human dignity—not just
                      numbers on paper. We see it in a young woman earning her own
                      income and speaking with newfound confidence at home.
                    </p>
                    <p>
                      We see it in a young man building a sustainable career right
                      inside his own village without forced migration—and families
                      eating better, living healthier, and looking toward tomorrow
                      with hope.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center gap-3 relative z-10 text-xs text-slate-300">
                  <HeartHandshake className="w-5 h-5 text-[#D6AD60] flex-shrink-0" />
                  <span>
                    Measured in household dignity, self-employment, and vibrant rural communities across Odisha.
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. 03 • GLOBAL SUSTAINABILITY FRAMEWORK (UN SDGs) */}
      <section className="py-14 sm:py-20 bg-[#F4F7FB] bg-texture-grid-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  03 • GLOBAL SUSTAINABILITY FRAMEWORK
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Aligned with UN Sustainable Development Goals
              </h2>
              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_SDGS.map((sdg, i) => (
              <ScrollReveal key={sdg.sdg} animation="fade-up" delay={i * 70} className="h-full">
                <div
                  className="bg-white rounded-tl-md rounded-tr-2xl rounded-bl-2xl rounded-br-[3rem] p-6 sm:p-7 border border-slate-200/80 border-l-4 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full group"
                  style={{ borderLeftColor: sdg.color }}
                >
                  <div className="space-y-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-md group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: sdg.color }}
                    >
                      {sdg.sdg}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                      {sdg.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {sdg.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A]" />
                    <span>Dinabandhu Core Metric</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* 5. 04 • NATION BUILDING & CALL TO ACTION (2036 & 2047) */}
          <ScrollReveal animation="zoom-in" delay={150}>
            <div
              id="vision2036"
              className="mt-12 sm:mt-16 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-2xl p-6 sm:p-12 text-white shadow-2xl border border-white/15 border-l-4 border-l-[#D6AD60] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-3">
                  <span className="text-[10px] sm:text-xs font-bold text-[#D6AD60] uppercase tracking-[0.16em] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30 inline-block">
                    04 • NATION BUILDING &amp; CALL TO ACTION
                  </span>
                  <h2 className="font-serif text-xl sm:text-3xl font-bold text-white mt-1">
                    Developed Odisha 2036 &amp; Viksit Bharat 2047
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    A developed nation is not built through roads and concrete
                    alone—it is built through skilled, confident, and
                    compassionate young leaders.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Thousands more young people across Odisha are waiting for
                    their chance. Volunteer your time, partner with our mission,
                    or share our story to build a greener, fairer, and brighter
                    Odisha.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <Link
                    href="/get-involved?type=volunteer"
                    className="btn-shine w-full text-center bg-[#D6AD60] hover:bg-[#c89d4c] text-[#0B1B38] font-bold px-6 py-3 rounded-full shadow-lg transition-all text-xs sm:text-sm transform hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
                  >
                    <span>Volunteer With Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/csr-partnerships"
                    className="w-full text-center bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full border border-white/30 transition-all text-xs sm:text-sm"
                  >
                    Partner &amp; Support
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Marquee Ribbon */}
      <div className="bg-[#0B1B38] border-y border-[#D6AD60]/40 py-3.5 overflow-hidden select-none">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="mx-5 text-xs sm:text-sm font-bold tracking-[0.16em] text-[#D6AD60] uppercase"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 7. Grassroots Stories of Change */}
      <section className="py-14 sm:py-20 bg-white bg-texture-dots-light border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    FIELD STORIES &amp; EVIDENCE
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] mt-2">
                  Grassroots Stories of Change
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Real accounts from our participants across Odisha districts.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Stories' },
                  { id: 'green-skills', label: 'Green Skills & Energy' },
                  { id: 'women', label: 'Women SHGs' },
                  { id: 'health', label: 'Preventive Health' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(
                        cat.id as 'all' | 'green-skills' | 'health' | 'women'
                      )
                    }
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-[#193B8A] text-white shadow-md'
                        : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:bg-blue-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredStories.map((story, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 70} className="h-full">
                <div className="h-full bg-white rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl p-6 sm:p-8 border border-slate-200/80 border-t-[3px] border-t-[#193B8A] shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#193B8A] bg-[#EEF4FF] px-3 py-1 rounded-full">
                        {story.district} District
                      </span>
                      <span className="text-[10px] font-bold text-[#9A7B3E] bg-[#FFF8EB] px-3 py-1 rounded-full border border-[#D6AD60]/40">
                        {story.sdg}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                      {story.title}
                    </h3>

                    <div className="text-xs font-semibold text-[#193B8A]">
                      Beneficiary: {story.name} • {story.trade}
                    </div>

                    <blockquote className="text-xs sm:text-sm text-slate-600 italic border-l-2 border-[#D6AD60] pl-3.5 py-1 leading-relaxed">
                      &ldquo;{story.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-4 mt-6 border-t border-slate-100">
                    <div className="p-3 bg-[#F4F7FB] rounded-xl border border-slate-200 flex items-center gap-2 shadow-sm">
                      <Award className="w-4 h-4 text-[#B69148] flex-shrink-0" />
                      <span className="text-xs font-bold text-[#0B1B38]">
                        {story.impactMetric}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
