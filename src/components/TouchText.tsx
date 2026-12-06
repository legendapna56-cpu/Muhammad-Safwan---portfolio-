import React, { useEffect, useRef, useState } from 'react';

export type TouchTextTag = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'div';
export type TouchTextVariant = 'heading' | 'title' | 'highlight' | 'body';
export type TouchTextDirection = 'up' | 'down';

interface TouchTextProps {
  children: React.ReactNode;
  as?: TouchTextTag;
  variant?: TouchTextVariant;
  direction?: TouchTextDirection;
  hoverEffect?: boolean;
  className?: string;
}

export const TouchText: React.FC<TouchTextProps> = ({
  children,
  as = 'span',
  variant = 'title',
  direction = 'up',
  hoverEffect = true,
  className = '',
}) => {
  const [pulseId, setPulseId] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerAnimation = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setPulseId((prev) => prev + 1);
    setIsAnimating(true);
    timerRef.current = window.setTimeout(() => {
      setIsAnimating(false);
      timerRef.current = null;
    }, 480);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const start = pointerDownPos.current;
    pointerDownPos.current = null;
    if (!start) return;

    const dx = Math.abs(e.clientX - start.x);
    const dy = Math.abs(e.clientY - start.y);
    if (dx > 10 || dy > 10) {
      // User was scrolling or dragging—do not trigger tap text pulse
      return;
    }

    const selected = window.getSelection()?.toString();
    if (selected && selected.length > 0) {
      return;
    }

    triggerAnimation();
  };

  const getAnimClass = () => {
    if (!isAnimating) return '';
    if (variant === 'body') {
      return direction === 'down' ? 'animate-touch-body-down' : 'animate-touch-body-up';
    }
    return direction === 'down' ? 'animate-touch-text-down' : 'animate-touch-text-up';
  };

  const letterShiftStyle =
    variant === 'heading'
      ? ({ '--tt-letter-shift': '0.028em' } as React.CSSProperties)
      : variant === 'title' || variant === 'highlight'
      ? ({ '--tt-letter-shift': '0.018em' } as React.CSSProperties)
      : undefined;

  const hoverClasses = hoverEffect
    ? variant === 'body'
      ? 'transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:hover:-translate-y-0.5'
      : 'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:tracking-[0.015em]'
    : '';

  const baseDisplayClass = as === 'span' ? 'inline-block' : 'block';
  const combinedClassName = `${baseDisplayClass} select-text cursor-pointer ${hoverClasses} ${getAnimClass()} ${className}`.trim();

  const commonProps = {
    'data-pulse': pulseId,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
    onPointerCancel: () => {
      pointerDownPos.current = null;
    },
    style: letterShiftStyle,
    className: combinedClassName,
  };

  switch (as) {
    case 'h1':
      return <h1 {...commonProps}>{children}</h1>;
    case 'h2':
      return <h2 {...commonProps}>{children}</h2>;
    case 'h3':
      return <h3 {...commonProps}>{children}</h3>;
    case 'h4':
      return <h4 {...commonProps}>{children}</h4>;
    case 'p':
      return <p {...commonProps}>{children}</p>;
    case 'div':
      return <div {...commonProps}>{children}</div>;
    case 'span':
    default:
      return <span {...commonProps}>{children}</span>;
  }
};
