import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { ALL_SPECIALIZED_PROGRAMS, DOJO_LOCATIONS } from '../data/dojoContent';
import {
  validateTrialForm,
  type TrialFormErrors,
  type TrialFormInput,
} from '../utils/trainingCalculator';
import { EmberBadgeIcon } from './Emblem';

interface TrialBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProgram?: string;
  initialLocation?: string;
}

export function TrialBookingModal({
  isOpen,
  onClose,
  initialProgram,
  initialLocation,
}: TrialBookingModalProps) {
  const [form, setForm] = useState<TrialFormInput>({
    name: '',
    email: '',
    phone: '',
    program: initialProgram || ALL_SPECIALIZED_PROGRAMS[0],
    location: initialLocation || DOJO_LOCATIONS[0].name,
    preferredDate: '',
    message: '',
  });

  const [errors, setErrors] = useState<TrialFormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        program: initialProgram || prev.program,
        location: initialLocation || prev.location,
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, initialProgram, initialLocation]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateTrialForm(form);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[560px] rounded-[12px] bg-[#FAF7F2] text-[#171717] shadow-2xl border border-black/10 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Header Bar */}
        <div className="bg-[#080808] text-[#FDFDFD] px-7 py-6 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <EmberBadgeIcon />
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FDFDFD]/75">
                Central Delhi Dojo
              </span>
            </div>
            <h2 id="trial-modal-title" className="font-serif text-[28px] leading-tight">
              Book Free Trial Class
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trial booking dialog"
            className="w-10 h-10 rounded-[6px] bg-white/10 hover:bg-[#EA4C1D] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-7">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#EA4C1D] mx-auto" />
              <h3 className="font-serif text-[26px] text-[#171717]">
                Trial Request Received
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#524E4A] max-w-[420px] mx-auto">
                Thank you, <span className="font-semibold text-[#171717]">{form.name}</span>. Your trial request for <span className="font-semibold text-[#171717]">{form.program}</span> at <span className="font-semibold text-[#171717]">{form.location}</span> on <span className="tabular-nums font-semibold text-[#171717]">{form.preferredDate}</span> is logged.
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`https://wa.me/918700909690?text=${encodeURIComponent(
                    `Namaste Shihan Vijay Kumar, I booked a trial class for ${form.program} at ${form.location} on ${form.preferredDate}. Name: ${form.name}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#080808] text-white text-[13px] font-medium hover:bg-[#EA4C1D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-[4px] border border-black/15 text-[13px] font-medium hover:bg-black/5 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="trial-name" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav Verma"
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                  />
                  {errors.name && (
                    <p role="alert" className="text-[12px] text-[#B91C1C] mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="trial-phone" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 87009 09690"
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-[12px] text-[#B91C1C] mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="trial-email" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                  />
                  {errors.email && (
                    <p role="alert" className="text-[12px] text-[#B91C1C] mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="trial-date" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                    Preferred Trial Date *
                  </label>
                  <input
                    id="trial-date"
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                  />
                  {errors.preferredDate && (
                    <p role="alert" className="text-[12px] text-[#B91C1C] mt-1">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="trial-program" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                    Program
                  </label>
                  <select
                    id="trial-program"
                    value={form.program}
                    onChange={(e) => setForm({ ...form, program: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                  >
                    {ALL_SPECIALIZED_PROGRAMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="trial-location" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                    Delhi Location
                  </label>
                  <select
                    id="trial-location"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                  >
                    {DOJO_LOCATIONS.map((loc) => (
                      <option key={loc.name} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="trial-message" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#524E4A] mb-1.5">
                  Notes or Goals (Optional)
                </label>
                <textarea
                  id="trial-message"
                  rows={2}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Age group, fitness goals, or preferred evening/morning batch"
                  className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-black/15 text-[14px] focus:outline-none focus:border-[#EA4C1D]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-[12px] text-[#524E4A]">
                  <a href="tel:+918700909690" className="inline-flex items-center gap-1.5 hover:text-[#171717]">
                    <Phone className="w-3.5 h-3.5 text-[#EA4C1D]" />
                    <span>+91 8700909690</span>
                  </a>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-[4px] bg-[#EA4C1D] hover:bg-[#D64014] text-white text-[14px] font-medium transition-colors cursor-pointer"
                >
                  Confirm Free Trial
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
