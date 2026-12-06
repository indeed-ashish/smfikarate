import React, { useState } from 'react';
import { Award, ShieldCheck, Trophy } from 'lucide-react';
import { Reveal } from './Reveal';
import { EmberBadgeIcon, SplitActionButton } from './Emblem';
import {
  CREDENTIALS,
  CURRICULUM_ITEMS,
  DISCIPLINE_PILLARS,
  SEMINAR_IMAGE,
} from '../data/dojoContent';

interface CredentialsAndPillarsProps {
  onOpenTrial: (defaultProgram?: string) => void;
}

const CREDENTIAL_ICONS = [Award, ShieldCheck, Trophy];

export function CredentialsAndPillars({ onOpenTrial }: CredentialsAndPillarsProps) {
  const [selectedTechniqueIdx, setSelectedTechniqueIdx] = useState<number>(0);
  const activeTechnique = CURRICULUM_ITEMS[selectedTechniqueIdx];

  return (
    <>
      {/* Section 5: Dark Credentials & Recognition Showcase */}
      <section className="relative bg-[#080808] text-[#FDFDFD] py-28 sm:py-36 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={SEMINAR_IMAGE}
            alt="Shotokan karate seminar hall warm sunlight atmosphere"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-22"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/65 to-[#080808]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="text-center max-w-[600px] mx-auto mb-16">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <EmberBadgeIcon />
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/80">
                Credentials &amp; Lineage
              </span>
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[1.12] text-[#FDFDFD]">
              Verified Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREDENTIALS.map((cred, index) => {
              const Icon = CREDENTIAL_ICONS[index] ?? Award;
              return (
                <Reveal
                  key={cred.title}
                  delayMs={index * 80}
                  className="rounded-[12px] border border-white/15 bg-white/[0.03] backdrop-blur-md p-8 sm:p-10 flex flex-col justify-between min-h-[240px]"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[12px] uppercase tracking-[0.1em] text-[#EA4C1D] font-medium">
                      {cred.caption}
                    </span>
                    <Icon className="w-5 h-5 text-[#FDFDFD]/70" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-[28px] font-normal text-[#FDFDFD] mb-2.5">
                      {cred.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#FDFDFD]/70">
                      {cred.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Light Canvas + Stacked Full-Width Dark Discipline Panels */}
      <section className="bg-[#FAF7F2] text-[#171717] py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mb-14 sm:mb-16">
            <div className="flex items-center gap-2.5 mb-4">
              <EmberBadgeIcon />
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#8F3D1E]">
                Training Philosophy
              </span>
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] font-normal leading-[1.14] tracking-[-0.02em] text-[#171717] max-w-[660px]">
              Mind, Body, and Technique in Harmony.
            </h2>
          </div>

          <div className="space-y-6">
            {DISCIPLINE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 60}>
                <article className="relative overflow-hidden rounded-[16px] bg-[#080808] text-[#FDFDFD] p-8 sm:p-12 lg:p-16">
                {/* Subtle Warm Ember Rim Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-[-10%] w-[420px] h-[320px] rounded-full bg-[#EA4C1D]/20 blur-[90px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[-30%] left-[25%] w-[360px] h-[220px] rounded-full bg-[#D95C26]/12 blur-[80px]"
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2.5 mb-4">
                      <EmberBadgeIcon />
                      <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/75">
                        {pillar.kicker}
                      </span>
                    </div>
                    <h3 className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-normal leading-[1.1] text-[#FDFDFD]">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-7 flex flex-col items-start justify-between gap-7 lg:pl-8">
                    <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#FDFDFD]/80 max-w-[540px]">
                      {pillar.description}
                    </p>
                    <SplitActionButton
                      label={pillar.ctaLabel}
                      onClick={() => onOpenTrial(pillar.targetProgram)}
                    />
                  </div>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Dark Radial Curriculum Wheel matching Befundungsspektrum */}
      <section className="relative bg-[#080808] text-[#FDFDFD] py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Radial Technique Wheel */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
                {/* Ambient Center Rings */}
                <div
                  aria-hidden="true"
                  className="absolute inset-10 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-24 rounded-full border border-[#EA4C1D]/25 bg-[#EA4C1D]/[0.04]"
                />

                {/* 12 Radial Interactive Spokes with zero overlap */}
                {CURRICULUM_ITEMS.slice(0, 12).map((item, idx, arr) => {
                  const angle = (idx / arr.length) * Math.PI * 2 - Math.PI / 2;
                  const radiusPct = 42;
                  const x = 50 + radiusPct * Math.cos(angle);
                  const y = 50 + radiusPct * Math.sin(angle);
                  const isActive = idx === selectedTechniqueIdx;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setSelectedTechniqueIdx(idx)}
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`absolute px-2.5 py-1 rounded-[4px] text-[11px] font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#EA4C1D] text-white shadow-[0_0_20px_rgba(234,76,29,0.45)] z-20 scale-105'
                          : 'bg-[#141414]/95 text-[#FDFDFD]/75 hover:text-[#FDFDFD] border border-white/12 z-10'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}

                {/* Center Spotlight Readout */}
                <div className="relative z-10 text-center max-w-[200px] px-3">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#EA4C1D] font-medium mb-1">
                    {activeTechnique.category}
                  </p>
                  <p className="font-serif text-[20px] leading-snug text-[#FDFDFD]">
                    {activeTechnique.label}
                  </p>
                  <p className="text-[12px] leading-[1.45] text-[#FDFDFD]/68 mt-1.5">
                    {activeTechnique.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Headline & CTA */}
            <div className="lg:col-span-6 lg:pl-10">
              <div className="flex items-center gap-2.5 mb-5">
                <EmberBadgeIcon />
                <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/80">
                  Shotokan Curriculum
                </span>
              </div>

              <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[1.12] text-[#FDFDFD] mb-6 max-w-[520px]">
                Precision in every stance, block, and strike.
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#FDFDFD]/75 max-w-[490px] mb-9">
                Select any discipline around the wheel to inspect how our syllabus unites Kihon fundamentals, traditional Kata, and WKF-aligned Kumite.
              </p>

              <SplitActionButton
                label="Explore Full Syllabus"
                onClick={() => onOpenTrial('Traditional Shotokan Karate')}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
