'use client';

import React from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Compass,
  Target,
  GraduationCap,
  Wrench,
  HeartPulse,
  Users,
  Leaf,
  HandHeart,
  ShieldCheck,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';

const LEADERSHIP_PROFILES = [
  {
    name: 'Dr. B. B. Panigrahi, IRS (Retd.)',
    role1: 'Chief Mentor, Trident Group of Institutions',
    role2: 'Chief Executive Officer, Dinabandhu Foundation (Indevin & SkillEM)',
    paragraphs: [
      'The management of the foundation is presently led by Dr. B. B. Panigrahi, a retired senior bureaucrat of the Government of India. He had a distinguished career of 35 years in the Indian Revenue Service (IRS).',
      "A visionary philanthropist and successful strategist, Dr. Panigrahi has always been a pillar of support to the foundation on a pro-bono basis. Following his retirement, he has been directly leading the foundation's activities.",
      "His vision has enabled nearly 10,000 technical and professional students to obtain university degrees in Engineering, Management, Biotechnology and Computer Applications over the last 20 years, helping them pursue employment opportunities. His vision also led to the development of the foundation's skill development and sustainable social intervention initiatives.",
      'Dr. Panigrahi holds a Postgraduate Degree in Solid State Physics, a Graduate Degree in Law and a Ph.D. in Business Administration.',
    ],
    credentials: [
      '35 Years IRS Career',
      'Ph.D. in Business Administration',
      'PG Solid State Physics • LL.B.',
      'Pro-Bono Chief Mentor & CEO',
    ],
    shape: 'rounded-tl-[3.5rem] rounded-br-2xl rounded-tr-xl rounded-bl-xl border-t-[3px] border-t-[#193B8A]',
  },
  {
    name: 'Smt. Smitarani Panigrahi',
    role1: 'Chairperson, Trident Group of Institutions',
    role2: 'Managing Trustee, Dinabandhu Foundation',
    paragraphs: [
      'Mrs. Smitarani Panigrahi is one of the founding trustees of the foundation and has been leading its activities as Chairperson since its inception. She is a noted social activist and has been directly responsible for building the educational institutions under the Trident Group of Institutions through a self-financing model.',
      'She played a key role in conceptualising and establishing "Indevin", the foundation\'s vertical for social re-engineering and innovative implementation of Corporate Social Responsibility (CSR) activities.',
      'She also serves as a Director of M/s Trident Softech Private Limited and M/s Spatial Planning and Analysis Research Center Private Limited. Additionally, she is the Managing Partner of the EPC contract firm M/s Inland Engineers.',
      'Mrs. Panigrahi holds a Postgraduate Degree in Life Sciences and has been directly responsible for promoting the growth of biotechnology under the foundation.',
    ],
    credentials: [
      'Founding Managing Trustee',
      'PG in Life Sciences',
      'Founder of Indevin CSR Vertical',
      'Chairperson, Trident Group',
    ],
    shape: 'rounded-tr-[3.5rem] rounded-bl-2xl rounded-tl-xl rounded-br-xl border-t-[3px] border-t-[#D6AD60]',
  },
];

const AREAS_OF_WORK = [
  {
    title: 'Education',
    desc: 'Formal education, primary education and English education.',
    icon: GraduationCap,
    shape: 'rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border-t-[#193B8A]',
    iconBg: 'bg-[#193B8A] text-white',
  },
  {
    title: 'Skill Development',
    desc: 'Skill development, vocational education and job-linked training.',
    icon: Wrench,
    shape: 'rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-md rounded-br-md border-t-[#D6AD60]',
    iconBg: 'bg-[#0B1B38] text-[#D6AD60]',
  },
  {
    title: 'Public Health',
    desc: 'Contributing to public health and community well-being.',
    icon: HeartPulse,
    shape: 'rounded-t-[2rem] rounded-b-xl border-t-[#193B8A]',
    iconBg: 'bg-[#193B8A] text-white',
  },
  {
    title: 'Women’s Empowerment',
    desc: 'Supporting the socio-economic empowerment of women.',
    icon: Users,
    shape: 'rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border-t-[#D6AD60]',
    iconBg: 'bg-[#0B1B38] text-[#D6AD60]',
  },
  {
    title: 'Environment',
    desc: 'Contributing towards environmental awareness and sustainability.',
    icon: Leaf,
    shape: 'rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-md rounded-br-md border-t-[#193B8A]',
    iconBg: 'bg-[#193B8A] text-white',
  },
  {
    title: 'CSR & Social Development',
    desc: 'Promoting transparent and impactful use of CSR funds through grassroots implementers.',
    icon: HandHeart,
    shape: 'rounded-t-[2rem] rounded-b-xl border-t-[#D6AD60]',
    iconBg: 'bg-[#0B1B38] text-[#D6AD60]',
  },
];

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HEADER BANNER */}
      <PageHeader
        eyebrow="ABOUT US"
        title="Building Education, Skills and Social Progress"
        subtitle="Dinabandhu Foundation works towards quality education, skill development and the socio-economic empowerment of underserved communities."
      />

      {/* 2. OUR BACKGROUND & FOUNDER PORTRAIT */}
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
                    OUR BACKGROUND
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1B38] leading-tight mt-2.5">
                  Our Background
                </h2>

                <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed mt-4">
                  <p>
                    Dinabandhu Foundation was conceptualised and founded by{' '}
                    <strong className="text-[#0B1B38]">Mrs. Shovana Devi</strong>{' '}
                    in the memory of her late husband{' '}
                    <strong className="text-[#0B1B38]">Mr. Dinabandhu Panigrahi</strong>{' '}
                    in 1999.
                  </p>
                  <p>
                    Mr. Panigrahi came from an extremely humble background in
                    the district of Bhadrak in coastal Odisha, India. He was
                    extremely passionate about getting educated to the highest
                    level, although he had lost his parents in early childhood.
                    His determination eventually enabled him to acquire a
                    Master&rsquo;s Degree in Education from Patna University and
                    then another Master&rsquo;s Degree in Education from the
                    University of Leeds in the United Kingdom.
                  </p>
                  <p>
                    He had been a student at Leeds with a Commonwealth
                    Scholarship granted to him by the British Government in
                    1946. He had been in educational administration, focusing on
                    primary education, secondary education and adult education.
                    He was responsible for setting up a school in his own native
                    village, which went on to do very well eventually.
                  </p>
                </div>

                {/* Archival Highlight Ribbon */}
                <div className="p-4 bg-[#F4F7FB] border border-slate-200/80 border-l-4 border-l-[#D6AD60] rounded-r-2xl rounded-l-sm text-xs sm:text-sm text-[#0B1B38] italic shadow-sm mt-5">
                  Founded in 1999 • Inspiring education, research, and socio-economic empowerment from coastal Bhadrak across Odisha.
                </div>
              </ScrollReveal>
            </div>

            {/* Founder Archival Tablet Shape with Real Portrait */}
            <div id="founder" className="lg:col-span-5">
              <ScrollReveal animation="fade-left">
                <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white rounded-t-[4.5rem] rounded-b-2xl p-6 sm:p-8 shadow-2xl border border-white/15 border-t-4 border-t-[#D6AD60] space-y-5 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                  <div className="absolute top-0 right-0 w-36 h-36 bg-[#D6AD60]/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="w-28 h-28 sm:w-36 sm:h-36 mx-auto rounded-full overflow-hidden shadow-xl ring-4 ring-[#D6AD60]/40 border-2 border-[#D6AD60] group-hover:scale-105 transition-transform bg-[#f5efe3] relative z-10">
                    <Image
                      src="/images/dinabandhu-panigrahi.jpg"
                      alt="Late Sri Dinabandhu Panigrahi"
                      width={160}
                      height={160}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-1 relative z-10">
                    <span className="text-[10px] sm:text-xs uppercase font-bold tracking-[0.16em] text-[#D6AD60] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30">
                      IN LOVING MEMORY
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white pt-1.5">
                      Late Sri Dinabandhu Panigrahi
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D6AD60] font-mono font-semibold">
                      1917–1997
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-200 text-left bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm relative z-10">
                    <p>
                      • <strong className="text-white">Commonwealth Scholar</strong>{' '}
                      (University of Leeds, UK, 1946)
                    </p>
                    <p>
                      • <strong className="text-white">Master&rsquo;s in Education</strong>{' '}
                      (Patna University &amp; University of Leeds)
                    </p>
                    <p>• Educational Administration: Primary, Secondary &amp; Adult Education</p>
                    <p>• Pioneer Village School Founder in Bhadrak, Odisha</p>
                  </div>

                  <div className="pt-2 text-xs text-slate-300 border-t border-white/10 relative z-10">
                    <span>Conceptualised &amp; Founded By: </span>
                    <strong className="text-[#D6AD60]">Mrs. Shovana Devi (1999)</strong>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEADERSHIP & GOVERNANCE - OUR MANAGEMENT */}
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
                Our Management
              </h2>
              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-600">
                Meet the dedicated leadership guiding Dinabandhu Foundation
                towards educational excellence and sustainable social development.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {LEADERSHIP_PROFILES.map((leader, i) => {
              const isFirst = i === 0;
              return (
                <ScrollReveal
                  key={leader.name}
                  animation={isFirst ? 'fade-right' : 'fade-left'}
                  delay={i * 100}
                  className="h-full"
                >
                  <div
                    className={`bg-white ${leader.shape} p-6 sm:p-8 border border-slate-200/80 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-5 flex flex-col justify-between h-full`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0F2761] border-2 border-[#D6AD60] text-white flex items-center justify-center font-serif font-bold text-lg sm:text-xl flex-shrink-0 shadow-md">
                          {leader.name.split(' ')[0][0]}
                          {leader.name.split(' ')[1] ? leader.name.split(' ')[1][0] : ''}
                        </div>
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                            {leader.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#193B8A] mt-0.5">
                            {leader.role1}
                          </p>
                          <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                            {leader.role2}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {leader.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <div className="pt-4 border-t border-slate-100">
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#9A7B3E] uppercase tracking-wider block mb-2">
                        Key Credentials &amp; Leadership:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {leader.credentials.map((c) => (
                          <span
                            key={c}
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

      {/* 4. THE TRUST - NAVY CONSTITUTION PLAQUE */}
      <section
        id="trust"
        className="py-14 sm:py-20 bg-white bg-texture-dots-light border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="zoom-in">
            <div
              id="legal"
              className="p-6 sm:p-10 lg:p-12 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white rounded-tl-sm rounded-bl-sm rounded-tr-[3rem] rounded-br-2xl shadow-2xl border border-white/15 border-l-4 border-l-[#D6AD60] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold text-[#D6AD60] uppercase tracking-[0.16em] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>STATUTORY CONSTITUTION</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    The Trust
                  </h2>
                  <div className="space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <p>
                      Mrs. Shovana Devi formed{' '}
                      <strong className="text-white">
                        Dinabandhu Foundation for Educational Research and Socio
                        Economic Development (Dinabandhu Foundation)
                      </strong>{' '}
                      as a trust, which was registered under the{' '}
                      <strong className="text-[#D6AD60]">
                        Indian Trust Act, 1882
                      </strong>
                      , by the registering authority at Bhubaneswar. She
                      appointed Dr. B. B. Panigrahi and Mrs. Smita Panigrahi as
                      trustees of the foundation.
                    </p>
                    <p>
                      The trust has eventually been registered under{' '}
                      <strong className="text-[#D6AD60]">
                        Sections 12AA and 80G
                      </strong>{' '}
                      of the Indian Income-tax Act, 1961.
                    </p>
                    <p>
                      <strong className="text-white">
                        Trident Academy of Technology
                      </strong>
                      , the college under the trust, is engaged in formal
                      education at undergraduate and postgraduate levels in the
                      areas of Engineering, Biotechnology and Computer
                      Applications.
                    </p>
                    <p>
                      The foundation has also ventured into skill development and
                      vocational education, implementing government-sponsored
                      schemes like{' '}
                      <strong className="text-white">DDU-GKY and PMKVY</strong>{' '}
                      with its brand of{' '}
                      <strong className="text-[#D6AD60]">SkillEM</strong>.
                    </p>
                    <p>
                      Towards its duty for the underprivileged, the foundation,
                      with the brand{' '}
                      <strong className="text-[#D6AD60]">&ldquo;indevin&rdquo;</strong>,
                      is on its way to contribute in the fields of primary
                      education, English education, vocational education, public
                      health, women&rsquo;s empowerment and the environment.
                    </p>
                    <p>
                      Fundraising for these activities is targeted towards the
                      CSR spending of the corporate sector. The foundation
                      intends to work as an apex body, ensuring the right kind
                      of spending of CSR funds through grassroots implementers in
                      India.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3 text-xs lg:pt-8">
                  <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 backdrop-blur-sm">
                    <strong className="text-white block">
                      Indian Trust Act, 1882
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      Registered at Bhubaneswar (Est. 1999)
                    </span>
                  </div>
                  <div className="bg-white/10 p-3.5 rounded-xl border border-[#D6AD60]/40 backdrop-blur-sm">
                    <strong className="text-[#D6AD60] block">
                      Sections 12AA &amp; 80G Registered
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      Indian Income-tax Act, 1961
                    </span>
                  </div>
                  <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 backdrop-blur-sm">
                    <strong className="text-white block">
                      Trident Academy of Technology
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      UG &amp; PG: Engineering, Biotechnology &amp; Computer Applications
                    </span>
                  </div>
                  <div className="bg-white/10 p-3.5 rounded-xl border border-[#D6AD60]/40 backdrop-blur-sm">
                    <strong className="text-[#D6AD60] block">
                      SkillEM &amp; indevin
                    </strong>
                    <span className="text-slate-300 text-[11px]">
                      DDU-GKY, PMKVY Skilling &amp; Apex CSR Integration
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. VISION & MISSION - SWEPT WING CURVED PAIR */}
      <section
        id="vision"
        className="py-14 sm:py-20 bg-[#F4F7FB] bg-texture-grid-light border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            {/* Vision: Left Swept Wing */}
            <ScrollReveal animation="fade-right" className="h-full">
              <div className="h-full bg-white p-6 sm:p-10 rounded-tl-[3rem] rounded-br-xl rounded-tr-2xl rounded-bl-[3rem] border border-slate-200/80 border-t-[3px] border-t-[#193B8A] shadow-md hover:shadow-xl transition-all space-y-4">
                <div className="w-12 h-12 bg-[#193B8A] text-white rounded-xl flex items-center justify-center shadow-md">
                  <Compass className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                  Our Vision
                </h2>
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
              <div className="h-full bg-white p-6 sm:p-10 rounded-tr-[3rem] rounded-bl-xl rounded-tl-2xl rounded-br-[3rem] border border-slate-200/80 border-t-[3px] border-t-[#D6AD60] shadow-md hover:shadow-xl transition-all space-y-4">
                <div className="w-12 h-12 bg-[#D6AD60] text-[#0B1B38] rounded-xl flex items-center justify-center shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                  Our Mission
                </h2>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To foster holistic excellence in the new generation of
                      students.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To instill in them, the power of aggressive positive
                      thinking, insatiable desire for information and knowledge,
                      a penchant for out-of-the-box ideation and capacity of
                      execution.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To contribute to the society with honesty and integrity
                      through innovative research in the multidisciplinary areas
                      of evolving and upcoming technologies.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To act as an apex integrator ensuring proper spending on
                      CSR funds to achieve the desired impacts in the relevant
                      fields, ensuring transparency.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To become one of the best training organisations for
                      effective implementation of skill development schemes of
                      Central and State Governments.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. OUR AREAS OF WORK - 6 DISTINCT SCULPTED CARDS */}
      <section
        id="areas-of-work"
        className="py-14 sm:py-20 bg-white bg-texture-dots-light border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  CORE CONTRIBUTIONS
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Our Areas of Work
              </h2>
              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] mx-auto" />
              <p className="text-xs sm:text-sm text-slate-600">
                Through its educational, vocational and social development
                initiatives, the foundation&rsquo;s areas of contribution
                include:
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {AREAS_OF_WORK.map((area, idx) => {
              const Icon = area.icon;
              return (
                <ScrollReveal
                  key={area.title}
                  animation="fade-up"
                  delay={idx * 70}
                  className="h-full"
                >
                  <div
                    className={`h-full bg-[#F4F7FB]/70 hover:bg-white ${area.shape} border border-slate-200/80 border-t-[3px] p-6 sm:p-7 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.08)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-4 group`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl ${area.iconBg} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
