import React, { useEffect, useState } from 'react';
import { DESKTOP_NAV_ITEMS, NAV_ITEMS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#181818]/95 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-[#181818] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="font-sans text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:text-[#F39A55]"
        >
          MUHAMMAD SAFWAN
        </a>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-[#F5F5F5]' : 'text-[#BDBDBD] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#E87524] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Desktop Primary Action & Mobile Animated Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden lg:inline-flex items-center justify-center rounded-lg bg-[#E87524] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
          >
            Hire Me
          </button>

          {/* Mobile/Tablet Hamburger Button with Smooth Transform to Close Icon */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#242424] text-[#F5F5F5] transition-colors duration-150 hover:border-[#E87524] hover:bg-[#303030] cursor-pointer"
          >
            <span className="relative flex h-4 w-5 flex-col items-center justify-center">
              <span
                className={`absolute h-[2px] w-5 rounded-full bg-[#F5F5F5] transition-all duration-200 ease-out ${
                  menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-[6px] rotate-0'
                }`}
              />
              <span
                className={`absolute h-[2px] w-5 rounded-full bg-[#F5F5F5] transition-all duration-150 ease-out ${
                  menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
                }`}
              />
              <span
                className={`absolute h-[2px] w-5 rounded-full bg-[#F5F5F5] transition-all duration-200 ease-out ${
                  menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[6px] rotate-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 transition-all duration-200 ease-out ${
          menuOpen
            ? 'pointer-events-auto opacity-100 visible'
            : 'pointer-events-none opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#181818]/80 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer Panel */}
        <nav
          aria-label="Mobile navigation"
          className={`relative mx-4 mt-3 rounded-xl border border-white/12 bg-[#242424] p-5 shadow-2xl transition-transform duration-200 ease-out ${
            menuOpen ? 'translate-y-0' : '-translate-y-3'
          }`}
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center justify-between py-3.5 px-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F5F5]'
                      : 'text-[#BDBDBD] hover:text-[#F5F5F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-1.5 w-6 rounded-full transition-colors ${
                      isActive ? 'bg-[#E87524]' : 'bg-transparent'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[#E87524] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
            >
              Hire Me
            </button>
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, 'work')}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-transparent px-4 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:bg-[#303030] cursor-pointer"
            >
              View My Work
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
