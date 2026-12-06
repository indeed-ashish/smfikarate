import React, { useState } from 'react';
import { MapPin, Calendar, Plus, Minus, ArrowUpRight, X } from 'lucide-react';
import { EmberBadgeIcon, SplitActionButton } from './Emblem';
import {
  DOJO_LOCATIONS,
  FAQ_ITEMS,
  FOUNDER_ARENA_IMAGE,
  GALLERY_ITEMS,
  SEMINAR_IMAGE,
  SENSEI_PORTRAIT_IMAGE,
  STUDENT_TESTIMONIALS,
  type GalleryItem,
} from '../data/dojoContent';

interface DojoAcademyAndGalleryProps {
  onOpenTrial: (defaultProgram?: string, defaultLocation?: string) => void;
}

export function DojoAcademyAndGallery({ onOpenTrial }: DojoAcademyAndGalleryProps) {
  const [activeLocIdx, setActiveLocIdx] = useState<number>(0);
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Achievements' | 'Championships' | 'Blackbelts'>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const selectedLocation = DOJO_LOCATIONS[activeLocIdx];
  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  return (
    <div className="bg-[#FAF7F2] text-[#171717]">
      {/* Section 8: Split Dojo & Locations Showcase (Mirrors Academy Split) */}
      <section id="locations" className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Info & Location Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <EmberBadgeIcon />
                  <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#8F3D1E]">
                    Delhi Training Centres
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#171717] mb-5">
                  Shotokan Central Delhi Dojo
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#524E4A] mb-7">
                  Train at our main Mandir Marg dojo or join satellite and home-coaching batches across Karol Bagh, Connaught Place, and Chawri Bazar.
                </p>

                <SplitActionButton
                  label="Book Location Visit"
                  variant="light"
                  onClick={() => onOpenTrial('Karate Classes for Adults & Kids', selectedLocation.name)}
                />
              </div>

              {/* Location Switcher & Upcoming Trial Card */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5 p-1 rounded-[8px] bg-[#EFEAE1]">
                  {DOJO_LOCATIONS.map((loc, idx) => (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => setActiveLocIdx(idx)}
                      className={`px-3 py-1.5 rounded-[6px] text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeLocIdx === idx
                          ? 'bg-white text-[#171717] shadow-sm'
                          : 'text-[#524E4A] hover:text-[#171717]'
                      }`}
                    >
                      {loc.name.replace(' Main Dojo', '').replace(' Training Centre', '')}
                    </button>
                  ))}
                </div>

                <div className="rounded-[12px] bg-white border border-black/8 p-6">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#8F3D1E] mb-2">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{selectedLocation.schedule}</span>
                  </div>
                  <p className="font-serif text-[21px] text-[#171717] leading-snug mb-3">
                    {selectedLocation.name}
                  </p>
                  <p className="text-[13px] text-[#524E4A] flex items-start gap-2 mb-4">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#EA4C1D]" aria-hidden="true" />
                    <span>{selectedLocation.area}</span>
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-black/8">
                    <img
                      src={SENSEI_PORTRAIT_IMAGE}
                      alt="Shihan Vijay Kumar"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-[6px] object-cover shrink-0"
                    />
                    <div>
                      <p className="text-[13px] font-semibold text-[#171717]">
                        Shihan Vijay Kumar
                      </p>
                      <p className="text-[12px] text-[#6B6560]">
                        {selectedLocation.focus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Seminar Photo */}
            <div className="lg:col-span-7">
              <div className="h-full min-h-[380px] rounded-[14px] overflow-hidden bg-[#171717]">
                <img
                  src={SEMINAR_IMAGE}
                  alt="Shotokan karate instructor demonstrating kata form before seated students in a sunlit wooden dojo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Philosophy Quote Card (Dark Ember Gradient with Real Founder Portrait) */}
      <section id="philosophy" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="relative overflow-hidden rounded-[16px] bg-[#080808] text-[#FDFDFD] p-8 sm:p-14 lg:p-16">
            {/* Warm Ember Ambient Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 w-[540px] h-[440px] rounded-full bg-[#B83510]/45 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-10 w-[380px] h-[320px] rounded-full bg-[#EA4C1D]/20 blur-[95px]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col justify-between gap-10">
                <div>
                  <div className="flex items-center gap-2.5 mb-6">
                    <EmberBadgeIcon />
                    <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/80">
                      Our Philosophy
                    </span>
                  </div>
                  <blockquote className="font-serif text-[clamp(1.65rem,2.8vw,2.45rem)] font-normal leading-[1.28] text-[#FDFDFD]">
                    &ldquo;Discipline, respect, and self-improvement are the heart of Shotokan karate. Whether a child is tying a white belt or an athlete steps onto a national tatami, every class shapes character first.&rdquo;
                  </blockquote>
                </div>

                <div>
                  <p className="font-serif text-[22px] text-[#FDFDFD]">
                    Shihan Vijay Kumar
                  </p>
                  <p className="text-[13px] text-[#FDFDFD]/68 mt-1">
                    Founder &amp; Head Instructor · 6th Dan Black Belt · Grade A National Referee
                  </p>
                </div>
              </div>

              {/* Founder Arena Portrait Card */}
              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="relative w-full max-w-[360px] aspect-[4/4.3] rounded-[12px] overflow-hidden border border-white/15 bg-[#12100E]">
                  <img
                    src={FOUNDER_ARENA_IMAGE}
                    alt="Shihan Vijay Kumar mentoring a national championship medalist at the stadium arena"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#EA4C1D]/10"
                  />
                  <div className="absolute bottom-4 left-4 right-4 text-[12px] text-[#FDFDFD]/90">
                    Shihan Vijay Kumar · National Stadium Championship
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Achievements & Dojo Gallery (Real Photos from shotokanmartialart.com) */}
      <section id="gallery" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <EmberBadgeIcon />
                <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#8F3D1E]">
                  Achievements &amp; Gallery
                </span>
              </div>
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#171717]">
                Champions Forged in Discipline.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-[8px] bg-[#EFEAE1]">
              {(['All', 'Championships', 'Achievements', 'Blackbelts'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGalleryFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    galleryFilter === tab
                      ? 'bg-white text-[#171717] shadow-sm'
                      : 'text-[#524E4A] hover:text-[#171717]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Photo Grid matching Ressourcen cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EA4C1D] rounded-[10px]"
              >
                <div className="relative w-full aspect-[4/3] rounded-[10px] overflow-hidden bg-[#171717] mb-4">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[12px] text-[#6B6560] mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#171717]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-[4px] bg-[#EFEAE1] text-[#EA4C1D] group-hover:bg-[#EA4C1D] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h3 className="font-serif text-[20px] leading-[1.3] text-[#171717] group-hover:text-[#EA4C1D] transition-colors">
                  {item.title}
                </h3>
              </button>
            ))}
          </div>

          {/* Clean Student Testimonials Strip */}
          <div className="mt-20 pt-14 border-t border-black/10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {STUDENT_TESTIMONIALS.map((t) => (
              <blockquote key={t.name} className="flex flex-col justify-between gap-4">
                <p className="text-[14px] leading-[1.65] text-[#403C38]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="text-[13px]">
                  <span className="font-semibold text-[#171717]">{t.name}</span>
                  <span className="text-[#6B6560]"> · {t.location}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Split FAQ (Sticky Ember Left Card + Right Numbered Accordion) */}
      <section id="faq" className="pb-28 sm:pb-36">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Burnt-Ember Sticky Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 rounded-[12px] overflow-hidden bg-[#080808] text-[#FDFDFD] flex flex-col justify-between min-h-[380px]">
              <div className="relative p-8 sm:p-10 flex-1 flex flex-col justify-start">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-[260px] h-[260px] rounded-full bg-[#EA4C1D]/55 blur-[70px]"
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 mb-5">
                    <EmberBadgeIcon />
                    <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/85">
                      FAQ
                    </span>
                  </div>
                  <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-normal leading-[1.12] text-[#FDFDFD]">
                    Answers to your questions.
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenTrial()}
                className="group w-full flex items-center justify-between bg-[#252220] hover:bg-[#322E2B] text-[#FDFDFD] transition-colors cursor-pointer"
              >
                <span className="px-8 py-4 text-[14px] font-medium">
                  Contact Dojo Team
                </span>
                <span className="w-12 self-stretch bg-[#EA4C1D] flex items-center justify-center group-hover:bg-[#D64014] transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </span>
              </button>
            </div>

            {/* Right Numbered Accordion */}
            <div className="lg:col-span-8 rounded-[12px] border border-black/10 bg-[#FAF7F2] divide-y divide-black/10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.num} className="px-6 sm:px-8">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EA4C1D]"
                    >
                      <span className="flex items-baseline gap-4 text-[16px] sm:text-[17px] font-medium text-[#171717]">
                        <span className="text-[13px] font-normal tabular-nums text-[#6B6560]">
                          {item.num}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <span className="shrink-0 text-[#171717]/70">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-8 pr-4 text-[15px] leading-[1.65] text-[#524E4A]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Photo Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-[820px] w-full bg-[#111111] rounded-[12px] overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#EA4C1D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[70vh] object-contain bg-[#080808]"
            />
            <div className="p-6 text-[#FDFDFD]">
              <p className="text-[12px] text-[#EA4C1D] font-medium uppercase tracking-[0.1em]">
                {lightboxItem.category} · {lightboxItem.date}
              </p>
              <p className="font-serif text-[22px] mt-1">{lightboxItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
