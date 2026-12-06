/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndMetrics } from './components/HeroAndMetrics';
import { ProgramsAndPlanner } from './components/ProgramsAndPlanner';
import { CredentialsAndPillars } from './components/CredentialsAndPillars';
import { DojoAcademyAndGallery } from './components/DojoAcademyAndGallery';
import { FooterSection } from './components/FooterSection';
import { TrialBookingModal } from './components/TrialBookingModal';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);
  const [selectedLocation, setSelectedLocation] = useState<string | undefined>(undefined);

  const handleOpenTrial = (program?: string, location?: string) => {
    setSelectedProgram(program);
    setSelectedLocation(location);
    setTrialModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar onOpenTrial={handleOpenTrial} />

      <main id="main">
        <HeroAndMetrics onOpenTrial={handleOpenTrial} />
        <ProgramsAndPlanner onOpenTrial={handleOpenTrial} />
        <CredentialsAndPillars onOpenTrial={handleOpenTrial} />
        <DojoAcademyAndGallery onOpenTrial={handleOpenTrial} />
      </main>

      <FooterSection onOpenTrial={handleOpenTrial} />

      <TrialBookingModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        initialProgram={selectedProgram}
        initialLocation={selectedLocation}
      />
    </div>
  );
}
