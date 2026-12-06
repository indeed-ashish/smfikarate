import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandWordmark } from './Emblem';

interface NavbarProps {
  onOpenTrial: (defaultProgram?: string) => void;
}

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Planner', href: '#planner' },
  { label: 'Locations', href: '#locations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#philosophy' },
];

export function Navbar({ onOpenTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-[1100px] rounded-[6px] transition-all duration-300 ${
          scrolled
            ? 'bg-[#FDFDFD]/96 shadow-[0_12px_40px_rgba(0,0,0,0.22)] border border-black/8'
            : 'bg-[#FDFDFD]/95 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
        } backdrop-blur-md`}
      >
        <div className="flex items-center justify-between gap-8 px-5 sm:px-6 h-[60px]">
          {/* Zone 1: Brand */}
          <a
            href="#top"
            aria-label="Shotokan Martial Art Home"
            className="focus-visible:outline-2 focus-visible:outline-[#EA4C1D] rounded-sm"
          >
            <BrandWordmark />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-medium text-[#171717]/85 hover:text-[#EA4C1D] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA4C1D] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="relative overflow-hidden px-5 py-2.5 text-[13px] font-medium text-[#FDFDFD] bg-[#0A0A0A] rounded-[4px] hover:bg-[#1C1917] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C1D]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 rounded-full bg-[#EA4C1D]/40 blur-md"
              />
              <span className="relative">Book Trial</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] bg-[#0A0A0A] text-[#FDFDFD] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-black/10 px-5 py-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-[15px] font-medium text-[#171717] hover:text-[#EA4C1D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
