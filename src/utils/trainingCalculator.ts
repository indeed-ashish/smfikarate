export type TrainingTrack = 'auto' | 'kids_fitness' | 'tournament';

export interface TrainingProjection {
  effectiveTrack: 'kids_fitness' | 'tournament';
  effectiveLabel: string;
  annualPracticeHours: number;
  annualCaloriesBurned: number;
  monthsToNextBelt: number;
  readinessSummary: string;
}

export interface TrialFormInput {
  name: string;
  email: string;
  phone: string;
  program: string;
  location: string;
  preferredDate: string;
  message: string;
}

export interface TrialFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
}

/**
 * Pure deterministic calculator for annual Shotokan training output and belt progression.
 */
export function calculateTrainingProjection(
  weeklyHours: number,
  track: TrainingTrack
): TrainingProjection {
  const clampedHours = Math.max(2, Math.min(12, Math.round(weeklyHours)));
  const effectiveTrack: 'kids_fitness' | 'tournament' =
    track === 'auto' ? (clampedHours >= 6 ? 'tournament' : 'kids_fitness') : track;

  const effectiveLabel =
    effectiveTrack === 'tournament'
      ? 'Track: State & National Tournament Prep'
      : 'Track: Foundations, Fitness & Self-Defence';

  // 50 active training weeks per year
  const annualPracticeHours = Math.round((clampedHours * 50) / 5) * 5;

  // Shotokan karate + conditioning averages ~520 kcal/hr (fitness) to ~640 kcal/hr (kumite/cardio)
  const kcalPerHour = effectiveTrack === 'tournament' ? 640 : 520;
  const annualCaloriesBurned = Math.round((annualPracticeHours * kcalPerHour) / 500) * 500;

  // Typical Shotokan Kyu grading readiness requires ~48–60 focused mat hours
  const targetHoursPerBelt = effectiveTrack === 'tournament' ? 58 : 48;
  const monthlyHours = clampedHours * 4.33;
  const monthsToNextBelt = Math.max(2, Math.min(10, Math.round(targetHoursPerBelt / monthlyHours)));

  const readinessSummary =
    effectiveTrack === 'tournament'
      ? 'Kata & Kumite competition readiness'
      : 'Structured Kyu belt grading pace';

  return {
    effectiveTrack,
    effectiveLabel,
    annualPracticeHours,
    annualCaloriesBurned,
    monthsToNextBelt,
    readinessSummary,
  };
}

export function validateTrialForm(input: TrialFormInput): TrialFormErrors {
  const errors: TrialFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.replace(/[\s-]/g, '');

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = trimmedPhone.replace(/^\+/, '');
  if (!/^\d{10,14}$/.test(phoneDigits)) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred trial date.';
  }

  return errors;
}
