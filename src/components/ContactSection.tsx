import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { MAIN_SERVICES } from '../data/servicesData';
import { ToolBrandIcon } from './ToolBrandIcon';
import { ScrollReveal } from './ScrollReveal';
import { TouchText } from './TouchText';

interface ContactSectionProps {
  preselectedService: string;
  prefillNote?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  prefillNote,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || '');
  const [timeline, setTimeline] = useState('');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefillNote) {
      setDetails((prev) => (prev ? prev : prefillNote));
    }
  }, [prefillNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !details.trim()) {
      setErrorMsg('Please complete your name, email address, and project details.');
      return;
    }

    const chosenService = service || 'General Inquiry';
    const subject = encodeURIComponent(`Portfolio Inquiry: ${chosenService} — ${name.trim()}`);
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Service of Interest: ${chosenService}`,
      timeline.trim() ? `Timeline: ${timeline.trim()}` : null,
      '',
      'Project Details:',
      details.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines
    )}`;

    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const uniqueServiceOptions = Array.from(
    new Set([
      ...MAIN_SERVICES.map((s) => s.title),
      'Logo Design',
      'Brand Identity',
      'Social Media Design',
      'Promotional Design',
      'Poster Design',
      'Other Creative Services',
    ])
  );

  return (
    <section
      id="contact"
      className="scroll-mt-16 overflow-x-clip bg-[#242424] text-[#F5F5F5] py-16 sm:py-20 lg:py-24 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="down" distancePx={20}>
          <div className="mx-auto max-w-2xl text-center">
            <TouchText
              as="h2"
              direction="down"
              variant="heading"
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]"
            >
              LET&apos;S CONNECT
            </TouchText>
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#E87524]"
            />
            <TouchText
              as="p"
              direction="up"
              variant="body"
              className="mt-4 font-sans text-sm sm:text-base text-[#BDBDBD]"
            >
              Follow my creative journey across platforms or reach out directly to start a
              conversation.
            </TouchText>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Social Media & Contact Invitation */}
          <ScrollReveal direction="left" delayMs={60} distancePx={24} className="lg:col-span-5">
            <div className="space-y-6">
            {/* Compact Official-Colour Social Media Showcase */}
            <div className="rounded-2xl border border-white/10 bg-[#303030] p-6">
              <TouchText
                as="h3"
                direction="up"
                variant="title"
                className="font-serif text-xl font-semibold text-[#F5F5F5]"
              >
                Social Media
              </TouchText>
              <TouchText as="p" direction="down" variant="body" className="mt-1.5 font-sans text-sm text-[#BDBDBD]">
                Connect on any of my official profiles below.
              </TouchText>

              {/* Compact 5-Item Grid (4 Socials + Email) */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${social.name}`}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-[#242424] px-3.5 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#181818] transition-transform duration-150 group-hover:scale-105">
                      <ToolBrandIcon iconKey={social.id} className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-sans text-xs font-semibold text-[#F5F5F5] group-hover:text-[#F39A55]">
                        {social.name}
                      </p>
                      <p className="truncate font-sans text-[11px] text-[#BDBDBD]">
                        {social.handle}
                      </p>
                    </div>
                  </a>
                ))}

                {/* 5th Link: Official Email Contact Card */}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  title={`Email ${CONTACT_INFO.email}`}
                  className="group col-span-2 sm:col-span-1 lg:col-span-2 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#242424] px-3.5 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E87524]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E87524]/30 bg-[#181818] text-[#E87524] transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#E87524] group-hover:text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-sans text-xs font-semibold text-[#F5F5F5] group-hover:text-[#F39A55]">
                        Email
                      </p>
                      <p className="truncate font-sans text-[11px] text-[#BDBDBD]">
                        {CONTACT_INFO.email}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#BDBDBD] group-hover:text-[#E87524]" />
                </a>
              </div>
            </div>

            {/* Dedicated Contact Presentation Card */}
            <div className="rounded-2xl border border-white/10 bg-[#303030] p-6">
              <TouchText
                as="h3"
                direction="up"
                variant="title"
                className="font-serif text-xl font-semibold text-[#F5F5F5]"
              >
                Direct Contact
              </TouchText>
              <TouchText
                as="p"
                direction="down"
                variant="body"
                className="mt-1.5 font-sans text-sm leading-relaxed text-[#BDBDBD]"
              >
                {CONTACT_INFO.availability}
              </TouchText>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex h-11 flex-1 min-w-[200px] items-center justify-center gap-2.5 rounded-lg bg-[#E87524] px-5 font-sans text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F39A55] hover:text-[#181818]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#242424] px-4 font-sans text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#E87524] hover:text-[#F39A55] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#E87524]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Project Inquiry Form */}
          <ScrollReveal direction="right" delayMs={90} distancePx={24} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#303030] p-6 sm:p-8"
            >
              <TouchText
                as="h3"
                direction="up"
                variant="title"
                className="font-serif text-xl sm:text-2xl font-semibold text-[#F5F5F5]"
              >
                Send a Project Inquiry
              </TouchText>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-xs font-semibold text-[#F5F5F5] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="h-11 w-full rounded-lg border border-white/15 bg-[#181818] px-3.5 font-sans text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/60 focus:border-[#E87524] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-xs font-semibold text-[#F5F5F5] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className="h-11 w-full rounded-lg border border-white/15 bg-[#181818] px-3.5 font-sans text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/60 focus:border-[#E87524] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-sans text-xs font-semibold text-[#F5F5F5] mb-1.5"
                    >
                      Phone Number (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (optional)"
                      className="h-11 w-full rounded-lg border border-white/15 bg-[#181818] px-3.5 font-sans text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/60 focus:border-[#E87524] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block font-sans text-xs font-semibold text-[#F5F5F5] mb-1.5"
                    >
                      Timeline (optional)
                    </label>
                    <input
                      id="contact-timeline"
                      type="text"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="Timeline (optional)"
                      className="h-11 w-full rounded-lg border border-white/15 bg-[#181818] px-3.5 font-sans text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/60 focus:border-[#E87524] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block font-sans text-xs font-semibold text-[#F5F5F5] mb-1.5"
                  >
                    Service of Interest
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="h-11 w-full rounded-lg border border-white/15 bg-[#181818] px-3.5 font-sans text-sm text-[#F5F5F5] focus:border-[#E87524] focus:outline-none"
                  >
                    <option value="">Service of Interest</option>
                    {uniqueServiceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block font-sans text-xs font-semibold text-[#F5F5F5] mb-1.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Project Details"
                    className="w-full rounded-lg border border-white/15 bg-[#181818] p-3.5 font-sans text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/60 focus:border-[#E87524] focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="mt-3 text-xs font-semibold text-[#F39A55]">
                  {errorMsg}
                </p>
              )}

              {submitted && !errorMsg && (
                <div
                  role="status"
                  className="mt-4 rounded-lg border border-[#E87524]/40 bg-[#242424] px-4 py-3 text-xs sm:text-sm font-medium text-[#F5F5F5]"
                >
                  Your message has been prepared for{' '}
                  <span className="font-semibold text-[#F39A55]">{CONTACT_INFO.email}</span>. If
                  your email application did not open automatically, use the Send an Email or Copy
                  Email button.
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-sans text-xs text-[#BDBDBD]">
                  Sending opens your email app with the message ready to send to{' '}
                  <span className="font-medium text-[#F5F5F5]">{CONTACT_INFO.email}</span>.
                </p>

                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E87524] px-7 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F39A55] hover:text-[#181818] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send</span>
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
