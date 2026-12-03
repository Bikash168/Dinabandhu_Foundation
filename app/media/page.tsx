'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  FileText,
  Download,
  Calendar,
  Image as ImageIcon,
  Newspaper,
  ArrowRight,
  BookOpen,
  X,
  Maximize2,
  MapPin,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import { FOUNDATION_META } from '@/data/foundationData';
import { GALLERY_PHOTOS, GalleryPhoto } from '@/data/galleryImages';
import SocialIcons from '@/components/SocialIcons';

function MediaCornerContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'news' | 'events' | 'gallery' | 'reports' | 'stories') || 'news';
  const [activeTab, setActiveTab] = useState<'news' | 'events' | 'gallery' | 'reports' | 'stories'>(initialTab);
  const [galleryCategory, setGalleryCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['news', 'events', 'gallery', 'reports', 'stories'].includes(tab)) {
      setActiveTab(tab as 'news' | 'events' | 'gallery' | 'reports' | 'stories');
    }
  }, [searchParams]);

  const filteredPhotos =
    galleryCategory === 'all' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);

  const newsItems = [
    {
      date: 'November 2026',
      category: 'Skill Development',
      title: 'Dinabandhu Foundation Completes Green Skills Training for 2,000+ Odisha Youth',
      snippet:
        'Youth across Bhadrak, Puri, Balasore and Ganjam complete certified programs in solar installation, rainwater auditing, and organic composting under SkillEM initiative.',
      tag: 'Press Release',
    },
    {
      date: 'October 2026',
      category: 'Public Health',
      title: 'Mobile Diagnostic Clinic Reaches 15 Tribal Hamlets in Koraput',
      snippet:
        'Over 650 villagers received preventive screenings for diabetes, hypertension, and water-borne pathogens along with free nutritional supplements for mothers.',
      tag: 'Field Update',
    },
    {
      date: 'September 2026',
      category: 'Environment',
      title: 'Native Afforestation Drive Plants 25,000 Mangrove & Forest Saplings',
      snippet:
        'Collaborative initiative with Coastal Village Councils along the Bay of Bengal coastline in Bhadrak and Kendrapara to build natural cyclone barriers.',
      tag: 'Climate Action',
    },
    {
      date: 'August 2026',
      category: 'CSR Partnership',
      title: 'Dinabandhu Foundation Recognized as Leading CSR Apex Integrator in Eastern India',
      snippet:
        'Awarded for transparent fund execution under Section 12AA/80G, serving 200+ villages with audited impact metrics and verified governance.',
      tag: 'Statutory Impact',
    },
  ];

  const events = [
    {
      title: 'Odisha Green Skilling Conclave 2026',
      date: 'Upcoming • December 12, 2026',
      location: 'Bhubaneswar Campus',
      desc: 'Annual symposium bringing together industry leaders, solar enterprises, and 500 vocational trainees.',
      type: 'Conference',
      image: '/images/drive/photo_1__MG_2324.JPG',
    },
    {
      title: 'Coastal Health & Safe Water Yatra',
      date: 'Bi-Weekly Drive',
      location: 'Puri & Ganjam Districts',
      desc: 'Mobile preventive health camp conducting water testing, eye checkups, and nutritional screening.',
      type: 'Health Camp',
      image: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
    },
    {
      title: 'DDU-GKY & PMKVY Youth Mobilization Drives',
      date: 'Monthly Drive',
      location: 'Bhadrak, Khordha & Nuapada',
      desc: 'Free counseling sessions for 10th/12th dropouts and graduates linking to government-certified trades.',
      type: 'SkillEM Skilling',
      image: '/images/drive/photo_43_IMG_20250712_134816.jpg',
    },
    {
      title: 'Swachhta & Safe Water Community Literacy',
      date: 'Ongoing Initiative',
      location: '10 Districts in Odisha',
      desc: 'Door-to-door water chlorination education, toilet hygiene workshops, and youth clean-up rallies.',
      type: 'Sanitation',
      image: '/images/drive/photo_47_IMG_20251219_155359.jpg',
    },
  ];

  const reports = [
    {
      title: 'Annual Audited Report 2025–26',
      type: 'Statutory Report',
      period: 'FY 2025-26',
      size: '2.4 MB • PDF',
      description:
        'Comprehensive financial statements, 12AA/80G compliance audit, governance report, and beneficiary reach across 10 Odisha districts.',
    },
    {
      title: 'Impact Assessment Report: Green Skills & Youth Livelihoods',
      type: 'Impact Report',
      period: '2024–2026',
      size: '3.8 MB • PDF',
      description:
        'Detailed analysis of 2,000+ trained youth, employment linkages, income upliftment data, and alignment with UN SDGs 1, 3, 10 & 13.',
    },
    {
      title: 'Grassroots Health & Water Screening Report',
      type: 'Field Study',
      period: '2025–2026',
      size: '1.9 MB • PDF',
      description:
        'Findings from mobile preventive clinics in Ganjam, Koraput and Puri on seasonal water-borne diseases and community nutrition.',
    },
    {
      title: 'Indevin CSR Apex Portfolio & Corporate Partnership Guide',
      type: 'CSR Deck',
      period: 'Current Edition',
      size: '4.1 MB • PDF',
      description:
        'Guidelines for corporate donors, CSR project matrices, monitoring methodologies, and tax-exemption mechanisms.',
    },
    {
      title: 'Quarterly Field Newsletter: Voices from Coastal Odisha',
      type: 'Newsletter',
      period: 'Q3 2026',
      size: '1.2 MB • PDF',
      description:
        'Highlights from village SHG handloom training, farm pond rejuvenation, and solar rooftop installations.',
    },
    {
      title: 'Event Report: Annual Skilling & Developed Odisha 2036 Conclave',
      type: 'Event Report',
      period: 'August 2026',
      size: '2.1 MB • PDF',
      description:
        'Proceedings and whitepaper on public-private CSR models for rural employment in Eastern India.',
    },
  ];

  const stories = [
    {
      title: 'A Young Woman Finding Her Voice Through Tailoring & Micro-Enterprise',
      name: 'Puspalata Mohanty',
      district: 'Puri District',
      narrative:
        'Leading a 12-member Self-Help Group supplying school uniforms to local institutions, earning steady independent income and speaking with confidence in her panchayat.',
      sdg: 'SDG 5 & 10',
    },
    {
      title: 'Staying in His Village: A Solar Technician’s Journey',
      name: 'Ranjan Barik',
      district: 'Bhadrak District',
      narrative:
        'Trained under SkillEM green skills program. Now manages decentralized solar rooftops across 6 neighboring villages without needing to migrate to distant cities.',
      sdg: 'SDG 1 & 13',
    },
    {
      title: 'Eradicating Monsoon Diarrhea Through Community Water Audits',
      name: 'Sanatan Nayak & Village Council',
      district: 'Ganjam District',
      narrative:
        'Collaborated with Dinabandhu Foundation mobile health van to test tube wells, fix pipe leakages, and educate families on water sanitization.',
      sdg: 'SDG 3 & 6',
    },
  ];

  const tabs: Array<{
    id: 'news' | 'events' | 'gallery' | 'reports' | 'stories';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'news', label: 'News & Updates', icon: Newspaper },
    { id: 'events', label: 'Events & Campaigns', icon: Calendar },
    { id: 'gallery', label: 'Photo & Video Gallery', icon: ImageIcon },
    { id: 'reports', label: 'Annual & Impact Reports', icon: FileText },
    { id: 'stories', label: 'Blog / Stories of Change', icon: BookOpen },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="MEDIA CORNER & PUBLICATIONS"
        title="Media Corner: News, Field Updates & Publications"
        subtitle="Explore ground-level dispatches, events & campaigns, photo & video galleries, audited annual reports, newsletters, and stories of change from Dinabandhu Foundation."
      />

      {/* 2. Interactive Navigation Tabs */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center gap-2 py-2.5 sm:py-3 px-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0B1B38] to-[#193B8A] text-white shadow-md scale-[1.03] border border-[#D6AD60]/50'
                      : 'bg-[#F4F7FB] text-[#0B1B38] hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D6AD60]' : 'text-[#193B8A]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Tab Content Section */}
      <section className="py-12 sm:py-20 bg-[#F4F7FB] bg-texture-dots-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          {/* Tab 1: News & Updates in Document-Stub Shapes */}
          {activeTab === 'news' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                    <span>PRESS &amp; DISPATCHES</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Latest Field Dispatches &amp; Press Coverage
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Stay updated on our activities across health, environment, and skilling in Odisha.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {newsItems.map((item, i) => (
                  <ScrollReveal key={i} animation="fade-up" delay={i * 80}>
                    <div className="bg-white rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-sm rounded-bl-sm p-6 sm:p-7 border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-[0_18px_45px_-14px_rgba(11,27,56,0.16)] hover:-translate-y-1 transition-all duration-300 space-y-4 flex flex-col justify-between h-full group">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider bg-[#F4F7FB] px-3 py-1 rounded-full border border-[#D6AD60]/40">
                            {item.category}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">{item.date}</span>
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.snippet}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7B3E]">
                          {item.tag}
                        </span>
                        <Link
                          href="/contact"
                          className="text-xs font-bold text-[#193B8A] hover:text-[#0B1B38] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                        >
                          <span>Media Inquiry</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Social Channels Live Feed Banner */}
              <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#0B1B38] text-white rounded-3xl p-6 sm:p-8 border border-[#D6AD60]/40 shadow-[0_20px_50px_-15px_rgba(11,27,56,0.4)] flex flex-col sm:flex-row items-center justify-between gap-5 mt-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
                <div className="relative z-10 text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6AD60]">
                    REAL-TIME UPDATES
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                    Follow Our Ground Operations On Social Media
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Live broadcasts from medical vans, sapling counts, and trainee placements updated weekly.
                  </p>
                </div>
                <div className="flex-shrink-0 relative z-10">
                  <SocialIcons variant="footer" />
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Events & Campaigns in Scalloped Cards */}
          {activeTab === 'events' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                    <span>FIELD CALENDAR</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Grassroots Events &amp; Public Campaigns
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Active field drives bringing together youth, rural women, panchayats, and health professionals.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {events.map((ev, i) => (
                  <ScrollReveal key={i} animation="fade-up" delay={i * 80}>
                    <div className="bg-white rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-md rounded-br-md border border-slate-200 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-[0_20px_45px_-14px_rgba(11,27,56,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full group overflow-hidden">
                      {ev.image && (
                        <div className="relative aspect-[16/9] w-full bg-[#0B1B38] overflow-hidden">
                          <Image
                            src={ev.image}
                            alt={ev.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B38]/60 via-transparent to-transparent" />
                          <div className="absolute top-3 left-3">
                            <span className="text-[10px] sm:text-xs font-bold text-[#D6AD60] bg-[#0B1B38]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#D6AD60]/40 shadow-sm">
                              {ev.type}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            {!ev.image && (
                              <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] bg-[#F4F7FB] px-3 py-1 rounded-full border border-slate-200">
                                {ev.type}
                              </span>
                            )}
                            <span className="text-xs font-mono text-[#9A7B3E] font-semibold">{ev.date}</span>
                          </div>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                            {ev.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ev.desc}</p>
                        </div>
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                          <span>Location: {ev.location}</span>
                          <Link
                            href="/get-involved?type=volunteer"
                            className="text-[#193B8A] font-bold hover:text-[#0B1B38] hover:underline inline-flex items-center gap-1"
                          >
                            <span>Join Event</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Photo & Video Gallery with Real Field Photos & Lightbox */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 sm:space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                    <span>FIELD DOCUMENTATION</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Moments from the Field: Grassroots Action in Focus
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Authentic documentation of community clinics, solar skill workshops, environmental drives, and women&apos;s self-help groups across 10 districts of Odisha.
                  </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto mb-8">
                  {[
                    { id: 'all', label: `All Photos (${GALLERY_PHOTOS.length})` },
                    { id: 'skilling', label: 'Skill Development' },
                    { id: 'health', label: 'Public Health' },
                    { id: 'environment', label: 'Environment' },
                    { id: 'community', label: 'Community Welfare' },
                    { id: 'campus', label: 'Campus & Facilities' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setGalleryCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                        galleryCategory === cat.id
                          ? 'bg-[#193B8A] text-white shadow-md scale-105 border border-[#193B8A]'
                          : 'bg-white text-[#0B1B38] hover:border-[#D6AD60] border border-slate-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </ScrollReveal>

              {/* Photo Grid in Distinct Asymmetric Rounded Frames */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredPhotos.map((photo, i) => (
                  <ScrollReveal key={photo.id} animation="fade-up" delay={(i % 6) * 70}>
                    <div
                      onClick={() => setSelectedPhoto(photo)}
                      className="cursor-pointer bg-white rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border border-slate-200 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-[0_22px_50px_-14px_rgba(11,27,56,0.18)] hover:border-[#D6AD60] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden group h-full"
                    >
                      {/* Image Frame */}
                      <div className="relative aspect-[4/3] w-full bg-[#0B1B38] overflow-hidden">
                        <Image
                          src={photo.src}
                          alt={photo.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B38]/80 via-transparent to-[#0B1B38]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3.5 text-white">
                          <span className="text-[11px] font-semibold bg-[#0B1B38]/90 text-[#D6AD60] border border-[#D6AD60]/40 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
                            <Maximize2 className="w-3 h-3" />
                            <span>Click to Zoom</span>
                          </span>
                          <span className="text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded">
                            {photo.date}
                          </span>
                        </div>
                        {/* Static Category Badge */}
                        <div className="absolute top-2.5 left-2.5">
                          <span className="text-[10px] font-bold tracking-wider text-[#0B1B38] bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full shadow-sm border border-[#D6AD60]/50">
                            {photo.categoryLabel}
                          </span>
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium mb-1">
                            <MapPin className="w-3 h-3 text-[#193B8A] flex-shrink-0" />
                            <span>{photo.location}</span>
                          </div>
                          <h4 className="font-serif font-bold text-[#0B1B38] text-sm sm:text-base group-hover:text-[#193B8A] transition-colors leading-snug">
                            {photo.title}
                          </h4>
                          <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{photo.description}</p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-[#193B8A]">
                          <span>View Full Resolution</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Lightbox Modal */}
              {selectedPhoto && (
                <div
                  className="fixed inset-0 z-50 bg-[#0B1B38]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <div
                    className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D6AD60]/70"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(null)}
                      className="absolute top-3 right-3 z-10 p-2 bg-[#0B1B38]/85 hover:bg-[#0B1B38] text-white rounded-full transition shadow-lg border border-[#D6AD60]/40"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#0B1B38]">
                      <Image
                        src={selectedPhoto.src}
                        alt={selectedPhoto.title}
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>

                    <div className="p-4 sm:p-6 bg-[#F4F7FB] space-y-2 border-t border-slate-200">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#0B1B38] bg-white px-3 py-1 rounded-full border border-[#D6AD60]/50">
                          {selectedPhoto.categoryLabel}
                        </span>
                        <div className="flex items-center gap-3 text-xs text-slate-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#193B8A]" />
                            {selectedPhoto.location}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#193B8A]" />
                            {selectedPhoto.date}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                        {selectedPhoto.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {selectedPhoto.description}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Annual & Impact Reports in Dossier Folders */}
          {activeTab === 'reports' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                    <span>PUBLICATIONS ARCHIVE</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Annual Reports, Impact Reports &amp; Newsletters
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Download our audited annual accounts, CSR apex portfolios, and quarterly newsletters.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {reports.map((rep, i) => (
                  <ScrollReveal key={i} animation="fade-up" delay={i * 80}>
                    <div className="bg-white rounded-2xl rounded-tr-none border border-slate-200 border-t-4 border-t-[#193B8A] hover:border-t-[#D6AD60] p-5 sm:p-7 shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-[0_18px_45px_-14px_rgba(11,27,56,0.16)] hover:-translate-y-1 transition-all duration-300 space-y-4 flex flex-col justify-between h-full">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] bg-[#F4F7FB] px-2.5 py-0.5 rounded-full border border-[#D6AD60]/40">
                            {rep.type}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">{rep.period}</span>
                        </div>
                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38] leading-snug">
                          {rep.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{rep.description}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-slate-500">{rep.size}</span>
                        <a
                          href={`mailto:${FOUNDATION_META.email}?subject=Request%20Report%20${encodeURIComponent(rep.title)}`}
                          className="btn-shine inline-flex items-center gap-1.5 bg-[#0B1B38] hover:bg-[#193B8A] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all shadow-sm"
                        >
                          <Download className="w-3.5 h-3.5 text-[#D6AD60]" />
                          <span>Request PDF</span>
                        </a>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: Blog & Stories of Change */}
          {activeTab === 'stories' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                    <span>VOICES FROM ODISHA</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Blog / Stories of Change &amp; Success Stories
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Personal journeys of youth, mothers, and artisans across Odisha.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {stories.map((s, i) => (
                  <ScrollReveal key={i} animation="fade-up" delay={i * 80}>
                    <div className="bg-white rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md p-6 border border-slate-200 border-l-4 border-l-[#D6AD60] shadow-[0_12px_35px_-12px_rgba(11,27,56,0.09)] hover:shadow-[0_18px_45px_-14px_rgba(11,27,56,0.16)] hover:-translate-y-1 transition-all duration-300 space-y-3 flex flex-col justify-between h-full group">
                      <div className="space-y-3">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#193B8A] bg-[#F4F7FB] px-3 py-1 rounded-full border border-slate-200">
                          {s.sdg} • {s.district}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors leading-snug">
                          {s.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{s.narrative}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-[#9A7B3E]">
                        Beneficiary: <span className="text-[#0B1B38]">{s.name}</span>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function MediaCornerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0B1B38] text-sm font-medium">
          Loading media corner...
        </div>
      }
    >
      <MediaCornerContent />
    </Suspense>
  );
}
