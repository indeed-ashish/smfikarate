import React from 'react';
import { Reveal } from './Reveal';
import { EmberBadgeIcon, SplitActionButton } from './Emblem';
import { HERO_IMAGE } from '../data/dojoContent';

interface HeroAndMetricsProps {
  onOpenTrial: (defaultProgram?: string) => void;
}

export function HeroAndMetrics({ onOpenTrial }: HeroAndMetricsProps) {
  return (
    <div id="top" className="bg-[#080808] text-[#FDFDFD]">
      {/* Section 1: Hero */}
      <section className="relative min-h-[820px] lg:min-h-[900px] flex flex-col justify-between overflow-hidden pt-28 pb-12">
        {/* Background Portrait with Warm Ember Rim Lighting */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={HERO_IMAGE}
            alt="Shotokan Karate Master in crisp white gi under dramatic burnt-orange rim light"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[74%_15%] lg:object-right opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#080808]/70 via-[#080808]/75 to-[#080808]/35 lg:from-[#080808] lg:via-[#080808]/80 lg:to-[#080808]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080808] to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 my-auto py-12">
          <Reveal immediate className="max-w-[660px]">
            <div className="flex items-center gap-2.5 mb-6">
              <EmberBadgeIcon />
              <span className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#FDFDFD]/85">
                6th Dan Black Belt · Grade A National Referee
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.65rem,4.6vw,4.1rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#FDFDFD] mb-6">
              Shotokan Karate, Built on Discipline.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#FDFDFD]/78 max-w-[540px] mb-9">
              Traditional Shotokan karate, women&apos;s self-defence, and functional fitness in Central Delhi. Led by Shihan Vijay Kumar for kids, adults, and national tournament aspirants.
            </p>

            <SplitActionButton
              label="Book Free Trial Class"
              onClick={() => onOpenTrial('Karate Classes for Adults & Kids')}
            />
          </Reveal>
        </div>

        {/* Bottom 3-Column Hairline Trust Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 max-w-[780px]">
            <div className="sm:pr-8 sm:border-r border-white/18">
              <p className="text-[14px] font-medium text-[#FDFDFD]">Core Values</p>
              <p className="text-[13px] text-[#FDFDFD]/65 mt-0.5">
                Discipline, respect &amp; self-improvement
              </p>
            </div>
            <div className="sm:px-8 sm:border-r border-white/18">
              <p className="text-[14px] font-medium text-[#FDFDFD]">Central Delhi Dojo</p>
              <p className="text-[13px] text-[#FDFDFD]/65 mt-0.5">
                Mandir Marg, Karol Bagh &amp; Connaught Place
              </p>
            </div>
            <div className="sm:pl-8">
              <p className="text-[14px] font-medium text-[#FDFDFD]">Competition Pathway</p>
              <p className="text-[13px] text-[#FDFDFD]/65 mt-0.5">
                State, National &amp; International prep
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Ambient Metrics & Philosophy Transition */}
      <section className="relative overflow-hidden py-28 sm:py-36 lg:py-44 bg-[#080808]">
        {/* Subtle Warm Ember Ambient Orbs matching Radiology Advanced */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-[15%] w-[360px] h-[360px] rounded-full bg-[#EA4C1D]/28 blur-[95px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] right-[8%] w-[280px] h-[280px] rounded-full bg-[#D95C26]/24 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-[12%] w-[210px] h-[210px] rounded-full bg-[#EA4C1D]/22 blur-[68px]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10">
          {/* Top Floating Stat Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-between mb-16 sm:mb-24">
            <Reveal className="max-w-[290px] rounded-[6px] border border-white/20 bg-white/[0.02] backdrop-blur-sm px-6 py-5">
              <p className="font-serif text-[42px] leading-none text-[#FDFDFD] tabular-nums">
                16+
              </p>
              <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/70">
                Years teaching Shotokan in New Delhi
              </p>
            </Reveal>

            <Reveal
              delayMs={80}
              className="md:ml-auto max-w-[290px] rounded-[6px] border border-white/20 bg-white/[0.02] backdrop-blur-sm px-6 py-5"
            >
              <p className="font-serif text-[42px] leading-none text-[#FDFDFD] tabular-nums">
                6th Dan
              </p>
              <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/70">
                Black Belt &amp; Grade A National Referee
              </p>
            </Reveal>
          </div>

          {/* Center Typographic Anchor */}
          <Reveal className="text-center max-w-[700px] mx-auto my-8">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#FDFDFD]/75 mb-4">
              Tradition &amp; Character
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.15] text-[#FDFDFD]">
              Karate that builds discipline for life.
            </h2>
          </Reveal>

          {/* Bottom-right Stat Box */}
          <div className="flex justify-end mt-16 sm:mt-24">
            <Reveal
              delayMs={120}
              className="max-w-[310px] rounded-[6px] border border-white/20 bg-white/[0.02] backdrop-blur-sm px-6 py-5"
            >
              <p className="font-serif text-[42px] leading-none text-[#FDFDFD] tabular-nums">
                100+
              </p>
              <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/70">
                State, National &amp; Inter-School Medals
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
