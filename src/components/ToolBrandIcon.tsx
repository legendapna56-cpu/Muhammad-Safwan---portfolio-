import React from 'react';

export type ToolIconKey =
  | 'photoshop'
  | 'illustrator'
  | 'canva'
  | 'html'
  | 'css'
  | 'javascript'
  | 'vscode'
  | 'android-studio'
  | 'flutter'
  | 'google-ads'
  | 'google-analytics'
  | 'keyword-planner'
  | 'tag-manager'
  | 'meta-suite'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'capcut'
  | 'premiere-pro'
  | 'excel'
  | 'word'
  | 'google-sheets'
  | 'google-drive'
  | 'fiverr'
  | 'upwork'
  | 'gmail'
  | 'trello'
  | 'powerpoint'
  | 'google-slides'
  | 'google-docs'
  | 'chatgpt'
  | 'gemini'
  | 'notion'
  | 'pinterest'
  | 'figma'
  | 'google'
  | 'spotify';

interface ToolBrandIconProps {
  iconKey: ToolIconKey;
  className?: string;
}

export const ToolBrandIcon: React.FC<ToolBrandIconProps> = ({
  iconKey,
  className = 'h-7 w-7',
}) => {
  switch (iconKey) {
    case 'photoshop':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#001E36" />
          <text x="16" y="21.5" textAnchor="middle" fill="#31A8FF" fontFamily="sans-serif" fontWeight="700" fontSize="14.5">
            Ps
          </text>
        </svg>
      );

    case 'illustrator':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#330000" />
          <text x="16" y="21.5" textAnchor="middle" fill="#FF9A00" fontFamily="sans-serif" fontWeight="700" fontSize="14.5">
            Ai
          </text>
        </svg>
      );

    case 'premiere-pro':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#00005B" />
          <text x="16" y="21.5" textAnchor="middle" fill="#9999FF" fontFamily="sans-serif" fontWeight="700" fontSize="14.5">
            Pr
          </text>
        </svg>
      );

    case 'canva':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="15" fill="url(#canvaGrad)" />
          <path
            d="M20.6 18.8c-.9 1.6-2.5 2.5-4.3 2.5-2.9 0-4.9-2.2-4.9-5.3 0-3.3 2.2-5.6 5.1-5.6 1.7 0 3 .7 3.8 1.9l-2 1.3c-.4-.7-1-1-1.8-1-1.5 0-2.5 1.3-2.5 3.4 0 2 1 3.2 2.4 3.2 1 0 1.7-.5 2.2-1.4l2 1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#E34F26" />
          <path d="M16 5.2v21.6l7.2-2.8L24.8 5.2H16z" fill="#EF652A" />
          <path d="M16 12.2h-4.5l-.3-3.2H16V6H8.2l.8 9.2H16v-3zm0 7.9l-3.6-1-.2-2.6h-3l.4 5 6.4 1.8v-3.2z" fill="#EBEBEB" />
          <path d="M16 12.2v3h3.6l-.3 3.9-3.3.9v3.2l6.1-1.7.8-9.3H16zm0-6.2v3h7.4l.3-3H16z" fill="#FFFFFF" />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#1572B6" />
          <path d="M16 5.2v21.6l7.2-2.8L24.8 5.2H16z" fill="#33A9DC" />
          <path d="M16 12.2h-4.8l-.2-3H16V6H8.3l.7 9.2H16v-3zm0 7.9l-3.6-1-.2-2.5h-3l.4 5 6.4 1.7v-3.2z" fill="#EBEBEB" />
          <path d="M16 12.2v3h3.5l-.3 3.9-3.2.9v3.2l6.1-1.7.8-9.3H16zm0-6.2v3h7.3l.3-3H16z" fill="#FFFFFF" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="5" fill="#F7DF1E" />
          <text x="20" y="25" textAnchor="middle" fill="#000000" fontFamily="sans-serif" fontWeight="800" fontSize="14.5">
            JS
          </text>
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M22.8 3.2 12.4 13 6.3 8.3 4 9.5v13l2.3 1.2 6.1-4.7 10.4 9.8L28 26.2V5.8l-5.2-2.6zM22.5 21.8 15.6 16l6.9-5.8v11.6z" fill="#007ACC" />
        </svg>
      );

    case 'android-studio':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#263238" />
          <path d="M16 7a5 5 0 0 1 5 5v2H11v-2a5 5 0 0 1 5-5z" fill="#3DDC84" />
          <path d="M10.5 24 16 13.5 21.5 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="15" r="2" fill="#3DDC84" />
        </svg>
      );

    case 'flutter':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M18.6 3 6.4 15.2l3.8 3.8L26.2 3h-7.6z" fill="#54C5F8" />
          <path d="M18.6 14.5 12.1 21l3.8 3.8 10.3-10.3h-7.6z" fill="#54C5F8" />
          <path d="M15.9 24.8 18.6 27.5h7.6l-6.5-6.5-3.8 3.8z" fill="#01579B" />
          <path d="M12.1 21l3.8-3.8 3.8 3.8-3.8 3.8-3.8-3.8z" fill="#29B6F6" />
        </svg>
      );

    case 'google-ads':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M6.4 22.8 14 9.6a3.2 3.2 0 1 1 5.5 3.2L11.9 26a3.2 3.2 0 1 1-5.5-3.2z" fill="#FBBC04" />
          <path d="M25.6 22.8 18 9.6a3.2 3.2 0 1 0-5.5 3.2L20.1 26a3.2 3.2 0 1 0 5.5-3.2z" fill="#4285F4" />
          <circle cx="9.2" cy="24.2" r="3.2" fill="#34A853" />
        </svg>
      );

    case 'google-analytics':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="20.5" y="5" width="5.5" height="22" rx="2.75" fill="#F9AB00" />
          <rect x="13" y="12.5" width="5.5" height="14.5" rx="2.75" fill="#E37400" />
          <circle cx="8.2" cy="24.2" r="2.8" fill="#E37400" />
        </svg>
      );

    case 'keyword-planner':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8" fill="none" stroke="#4285F4" strokeWidth="3.2" />
          <path d="M20 20l6.5 6.5" stroke="#34A853" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M10.5 16v-2.5M14 16v-4.5M17.5 16v-3.5" stroke="#FBBC04" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'tag-manager':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 4 5.5 14.5a2.2 2.2 0 0 0 0 3.1L16 28l3.5-3.5-8.9-8.9L19.5 7.5 16 4z" fill="#4285F4" />
          <path d="M16 4l10.5 10.5a2.2 2.2 0 0 1 0 3.1L16 28l-3.5-3.5 8.9-8.9-8.9-8.9L16 4z" fill="#246FDB" />
          <circle cx="16" cy="24.5" r="2.3" fill="#8AB4F8" />
        </svg>
      );

    case 'meta-suite':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M11 10.5c-3.5 0-6 3.5-6 7.2 0 2.5 1.4 4.3 3.4 4.3 1.8 0 3.2-1.2 5.4-4.7l2.2-3.5 2.2 3.5c2.2 3.5 3.6 4.7 5.4 4.7 2 0 3.4-1.8 3.4-4.3 0-3.7-2.5-7.2-6-7.2-2.2 0-3.7 1.3-5 3.2-1.3-1.9-2.8-3.2-5-3.2z"
            fill="none"
            stroke="#0081FB"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="26" height="26" rx="7" fill="url(#igGrad)" />
          <rect x="7.5" y="7.5" width="17" height="17" rx="4.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="16" cy="16" r="4" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="21.3" cy="10.8" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case 'facebook':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#1877F2" />
          <path
            d="M17.8 29.8V19.5h3.4l.5-4h-3.9v-2.6c0-1.1.3-1.9 2-1.9h2.1V7.4c-.4 0-1.6-.2-3-.2-3 0-5 1.8-5 5.2v3.1H10.5v4h3.4v10.3a14.2 14.2 0 0 0 3.9 0z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#010101" />
          <path d="M18.6 7.5v11.1a3.6 3.6 0 1 1-2.5-3.4v2.6a1.1 1.1 0 1 0 .8 1V7.5h1.7c.2 2 1.8 3.6 3.8 3.8V13a5.5 5.5 0 0 1-3.8-1.5" fill="#25F4EE" transform="translate(-0.7,-0.4)" />
          <path d="M18.6 7.5v11.1a3.6 3.6 0 1 1-2.5-3.4v2.6a1.1 1.1 0 1 0 .8 1V7.5h1.7c.2 2 1.8 3.6 3.8 3.8V13a5.5 5.5 0 0 1-3.8-1.5" fill="#FE2C55" transform="translate(0.7,0.4)" />
          <path d="M18.6 7.5v11.1a3.6 3.6 0 1 1-2.5-3.4v2.6a1.1 1.1 0 1 0 .8 1V7.5h1.7c.2 2 1.8 3.6 3.8 3.8V13a5.5 5.5 0 0 1-3.8-1.5" fill="#FFFFFF" />
        </svg>
      );

    case 'capcut':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#111111" />
          <path d="M7.5 10.5 24.5 21.5M24.5 10.5 7.5 21.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="8.5" y="9" width="15" height="14" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.65" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="11" y="4" width="17" height="24" rx="2.5" fill="#33C481" />
          <path d="M11 10h17v6H11z" fill="#21A366" />
          <path d="M11 16h17v6H11z" fill="#107C41" />
          <rect x="4" y="8" width="16" height="16" rx="2.5" fill="#185C37" />
          <path d="M8.5 12l7 8M15.5 12l-7 8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'word':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="11" y="4" width="17" height="24" rx="2.5" fill="#41A5EE" />
          <path d="M11 10h17v6H11z" fill="#2B7CD3" />
          <path d="M11 16h17v6H11z" fill="#185ABD" />
          <rect x="4" y="8" width="16" height="16" rx="2.5" fill="#103F91" />
          <path d="M7.5 12.2 9.5 19.8 12 13.8 14.5 19.8 16.5 12.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'powerpoint':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="18.5" cy="16" r="10.5" fill="#D24726" />
          <path d="M18.5 5.5A10.5 10.5 0 0 1 29 16H18.5V5.5z" fill="#F3704B" />
          <rect x="3" y="8" width="16" height="16" rx="2.5" fill="#B7472A" />
          <text x="11" y="20" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="11.5">
            P
          </text>
        </svg>
      );

    case 'google-sheets':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M8 4h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#0F9D58" />
          <path d="M19 4v7h7" fill="#87CEAC" />
          <rect x="9.5" y="14.5" width="13" height="9" rx="1" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M9.5 19h13M15.5 14.5v9" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );

    case 'google-docs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M8 4h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#4285F4" />
          <path d="M19 4v7h7" fill="#A1C2FA" />
          <path d="M10 15.5h12M10 19h12M10 22.5h8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'google-slides':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M8 4h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#F4B400" />
          <path d="M19 4v7h7" fill="#FCE293" />
          <rect x="9.5" y="14.5" width="13" height="9" rx="1" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
        </svg>
      );

    case 'google-drive':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M12.2 5h7.6l8.2 14.2h-7.6L12.2 5z" fill="#FBBC04" />
          <path d="M12.2 5 4 19.2l3.8 6.6L16 11.6 12.2 5z" fill="#0F9D58" />
          <path d="M7.8 25.8h16.4l3.8-6.6H11.6l-3.8 6.6z" fill="#4285F4" />
        </svg>
      );

    case 'fiverr':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#1DBF73" />
          <text x="15.5" y="21" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="14">
            fi
          </text>
        </svg>
      );

    case 'upwork':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#14A800" />
          <text x="16" y="20.5" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="12.5">
            Up
          </text>
        </svg>
      );

    case 'gmail':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" rx="3" fill="#FFFFFF" stroke="#E2E6EC" strokeWidth="1" />
          <path d="M5 25V10.5l11 8 11-8V25" fill="none" stroke="#EA4335" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M5 10.5V25" stroke="#4285F4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M27 10.5V25" stroke="#34A853" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'trello':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#0052CC" />
          <rect x="7" y="7" width="7.5" height="16" rx="1.8" fill="#FFFFFF" />
          <rect x="17.5" y="7" width="7.5" height="10.5" rx="1.8" fill="#FFFFFF" />
        </svg>
      );

    case 'chatgpt':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#10A37F" />
          <circle cx="16" cy="16" r="7.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeDasharray="5 3" />
          <circle cx="16" cy="16" r="2.6" fill="#FFFFFF" />
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#8AB4F8" />
            </linearGradient>
          </defs>
          <path d="M16 3C16 10.5 21.5 16 29 16C21.5 16 16 21.5 16 29C16 21.5 10.5 16 3 16C10.5 16 16 10.5 16 3Z" fill="url(#gemGrad)" />
        </svg>
      );

    case 'notion':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#191919" strokeWidth="2" />
          <text x="16" y="21.5" textAnchor="middle" fill="#191919" fontFamily="Georgia, serif" fontWeight="700" fontSize="15">
            N
          </text>
        </svg>
      );

    case 'pinterest':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#E60023" />
          <path d="M13.3 25.5l1.3-5.2c.6.8 1.6 1.2 2.7 1.2 3.4 0 5.7-3.1 5.7-7.1 0-3.7-3-6.6-7.1-6.6-5.1 0-7.7 3.5-7.7 6.8 0 1.8.8 3.4 2.1 4 .3.1.4 0 .5-.3l.3-1.2c0-.2 0-.4-.2-.6-.5-.7-.8-1.5-.8-2.4 0-2.5 1.9-4.7 4.9-4.7 2.6 0 4.3 1.7 4.3 4.2 0 2.9-1.4 5-3.3 5-1 0-1.8-.8-1.5-1.9.3-1.2.9-2.5.9-3.4 0-.8-.4-1.5-1.4-1.5-1.1 0-2 1.1-2 2.6 0 1 .3 1.6.3 1.6l-1.3 5.5-.2 2.1" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M11 4h5v8h-5a4 4 0 0 1 0-8z" fill="#F24E1E" />
          <path d="M16 4h5a4 4 0 0 1 0 8h-5V4z" fill="#FF7262" />
          <path d="M11 12h5v8h-5a4 4 0 0 1 0-8z" fill="#A259FF" />
          <circle cx="20" cy="16" r="4" fill="#1ABCFE" />
          <path d="M11 20h5v4a4 4 0 1 1-5-4z" fill="#0ACF83" />
        </svg>
      );

    case 'google':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M27.5 16.3c0-.9-.1-1.7-.2-2.5H16v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z" fill="#4285F4" />
          <path d="M16 28c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H5.2v3.1C7.2 25.3 11.3 28 16 28z" fill="#34A853" />
          <path d="M9.2 18.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3v-3.1H5.2C4.4 12.2 4 14 4 16s.4 3.8 1.2 5.4l4-3.1z" fill="#FBBC04" />
          <path d="M16 8.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C22 5.2 19.2 4 16 4 11.3 4 7.2 6.7 5.2 10.6l4 3.1c1-2.9 3.6-5 6.8-5z" fill="#EA4335" />
        </svg>
      );

    case 'spotify':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#1DB954" />
          <path
            d="M9.8 12.8c4.1-1.2 8.7-1 12.5 1.1"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M10.8 16.6c3.4-.9 7.2-.7 10.3 1"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M11.8 20.2c2.6-.6 5.4-.5 7.8.7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
