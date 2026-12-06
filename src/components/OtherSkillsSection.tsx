import React, { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Eye,
  ExternalLink,
  FileText,
  Film,
  Frame,
  Hexagon,
  Laptop,
  Lightbulb,
  Mail,
  MailCheck,
  MonitorPlay,
  Palette,
  Presentation,
  Search,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { OTHER_SKILLS_LIST, OtherSkillIconType } from '../data/otherSkillsData';
import { ScrollReveal } from './ScrollReveal';
import { ToolBrandIcon } from './ToolBrandIcon';
import { TouchText } from './TouchText';

const OtherSkillGlyph: React.FC<{ icon: OtherSkillIconType; className?: string }> = ({
  icon,
  className = 'h-6 w-6',
}) => {
  const props = { className, strokeWidth: 1.75 };
  switch (icon) {
    case 'brand-identity':
      return <Palette {...props} />;
    case 'logo-design':
      return <Hexagon {...props} />;
    case 'social-media-design':
      return <MonitorPlay {...props} />;
    case 'poster-design':
      return <Frame {...props} />;
    case 'wedding-invitation':
      return <MailCheck {...props} />;
    case 'ai-content':
      return <Sparkles {...props} />;
    case 'ai-video':
      return <Film {...props} />;
    case 'storytelling':
      return <BookOpen {...props} />;
    case 'creative-direction':
      return <Compass {...props} />;
    case 'visual-communication':
      return <Eye {...props} />;
    case 'presentation-design':
      return <Presentation {...props} />;
    case 'document-formatting':
      return <FileText {...props} />;
    case 'basic-computer':
      return <Laptop {...props} />;
    case 'digital-research':
      return <Search {...props} />;
    case 'problem-solving':
      return <Lightbulb {...props} />;
  }
};

export const OtherSkillsSection: React.FC = () => {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const selectedSkill =
    OTHER_SKILLS_LIST.find((item) => item.id === selectedSkillId) ?? null;

  useEffect(() => {
    if (!selectedSkillId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSkillId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSkillId]);

  return (
    <section
      id="other-services"
      className="scroll-mt-16 overflow-x-clip bg-[#181818] text-[#F5F5F5] py-14 sm:py-18 lg:py-22 border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ScrollReveal direction="down" distancePx={20} className="mx-auto max-w-2xl text-center">
          <TouchText
            as="h2"
            direction="down"
            variant="heading"
            className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]"
          >
            OTHER SKILLS &amp; SERVICES
          </TouchText>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-[2px] w-12 rounded-full bg-[#E87524]"
          />
          <TouchText
            as="p"
            direction="up"
            variant="body"
            className="mt-3.5 font-sans text-sm sm:text-base text-[#BDBDBD]"
          >
            Supporting creative, digital, and organizational capabilities—click any skill to view
            details.
          </TouchText>
        </ScrollReveal>

        <MotionConfig reducedMotion="user">
          <LayoutGroup id="other-skills-interactive">
            <ScrollReveal direction="up" delayMs={60} distancePx={22} className="mt-10">
              <div className="relative min-h-[220px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  {!selectedSkill ? (
                    /* Clean Bare Icons Directly on Background (No Boxes, No Borders) */
                    <motion.div
                      key="other-skills-grid"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="mx-auto grid max-w-4xl grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-5 sm:gap-x-6 sm:gap-y-9 py-1"
                    >
                      {OTHER_SKILLS_LIST.map((skill, index) => (
                        <motion.button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelectedSkillId(skill.id)}
                          aria-label={skill.title}
                          initial={{ opacity: 0, scale: 0.93 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            transition: {
                              duration: 0.2,
                              delay: index * 0.015,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.88,
                            transition: { duration: 0.16 },
                          }}
                          whileHover={{ scale: 1.08, y: -3 }}
                          whileTap={{ scale: 0.95 }}
                          className="group flex flex-col items-center justify-center bg-transparent border-0 px-2 py-1 text-center cursor-pointer"
                        >
                          <motion.div
                            layoutId={`other-skill-icon-box-${skill.id}`}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 28,
                              mass: 0.85,
                            }}
                            className="flex items-center justify-center text-[#E87524] transition-colors duration-150 group-hover:text-[#F39A55]"
                          >
                            <OtherSkillGlyph icon={skill.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                          </motion.div>
                          <TouchText
                            as="span"
                            direction={index % 2 === 0 ? 'up' : 'down'}
                            variant="title"
                            hoverEffect={false}
                            className="mt-2.5 font-sans text-[11px] sm:text-xs font-medium leading-snug text-[#F5F5F5] transition-colors group-hover:text-[#F39A55]"
                          >
                            {skill.title}
                          </TouchText>
                        </motion.button>
                      ))}
                    </motion.div>
                  ) : (
                    /* Compact Expanded Skill Detail View */
                    <motion.div
                      key={`other-skill-detail-${selectedSkill.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="mx-auto max-w-2xl rounded-2xl border border-white/12 bg-[#242424] p-4 sm:p-6 shadow-xl"
                    >
                      {/* Top Bar with Back to Skills */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <button
                          type="button"
                          onClick={() => setSelectedSkillId(null)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-[#303030] px-3 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span>BACK TO SKILLS</span>
                        </button>

                        {selectedSkill.statusLabel && (
                          <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F39A55]">
                            {selectedSkill.statusLabel}
                          </span>
                        )}
                      </div>

                      {/* Upper Area: Clean Icon + Heading Beside It */}
                      <div className="mt-4 flex items-center gap-3.5">
                        <motion.div
                          layoutId={`other-skill-icon-box-${selectedSkill.id}`}
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 28,
                            mass: 0.85,
                          }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center text-[#E87524]"
                        >
                          <OtherSkillGlyph icon={selectedSkill.icon} className="h-6 w-6" />
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.22, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                          className="min-w-0 flex-1"
                        >
                          <TouchText
                            as="h3"
                            direction="up"
                            variant="title"
                            className="font-serif text-xl sm:text-2xl font-bold leading-tight text-[#F5F5F5]"
                          >
                            {selectedSkill.title}
                          </TouchText>
                        </motion.div>
                      </div>

                      {/* Description & Compact Tools */}
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3 space-y-4"
                      >
                        <TouchText
                          as="p"
                          direction="down"
                          variant="body"
                          className="font-sans text-sm leading-relaxed text-[#F5F5F5]/90"
                        >
                          {selectedSkill.description}
                        </TouchText>

                        <div className="border-t border-white/10 pt-3.5">
                          <TouchText
                            as="h4"
                            direction="up"
                            variant="highlight"
                            className="font-sans text-[11px] font-bold tracking-[0.16em] uppercase text-[#F39A55]"
                          >
                            TOOLS I USE
                          </TouchText>

                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {selectedSkill.tools.map((tool) => (
                              <a
                                key={tool.id}
                                href={tool.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#303030] px-3 py-2 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524]"
                              >
                                <ToolBrandIcon iconKey={tool.iconKey} className="h-5 w-5 shrink-0" />
                                <span className="font-sans text-xs font-semibold text-[#F5F5F5] group-hover:text-[#F39A55] whitespace-nowrap">
                                  {tool.name}
                                </span>
                                <ExternalLink className="h-3 w-3 shrink-0 text-[#BDBDBD] group-hover:text-[#E87524]" />
                              </a>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Email Contact Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                          <a
                            href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                              `Inquiry: ${selectedSkill.title}`
                            )}`}
                            className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#F39A55]"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#E87524]">
                              <Mail className="h-4 w-4" />
                            </span>
                            <span className="font-semibold">{CONTACT_INFO.email}</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => setSelectedSkillId(null)}
                            className="inline-flex h-8 items-center justify-center rounded-lg border border-white/15 bg-[#303030] px-3 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                          >
                            BACK TO SKILLS
                          </button>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </LayoutGroup>
        </MotionConfig>
      </div>
    </section>
  );
};
