'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2, Compass, Target } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import { LEADERSHIP, VERTICALS } from '@/data/foundationData';

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HEADER BANNER */}
      <PageHeader
        eyebrow="ABOUT DINABANDHU FOUNDATION"
        title="Our Story, Legacy & Governance"
        subtitle="Dinabandhu Foundation works towards quality education, skill development, and the socio-economic empowerment of underserved communities across Odisha."
      />

      {/* 2. STORY & FOUNDER SECTION - MEMORIAL ARCH PORTRAIT */}
      <section
        id="story"
        className="py-14 sm:py-20 bg-white bg-texture-dots-light relative"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    OUR HERITAGE
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] leading-tight mt-2.5">
                  Conceptualised in 1999 in Memory of Late Sri Dinabandhu Panigrahi
                </h2>

                <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed mt-3.5">
                  <p>
                    <strong className="text-slate-900">
                      Dinabandhu Foundation for Educational Research and Socio
                      Economic Development
                    </strong>{' '}
                    was conceptualised and founded by{' '}
                    <strong className="text-slate-900">Mrs. Shovana Devi</strong>{' '}
                    in the memory of her late husband{' '}
                    <strong className="text-slate-900">
                      Mr. Dinabandhu Panigrahi
                    </strong>{' '}
                    in 1999.
                  </p>
                  <p>
                    Mr. Panigrahi came from an extremely humble background in
                    the district of Bhadrak in coastal Odisha, India. He was
                    extremely passionate about getting educated to the highest
                    level, although he had lost his parents in early childhood.
                  </p>
                  <p>
                    His determination eventually enabled him to acquire a
                    Master&apos;s Degree in Education from Patna University and
                    then another Master&apos;s Degree in Education from the
                    University of Leeds in the United Kingdom. He had been a
                    student at Leeds with a{' '}
                    <strong className="text-slate-900">
                      Commonwealth Scholarship granted to him by the British
                      Government in 1946
                    </strong>
                    .
                  </p>
                  <p>
                    He dedicated his career to educational administration,
                    focusing passionately on primary education, secondary
                    education, and adult education. He was responsible for
                    setting up a school in his own native village, which went on
                    to flourish as a beacon of learning.
                  </p>
                </div>

                {/* Founder quote in a ribbon-tab shape */}
                <div className="p-4 bg-[#F4F6FA] border border-slate-200/80 border-l-4 border-l-[#D6AD60] rounded-r-2xl rounded-l-sm text-xs sm:text-sm text-[#0B1B38] italic shadow-sm mt-5">
                  &ldquo;True empowerment begins when knowledge reaches the
                  doorsteps of those who need it most.&rdquo;
                </div>
              </ScrollReveal>
            </div>

            {/* Founder Archival Tablet Shape with Real Portrait */}
            <div id="founder" className="lg:col-span-5">
              <ScrollReveal animation="fade-left">
                <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white rounded-t-[4.5rem] rounded-b-2xl p-6 sm:p-8 shadow-2xl border border-white/15 border-t-4 border-t-[#D6AD60] space-y-5 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                  <div className="absolute top-0 right-0 w-36 h-36 bg-[#D6AD60]/10 rounded-full blur-2xl pointer-events-none" />

                  {/* Real Portrait Cameo */}
                  <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-full overflow-hidden shadow-xl ring-4 ring-[#D6AD60]/40 border-2 border-[#D6AD60] group-hover:scale-105 transition-transform bg-[#f5efe3]">
                    <Image
                      src="/images/dinabandhu-panigrahi.jpg"
                      alt="Late Sri Dinabandhu Panigrahi"
                      width={140}
                      height={140}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] sm:text-xs uppercase font-bold tracking-[0.16em] text-[#D6AD60] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30">
                      OUR FOUNDER &amp; INSPIRATION
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white pt-1.5">
                      Late Sri Dinabandhu Panigrahi
                    </h3>
                    <p className="text-xs text-slate-300 font-mono">
                      1917 – 1997 • Bhadrak, Odisha
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-200 text-left bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <p>
                      • <strong className="text-white">Commonwealth Scholar</strong>{' '}
                      (University of Leeds, UK, 1946)
                    </p>
                    <p>
                      • <strong className="text-white">Master&apos;s in Education</strong>{' '}
                      (Patna University &amp; Leeds University)
                    </p>
                    <p>• Pioneer in Adult, Primary &amp; Secondary Rural Education</p>
                    <p>• Village School Founder in Coastal Bhadrak</p>
                  </div>

                  <div className="pt-2 text-xs text-slate-300 border-t border-white/10">
                    <span>Trust Created By: </span>
                    <strong className="text-[#D6AD60]">
                      Mrs. Shovana Devi (Founder)
                    </strong>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEADERSHIP & GOVERNANCE - DOME CREST SHAPES */}
      <section
        id="governance"
        className="py-14 sm:py-20 bg-[#F4F7FB] bg-texture-grid-light border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  LEADERSHIP &amp; GOVERNANCE
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Our Management &amp; Board of Trustees
              </h2>
              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-500">
                Meet the dedicated leadership guiding Dinabandhu Foundation
                towards educational excellence and sustainable social development.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {LEADERSHIP.map((leader, i) => {
              const isFirst = i === 0;
              const shapeClass = isFirst
                ? 'rounded-tl-[3.5rem] rounded-br-2xl rounded-tr-xl rounded-bl-xl border-t-[3px] border-t-[#193B8A]'
                : 'rounded-tr-[3.5rem] rounded-bl-2xl rounded-tl-xl rounded-br-xl border-t-[3px] border-t-[#D6AD60]';
              return (
                <ScrollReveal
                  key={i}
                  animation={isFirst ? 'fade-right' : 'fade-left'}
                  delay={i * 100}
                  className="h-full"
                >
                  <div
                    className={`bg-white ${shapeClass} p-6 sm:p-8 border border-slate-100 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-5 flex flex-col justify-between h-full`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0F2761] border-2 border-[#D6AD60] text-white flex items-center justify-center font-serif font-bold text-lg sm:text-xl flex-shrink-0 shadow-md">
                          {leader.name.split(' ')[0][0]}
                          {leader.name.split(' ')[1]
                            ? leader.name.split(' ')[1][0]
                            : ''}
                        </div>
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                            {leader.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#193B8A] mt-0.5">
                            {leader.role}
                          </p>
                          <p className="text-[11px] text-slate-500 font-medium">
                            {leader.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {leader.bio.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>

                    {/* Credentials */}
                    <div className="pt-4 border-t border-slate-100">
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#9A7B3E] uppercase tracking-wider block mb-2">
                        Key Credentials &amp; Roles:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {leader.credentials.map((c, cIdx) => (
                          <span
                            key={cIdx}
                            className="px-3 py-1 bg-[#F4F7FB] rounded-full text-[11px] font-medium text-[#0B1B38] border border-slate-200"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. VISION & MISSION - SWEPT WING CURVED PAIR */}
      <section
        id="vision"
        className="py-14 sm:py-20 bg-white bg-texture-dots-light border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            {/* Vision: Left Swept Wing */}
            <ScrollReveal animation="fade-right" className="h-full">
              <div className="h-full bg-[#F4F7FB] p-6 sm:p-10 rounded-tl-[3rem] rounded-br-xl rounded-tr-2xl rounded-bl-[3rem] border border-slate-200/80 border-t-[3px] border-t-[#193B8A] shadow-md hover:shadow-xl transition-all space-y-4">
                <div className="w-12 h-12 bg-[#193B8A] text-white rounded-xl flex items-center justify-center shadow-md">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                  Our Vision
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <span>
                      To excel in imparting various kinds of education to Indian
                      students, ensuring quality with a delivery mechanism which
                      is world standard.
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <span>
                      To contribute towards raising of income-earning
                      capability and livelihood of rural and urban poor by
                      focusing on skill development with job linkage, including
                      self-employment, and to work towards socio-economic
                      empowerment of the underprivileged in general.
                    </span>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Mission: Right Swept Wing */}
            <ScrollReveal animation="fade-left" className="h-full">
              <div className="h-full bg-[#F4F7FB] p-6 sm:p-10 rounded-tr-[3rem] rounded-bl-xl rounded-tl-2xl rounded-br-[3rem] border border-slate-200/80 border-t-[3px] border-t-[#D6AD60] shadow-md hover:shadow-xl transition-all space-y-4">
                <div className="w-12 h-12 bg-[#D6AD60] text-[#0B1B38] rounded-xl flex items-center justify-center shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                  Our Mission
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To foster holistic excellence in the new generation of
                      students.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To instill positive thinking, desire for knowledge, and
                      execution capacity.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To conduct innovative research in evolving
                      multidisciplinary technologies.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To act as an apex integrator ensuring proper spending of
                      CSR funds with absolute transparency.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To become a benchmark training organisation for state
                      &amp; central skilling schemes.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* 5. LEGAL STATUS & REGISTRATIONS - NAVY CERTIFICATE PLAQUE */}
          <ScrollReveal animation="zoom-in" delay={100}>
            <div
              id="trust"
              className="mt-10 sm:mt-14 p-6 sm:p-10 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-2xl shadow-2xl border border-white/15 border-l-4 border-l-[#D6AD60] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div
                id="legal"
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10"
              >
                <div className="lg:col-span-8 space-y-2.5">
                  <span className="text-[10px] sm:text-xs font-bold text-[#D6AD60] uppercase tracking-[0.16em] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30 inline-block">
                    STATUTORY COMPLIANCE &amp; LEGAL CONSTITUTION
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    The Trust Constitution, Legal Status &amp; Registrations
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Mrs. Shovana Devi formed{' '}
                    <strong className="text-white">
                      Dinabandhu Foundation for Educational Research and Socio
                      Economic Development
                    </strong>{' '}
                    as a registered trust under the{' '}
                    <strong className="text-[#D6AD60]">
                      Indian Trust Act, 1882
                    </strong>
                    , by the registering authority at Bhubaneswar. She appointed
                    Dr. B. B. Panigrahi and Mrs. Smita Panigrahi as trustees.
                    The trust is registered under{' '}
                    <strong className="text-[#D6AD60]">
                      Sections 12AA and 80G
                    </strong>{' '}
                    of the Indian Income-tax Act, 1961.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-2.5 text-xs">
                  <div className="bg-white/10 p-3 rounded-xl border border-white/15 backdrop-blur-sm">
                    <strong className="text-white block">
                      Indian Trust Act, 1882
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      Registered at Bhubaneswar (1999)
                    </span>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl border border-[#D6AD60]/40 backdrop-blur-sm">
                    <strong className="text-[#D6AD60] block">
                      Section 12AA Certified
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      Tax Exempt Educational &amp; Social Trust
                    </span>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl border border-[#D6AD60]/40 backdrop-blur-sm">
                    <strong className="text-[#D6AD60] block">
                      Section 80G Certified
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      50% Income Tax Exemption for Donors
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. OUR TEAM - SCALLOPED SHAPES */}
      <section
        id="team"
        className="py-14 sm:py-20 bg-[#F4F7FB] bg-texture-grid-light border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  OUR TEAM
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Dedicated Team &amp; Field Execution Force
              </h2>
              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-500">
                With a dedicated team of 20 professionals across Odisha, our
                personnel blend academic expertise, technical skills training,
                and passionate grassroots social work.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                src: '/images/drive/photo_1__MG_2324.JPG',
                tag: 'Leadership',
                title: 'Trustees & Directors',
                desc: 'Guiding institutional strategy, higher technical education standards, and transparent governance.',
                shape: 'rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-sm'
              },
              {
                src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
                tag: 'Ecology',
                title: 'Ecological Specialists',
                desc: 'Leading native plantation drives, watershed management, soil conservation, and school eco-clubs.',
                shape: 'rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm'
              },
              {
                src: '/images/drive/photo_38_IMG_20250712_125403.jpg',
                tag: 'SkillEM',
                title: 'Master Trainers & Mobilizers',
                desc: 'Executing DDU-GKY, PMKVY, solar installation, and women SHG trade courses with job linkages.',
                shape: 'rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-sm'
              },
              {
                src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
                tag: 'Health',
                title: 'Field Health Coordinators',
                desc: 'Managing mobile health screening clinics, maternal nutrition, and safe drinking-water awareness.',
                shape: 'rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm'
              }
            ].map((member, idx) => (
              <ScrollReveal
                key={member.title}
                animation="fade-up"
                delay={idx * 60}
                className="h-full"
              >
                <div
                  className={`h-full bg-white ${member.shape} border border-slate-200/80 border-t-[3px] ${
                    idx % 2 === 0 ? 'border-t-[#193B8A]' : 'border-t-[#D6AD60]'
                  } shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between group`}
                >
                  <div className="relative aspect-[16/10] w-full bg-[#0B1B38] overflow-hidden">
                    <Image
                      src={member.src}
                      alt={member.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B1B38] bg-[#D6AD60] px-2.5 py-0.5 rounded-full shadow-sm">
                        {member.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="font-serif font-bold text-[#0B1B38] text-base group-hover:text-[#193B8A] transition-colors">
                      {member.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {member.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VERTICALS BREAKDOWN - CHAMFERED PANELS */}
      <section
        id="verticals"
        className="py-14 sm:py-20 bg-white bg-texture-dots-light border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  OUR ARMS &amp; VERTICALS
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Three Specialized Verticals Serving One Shared Vision
              </h2>
              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] mx-auto" />
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {VERTICALS.map((v, idx) => (
              <ScrollReveal key={idx} animation="fade-up" delay={idx * 90}>
                <div className="drop-shadow-[0_10px_28px_rgba(11,27,56,0.08)]">
                  <div className="bg-white shape-chamfer-tr p-6 sm:p-8 border border-slate-200/80 border-l-4 border-l-[#193B8A] hover:border-l-[#D6AD60] transition-colors grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-4 space-y-3">
                      <div className="w-44 h-16 bg-[#F4F7FB] rounded-xl p-2 border border-slate-200 flex items-center justify-center overflow-hidden shadow-sm">
                        <Image
                          src={v.logo}
                          alt={`${v.name} Logo`}
                          width={180}
                          height={55}
                          className="max-h-12 max-w-full object-contain"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-[#193B8A] uppercase tracking-[0.14em] block">
                          {v.category}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38] mt-0.5">
                          {v.name}
                        </h3>
                        <p className="text-xs text-[#9A7B3E] font-semibold mt-0.5">
                          {v.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {v.description}
                    </div>

                    <div className="lg:col-span-3">
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {v.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0" />
                            <span>{h}</span>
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
    </div>
  );
}
