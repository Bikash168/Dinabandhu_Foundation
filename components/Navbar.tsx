'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Instagram
} from 'lucide-react';
import { FOUNDATION_META, SOCIAL_LINKS } from '@/data/foundationData';
import SocialIcons from './SocialIcons';

interface SubMenuItem {
  label: string;
  href: string;
  description: string;
  accentClass?: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  showChevron?: boolean;
  alignRight?: boolean;
  twoColumn?: boolean;
  subItems?: SubMenuItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/'
  },
  {
    id: 'about',
    label: 'About Us',
    href: '/about',
    showChevron: true,
    twoColumn: true,
    subItems: [
      {
        label: 'Our Story',
        href: '/about#story',
        description: 'Founded in 1999 by Mrs. Shovana Devi'
      },
      {
        label: 'Our Founder',
        href: '/about#founder',
        description: 'Late Sri Dinabandhu Panigrahi (1917–1997)'
      },
      {
        label: 'Leadership & Governance',
        href: '/about#governance',
        description: 'Dr. B.B. Panigrahi & Smt. Smitarani Panigrahi'
      },
      {
        label: 'Vision & Mission',
        href: '/about#vision',
        description: 'Aggressive positive thinking & execution'
      },
      {
        label: 'Core Values & The Trust',
        href: '/about#trust',
        description: 'Indian Trust Act 1882 • 12AA & 80G Certified'
      },
      {
        label: 'Our Team',
        href: '/about#team',
        description: 'Dedicated 20-member field force'
      },
      {
        label: 'Legal Status & Registrations',
        href: '/about#legal',
        description: 'Bhubaneswar statutory registration'
      },
      {
        label: 'Annual Reports',
        href: '/media?tab=reports',
        description: 'Audited financial statements'
      }
    ]
  },
  {
    id: 'work',
    label: 'What we do',
    href: '/what-we-do',
    showChevron: true,
    subItems: [
      {
        label: 'Health',
        href: '/what-we-do?tab=health',
        description: 'Preventive care, screening & maternal health (8 Focus Areas)',
        accentClass: 'text-[#0504A5]'
      },
      {
        label: 'Environment and Sustainability',
        href: '/what-we-do?tab=environment',
        description: 'Tree plantation, water, waste & eco-clubs (8 Focus Areas)',
        accentClass: 'text-emerald-800'
      },
      {
        label: 'Skill Development',
        href: '/what-we-do?tab=skills',
        description: 'DDU-GKY, PMKVY, women SHGs & digital tools (8 Focus Areas)',
        accentClass: 'text-amber-800'
      }
    ]
  },
  {
    id: 'where',
    label: 'Where we work',
    href: '/where-we-work',
    subItems: [
      {
        label: 'Districts Served',
        href: '/where-we-work#districts',
        description: '10 operational districts across Odisha'
      },
      {
        label: 'Training Centres',
        href: '/where-we-work#training-centres',
        description: 'Bhubaneswar, Bhadrak, Ganjam & Koraput'
      },
      {
        label: 'Partner Institutions',
        href: '/where-we-work#institutions',
        description: 'Trident Academy of Tech, SkillEM, Indevin'
      },
      {
        label: 'Beneficiary Profile',
        href: '/where-we-work#beneficiaries',
        description: 'Rural & Tribal Communities'
      }
    ]
  },
  {
    id: 'impact',
    label: 'Impact Stories',
    href: '/impact'
  },
  {
    id: 'involved',
    label: 'Get Involved',
    href: '/get-involved',
    alignRight: true,
    subItems: [
      {
        label: 'Volunteer',
        href: '/get-involved?type=volunteer',
        description: 'Join village health camps & afforestation drives'
      },
      {
        label: 'Corporate CSR Partnership',
        href: '/csr-partnerships',
        description: '12AA & 80G Certified CSR Apex Integrator',
        accentClass: 'text-[#0504A5]'
      },
      {
        label: 'Collaborate / Partner With Us',
        href: '/get-involved?type=collaborate',
        description: 'Institutional, NGO & research alliances'
      },
      {
        label: 'Fundraise For Us',
        href: '/get-involved?type=fundraise',
        description: 'Champion grassroots empowerment causes'
      },
      {
        label: 'Internship',
        href: '/get-involved?type=internship',
        description: 'Experiential learning in community development'
      }
    ]
  },
  {
    id: 'contact',
    label: 'Contact Us',
    href: '/contact'
  },
  {
    id: 'media',
    label: 'Media Corner',
    href: '/media',
    alignRight: true,
    subItems: [
      {
        label: 'News & Updates',
        href: '/media?tab=news',
        description: 'Field dispatches & press releases'
      },
      {
        label: 'Events & Campaigns',
        href: '/media?tab=events',
        description: 'Tree plantation weeks & diagnostic camps'
      },
      {
        label: 'Photo & Video Gallery',
        href: '/media?tab=gallery',
        description: 'Grassroots action in focus'
      },
      {
        label: 'Annual Reports & Newsletters',
        href: '/media?tab=reports',
        description: 'Audited accounts & impact decks'
      }
    ]
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '/media?tab=stories'
  }
];

function FacebookCircleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function XBrandIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const toggleAccordion = (key: string) => {
    setOpenAccordion(openAccordion === key ? null : key);
  };

  // Close drawer and dropdowns on Escape key press or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenDropdown(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [drawerOpen]);

  const instagramLink = SOCIAL_LINKS.find((s) => s.icon === 'Instagram');
  const facebookLink = SOCIAL_LINKS.find((s) => s.icon === 'Facebook');
  const twitterLink = SOCIAL_LINKS.find((s) => s.icon === 'Twitter');

  return (
    <>
      {/* Main Header matching reference deep royal blue (#0504A5) theme & inline serif navigation */}
      <header
        ref={navRef}
        className="w-full sticky top-0 z-40 bg-[#0504A5] text-white shadow-md border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            {/* Left: Official Logo in Crisp White Seal */}
            <Link
              href="/"
              className="flex items-center gap-2.5 flex-shrink-0 lg:flex-shrink-0 min-w-0 group"
              aria-label="Dinabandhu Foundation Home"
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex-shrink-0 bg-white rounded-full p-1 shadow-md ring-2 ring-white/25 flex items-center justify-center transition-transform group-hover:scale-105 duration-200">
                <Image
                  src="/images/logo.png"
                  alt="Dinabandhu Foundation Official Seal"
                  width={56}
                  height={56}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
              <div className="flex flex-col lg:hidden min-w-0">
                <span className="font-bold text-xs xs:text-sm sm:text-base text-white tracking-tight leading-tight truncate">
                  DINABANDHU FOUNDATION
                </span>
                <span className="text-[9px] xs:text-[10px] text-blue-100/90 truncate">
                  Est. 1999 • Bhubaneswar, Odisha
                </span>
              </div>
            </Link>

            {/* Center/Right: Desktop Horizontal Navigation Links + Submenu Dropdowns */}
            <nav
              className="hidden lg:flex items-center justify-center gap-2.5 xl:gap-4 2xl:gap-5 flex-1 min-w-0"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
                const isOpen = openDropdown === item.id;

                if (!hasSubItems) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="font-serif text-[12.5px] xl:text-[14px] 2xl:text-[15px] text-white hover:text-amber-200 transition-colors whitespace-nowrap py-2"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        onFocus={() => setOpenDropdown(item.id)}
                        className="inline-flex items-center gap-1 font-serif text-[12.5px] xl:text-[14px] 2xl:text-[15px] text-white hover:text-amber-200 transition-colors whitespace-nowrap py-2"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                      >
                        <span>{item.label}</span>
                        {item.showChevron && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 opacity-90 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </Link>
                    </div>

                    {/* Dropdown Sub-menu preserving all previous submenu links */}
                    {isOpen && item.subItems && (
                      <div
                        className={`absolute top-full pt-1.5 z-50 ${
                          item.alignRight ? 'right-0' : 'left-0'
                        } ${item.twoColumn ? 'w-[460px]' : 'w-72'}`}
                      >
                        <div className="bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200/90 p-2.5 overflow-hidden">
                          <div
                            className={
                              item.twoColumn
                                ? 'grid grid-cols-2 gap-1.5'
                                : 'flex flex-col gap-1'
                            }
                          >
                            {item.subItems.map((sub) => (
                              <Link
                                key={sub.href + sub.label}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="block px-3 py-2 rounded-lg hover:bg-blue-50/80 transition-colors group"
                              >
                                <strong
                                  className={`block text-xs font-bold leading-snug group-hover:text-[#0504A5] ${
                                    sub.accentClass ?? 'text-slate-900'
                                  }`}
                                >
                                  {sub.label}
                                </strong>
                                <span className="block text-[11px] text-slate-500 leading-tight mt-0.5">
                                  {sub.description}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right: Crisp White Social Icons (Instagram, Facebook, X) + Mobile Hamburger */}
            <div className="flex items-center gap-3.5 sm:gap-4 flex-shrink-0">
              <div className="hidden sm:flex items-center gap-3.5">
                {instagramLink && (
                  <a
                    href={instagramLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={instagramLink.ariaLabel}
                    title={instagramLink.name}
                    className="text-white hover:text-amber-200 transition-transform duration-200 hover:scale-110"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {facebookLink && (
                  <a
                    href={facebookLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={facebookLink.ariaLabel}
                    title={facebookLink.name}
                    className="text-white hover:text-amber-200 transition-transform duration-200 hover:scale-110"
                  >
                    <FacebookCircleIcon className="w-[17px] h-[17px]" />
                  </a>
                )}
                {twitterLink && (
                  <a
                    href={twitterLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={twitterLink.ariaLabel}
                    title={twitterLink.name}
                    className="text-white hover:text-amber-200 transition-transform duration-200 hover:scale-110"
                  >
                    <XBrandIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Hamburger Menu Toggle Icon (Mobile / Tablet < lg) */}
              <button
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-white/25 text-white hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-white/60"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop Overlay when Drawer is open */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity animate-in fade-in duration-200"
          aria-hidden="true"
        />
      )}

      {/* Slide-over Right Navigation Drawer for Mobile / Tablet */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation Menu"
      >
        {/* Drawer Top Header */}
        <div className="p-5 sm:p-6 border-b border-white/15 flex items-center justify-between bg-[#0504A5] text-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 relative flex-shrink-0 bg-white rounded-full p-1 shadow-md ring-2 ring-white/25 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Logo"
                width={44}
                height={44}
                className="object-contain w-full h-full"
              />
            </div>
            <div>
              <span className="font-extrabold text-sm text-white block leading-tight">
                DINABANDHU FOUNDATION
              </span>
              <span className="text-[10px] font-medium text-blue-100 uppercase">
                Est. 1999 • Bhubaneswar
              </span>
            </div>
          </div>

          <button
            onClick={() => setDrawerOpen(false)}
            className="p-2 rounded-xl text-blue-100 hover:text-white hover:bg-white/10 transition"
            aria-label="Close Navigation Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Scrollable Navigation Links preserving all previous submenus */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
          {NAV_ITEMS.map((item) => {
            const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
            const isExpanded = openAccordion === item.id;

            if (!hasSubItems) {
              const isContact = item.id === 'contact';
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={
                    isContact
                      ? 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-white bg-[#0504A5] hover:bg-blue-900 transition shadow-sm'
                      : 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-slate-800 hover:text-[#0504A5] hover:bg-blue-50/70 transition'
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    className={`w-4 h-4 ${isContact ? 'text-blue-200' : 'text-slate-400'}`}
                  />
                </Link>
              );
            }

            return (
              <div
                key={item.id}
                className="border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-slate-800 hover:text-[#0504A5] hover:bg-slate-50 transition text-left"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && item.subItems && (
                  <div className="bg-slate-50 px-4 py-2.5 space-y-1.5 text-xs border-t border-slate-200">
                    {item.subItems.map((sub) => (
                      <Link
                        key={sub.href + sub.label}
                        href={sub.href}
                        onClick={() => setDrawerOpen(false)}
                        className="block py-1.5 px-2 rounded-lg hover:bg-white hover:text-[#0504A5] transition"
                      >
                        <strong
                          className={`block ${sub.accentClass ?? 'text-slate-800'}`}
                        >
                          {sub.label}
                        </strong>
                        <span className="text-slate-500 text-[11px]">
                          {sub.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Drawer Bottom Utility & Info */}
        <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
          <Link
            href="/csr-partnerships"
            onClick={() => setDrawerOpen(false)}
            className="w-full flex items-center justify-center gap-2 bg-[#0504A5] hover:bg-blue-900 text-white font-bold py-2.5 rounded-xl text-xs shadow transition"
          >
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Corporate CSR Desk (12AA &amp; 80G)</span>
          </Link>

          <div className="text-[11px] text-slate-600 space-y-1 pt-1">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0504A5] flex-shrink-0" />
              <span>Bhubaneswar, Odisha, India</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0504A5] flex-shrink-0" />
              <span>{FOUNDATION_META.email}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0504A5] flex-shrink-0" />
              <span>Mon–Sat | 10:00 AM – 6:00 PM IST</span>
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-600 block mb-2">
              Connect With Us:
            </span>
            <SocialIcons variant="drawer" />
          </div>
        </div>
      </aside>
    </>
  );
}
