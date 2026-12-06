import React from 'react';
import { ChevronRight } from 'lucide-react';

export function EmberBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-[#EA4C1D] text-[#080808] rounded-[2px] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 fill-current">
        <path d="M8 2a6 6 0 1 0 6 6h-3a3 3 0 1 1-3-3V2z" />
      </svg>
    </span>
  );
}

export function BrandWordmark({ dark = false }: { dark?: boolean }) {
  const ink = dark ? 'text-[#FDFDFD]' : 'text-[#171717]';
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${ink}`}>
      <svg
        viewBox="0 0 42 22"
        className="w-8 h-5 fill-current shrink-0"
        aria-hidden="true"
      >
        {/* Geometric S */}
        <path d="M2 15.2h6.2c.9 0 1.4-.4 1.4-1.1 0-.7-.5-1-1.6-1.2l-2.6-.5C2.8 11.9 1.6 10.6 1.6 8.3 1.6 5.6 3.7 4 6.8 4h5.6v2.8H6.9c-.9 0-1.5.4-1.5 1.1 0 .7.5 1 1.7 1.2l2.5.5c2.7.5 3.9 1.8 3.9 4.1 0 2.8-2.1 4.3-5.3 4.3H2v-2.8z" />
        {/* Geometric M */}
        <path d="M15.6 18V4h3.5l3.2 7.8L25.5 4H29v14h-3V9.6L23.2 16h-1.9l-2.8-6.4V18h-2.9z" />
        {/* Geometric A */}
        <path d="M30.8 18 35.2 4h3.2L41 18h-2.9l-.7-2.6h-3.6L33.1 18h-2.3zm3.6-5.2h2.5l-1.2-4.6-1.3 4.6z" />
        <rect x="38.8" y="3.5" width="2.4" height="2.4" fill="#EA4C1D" />
      </svg>
      <span className="font-sans text-[13px] font-semibold tracking-tight">
        Shotokan Martial Art
      </span>
    </span>
  );
}

interface SplitActionButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: 'dark' | 'light' | 'ember-dark';
  className?: string;
}

export function SplitActionButton({
  label,
  onClick,
  href,
  variant = 'dark',
  className = '',
}: SplitActionButtonProps) {
  const baseBg =
    variant === 'light'
      ? 'bg-[#171717] text-[#FDFDFD] hover:bg-[#262626]'
      : variant === 'ember-dark'
        ? 'bg-[#3D1D14]/90 text-[#FDFDFD] hover:bg-[#4F2519] border border-white/10'
        : 'bg-[#252220] text-[#FDFDFD] hover:bg-[#322E2B]';

  const content = (
    <>
      <span className="px-6 py-3.5 text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap">
        {label}
      </span>
      <span className="flex items-center justify-center w-11 self-stretch bg-[#EA4C1D] text-white transition-transform duration-200 group-hover:bg-[#D64014]">
        <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`group inline-flex items-center overflow-hidden rounded-[3px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C1D] ${baseBg} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center overflow-hidden rounded-[3px] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C1D] ${baseBg} ${className}`}
    >
      {content}
    </button>
  );
}
