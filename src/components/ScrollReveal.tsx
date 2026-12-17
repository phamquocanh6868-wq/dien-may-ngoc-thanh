'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealDirection = 'left' | 'right' | 'center';

const FORCE_MOTION_KEY = 'dmnt_force_motion';

function isForceMotionEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const anim = params.get('anim');
    if (anim === 'on') {
      window.sessionStorage?.setItem(FORCE_MOTION_KEY, '1');
      document.documentElement.dataset.forceMotion = 'true';
      return true;
    }
    if (anim === 'auto') {
      window.sessionStorage?.removeItem(FORCE_MOTION_KEY);
      delete document.documentElement.dataset.forceMotion;
      return false;
    }
    if (window.sessionStorage?.getItem(FORCE_MOTION_KEY) === '1') {
      document.documentElement.dataset.forceMotion = 'true';
      return true;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return document.documentElement.dataset.forceMotion === 'true';
}

function shouldRevealImmediately(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof window.IntersectionObserver !== 'function') return true;
  if (isForceMotionEnabled()) return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  return false;
}

function useRevealOnScroll(threshold = 0.06, rootMargin = '0px 0px -12px 0px') {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (shouldRevealImmediately()) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, revealed };
}

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  showSplitBar?: boolean;
  className?: string;
}

export function ScrollReveal({
  children,
  direction = 'center',
  delayMs = 0,
  showSplitBar = false,
  className = '',
}: ScrollRevealProps) {
  const { ref, revealed } = useRevealOnScroll();

  const dirClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : 'reveal-center';

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`relative reveal-node ${dirClass} ${className}`}
    >
      {showSplitBar && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-3 right-3 h-[2px] flex z-10 overflow-hidden rounded-full"
        >
          <span
            style={
              delayMs > 0 ? { transitionDelay: `${delayMs + 80}ms` } : undefined
            }
            className="w-1/2 h-full bg-gradient-to-r from-[#0A4DA2] to-[#38BDF8] split-fill-half split-fill-half-left"
          />
          <span
            style={
              delayMs > 0 ? { transitionDelay: `${delayMs + 80}ms` } : undefined
            }
            className="w-1/2 h-full bg-gradient-to-l from-[#0A4DA2] to-[#38BDF8] split-fill-half split-fill-half-right"
          />
        </div>
      )}
      {children}
    </div>
  );
}

interface SplitFillRowProps {
  left: ReactNode;
  right: ReactNode;
  delayMs?: number;
  className?: string;
}

export function SplitFillRow({
  left,
  right,
  delayMs = 0,
  className = '',
}: SplitFillRowProps) {
  const { ref, revealed } = useRevealOnScroll(0.08, '0px 0px -10px 0px');

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex opacity-45"
      >
        <span
          style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
          className="w-1/2 h-full bg-gradient-to-r from-blue-100/70 to-sky-50/40 split-fill-half split-fill-half-left"
        />
        <span
          style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
          className="w-1/2 h-full bg-gradient-to-l from-blue-100/70 to-sky-50/40 split-fill-half split-fill-half-right"
        />
      </div>

      <div className="relative flex items-center justify-between gap-2">
        <div
          style={
            delayMs > 0 ? { transitionDelay: `${delayMs + 40}ms` } : undefined
          }
          className="reveal-split-left"
        >
          {left}
        </div>
        <div
          style={
            delayMs > 0 ? { transitionDelay: `${delayMs + 40}ms` } : undefined
          }
          className="reveal-split-right"
        >
          {right}
        </div>
      </div>
    </div>
  );
}
