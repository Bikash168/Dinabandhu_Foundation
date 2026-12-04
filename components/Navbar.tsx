'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { FOUNDATION_META } from '@/data/foundationData';
import SocialIcons from './SocialIcons';

interface SubMenuItem {
  label: string;
  href: string;
  description: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  subItems?: SubMenuItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'about',
    label: 'About Us',
    href: '/about',
    subItems: [
      {
        label: 'Our Story',
        href: '/about/our-story',
        description: 'Founded in 1999 in coastal Odisha',
      },
      {
        label: 'Our Founder',
        href: '/about/our-founder',
        description: 'Late Sri Dinabandhu Panigrahi (1917–1997)',
      },
      {
        label: 'Vision & Mission',
        href: '/about/vision-mission',
        description: 'World-standard education & grassroots skilling',
      },
      {
        label: 'Core Values',
        href: '/about/core-values',
        description: 'Transparency, inclusion & sustainability',
      },
      {
        label: 'Our Team',
        href: '/about/our-team',
        description: 'Dedicated leadership & 20-member field force',
      },
      {
        label: 'Legal Status & Registrations',
        href: '/about/legal-status',
        description: 'Indian Trust Act 1882 • 12AA & 80G Certified',
      },
      {
        label: 'Annual Reports',
        href: '/about/annual-reports',
        description: 'Audited accounts, impact reports & newsletters',
      },
    ],
  },
  { id: 'work', label: 'What we do', href: '/what-we-do' },
  { id: 'where', label: 'Where we work', href: '/where-we-work' },
  { id: 'impact', label: 'Impact Stories', href: '/impact' },
  { id: 'involved', label: 'Get Involved', href: '/get-involved' },
  { id: 'media', label: 'Media Corner', href: '/media' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'contact', label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [aboutExpandedMobile, setAboutExpandedMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const isNavItemActive = (item: NavItem) => {
    const cleanHref = item.href.split('?')[0];
    if (cleanHref === '/') return pathname === '/';
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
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

  return (
    <>
      {/* Main Header: white background with royal blue serif links, gold accent border & blue social icons */}
      <header
        ref={navRef}
        className="w-full sticky top-0 z-40 bg-white/95 backdrop-blur-md text-[#193B8A] shadow-md border-b-2 border-[#D6AD60]/60"
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-6 xl:px-10">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3">
            {/* Left: Official Logo in Crisp White Seal */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 flex-1 lg:flex-initial lg:flex-shrink-0 min-w-0 group"
              aria-label="Dinabandhu Foundation Home"
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex-shrink-0 bg-white rounded-full p-1 shadow-sm ring-2 ring-[#D6AD60]/60 flex items-center justify-center transition-transform group-hover:scale-105 duration-200">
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
                <span className="font-bold text-xs xs:text-sm sm:text-base text-[#0504A5] tracking-tight leading-tight truncate">
                  DINABANDHU FOUNDATION
                </span>
                <span className="text-[9px] xs:text-[10px] text-[#193B8A]/85 truncate">
                  Est. 1999 • Bhubaneswar, Odisha
                </span>
              </div>
            </Link>

            {/* Center: Desktop Navigation Links (Only About Us carries a submenu) */}
            <nav
              className="hidden lg:flex items-center justify-center gap-1 lg:gap-1.5 xl:gap-2.5 2xl:gap-4 flex-1 min-w-0"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item);
                const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
                const isOpen = openDropdown === item.id;

                const linkClasses = `relative inline-flex items-center gap-1 font-serif text-[13.5px] xl:text-[15.5px] 2xl:text-[17px] font-semibold tracking-[0.015em] px-2 xl:px-3 2xl:px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap after:content-[''] after:absolute after:bottom-0.5 after:left-2 xl:after:left-3 after:right-2 xl:after:right-3 after:h-[2px] after:rounded-full after:bg-[#D6AD60] after:transition-transform after:duration-200 ${
                  isActive || isOpen
                    ? 'text-[#0504A5] bg-blue-50 after:scale-x-100'
                    : 'text-[#193B8A] hover:text-[#0504A5] hover:bg-blue-50/70 after:scale-x-0 hover:after:scale-x-100'
                }`;

                if (!hasSubItems) {
                  return (
                    <Link key={item.id} href={item.href} className={linkClasses}>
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
                    <Link
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      onFocus={() => setOpenDropdown(item.id)}
                      className={linkClasses}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0504A5]' : 'text-[#193B8A]/80'
                        }`}
                      />
                    </Link>

                    {isOpen && item.subItems && (
                      <div className="absolute top-full left-0 pt-2 z-50 w-[490px]">
                        <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 border-t-[3px] border-t-[#D6AD60] p-3 grid grid-cols-2 gap-1.5">
                          {item.subItems.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-3 py-2.5 rounded-xl transition-colors group ${
                                  isSubActive ? 'bg-blue-50/90' : 'hover:bg-[#F4F7FB]'
                                }`}
                              >
                                <strong
                                  className={`block text-xs font-bold leading-snug ${
                                    isSubActive
                                      ? 'text-[#0504A5]'
                                      : 'text-[#0B1B38] group-hover:text-[#0504A5]'
                                  }`}
                                >
                                  {sub.label}
                                </strong>
                                <span className="block text-[11px] text-slate-500 leading-tight mt-0.5">
                                  {sub.description}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right: Social Media Icons + Mobile Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 xl:gap-4 flex-shrink-0">
              <div className="hidden sm:flex items-center">
                <SocialIcons variant="navbar" />
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0504A5] hover:bg-blue-50 transition focus:outline-none focus:ring-2 focus:ring-[#193B8A]/40"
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
        className={`fixed top-0 right-0 h-full w-full max-w-[92vw] sm:max-w-md bg-white z-50 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out ${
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
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="p-2 rounded-xl text-blue-100 hover:text-white hover:bg-white/10 transition"
            aria-label="Close Navigation Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isContact = item.id === 'contact';
            const isActive = isNavItemActive(item);
            const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);

            if (hasSubItems && item.subItems) {
              return (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-xl overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex-1 px-4 py-3 text-sm font-bold transition ${
                        isActive ? 'text-[#0504A5] bg-blue-50/70' : 'text-slate-800 hover:text-[#0504A5]'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setAboutExpandedMobile(!aboutExpandedMobile)}
                      className="px-3.5 py-3 text-slate-500 hover:text-[#0504A5] border-l border-slate-200"
                      aria-label="Toggle About Us submenu"
                      aria-expanded={aboutExpandedMobile}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          aboutExpandedMobile ? 'rotate-180 text-[#0504A5]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {aboutExpandedMobile && (
                    <div className="bg-[#F4F7FB] px-3 py-2.5 space-y-1 border-t border-slate-200">
                      {item.subItems.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setDrawerOpen(false)}
                            className={`block py-1.5 px-2.5 rounded-lg transition group ${
                              isSubActive ? 'bg-white' : 'hover:bg-white'
                            }`}
                          >
                            <strong
                              className={`block text-xs ${
                                isSubActive
                                  ? 'text-[#0504A5]'
                                  : 'text-[#0B1B38] group-hover:text-[#0504A5]'
                              }`}
                            >
                              {sub.label}
                            </strong>
                            <span className="block text-[11px] text-slate-500">
                              {sub.description}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={
                  isContact
                    ? 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-white bg-[#0504A5] hover:bg-[#193B8A] transition shadow-sm'
                    : isActive
                    ? 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-[#0504A5] bg-blue-50/90 border border-[#D6AD60]/50 transition'
                    : 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-slate-800 hover:text-[#0504A5] hover:bg-blue-50/70 transition'
                }
              >
                <span>{item.label}</span>
                <ArrowRight
                  className={`w-4 h-4 ${
                    isContact ? 'text-blue-200' : isActive ? 'text-[#D6AD60]' : 'text-slate-400'
                  }`}
                />
              </Link>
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
