import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BrandWordmark, EmberBadgeIcon, SplitActionButton } from './Emblem';
import { CLOSING_SILHOUETTE_IMAGE } from '../data/dojoContent';

interface FooterSectionProps {
  onOpenTrial: (defaultProgram?: string) => void;
}

export function FooterSection({ onOpenTrial }: FooterSectionProps) {
  return (
    <footer className="bg-[#080808] text-[#FDFDFD] overflow-hidden">
      {/* Closing Dramatic Silhouette Banner */}
      <div className="relative min-h-[560px] sm:min-h-[640px] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={CLOSING_SILHOUETTE_IMAGE}
            alt="Shotokan karate black belt practitioner illuminated by warm burnt-orange studio light"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/55 to-[#080808]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#962D0E]/90 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-5">
                <EmberBadgeIcon />
                <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#FDFDFD]/85">
                  Discipline Shapes the Future
                </span>
              </div>
              <h2 className="font-serif text-[clamp(2.5rem,4.8vw,4.3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#FDFDFD]">
                Your Training.
                <br />
                Our Commitment.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-[15px] leading-[1.6] text-[#FDFDFD]/85 max-w-[380px] mb-6">
                Experience your first Shotokan karate, fitness, or self-defence session at our Central Delhi dojo.
              </p>
              <SplitActionButton
                label="Book Free Trial Class"
                onClick={() => onOpenTrial()}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Burnt-Ember to Obsidian Footer Grid */}
      <div
        className="relative"
        style={{
          background:
            'linear-gradient(180deg, #9F310E 0%, #581B09 48%, #0A0807 100%)',
        }}
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-white/15">
            {/* Left Lead Column */}
            <div className="lg:col-span-5 py-14 lg:pr-12 lg:border-r border-white/12 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-serif text-[30px] font-normal leading-[1.2] text-[#FDFDFD] mb-4">
                  Train in Central Delhi.
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#FDFDFD]/80 max-w-[380px] mb-7">
                  Shotokan Martial Art welcomes beginners, families, women&apos;s self-defence groups, and tournament competitors at Mandir Marg, Karol Bagh, and Connaught Place.
                </p>
                <SplitActionButton
                  label="Schedule Trial Session"
                  variant="ember-dark"
                  onClick={() => onOpenTrial()}
                />
              </div>

              <div className="pt-4">
                <BrandWordmark dark />
              </div>
            </div>

            {/* Column 1: Programs */}
            <div className="lg:col-span-2 py-12 lg:px-6 lg:border-r border-white/12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FDFDFD]/65 mb-5">
                Programs
              </p>
              <ul className="space-y-3 text-[14px] text-[#FDFDFD]/90">
                <li>
                  <a href="#programs" className="hover:text-white transition-colors">
                    Adults &amp; Kids Karate
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-white transition-colors">
                    Private Coaching
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-white transition-colors">
                    Home Training
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-white transition-colors">
                    Women&apos;s Self-Defence
                  </a>
                </li>
                <li>
                  <a href="#planner" className="hover:text-white transition-colors">
                    Cardio &amp; Flexibility
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Locations */}
            <div className="lg:col-span-2 py-12 lg:px-6 lg:border-r border-white/12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FDFDFD]/65 mb-5">
                Delhi Locations
              </p>
              <ul className="space-y-3 text-[14px] text-[#FDFDFD]/90">
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Mandir Marg Dojo
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Karol Bagh
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Connaught Place
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Chawri Bazar
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white transition-colors">
                    Achievements
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct Contact */}
            <div className="lg:col-span-3 py-12 lg:pl-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FDFDFD]/65 mb-5">
                Reach Us
              </p>
              <ul className="space-y-3.5 text-[14px] text-[#FDFDFD]/90">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#FDFDFD]/70" aria-hidden="true" />
                  <span>J-Block, Mandir Marg, New Delhi 110001</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-[#FDFDFD]/70" aria-hidden="true" />
                  <a href="tel:+918700909690" className="hover:text-white transition-colors tabular-nums">
                    +91 8700909690
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-[#FDFDFD]/70" aria-hidden="true" />
                  <a href="tel:+919810276492" className="hover:text-white transition-colors tabular-nums">
                    +91 9810276492
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 shrink-0 text-[#FDFDFD]/70" aria-hidden="true" />
                  <a
                    href="mailto:shotokanmartialartfederation@gmail.com"
                    className="hover:text-white transition-colors break-all text-[13px]"
                  >
                    shotokanmartialartfederation@gmail.com
                  </a>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-4 text-[13px] text-[#FDFDFD]/80">
                <a
                  href="https://wa.me/918700909690"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.facebook.com/ShihanVijayKumarKarate"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/shihanvijaykamar"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  Instagram
                </a>
                <a
                  href="https://www.linkedin.com/in/shihan-vijaykumar-3b23b0292/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="border-t border-white/15 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#FDFDFD]/65">
            <p>© {new Date().getFullYear()} Shotokan Martial Art · Led by Shihan Vijay Kumar</p>
            <div className="flex flex-wrap gap-5">
              <a href="#programs" className="hover:text-white transition-colors">
                Programs
              </a>
              <a href="#locations" className="hover:text-white transition-colors">
                Mandir Marg Dojo
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
