import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { EmberBadgeIcon } from './Emblem';
import { ALL_SPECIALIZED_PROGRAMS, CORE_PROGRAMS } from '../data/dojoContent';
import {
  calculateTrainingProjection,
  type TrainingTrack,
} from '../utils/trainingCalculator';

interface ProgramsAndPlannerProps {
  onOpenTrial: (defaultProgram?: string) => void;
}

const HOUR_TICKS = [2, 4, 6, 8, 10, 12];

export function ProgramsAndPlanner({ onOpenTrial }: ProgramsAndPlannerProps) {
  const [weeklyHours, setWeeklyHours] = useState<number>(4);
  const [track, setTrack] = useState<TrainingTrack>('auto');
  const [notesOpen, setNotesOpen] = useState<boolean>(false);

  const projection = calculateTrainingProjection(weeklyHours, track);
  const sliderPct = ((weeklyHours - 2) / (12 - 2)) * 100;

  return (
    <div className="bg-[#FAF7F2] text-[#171717]">
      {/* Section 3: Programs for Every Age and Goal */}
      <section id="programs" className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mb-12 sm:mb-16">
            <div className="flex items-center gap-2.5 mb-4">
              <EmberBadgeIcon />
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#8F3D1E]">
                Programs
              </span>
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#171717] max-w-[600px]">
              Our programs for every age and goal
            </h2>
          </div>

          {/* 3 Tall Portrait Cards matching Kliniken / MVZ / Praxen */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_PROGRAMS.map((program, idx) => (
              <Reveal key={program.id} delayMs={idx * 80}>
                <article className="group relative aspect-[3/4] rounded-[12px] overflow-hidden bg-[#171717] flex flex-col justify-between">
                <img
                  src={program.image}
                  alt={program.alt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Measured Top + Bottom Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/78 via-black/30 to-black/72"
                />

                <div className="relative z-10 p-7 sm:p-8">
                  <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#FDFDFD]/75 mb-2">
                    {program.subtitle}
                  </p>
                  <h3 className="font-serif text-[32px] sm:text-[36px] font-normal leading-[1.1] text-[#FDFDFD] mb-4">
                    {program.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-[#FDFDFD]/88">
                    {program.description}
                  </p>
                </div>

                <div className="relative z-10 p-7 sm:p-8 pt-0 flex items-center justify-between border-t border-white/15 mt-auto">
                  <span className="text-[13px] text-[#FDFDFD]/80 pt-4">
                    {program.audience}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenTrial(program.title)}
                    aria-label={`Book trial for ${program.title}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FDFDFD] hover:text-[#EA4C1D] transition-colors cursor-pointer"
                  >
                    <span>Book Trial</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Clean Unboxed Full Curriculum Index */}
          <div className="mt-14 pt-10 border-t border-black/10">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#6B6560] mb-5">
              Complete Training Disciplines Available in Central Delhi
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-3">
              {ALL_SPECIALIZED_PROGRAMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onOpenTrial(item)}
                  className="text-left text-[14px] font-medium text-[#171717]/85 hover:text-[#EA4C1D] transition-colors py-1.5 border-b border-black/8 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="truncate">{item}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-55" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Training Progression Planner */}
      <section id="planner" className="py-24 sm:py-32 border-t border-black/8">
        <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
          <div className="text-center max-w-[680px] mx-auto mb-14">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <EmberBadgeIcon />
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#8F3D1E]">
                Training Progression Planner
              </span>
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#171717] mb-5">
              Estimate Your Shotokan Progression
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#524E4A]">
              Adjust your weekly dojo hours and training focus to project annual mat time, conditioning output, and Kyu belt readiness.
            </p>
          </div>

          {/* Slider Control */}
          <div className="max-w-[820px] mx-auto mb-10">
            <div className="relative pt-2 pb-3">
              <input
                type="range"
                min={2}
                max={12}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                aria-label="Training hours per week"
                style={{
                  background: `linear-gradient(to right, #171717 0%, #171717 ${sliderPct}%, #E5DFD5 ${sliderPct}%, #E5DFD5 100%)`,
                }}
                className="dojo-slider"
              />
            </div>

            <div className="flex justify-between text-[13px] tabular-nums text-[#524E4A] px-0.5">
              {HOUR_TICKS.map((tick) => (
                <button
                  key={tick}
                  type="button"
                  onClick={() => setWeeklyHours(tick)}
                  className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                    weeklyHours === tick ? 'text-[#EA4C1D] font-semibold' : 'hover:text-[#171717]'
                  }`}
                >
                  <span className="w-[1px] h-2.5 bg-black/25" aria-hidden="true" />
                  <span>{tick}h</span>
                </button>
              ))}
            </div>
            <p className="text-center text-[13px] font-medium text-[#6B6560] mt-3 tabular-nums">
              {weeklyHours} training hours per week
            </p>
          </div>

          {/* Segmented Track Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F1ECE3] text-[13px] font-medium text-[#171717]">
              <span className="w-2 h-2 rounded-full bg-[#EA4C1D]" aria-hidden="true" />
              <span>{projection.effectiveLabel}</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Training track focus"
              className="inline-flex items-center p-1 rounded-full bg-white border border-black/10"
            >
              {[
                { id: 'auto' as const, label: 'Auto' },
                { id: 'kids_fitness' as const, label: 'Kids & Fitness' },
                { id: 'tournament' as const, label: 'Tournament Track' },
              ].map((option) => {
                const active = track === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTrack(option.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0A] text-[#FDFDFD]'
                        : 'text-[#524E4A] hover:text-[#171717]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Output Cards (2 Clean White + 1 Orange-Outlined Highlight) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <div className="bg-white rounded-[12px] border border-black/8 p-7 sm:p-8 flex flex-col justify-between min-h-[210px]">
              <div className="flex items-center gap-2.5">
                <EmberBadgeIcon />
                <span className="text-[13px] font-medium text-[#524E4A]">Mat Time:</span>
              </div>
              <div className="mt-8">
                <p className="font-serif text-[36px] sm:text-[40px] leading-tight text-[#171717] tabular-nums">
                  {projection.annualPracticeHours} hrs
                </p>
                <p className="text-[14px] text-[#524E4A] mt-1">
                  guided Kihon &amp; Kata per year*
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[12px] border border-black/8 p-7 sm:p-8 flex flex-col justify-between min-h-[210px]">
              <div className="flex items-center gap-2.5">
                <EmberBadgeIcon />
                <span className="text-[13px] font-medium text-[#524E4A]">Conditioning:</span>
              </div>
              <div className="mt-8">
                <p className="font-serif text-[36px] sm:text-[40px] leading-tight text-[#171717] tabular-nums">
                  {projection.annualCaloriesBurned.toLocaleString('en-IN')} kcal
                </p>
                <p className="text-[14px] text-[#524E4A] mt-1">
                  cardio &amp; flexibility output per year*
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[12px] border border-[#EA4C1D] p-7 sm:p-8 flex flex-col justify-between min-h-[210px]">
              <div className="flex items-center gap-2.5">
                <EmberBadgeIcon />
                <span className="text-[13px] font-medium text-[#524E4A]">Next Belt Pace:</span>
              </div>
              <div className="mt-8">
                <p className="font-serif text-[36px] sm:text-[40px] leading-tight text-[#EA4C1D] tabular-nums">
                  ~{projection.monthsToNextBelt} months
                </p>
                <p className="text-[14px] text-[#524E4A] mt-1">
                  {projection.readinessSummary}*
                </p>
              </div>
            </div>
          </div>

          {/* Expandable Methodology Note */}
          <div className="max-w-[820px] mx-auto">
            <button
              type="button"
              onClick={() => setNotesOpen((prev) => !prev)}
              aria-expanded={notesOpen}
              className="w-full flex items-center justify-between py-3 px-4 rounded-[8px] text-[13px] font-medium text-[#524E4A] hover:text-[#171717] hover:bg-black/[0.03] transition-colors cursor-pointer"
            >
              <span>* Curriculum &amp; Belt Grading Methodology</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  notesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {notesOpen && (
              <div className="px-4 pb-4 pt-1 text-[13px] leading-[1.6] text-[#6B6560] space-y-2">
                <p>
                  * Estimates reflect 50 active training weeks per year at Shotokan Martial Art, combining Kihon fundamentals, Kata forms, Kumite sparring, cardio conditioning, and flexibility exercises.
                </p>
                <p>
                  Actual Kyu and Dan belt examination eligibility is evaluated personally by Shihan Vijay Kumar based on attendance, technical precision, and dojo discipline.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
