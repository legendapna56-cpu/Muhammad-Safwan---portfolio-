import React, { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  Briefcase,
  Clapperboard,
  Code2,
  Database,
  ExternalLink,
  Mail,
  Megaphone,
  Palette,
  Share2,
  Smartphone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import {
  MAIN_SERVICES,
  STILL_LEARNING_BANNER,
  ServiceIconType,
  WATCH_VIDEOS_LINKS,
} from '../data/servicesData';
import { ScrollReveal } from './ScrollReveal';
import { ToolBrandIcon } from './ToolBrandIcon';
import { TouchText } from './TouchText';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const ServiceGlyph: React.FC<{ icon: ServiceIconType; className?: string }> = ({
  icon,
  className = 'h-7 w-7',
}) => {
  const props = { className, strokeWidth: 1.8 };
  switch (icon) {
    case 'graphic-design':
      return <Palette {...props} />;
    case 'web-dev':
      return <Code2 {...props} />;
    case 'app-dev':
      return <Smartphone {...props} />;
    case 'google-ads':
      return <Megaphone {...props} />;
    case 'social-media':
      return <Share2 {...props} />;
    case 'video-editing':
      return <Clapperboard {...props} />;
    case 'data-management':
      return <Database {...props} />;
    case 'freelancing':
      return <Briefcase {...props} />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const selectedService =
    MAIN_SERVICES.find((item) => item.id === selectedServiceId) ?? null;

  useEffect(() => {
    if (!selectedServiceId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedServiceId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedServiceId]);

  return (
    <section
      id="services"
      className="scroll-mt-16 overflow-x-clip bg-[#181818] text-[#F5F5F5] py-14 sm:py-18 lg:py-22 border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="down" distancePx={20} className="mx-auto max-w-2xl text-center">
          <TouchText
            as="h2"
            direction="down"
            variant="heading"
            className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]"
          >
            MY SERVICES
          </TouchText>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#E87524]"
          />
          <TouchText
            as="p"
            direction="up"
            variant="body"
            className="mt-3.5 font-sans text-sm sm:text-base text-[#BDBDBD]"
          >
            Select any discipline below to explore tools, focus areas, and capabilities.
          </TouchText>
        </ScrollReveal>

        <MotionConfig reducedMotion="user">
          <LayoutGroup id="my-services-interactive">
            <ScrollReveal direction="up" delayMs={60} distancePx={22} className="mt-10">
              <div className="relative min-h-[168px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  {!selectedService ? (
                    /* Clean 8-Icon Bare Minimal Grid (No Boxes, No Borders) */
                    <motion.div
                      key="services-grid-view"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="mx-auto grid max-w-md sm:max-w-lg grid-cols-4 place-items-center gap-y-8 gap-x-5 sm:gap-y-10 sm:gap-x-8 py-2"
                    >
                      {MAIN_SERVICES.map((service, index) => (
                        <motion.button
                          key={service.id}
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          aria-label={service.title}
                          title={service.title}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            transition: {
                              duration: 0.2,
                              delay: index * 0.02,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.86,
                            transition: { duration: 0.16 },
                          }}
                          whileHover={{ scale: 1.15, y: -3 }}
                          whileTap={{ scale: 0.94 }}
                          className="group relative flex h-12 w-12 items-center justify-center bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <motion.div
                            layoutId={`service-icon-box-${service.id}`}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 28,
                              mass: 0.85,
                            }}
                            className="flex items-center justify-center text-[#E87524] transition-colors duration-150 group-hover:text-[#F39A55]"
                          >
                            <ServiceGlyph icon={service.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
                          </motion.div>
                        </motion.button>
                      ))}
                    </motion.div>
                  ) : (
                    /* Compact In-Section Expanded Service Detail View */
                    <motion.div
                      key={`service-detail-${selectedService.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="mx-auto max-w-2xl rounded-2xl border border-white/12 bg-[#242424] p-4 sm:p-6 shadow-xl"
                    >
                      {/* Compact Top Bar: Back Button + Status */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <button
                          type="button"
                          onClick={() => setSelectedServiceId(null)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-[#303030] px-3 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span>BACK TO SERVICES</span>
                        </button>

                        {selectedService.statusLabel && (
                          <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F39A55]">
                            {selectedService.statusLabel}
                          </span>
                        )}
                      </div>

                      {/* Upper Area: Clean Icon + Heading Right Beside It */}
                      <div className="mt-4 flex items-center gap-3.5">
                        <motion.div
                          layoutId={`service-icon-box-${selectedService.id}`}
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 28,
                            mass: 0.85,
                          }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center text-[#E87524]"
                        >
                          <ServiceGlyph icon={selectedService.icon} className="h-6 w-6" />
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
                            {selectedService.title}
                          </TouchText>
                        </motion.div>
                      </div>

                      {/* Compact Description & Tools Body */}
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3 space-y-4"
                      >
                        <div className="space-y-2">
                          <TouchText
                            as="p"
                            direction="down"
                            variant="body"
                            className="font-sans text-sm leading-relaxed text-[#F5F5F5]/90"
                          >
                            {selectedService.description}
                          </TouchText>
                          {selectedService.extraNote && (
                            <TouchText
                              as="p"
                              direction="up"
                              variant="body"
                              className="font-sans text-xs sm:text-sm leading-relaxed text-[#BDBDBD]"
                            >
                              {selectedService.extraNote}
                            </TouchText>
                          )}
                        </div>

                        {/* Compact Tools Row/Grid */}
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
                            {selectedService.tools.map((tool) => (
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

                        {/* Compact Watch My Videos Strip (Video Editing) */}
                        {selectedService.showWatchMyVideos && (
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-white/12 bg-[#303030] px-3.5 py-2.5">
                            <span className="font-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#F5F5F5]">
                              WATCH MY VIDEOS
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                              {WATCH_VIDEOS_LINKS.map((link) => (
                                <a
                                  key={link.id}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex h-8 items-center gap-2 rounded-lg border border-white/15 bg-[#242424] px-3 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55]"
                                >
                                  <ToolBrandIcon iconKey={link.iconKey} className="h-4 w-4" />
                                  <span>{link.name}</span>
                                  <ExternalLink className="h-3 w-3 text-[#BDBDBD]" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Compact Still Learning Strip */}
                        {selectedService.showStillLearningBanner && (
                          <div className="rounded-xl border border-[#E87524]/30 bg-[#303030] px-3.5 py-2.5">
                            <p className="font-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#F39A55]">
                              {STILL_LEARNING_BANNER.heading}
                            </p>
                            <p className="mt-0.5 font-sans text-xs leading-relaxed text-[#F5F5F5]/90">
                              {STILL_LEARNING_BANNER.body}
                            </p>
                          </div>
                        )}

                        {/* Compact Bottom Email & Actions */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                          <a
                            href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                              `Inquiry: ${selectedService.title}`
                            )}`}
                            className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#F39A55]"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#E87524]">
                              <Mail className="h-4 w-4" />
                            </span>
                            <span className="font-semibold">{CONTACT_INFO.email}</span>
                          </a>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectService(selectedService.title)}
                              className="inline-flex h-8 items-center justify-center rounded-lg bg-[#E87524] px-3.5 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
                            >
                              Inquire
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedServiceId(null)}
                              className="inline-flex h-8 items-center justify-center rounded-lg border border-white/15 bg-[#303030] px-3 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                            >
                              BACK TO SERVICES
                            </button>
                          </div>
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
