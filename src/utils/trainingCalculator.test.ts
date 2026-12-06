import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTrainingProjection, validateTrialForm } from './trainingCalculator';

test('auto track switches from foundations to tournament at 6+ hours/week', () => {
  const low = calculateTrainingProjection(4, 'auto');
  assert.equal(low.effectiveTrack, 'kids_fitness');
  assert.equal(low.annualPracticeHours, 200);

  const high = calculateTrainingProjection(8, 'auto');
  assert.equal(high.effectiveTrack, 'tournament');
  assert.equal(high.annualPracticeHours, 400);
});

test('clamps weekly hours within 2..12 and produces valid belt months', () => {
  const minProj = calculateTrainingProjection(0, 'kids_fitness');
  assert.equal(minProj.annualPracticeHours, 100);
  assert.ok(minProj.monthsToNextBelt >= 2 && minProj.monthsToNextBelt <= 10);

  const maxProj = calculateTrainingProjection(20, 'tournament');
  assert.equal(maxProj.annualPracticeHours, 600);
  assert.equal(maxProj.monthsToNextBelt, 2);
});

test('validateTrialForm catches missing/invalid fields and accepts valid input', () => {
  const invalid = validateTrialForm({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    program: 'Kids & Adults Karate',
    location: 'Mandir Marg (Main Dojo)',
    preferredDate: '',
    message: '',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.preferredDate);

  const valid = validateTrialForm({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    phone: '+91 8700909690',
    program: 'Kids & Adults Karate',
    location: 'Mandir Marg (Main Dojo)',
    preferredDate: '2026-12-12',
    message: 'Interested in evening batch',
  });
  assert.deepEqual(valid, {});
});
