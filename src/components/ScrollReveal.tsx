import React, { useEffect, useRef, useState } from 'react';

export type RevealDirection = 'left' | 'right' | 'up' | 'down';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  distancePx?: number;
  scaleFrom?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up',
  delayMs = 0,
  distancePx = 24,
  scaleFrom = 1,
  className = '',
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setVisible(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const node = outerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const isTall = entry.boundingClientRect.height > window.innerHeight * 0.65;
            if (entry.intersectionRatio >= 0.06 || isTall) {
              setVisible(true);
            }
          } else {
            // Reset only once completely outside viewport so re-entry replays smoothly in both directions
            setVisible(false);
          }
        });
      },
      {
        threshold: [0, 0.06, 0.18],
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const getHiddenTransform = () => {
    switch (direction) {
      case 'left':
        return `translate3d(-${distancePx}px, 0, 0) scale(${scaleFrom})`;
      case 'right':
        return `translate3d(${distancePx}px, 0, 0) scale(${scaleFrom})`;
      case 'down':
        return `translate3d(0, -${distancePx}px, 0) scale(${scaleFrom})`;
      case 'up':
      default:
        return `translate3d(0, ${distancePx}px, 0) scale(${scaleFrom})`;
    }
  };

  return (
    <div ref={outerRef} className={className}>
      <div
        style={
          reducedMotion
            ? undefined
            : {
                opacity: visible ? 1 : 0,
                transform: visible ? 'translate3d(0, 0, 0) scale(1)' : getHiddenTransform(),
                transitionProperty: 'opacity, transform',
                transitionDuration: visible ? '580ms' : '320ms',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDelay: visible ? `${delayMs}ms` : '0ms',
                willChange: 'opacity, transform',
              }
        }
      >
        {children}
      </div>
    </div>
  );
};
