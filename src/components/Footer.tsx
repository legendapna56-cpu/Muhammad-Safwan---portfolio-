import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS, SOCIAL_LINKS } from '../data/portfolioData';
import { ToolBrandIcon } from './ToolBrandIcon';
import { ScrollReveal } from './ScrollReveal';
import { TouchText } from './TouchText';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="footer" className="overflow-x-clip bg-[#181818] text-[#F5F5F5] border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col items-center text-center">
          <ScrollReveal direction="down" distancePx={16}>
            <div className="flex flex-col items-center">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hero');
                }}
                className="font-sans text-base font-bold tracking-[0.18em] uppercase text-[#F5F5F5] transition-colors hover:text-[#F39A55]"
              >
                <TouchText as="span" direction="up" variant="title" hoverEffect={false}>
                  MUHAMMAD SAFWAN
                </TouchText>
              </a>

              <TouchText
                as="p"
                direction="down"
                variant="body"
                className="mt-2.5 max-w-md font-serif italic text-sm sm:text-base text-[#BDBDBD]"
              >
                {CONTACT_INFO.tagline}
              </TouchText>
            </div>
          </ScrollReveal>

          {/* Functional Quick Navigation Links + Socials */}
          <ScrollReveal direction="up" delayMs={60} distancePx={16}>
            <div className="flex flex-col items-center">
              <nav
                aria-label="Footer navigation"
                className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="font-sans text-sm font-medium text-[#BDBDBD] whitespace-nowrap transition-colors hover:text-[#F39A55]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Official-Colour Social Icons + Consistent Email Icon */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#242424] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524] hover:bg-[#303030]"
                  >
                    <ToolBrandIcon iconKey={social.id} className="h-5 w-5" />
                  </a>
                ))}

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  aria-label={`Email ${CONTACT_INFO.email}`}
                  title={CONTACT_INFO.email}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#242424] text-[#F39A55] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524] hover:bg-[#E87524] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delayMs={100} distancePx={16} className="w-full">
            <div className="flex flex-col items-center">
              {/* Clickable Direct Email Link */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="mt-5 inline-flex items-center gap-2.5 font-sans text-sm text-[#BDBDBD] transition-colors hover:text-[#F5F5F5]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#242424] text-[#E87524]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="underline decoration-white/30 underline-offset-4 hover:decoration-[#E87524]">
                  {CONTACT_INFO.email}
                </span>
              </a>

              {/* Divider & Copyright */}
              <div className="mt-9 flex w-full flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="font-sans text-xs text-[#BDBDBD]">
                  &copy; {new Date().getFullYear()} Muhammad Safwan. All rights reserved.
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('hero')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#242424] px-3.5 py-2 font-sans text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                >
                  <span>Back to top</span>
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
};
