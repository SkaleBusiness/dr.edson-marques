/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CareSection } from './components/CareSection';
import { IndicationsSection } from './components/IndicationsSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DiagnosticSection } from './components/DiagnosticSection';
import { AboutSection } from './components/AboutSection';
import { FirstStepSection } from './components/FirstStepSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer, LegalModalType } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#0D303A]">
        <Header />

        <main className="flex-1">
          <HeroSection />
          <CareSection />
          <IndicationsSection />
          <TreatmentsSection />
          <DiagnosticSection />
          <AboutSection />
          <FirstStepSection />
          <FinalCtaSection />
        </main>

        <Footer onOpenLegal={(type) => setActiveLegalModal(type)} />

        <FloatingWhatsApp />

        <LegalModal
          activeModal={activeLegalModal}
          onClose={() => setActiveLegalModal(null)}
        />
      </div>
    </MotionConfig>
  );
}
