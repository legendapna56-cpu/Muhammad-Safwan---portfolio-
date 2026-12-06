import React, { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin, RotateCw } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { ToolBrandIcon } from './ToolBrandIcon';
import { ScrollReveal } from './ScrollReveal';
import { TouchText } from './TouchText';

const CARD_MAIN_SERVICES = [
  'Graphic Designing',
  'Web & App Development',
  'Social Media & Marketing',
  'Video Editing & Data Services',
];

export const BusinessCardSection: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyDetails = async () => {
    const summary = `${CONTACT_INFO.name}\nCreative Digital Creator | Designer | AI Content Creator\nEmail: ${CONTACT_INFO.email}\nLocation: ${CONTACT_INFO.location}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${CONTACT_INFO.name}`,
      'N:Safwan;Muhammad;;;',
      'TITLE:Creative Digital Creator | Designer | AI Content Creator',
      `EMAIL;TYPE=INTERNET:${CONTACT_INFO.email}`,
      'ADR;TYPE=WORK:;;Rahim Yar Khan;;;Pakistan',
      'NOTE:Graphic Designing, Web Development, Video Editing & Digital Services',
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Muhammad_Safwan.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <section
      id="business-card"
      className="scroll-mt-16 overflow-x-clip bg-[#F4F1ED] text-[#242424] py-16 sm:py-20 lg:py-24 border-t border-[#242424]/10"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ScrollReveal direction="down" distancePx={20}>
          <div className="mx-auto max-w-2xl text-center">
            <TouchText
              as="h2"
              direction="down"
              variant="heading"
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#181818]"
            >
              BUSINESS CARD
            </TouchText>
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#E87524]"
            />
            <TouchText
              as="p"
              direction="up"
              variant="body"
              className="mt-4 font-sans text-sm sm:text-base text-[#303030]"
            >
              Click the card to flip smoothly between front and back details.
            </TouchText>
          </div>
        </ScrollReveal>

        {/* Interactive 3D Flip Card */}
        <div className="mt-12 flex flex-col items-center">
          <ScrollReveal direction="right" scaleFrom={0.96} distancePx={24} className="w-full max-w-[500px]">
            <div
              className="w-full"
              style={{ perspective: '1200px' }}
            >
            <div
              role="button"
              tabIndex={0}
              onClick={toggleFlip}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFlip();
                }
              }}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Business card back side showing services and contact links. Click to flip to front.'
                  : 'Business card front side. Click to flip to back.'
              }
              className="relative h-[290px] sm:h-[286px] w-full cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* FRONT FACE */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#303030] bg-[#181818] p-6 sm:p-8 text-[#F5F5F5] shadow-xl"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-[#E87524]"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E87524]/60 bg-[#242424]">
                    <span className="font-serif text-lg font-bold tracking-wider text-[#F5F5F5]">
                      MS
                    </span>
                  </div>
                  <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[#F39A55]">
                    Tap to Flip
                  </span>
                </div>

                <div>
                  <TouchText
                    as="h3"
                    direction="up"
                    variant="title"
                    hoverEffect={false}
                    className="font-serif text-2xl sm:text-[1.75rem] font-bold tracking-wide text-[#F5F5F5]"
                  >
                    MUHAMMAD SAFWAN
                  </TouchText>
                  <TouchText
                    as="p"
                    direction="down"
                    variant="highlight"
                    hoverEffect={false}
                    className="mt-1 font-sans text-xs sm:text-sm font-medium text-[#F39A55]"
                  >
                    Creative Digital Creator · Designer · AI Content Creator
                  </TouchText>
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-3.5 text-xs sm:text-sm">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 font-medium text-[#F5F5F5] transition-colors hover:text-[#F39A55]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E87524]" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                  <span className="hidden sm:inline font-sans text-[11px] text-[#BDBDBD]">
                    {CONTACT_INFO.location}
                  </span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#242424]/15 bg-white p-5 sm:p-7 text-[#181818] shadow-xl"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-[#242424]"
                />

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-sans text-[10px] font-bold tracking-[0.18em] uppercase text-[#E87524]">
                      Services &amp; Contact
                    </p>
                    <TouchText
                      as="h3"
                      direction="up"
                      variant="title"
                      hoverEffect={false}
                      className="font-serif text-base sm:text-lg font-bold text-[#181818]"
                    >
                      MUHAMMAD SAFWAN
                    </TouchText>
                  </div>
                  <span className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-[#303030]/75">
                    Tap to Flip
                  </span>
                </div>

                {/* Main Services Summary */}
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-y border-[#242424]/15 py-3">
                  {CARD_MAIN_SERVICES.map((item) => (
                    <p
                      key={item}
                      className="truncate font-sans text-[11px] sm:text-xs font-medium text-[#242424]"
                    >
                      · {item}
                    </p>
                  ))}
                </div>

                {/* Contact Info & Social Links */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 text-xs">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 font-semibold text-[#181818] hover:text-[#E87524]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#E87524]" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                    <p className="flex items-center gap-1.5 text-[#303030]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E87524]" />
                      <span>{CONTACT_INFO.location}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#242424]/15 bg-[#F4F1ED] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524] hover:bg-white"
                      >
                        <ToolBrandIcon iconKey={social.id} className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            </div>
          </ScrollReveal>

          {/* Utility Buttons Beneath Card */}
          <ScrollReveal direction="up" delayMs={80} distancePx={18}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={toggleFlip}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#242424] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#E87524] cursor-pointer"
              >
                <RotateCw className="h-4 w-4" />
                <span>{isFlipped ? 'Flip to Front' : 'Flip to Back'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyDetails}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#242424]/25 bg-white px-5 text-sm font-semibold text-[#242424] whitespace-nowrap transition-colors hover:border-[#E87524] hover:text-[#E87524] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-[#E87524]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Details Copied' : 'Copy Contact'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadVCard}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#E87524] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Save vCard</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
