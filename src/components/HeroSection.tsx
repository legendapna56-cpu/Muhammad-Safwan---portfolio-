import React from 'react';
import { PersonalPhotoSlot } from './PersonalPhotoSlot';
import { ScrollReveal } from './ScrollReveal';
import { TouchText } from './TouchText';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const HERO_DEFAULT_PHOTO = {
  src: '/assets/aistudio/IMG-20260427-WA0012_498751d9.jpg',
  fileName: 'IMG-20260427-WA0012.jpg',
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="hero"
      className="relative overflow-x-clip bg-[#181818] text-[#F5F5F5] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Slot 1: Personal Photo on LEFT */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" scaleFrom={0.96} distancePx={24} className="w-full">
              <div className="flex justify-center lg:justify-start">
                <PersonalPhotoSlot
                  slotKey="hero-photo"
                  label="Hero Section Photo"
                  theme="dark"
                  enableHearts
                  cornerFrameStyle="hero"
                  defaultAspectClass="aspect-[4/5]"
                  maxWidthClass="max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]"
                  defaultPhoto={HERO_DEFAULT_PHOTO}
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Typographic Lockup on RIGHT */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <ScrollReveal direction="right" distancePx={24} className="w-full">
              <TouchText
                as="p"
                direction="down"
                variant="title"
                className="font-sans text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#F39A55]"
              >
                HI, I&apos;M
              </TouchText>

              <h1 className="mt-3 font-serif leading-[0.98] tracking-tight text-wrap:balance">
                <TouchText
                  as="span"
                  direction="up"
                  variant="heading"
                  className="block text-[2.25rem] sm:text-6xl lg:text-[4.1rem] font-bold text-[#F5F5F5]"
                >
                  MUHAMMAD
                </TouchText>
                <TouchText
                  as="span"
                  direction="up"
                  variant="heading"
                  className="hero-surname-outline mt-1 block text-[2.25rem] sm:text-6xl lg:text-[4.1rem] font-bold"
                >
                  SAFWAN
                </TouchText>
              </h1>

              <div className="mt-5 inline-block max-w-xl">
                <TouchText
                  as="p"
                  direction="up"
                  variant="highlight"
                  className="font-sans text-sm sm:text-base font-medium leading-relaxed text-[#F39A55]"
                >
                  Creative Digital Creator | Designer | AI Content Creator | Exploring Technology
                </TouchText>
                <div aria-hidden="true" className="mt-2.5 h-[2px] w-32 bg-[#E87524]" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delayMs={80} distancePx={20} className="w-full">
              <TouchText
                as="h2"
                direction="up"
                variant="title"
                className="mt-6 max-w-xl font-serif text-xl sm:text-2xl font-medium leading-snug text-[#F5F5F5]"
              >
                Turning Creative Ideas Into Digital Experiences.
              </TouchText>

              <TouchText
                as="p"
                direction="down"
                variant="body"
                className="mt-3 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[#BDBDBD]"
              >
                I design logos, posters and social media graphics, build websites and create AI
                content and videos.
              </TouchText>

              {/* Primary Rounded-Rectangle Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex h-11 min-w-[144px] items-center justify-center rounded-lg bg-[#E87524] px-6 text-sm font-semibold tracking-wide text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
                >
                  SEE MY WORK
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-11 min-w-[136px] items-center justify-center rounded-lg border border-white/25 bg-[#242424] px-6 text-sm font-semibold tracking-wide text-[#F5F5F5] whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524] hover:bg-[#303030] cursor-pointer"
                >
                  ABOUT ME
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
