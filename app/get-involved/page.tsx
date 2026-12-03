'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  HeartHandshake,
  Users,
  Building2,
  GraduationCap,
  CheckCircle2,
  Send,
  Award,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';

function GetInvolvedContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') || 'volunteer';
  const [activeTab, setActiveTab] = useState(initialType);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    district: 'Bhadrak',
    interest: 'Public Health & Free Diagnostic Camps',
    background: '',
    message: '',
  });

  useEffect(() => {
    const type = searchParams.get('type');
    if (type && ['volunteer', 'csr', 'collaborate', 'fundraise', 'internship'].includes(type)) {
      setActiveTab(type);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const involvementOptions = [
    {
      id: 'volunteer',
      title: 'Volunteer On Ground',
      icon: Users,
      desc: 'Join our mobile medical clinics, tree plantations, or youth career guidance camps in your local district.',
      badge: 'Community',
      shape: 'rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md',
    },
    {
      id: 'csr',
      title: 'Corporate CSR Partner',
      icon: HeartHandshake,
      desc: 'Deploy statutory corporate CSR funds across 10 Odisha districts with 12AA & 80G certification and full auditing.',
      badge: 'Companies',
      shape: 'rounded-2xl rounded-tr-[2rem]',
    },
    {
      id: 'collaborate',
      title: 'Institutional Partner',
      icon: Building2,
      desc: 'Colleges, government departments, and NGOs partnering on skilling curricula, research, and resource sharing.',
      badge: 'Strategic',
      shape: 'rounded-t-[2rem] rounded-b-xl',
    },
    {
      id: 'internship',
      title: 'Student Internship',
      icon: GraduationCap,
      desc: 'Hands-on experiential learning for social work, public health, engineering, and environmental studies students.',
      badge: 'Certified',
      shape: 'rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-md rounded-br-md',
    },
    {
      id: 'fundraise',
      title: 'Fundraise For Us',
      icon: Award,
      desc: 'Champion grassroots causes by rallying friends, colleagues, or alumni to support village clinics and green skills.',
      badge: 'Tax Relief',
      shape: 'rounded-2xl rounded-bl-[2rem]',
    },
  ];

  const selectedOption = involvementOptions.find((o) => o.id === activeTab);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="COMMUNITY PARTICIPATION"
        title="Get Involved with Dinabandhu Foundation"
        subtitle="If you believe in the dream of a healthier, greener, and skilled Odisha, come walk with us. Choose how you want to create lasting impact."
      />

      {/* 2. Engagement Options Grid */}
      <section className="py-14 sm:py-18 bg-[#F4F7FB] bg-texture-dots-light border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
              <span className="h-[1px] w-7 bg-[#D6AD60]" />
              <span>CHOOSE YOUR PATHWAY</span>
              <span className="h-[1px] w-7 bg-[#D6AD60]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
              Five Ways to Walk With Odisha&apos;s Communities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {involvementOptions.map((opt, idx) => {
              const Icon = opt.icon;
              const isSelected = activeTab === opt.id;
              return (
                <ScrollReveal key={opt.id} animation="fade-up" delay={idx * 60}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab(opt.id);
                      setSubmitted(false);
                    }}
                    className={`w-full p-5 sm:p-6 ${opt.shape} border text-left transition-all duration-300 flex flex-col justify-between h-full group ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#193B8A] text-white border-[#D6AD60]/70 shadow-[0_18px_40px_-14px_rgba(11,27,56,0.38)] -translate-y-1'
                        : 'bg-white text-[#0B1B38] border-slate-200/90 hover:border-[#D6AD60] hover:shadow-[0_14px_35px_-12px_rgba(11,27,56,0.12)] hover:-translate-y-1'
                    }`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                            isSelected
                              ? 'bg-white/10 text-[#D6AD60] border border-[#D6AD60]/30'
                              : 'bg-[#F4F7FB] text-[#193B8A] border border-slate-200'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-[#D6AD60] text-[#0B1B38]'
                              : 'bg-[#F4F7FB] text-[#9A7B3E] border border-[#D6AD60]/30'
                          }`}
                        >
                          {opt.badge}
                        </span>
                      </div>
                      <h3 className={`font-serif font-bold text-base sm:text-lg leading-snug ${isSelected ? 'text-white' : 'text-[#0B1B38]'}`}>
                        {opt.title}
                      </h3>
                      <p className={`text-xs leading-relaxed ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>
                        {opt.desc}
                      </p>
                    </div>
                    <div className={`pt-4 mt-3 border-t ${isSelected ? 'border-white/15' : 'border-slate-100'}`}>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-transform ${
                          isSelected ? 'text-[#D6AD60]' : 'text-[#193B8A] group-hover:translate-x-1'
                        }`}
                      >
                        <span>{isSelected ? 'Selected Track ✓' : 'Select Track'}</span>
                        {!isSelected && <ArrowRight className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Application Form in Sculpted Shell */}
      <section className="py-14 sm:py-20 bg-white bg-texture-grid-light">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <ScrollReveal animation="zoom-in">
            <div className="bg-white rounded-[2.25rem] rounded-tr-sm p-6 sm:p-10 lg:p-12 border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_24px_60px_-20px_rgba(11,27,56,0.14)] space-y-8 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D6AD60]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="text-center space-y-2.5 relative z-10">
                <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                  <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  <span>APPLICATION & INQUIRY FORM</span>
                  <span className="h-[1px] w-7 bg-[#D6AD60]" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                  Join As: {selectedOption?.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                  Fill in your details below and our coordination desk in Bhubaneswar will get in touch with next steps.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#F4F7FB] border border-[#D6AD60]/60 rounded-2xl text-center space-y-3 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-[#0B1B38]">Application Submitted!</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for stepping forward. We have received your expression of interest for{' '}
                    <strong className="text-[#0B1B38]">{selectedOption?.title}</strong>. We will contact you at{' '}
                    <span className="font-semibold text-[#193B8A]">{formState.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Your Full Name"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@email.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Preferred Operational District
                      </label>
                      <select
                        value={formState.district}
                        onChange={(e) => setFormState({ ...formState, district: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      >
                        <option>Bhadrak</option>
                        <option>Khordha (Bhubaneswar)</option>
                        <option>Puri</option>
                        <option>Ganjam</option>
                        <option>Balasore</option>
                        <option>Kendrapara</option>
                        <option>Jagatsinghpur</option>
                        <option>Jajpur</option>
                        <option>Koraput</option>
                        <option>Nuapada</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                      Primary Area of Interest
                    </label>
                    <select
                      value={formState.interest}
                      onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                    >
                      <option>Public Health & Free Diagnostic Camps</option>
                      <option>Native Tree Plantation & Environmental Conservation</option>
                      <option>Green Skills & Youth Technical Training</option>
                      <option>Digital Literacy & Women SHG Entrepreneurship</option>
                      <option>Primary & English Education for Children</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                      Your Background / Experience / Message
                    </label>
                    <textarea
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell us about yourself, your availability, or any skills you'd love to contribute..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shine w-full bg-gradient-to-r from-[#0B1B38] via-[#193B8A] to-[#0B1B38] hover:from-[#193B8A] hover:to-[#0B1B38] text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-[#D6AD60]/40 transform hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4 text-[#D6AD60]" />
                    <span>Submit Expression of Interest</span>
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default function GetInvolvedPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0B1B38] text-sm font-medium">
          Loading application form...
        </div>
      }
    >
      <GetInvolvedContent />
    </Suspense>
  );
}
