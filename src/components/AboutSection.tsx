import React from 'react';
import {
  Code2,
  Compass,
  Film,
  Hexagon,
  Layers,
  MapPin,
  Palette,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { CORE_SKILLS, CoreSkill } from '../data/portfolioData';
import { PersonalPhotoSlot } from './PersonalPhotoSlot';
import { ScrollReveal } from './ScrollReveal';
import { TouchText } from './TouchText';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

const ABOUT_DEFAULT_PHOTO = {
  src: '/assets/aistudio/IMG-20260427-WA0013_d6ce4f6d.jpg',
  fileName: 'IMG-20260427-WA0013.jpg',
};

const renderSkillIcon = (iconName: CoreSkill['iconName']) => {
  const iconProps = {
    className:
      'h-5 w-5 text-[#E87524] transition-all duration-200 group-hover:scale-110 group-hover:text-[#F39A55]',
    strokeWidth: 1.8,
  };
  switch (iconName) {
    case 'pen-tool':
      return <PenTool {...iconProps} />;
    case 'hexagon':
      return <Hexagon {...iconProps} />;
    case 'palette':
      return <Palette {...iconProps} />;
    case 'layers':
      return <Layers {...iconProps} />;
    case 'compass':
      return <Compass {...iconProps} />;
    case 'film':
      return <Film {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'code':
      return <Code2 {...iconProps} />;
  }
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="about"
      className="scroll-mt-16 overflow-x-clip bg-[#242424] text-[#F5F5F5] py-16 sm:py-20 lg:py-24 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Primary About Me Split: Slot 2 Photo on LEFT (vertically aligned) | Biography on RIGHT */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Slot 2: Separate About Me Photo + Centered Signature Name */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <ScrollReveal direction="left" scaleFrom={0.96} distancePx={24} className="w-full">
              <div className="flex justify-center lg:justify-start">
                <PersonalPhotoSlot
                  slotKey="about-photo"
                  label="About Me Photo"
                  theme="dark"
                  enableHearts
                  cornerFrameStyle="about"
                  defaultAspectClass="aspect-[4/5]"
                  maxWidthClass="max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]"
                  defaultPhoto={ABOUT_DEFAULT_PHOTO}
                />
              </div>
            </ScrollReveal>

            {/* Signature-Inspired Name Presentation Centered Beneath About Me Photo */}
            <ScrollReveal direction="up" delayMs={80} distancePx={16} className="w-full">
              <div className="mt-5 flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#E87524]/70" />
                  <TouchText
                    as="p"
                    direction="up"
                    variant="title"
                    className="font-serif italic text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5F5F5]"
                  >
                    MUHAMMAD SAFWAN
                  </TouchText>
                  <span aria-hidden="true" className="h-px w-6 bg-[#E87524]/70" />
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  className="mt-1.5 h-3 w-36 text-[#E87524]"
                  fill="none"
                >
                  <path
                    d="M6 8 C 48 2, 118 2, 174 7"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeOpacity="0.8"
                  />
                </svg>
              </div>
            </ScrollReveal>
          </div>

          {/* Readable Biography Column on RIGHT */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="down" distancePx={18}>
              <TouchText
                as="h2"
                direction="down"
                variant="heading"
                className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]"
              >
                About Me
              </TouchText>
              <div aria-hidden="true" className="mt-3 h-[3px] w-14 rounded-full bg-[#E87524]" />

              <TouchText
                as="p"
                direction="up"
                variant="highlight"
                className="mt-5 font-sans text-xs sm:text-sm font-medium tracking-wide text-[#F39A55]"
              >
                Creative Digital Creator <span aria-hidden="true">·</span> Designer{' '}
                <span aria-hidden="true">·</span> AI Content Creator{' '}
                <span aria-hidden="true">·</span> Exploring Technology
              </TouchText>
            </ScrollReveal>

            <ScrollReveal direction="right" delayMs={70} distancePx={24}>
              <div className="mt-6 space-y-4 font-sans text-[15px] sm:text-base leading-relaxed text-[#F5F5F5]/90">
                <TouchText as="p" direction="down" variant="body">
                  I&apos;m Muhammad Safwan, a student and digital creator from Rahim Yar Khan,
                  Pakistan. I enjoy turning ideas into clear, eye-catching visuals and digital work.
                </TouchText>
                <TouchText as="p" direction="up" variant="body">
                  I create graphic design, logos and branding, social media content, websites and
                  AI-powered images and videos. I&apos;m always learning new tools and ways to make
                  better work.
                </TouchText>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-[#BDBDBD]">
                <MapPin className="h-4 w-4 shrink-0 text-[#E87524]" />
                <span>Rahim Yar Khan, Pakistan</span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#E87524] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
                >
                  Explore My Work
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-[#303030] px-6 text-sm font-semibold text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                >
                  Get in Touch
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Core Disciplines Grid — Clean Bare Icons Without Rectangular Boxes */}
        <div className="mt-14 border-t border-white/10 pt-12">
          <ScrollReveal direction="left" distancePx={20}>
            <div className="mb-7">
              <TouchText
                as="h3"
                direction="down"
                variant="title"
                className="font-serif text-xl sm:text-2xl font-semibold text-[#F5F5F5]"
              >
                Core Creative Skills
              </TouchText>
              <TouchText as="p" direction="up" variant="body" className="mt-1 text-sm text-[#BDBDBD]">
                Tools and disciplines practiced across creative and digital work.
              </TouchText>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-8">
            {CORE_SKILLS.map((skill, idx) => (
              <ScrollReveal
                key={skill.id}
                direction={idx % 2 === 0 ? 'up' : 'down'}
                delayMs={(idx % 4) * 55}
                distancePx={16}
                className="h-full"
              >
                <div className="group flex flex-col items-center justify-center py-2 text-center">
                  <div className="flex h-8 w-8 items-center justify-center">
                    {renderSkillIcon(skill.iconName)}
                  </div>
                  <TouchText
                    as="span"
                    direction={idx % 2 === 0 ? 'up' : 'down'}
                    variant="title"
                    hoverEffect={false}
                    className="mt-2 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#F39A55]"
                  >
                    {skill.label}
                  </TouchText>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
