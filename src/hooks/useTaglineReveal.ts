import { useEffect, useState, useRef } from 'react';

const START_VIEWPORT_RATIO = 0.86;
const END_VIEWPORT_RATIO = 0.34;
const ELEMENT_HEIGHT_FACTOR = 0.45;
const OBSERVER_ROOT_MARGIN = '120px 0px';

function computeActiveWords(element: HTMLElement, totalWords: number): number {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || 1;
  const startY = viewportHeight * START_VIEWPORT_RATIO;
  const endY = viewportHeight * END_VIEWPORT_RATIO;
  const span = Math.max(1, startY - endY + rect.height * ELEMENT_HEIGHT_FACTOR);
  const clamped = Math.min(1, Math.max(0, (startY - rect.top) / span));
  return Math.round(clamped * totalWords);
}

function useReducedMotionPreference(): boolean {
  const [isReduced, setIsReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setIsReduced(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isReduced;
}

export function useTaglineReveal(totalWords: number) {
  const containerRef = useRef<HTMLElement | null>(null);
  const isReducedMotion = useReducedMotionPreference();
  const [activeWordCount, setActiveWordCount] = useState<number>(() =>
    isReducedMotion ? totalWords : 0
  );

  useEffect(() => {
    if (isReducedMotion) {
      setActiveWordCount(totalWords);
      return;
    }
    const element = containerRef.current;
    if (!element) return;

    let rafId: number | null = null;
    let isNearViewport = false;
    const runFrame = () => {
      rafId = null;
      if (!isNearViewport || !containerRef.current) return;
      setActiveWordCount(computeActiveWords(containerRef.current, totalWords));
    };
    const scheduleFrame = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(runFrame);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = Boolean(entries[0]?.isIntersecting);
        if (isNearViewport) scheduleFrame();
      },
      { rootMargin: OBSERVER_ROOT_MARGIN }
    );

    observer.observe(element);
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', scheduleFrame, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', scheduleFrame);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion, totalWords]);

  return { containerRef, activeWordCount, isReducedMotion };
}
