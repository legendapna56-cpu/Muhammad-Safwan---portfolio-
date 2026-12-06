import React, { useEffect, useRef, useState } from 'react';
import { Heart, User } from 'lucide-react';

interface FloatingHeart {
  id: number;
  xPercent: number;
  yPercent: number;
  driftPx: number;
  sizePx: number;
  delayMs: number;
  tone: 'accent' | 'soft' | 'neutral';
}

interface DefaultPhotoConfig {
  src: string;
  fileName: string;
  width?: number;
  height?: number;
}

interface PersonalPhotoSlotProps {
  slotKey: 'hero-photo' | 'about-photo';
  label: string;
  theme?: 'dark' | 'light';
  enableHearts?: boolean;
  defaultAspectClass?: string;
  maxWidthClass?: string;
  cornerFrameStyle?: 'hero' | 'about';
  defaultPhoto?: DefaultPhotoConfig;
}

export const PersonalPhotoSlot: React.FC<PersonalPhotoSlotProps> = ({
  slotKey,
  label,
  theme = 'dark',
  enableHearts = true,
  defaultAspectClass = 'aspect-[4/5]',
  maxWidthClass = 'max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]',
  cornerFrameStyle = 'about',
  defaultPhoto,
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);

  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: defaultPhoto?.width ?? 4,
    height: defaultPhoto?.height ?? 5,
  });
  const [loadFailed, setLoadFailed] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [tilt, setTilt] = useState<{ rotateX: number; rotateY: number; hovered: boolean }>({
    rotateX: 0,
    rotateY: 0,
    hovered: false,
  });
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  // Reset zoomed state gracefully on Escape or outside click/tap
  useEffect(() => {
    if (!isZoomed) return;

    const handleOutside = (e: PointerEvent) => {
      if (frameRef.current && !frameRef.current.contains(e.target as Node)) {
        setIsZoomed(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomed(false);
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomed]);

  const spawnHearts = (clientX?: number, clientY?: number) => {
    if (!enableHearts) return;

    let baseX = 50;
    let baseY = 34;

    if (clientX !== undefined && clientY !== undefined && frameRef.current) {
      const rect = frameRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        baseX = Math.min(82, Math.max(18, ((clientX - rect.left) / rect.width) * 100));
        baseY = Math.min(72, Math.max(14, ((clientY - rect.top) / rect.height) * 100));
      }
    }

    const now = Date.now();
    const tones: FloatingHeart['tone'][] = ['accent', 'soft', 'neutral', 'accent', 'soft'];
    const created: FloatingHeart[] = Array.from({ length: 5 }, (_, i) => ({
      id: now + i + Math.floor(Math.random() * 1000),
      xPercent: Math.min(88, Math.max(12, baseX + (i - 2) * 7)),
      yPercent: Math.min(78, Math.max(10, baseY - (i % 2) * 6)),
      driftPx: (i % 2 === 0 ? 1 : -1) * (8 + i * 3),
      sizePx: 12 + (i % 3) * 2,
      delayMs: i * 80,
      tone: tones[i],
    }));

    setHearts((prev) => [...prev.slice(-10), ...created]);

    window.setTimeout(() => {
      const ids = new Set(created.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1700);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-py * 6).toFixed(2)),
      rotateY: Number((px * 6).toFixed(2)),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, hovered: false });
  };

  const handleActivate = (clientX?: number, clientY?: number) => {
    setIsZoomed((prev) => {
      const next = !prev;
      if (next && enableHearts) {
        spawnHearts(clientX, clientY);
      }
      return next;
    });
  };

  const isDark = theme === 'dark';

  const activeRotateX = tilt.hovered
    ? tilt.rotateX
    : isZoomed
    ? slotKey === 'hero-photo'
      ? 2
      : -1.8
    : 0;
  const activeRotateY = tilt.hovered
    ? tilt.rotateY
    : isZoomed
    ? slotKey === 'hero-photo'
      ? -2.5
      : 2.5
    : 0;
  const activeScale = isZoomed ? 1.055 : tilt.hovered ? 1.022 : 1;
  const activeTranslateY = isZoomed ? -4 : tilt.hovered ? -2 : 0;

  return (
    <div
      className={`w-full ${maxWidthClass} flex flex-col items-center`}
      style={{ perspective: '1000px' }}
    >
      <div className="relative w-full">
        {/* Architectural layered outer frame matching the Charcoal & Orange aesthetic */}
        {cornerFrameStyle === 'hero' && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-[22px] border border-[#E87524]/40 -rotate-[1.5deg] transition-transform duration-300"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 h-8 w-8 rounded-tl-xl border-t-2 border-l-2 border-[#E87524]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 h-8 w-8 rounded-tr-xl border-t-2 border-r-2 border-[#E87524]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 h-8 w-8 rounded-bl-xl border-b-2 border-l-2 border-[#E87524]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-[#E87524]"
            />
          </>
        )}

        {cornerFrameStyle === 'about' && (
          <>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-2.5 rounded-[22px] border rotate-[1.5deg] transition-transform duration-300 ${
                isDark ? 'border-[#E87524]/30' : 'border-[#242424]/20'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 h-8 w-8 rounded-tl-xl border-t-2 border-l-2 border-[#E87524]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-[#E87524]"
            />
          </>
        )}

        {/* Interactive Photo Card Container */}
        <div
          ref={frameRef}
          onClick={(e) => handleActivate(e.clientX, e.clientY)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          role="button"
          tabIndex={0}
          aria-pressed={isZoomed}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleActivate();
            }
          }}
          aria-label={`${label} — click or tap to ${isZoomed ? 'reset view' : 'zoom and interact'}`}
          style={{
            transform: `rotateX(${activeRotateX}deg) rotateY(${activeRotateY}deg) scale(${activeScale}) translateY(${activeTranslateY}px)`,
            transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease, box-shadow 300ms ease',
            transformStyle: 'preserve-3d',
          }}
          className={`group relative overflow-visible rounded-2xl p-2 cursor-pointer select-none ${
            isDark
              ? isZoomed
                ? 'border border-[#E87524] bg-[#242424] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.75)]'
                : 'border border-white/15 bg-[#242424] shadow-xl hover:border-[#E87524]/80'
              : isZoomed
              ? 'border border-[#E87524] bg-white shadow-[0_22px_44px_-12px_rgba(24,24,24,0.28)]'
              : 'border border-[#242424]/15 bg-white shadow-md hover:border-[#E87524]/70 hover:shadow-lg'
          }`}
        >
          {defaultPhoto?.src && !loadFailed ? (
            /* Preserves exact original aspect ratio with zero stretching or forced cropping */
            <div
              className={`relative w-full overflow-hidden rounded-xl ${
                isDark ? 'bg-[#181818]' : 'bg-[#F4F1ED]'
              }`}
              style={{
                aspectRatio: `${dimensions.width} / ${dimensions.height}`,
              }}
            >
              <img
                src={defaultPhoto.src}
                alt={label}
                referrerPolicy="no-referrer"
                draggable={false}
                onLoad={(e) => {
                  const nw = e.currentTarget.naturalWidth;
                  const nh = e.currentTarget.naturalHeight;
                  if (nw > 0 && nh > 0 && (nw !== dimensions.width || nh !== dimensions.height)) {
                    setDimensions({ width: nw, height: nh });
                  }
                }}
                onError={() => setLoadFailed(true)}
                className="block h-full w-full object-contain select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          ) : (
            <div
              className={`relative flex w-full flex-col items-center justify-center rounded-xl border px-6 py-10 text-center ${defaultAspectClass} ${
                isDark
                  ? 'border-white/15 bg-[#181818] text-[#F5F5F5]'
                  : 'border-[#242424]/15 bg-[#F4F1ED] text-[#242424]'
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                  isDark
                    ? 'border-[#E87524]/45 bg-[#303030] text-[#F39A55]'
                    : 'border-[#E87524]/30 bg-white text-[#E87524]'
                }`}
              >
                <User className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p
                className={`mt-3 font-serif text-sm sm:text-base font-semibold ${
                  isDark ? 'text-[#F5F5F5]' : 'text-[#181818]'
                }`}
              >
                {label}
              </p>
            </div>
          )}

          {/* Subtle Floating Hearts Layer (non-blocking, fades smoothly upward) */}
          {enableHearts && hearts.length > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-visible"
            >
              {hearts.map((heart) => {
                const colorClass =
                  heart.tone === 'accent'
                    ? 'text-[#E87524] fill-[#E87524]'
                    : heart.tone === 'soft'
                    ? 'text-[#F39A55] fill-[#F39A55]'
                    : isDark
                    ? 'text-[#F5F5F5] fill-[#F39A55]'
                    : 'text-[#242424] fill-[#E87524]';

                return (
                  <span
                    key={heart.id}
                    className="animate-float-heart absolute"
                    style={
                      {
                        left: `${heart.xPercent}%`,
                        top: `${heart.yPercent}%`,
                        animationDelay: `${heart.delayMs}ms`,
                        '--heart-drift': `${heart.driftPx}px`,
                      } as React.CSSProperties
                    }
                  >
                    <Heart
                      className={colorClass}
                      style={{ width: heart.sizePx, height: heart.sizePx }}
                      strokeWidth={1.6}
                    />
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
