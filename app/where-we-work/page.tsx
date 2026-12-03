'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import AnimatedCounter from '@/components/AnimatedCounter';
import { ODISHA_DISTRICTS } from '@/data/foundationData';

export default function WhereWeWorkPage() {
  const [selectedDistrict, setSelectedDistrict] = useState(
    ODISHA_DISTRICTS[0].name
  );

  const activeDistrictData =
    ODISHA_DISTRICTS.find((d) => d.name === selectedDistrict) ||
    ODISHA_DISTRICTS[0];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="GEOGRAPHIC FOOTPRINT • 10 ODISHA DISTRICTS"
        title="Where We Work: Across 10 Districts of Odisha"
        subtitle="Our organization is committed to empowering poor, vulnerable, and marginalized communities across coastal, tribal highland, and western dryland belts of Odisha."
      />

      {/* 2. Metrics Row - Stadium Capsule Cards */}
      <section className="py-8 sm:py-12 bg-[#1B3A86] bg-gradient-to-r from-[#22469E] via-[#1B3A86] to-[#132963] text-white border-b-2 border-[#D6AD60]/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            {[
              { value: '10', label: 'Districts Served', sub: 'Coastal to Tribal Highlands' },
              { value: '20+', label: 'Field Members', sub: 'Full-time Grassroots Staff' },
              { value: '200+', label: 'Villages Reached', sub: 'Rural Community Connect' },
              { value: '10,000+', label: 'Community Members', sub: 'Benefited across Odisha' }
            ].map((stat, idx) => (
              <ScrollReveal key={stat.label} animation="fade-up" delay={idx * 60} className="h-full">
                <div className="h-full p-5 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 hover:border-[#D6AD60]/60 hover:-translate-y-1 transition-all shadow-lg">
                  <span className="font-serif text-2xl sm:text-4xl font-bold text-[#D6AD60] block leading-none">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white block mt-2">
                    {stat.label}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/80 block mt-0.5 line-clamp-1">
                    {stat.sub}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Map Showcase & Interactive District Explorer */}
      <section
        id="districts"
        className="py-12 sm:py-20 bg-white bg-texture-dots-light"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Map Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <ScrollReveal animation="fade-right">
                <div className="bg-[#F4F7FB] p-5 sm:p-7 rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-xl rounded-bl-xl border border-slate-200/80 shadow-xl">
                  <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-slate-200/80 gap-3">
                    <div>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38]">
                        Official Operational Map of Odisha
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-500">
                        Highlighted red districts signify active field interventions
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-[#193B8A] text-white rounded-full whitespace-nowrap shadow-sm">
                      10 Districts
                    </span>
                  </div>

                  <div className="relative mt-4 rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-lg rounded-bl-lg overflow-hidden border border-slate-200 bg-white aspect-[4/3] flex items-center justify-center">
                    <Image
                      src="/images/odisha-map.png"
                      alt="Official Map of Odisha highlighting Dinabandhu Foundation Operational Districts"
                      width={600}
                      height={480}
                      className="object-contain w-full h-full p-2"
                      priority
                    />
                  </div>

                  {/* District Interactive Pills */}
                  <div className="mt-5">
                    <span className="text-[10px] sm:text-xs font-bold text-[#9A7B3E] uppercase tracking-[0.14em] block mb-2.5">
                      Click a district to view localized initiatives:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ODISHA_DISTRICTS.map((d) => (
                        <button
                          key={d.name}
                          onClick={() => setSelectedDistrict(d.name)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                            selectedDistrict === d.name
                              ? 'bg-[#193B8A] text-white shadow-md scale-105'
                              : 'bg-white text-[#0B1B38] border border-slate-200 hover:border-[#193B8A] hover:text-[#193B8A]'
                          }`}
                        >
                          {d.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* District Details Column */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <ScrollReveal animation="fade-left">
                <div className="bg-white p-6 sm:p-8 rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-xl rounded-br-xl border border-slate-200/80 border-t-[3px] border-t-[#D6AD60] shadow-xl space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 sm:pb-5 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#9A7B3E] bg-[#FFF8EB] px-3 py-1 rounded-full border border-[#D6AD60]/40 inline-block">
                        {activeDistrictData.zone}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] mt-2">
                        {activeDistrictData.name} District
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Operational District • Dinabandhu Foundation Odisha Network
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center flex-shrink-0 shadow-md">
                      <MapPin className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider block">
                        Core Strategic Focus:
                      </span>
                      <h4 className="font-serif text-sm sm:text-base font-bold text-[#0B1B38] mt-0.5">
                        {activeDistrictData.focus}
                      </h4>
                    </div>

                    <div>
                      <span className="text-[10px] sm:text-xs font-bold text-[#9A7B3E] uppercase tracking-wider block">
                        Ground Realities &amp; Description:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {activeDistrictData.description}
                      </p>
                    </div>

                    <div className="p-4 bg-[#F4F7FB] rounded-r-2xl rounded-l-sm border border-slate-200 border-l-4 border-l-[#193B8A] space-y-1">
                      <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider block">
                        Key Grassroots Interventions:
                      </span>
                      <p className="text-xs sm:text-sm text-[#0B1B38] font-medium">
                        {activeDistrictData.keyWork}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-slate-100 flex flex-wrap gap-2.5 sm:gap-3">
                    <Link
                      href="/get-involved?type=volunteer"
                      className="btn-shine flex-1 sm:flex-none text-center bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full transition shadow-md"
                    >
                      Volunteer in {activeDistrictData.name}
                    </Link>
                    <Link
                      href="/csr-partnerships"
                      className="flex-1 sm:flex-none text-center bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/50 transition"
                    >
                      Sponsor District Project
                    </Link>
                  </div>
                </div>
              </ScrollReveal>

              {/* Beneficiary Profile Spotlight */}
              <ScrollReveal animation="fade-left" delay={100}>
                <div
                  id="beneficiaries"
                  className="bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white p-6 sm:p-8 rounded-tl-sm rounded-bl-sm rounded-tr-[2.5rem] rounded-br-xl shadow-xl border border-white/15 border-l-4 border-l-[#D6AD60] space-y-4 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#D6AD60] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30 inline-block relative z-10">
                    BENEFICIARY PROFILE
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                    Serving Marginalized &amp; Vulnerable Segments
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
                    {[
                      'Rural & Tribal Communities',
                      'Coastal Fisherfolk & Farmers',
                      'Women Self-Help Groups (SHGs)',
                      'Unemployed Rural Youth',
                      'Mothers & Infants in Remote Pockets',
                      'Smallholder Climate-Risk Farmers'
                    ].map((seg) => (
                      <li key={seg} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                        <span>{seg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Training Centres Section */}
      <section
        id="training-centres"
        className="py-14 sm:py-20 bg-[#F4F7FB] bg-texture-grid-light border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  SKILL HUBS &amp; HEALTH UNITS
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Training Centres &amp; Field Action Hubs
              </h2>
              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-500">
                Strategically placed across Odisha to ensure practical skill
                imparting and last-mile preventive diagnostic outreach.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                src: '/images/drive/photo_35_Facilities12.JPG',
                tag: 'Central Hub',
                title: 'Bhubaneswar Tech Campus',
                desc: 'Advanced high-tech skilling labs, biotechnology research, and CSR command center.',
                shape: 'rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-sm'
              },
              {
                src: '/images/drive/photo_37_IMG_20240229_114035.jpg',
                tag: 'Skill Hub',
                title: 'Bhadrak SkillEM Center',
                desc: 'DDU-GKY and PMKVY trade classrooms, sewing and electrical workshops, computer lab.',
                shape: 'rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm'
              },
              {
                src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
                tag: 'Mobile Clinic',
                title: 'Southern Coastal Health Van',
                desc: 'Mobile preventive medical diagnostics, water quality testing, and maternal health vans.',
                shape: 'rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-sm'
              },
              {
                src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
                tag: 'Agro Hub',
                title: 'Koraput Tribal Agro Hub',
                desc: 'Agroforestry training, organic composting workshops, and native sapling distribution.',
                shape: 'rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm'
              }
            ].map((hub, idx) => (
              <ScrollReveal key={hub.title} animation="fade-up" delay={idx * 60} className="h-full">
                <div
                  className={`${hub.shape} bg-white border border-slate-200/80 border-t-[3px] ${
                    idx % 2 === 0 ? 'border-t-[#193B8A]' : 'border-t-[#D6AD60]'
                  } hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 h-full overflow-hidden flex flex-col justify-between group`}
                >
                  <div className="relative aspect-[16/10] w-full bg-[#0B1B38] overflow-hidden">
                    <Image
                      src={hub.src}
                      alt={hub.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold uppercase text-[#0B1B38] bg-[#D6AD60] px-2.5 py-0.5 rounded-full shadow-sm">
                        {hub.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="font-serif font-bold text-[#0B1B38] text-base group-hover:text-[#193B8A] transition-colors">
                      {hub.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {hub.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Partner Institutions Section */}
      <section
        id="institutions"
        className="py-14 sm:py-20 bg-[#0B1B38] bg-texture-dark-grid text-white border-t border-white/10 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                  INSTITUTIONAL SYNERGY
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Partner Institutions Under Dinabandhu Foundation
              </h2>
              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-300">
                Three pillars of higher education, vocational skilling, and
                grassroots CSR working together.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                logo: '/images/trident-logo.png',
                tag: 'Higher Education',
                name: 'Trident Academy of Technology',
                desc: 'Flagship technical college offering UG and PG programs in Engineering, Biotech & Computer Applications (10,000+ graduates).'
              },
              {
                logo: '/images/skillem-logo.png',
                tag: 'Skilling Arm',
                name: 'SkillEM',
                desc: 'Central and State government vocational schemes implementation (DDU-GKY, PMKVY) with verified industry job placement linkages.'
              },
              {
                logo: '/images/indevin-logo.png',
                tag: 'CSR Apex Integrator',
                name: 'Indevin',
                desc: 'Corporate social responsibility vertical managing village health camps, climate afforestation, and transparent impact audits.'
              }
            ].map((inst, idx) => (
              <ScrollReveal key={inst.name} animation="fade-up" delay={idx * 80} className="h-full">
                <div className="bg-[#152647]/80 backdrop-blur-md p-6 rounded-tl-xl rounded-tr-[2.75rem] rounded-bl-[2.75rem] rounded-br-md border border-white/15 border-t-[3px] border-t-[#D6AD60] space-y-3.5 h-full hover:shadow-2xl hover:border-[#D6AD60]/60 transition-all flex flex-col justify-between">
                  <div>
                    <div className="mb-4 p-2.5 bg-white rounded-xl flex items-center justify-center shadow h-16 w-full overflow-hidden">
                      <Image
                        src={inst.logo}
                        alt={`${inst.name} Logo`}
                        width={180}
                        height={50}
                        className="max-h-12 max-w-full object-contain"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[#D6AD60] uppercase tracking-[0.14em]">
                      {inst.tag}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white mt-1">
                      {inst.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {inst.desc}
                    </p>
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
