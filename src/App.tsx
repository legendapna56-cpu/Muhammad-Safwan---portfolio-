/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { OtherSkillsSection } from './components/OtherSkillsSection';
import { WorkSection } from './components/WorkSection';
import { BusinessCardSection } from './components/BusinessCardSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS = [
  'hero',
  'about',
  'services',
  'work',
  'other-services',
  'business-card',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedService, setSelectedService] = useState('');
  const [prefillNote, setPrefillNote] = useState('');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    handleNavigate('contact');
  };

  const handleRequestSimilar = (categoryName: string, projectName: string) => {
    setSelectedService(categoryName);
    setPrefillNote(`Interested in a project similar to "${projectName}" (${categoryName}).`);
    handleNavigate('contact');
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    };

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        });
      }, options);
      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#181818] overflow-x-clip">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          {/* 1. Hero */}
          <HeroSection onNavigate={handleNavigate} />

          {/* 2. About Me */}
          <AboutSection onNavigate={handleNavigate} />

          {/* 3. My Services */}
          <ServicesSection onSelectService={handleSelectService} />

          {/* 4. My Work */}
          <WorkSection onRequestSimilar={handleRequestSimilar} />

          {/* 5. Creative Skills / Other Skills */}
          <OtherSkillsSection />

          {/* 6. Business Card */}
          <BusinessCardSection />

          {/* 7. Let's Connect / Social Media & Contact */}
          <ContactSection
            preselectedService={selectedService}
            prefillNote={prefillNote}
          />
        </main>

        {/* 8. Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
