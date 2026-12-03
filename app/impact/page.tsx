'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Award } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import { UN_SDGS } from '@/data/foundationData';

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
      sdg: 'SDG 1 & SDG 13'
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
      sdg: 'SDG 5 & SDG 10'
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
      sdg: 'SDG 3: Good Health'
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
      sdg: 'SDG 12 & SDG 13'
    }
  ];

  const filteredStories =
    selectedCategory === 'all'
      ? stories
      : stories.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="IMPACT STORIES & RESULTS"
        title="Real Lives Changed, Real Communities Transformed"
        subtitle="Every young person in Odisha deserves a fair chance to build a good life. That simple belief is what gets us up and moving every single day."
      />

      {/* 2. Core Narrative in Asymmetric Parchment Shape */}
      <section className="py-12 sm:py-16 bg-white bg-texture-dots-light border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="zoom-in">
            <div className="p-6 sm:p-10 bg-[#F4F7FB] border border-slate-200/80 border-t-[3px] border-t-[#D6AD60] rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-xl rounded-bl-xl shadow-lg space-y-4 text-slate-600 leading-relaxed text-xs sm:text-base relative overflow-hidden">
              <div className="w-32 h-32 bg-[#193B8A]/5 rounded-full absolute -top-10 -right-10 pointer-events-none" />
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#0B1B38]">
                The Journey of Youth Skilling &amp; Sustainable Hope
              </h2>
              <p>
                Across our state, there are so many young men and women who are
                full of talent and energy, but they don&apos;t always get the
                right chance or the right guidance. Some live in small villages,
                some come from families that struggle to make ends meet, and
                some have simply never been shown what is possible.{' '}
                <strong className="text-[#0B1B38]">
                  We started our work to change that.
                </strong>
              </p>
              <p>
                So far, we have helped{' '}
                <strong className="text-[#0B1B38]">
                  more than 2,000 young people across Odisha learn green skills
                </strong>
                . These are hands-on skills that open the door to real work,
                such as using clean energy, saving water, managing waste, and
                farming in ways that are kind to the earth. We have trained
                young men and young women side by side, because we believe that
                progress is only real when everyone moves forward together.
              </p>
              <p>
                The change we see is not just on paper. We see it in a young
                woman who now earns her own money and speaks with confidence at
                home. We see it in a young man who no longer has to leave his
                village to find work. We see families eating better, living
                better, and feeling hopeful about tomorrow.{' '}
                <strong className="text-[#0B1B38]">
                  This is what a better quality of life really looks like.
                </strong>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. UN SDGs Alignment Grid */}
      <section className="py-14 sm:py-20 bg-[#F4F7FB] bg-texture-grid-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  UNITED NATIONS FRAMEWORK
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Guided by Sustainable Development Goals (SDGs)
              </h2>
              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-500">
                Every step we take connects to globally recognized indicators of
                social progress and ecological resilience.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {UN_SDGS.map((sdg, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 70} className="h-full">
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

          {/* 2036 & 2047 Vision Banner */}
          <ScrollReveal animation="zoom-in" delay={150}>
            <div
              id="vision2036"
              className="mt-12 sm:mt-16 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-2xl p-6 sm:p-12 text-white shadow-2xl border border-white/15 border-l-4 border-l-[#D6AD60] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-3">
                  <span className="text-[10px] sm:text-xs font-bold text-[#D6AD60] uppercase tracking-[0.16em] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30 inline-block">
                    COMMITTED TO ODISHA&apos;S CENTENARY &amp; INDIA&apos;S
                    INDEPENDENCE CENTENARY
                  </span>
                  <h3 className="font-serif text-xl sm:text-3xl font-bold text-white mt-1">
                    Developed Odisha by 2036 • Viksit Bharat by 2047
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    We share a big dream for our home. We want to be part of
                    building a{' '}
                    <strong className="text-[#D6AD60]">
                      Developed Odisha by 2036
                    </strong>{' '}
                    and a{' '}
                    <strong className="text-[#D6AD60]">
                      Viksit Bharat by 2047
                    </strong>
                    . We know this dream cannot come true through buildings and
                    roads alone. It will come true through people, and
                    especially through young people who are skilled, confident,
                    and ready to lead.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <Link
                    href="/get-involved"
                    className="btn-shine w-full text-center bg-[#D6AD60] hover:bg-[#c89d4c] text-[#0B1B38] font-bold px-6 py-3 rounded-full shadow-lg transition-all text-xs sm:text-sm transform hover:-translate-y-0.5"
                  >
                    Walk With Us
                  </Link>
                  <Link
                    href="/csr-partnerships"
                    className="w-full text-center bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full border border-white/30 transition-all text-xs sm:text-sm"
                  >
                    Partner for Impact
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Stories of Change */}
      <section className="py-14 sm:py-20 bg-white bg-texture-dots-light border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    EVIDENCE &amp; DATA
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
                  { id: 'health', label: 'Preventive Health' }
                ].map((cat) => (
                  <button
                    key={cat.id}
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
