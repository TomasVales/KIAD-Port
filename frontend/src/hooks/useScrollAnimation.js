import { useEffect, useState } from 'react';

/**
 * Custom hook for scroll-based animations
 * @param {number} threshold - Scroll position threshold (in pixels)
 * @returns {boolean} - Whether scroll position exceeds threshold
 */
export function useScrollAnimation(threshold = 100) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > threshold;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    // Add scroll listener with throttling
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledHandleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();

    return () => window.removeEventListener('scroll', throttledHandleScroll);
  }, [threshold, scrolled]);

  return scrolled;
}

/**
 * Hook to get current scroll position
 * @returns {{ x: number, y: number }} - Current scroll position
 */
export function useScrollPosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let ticking = false;

    const updatePosition = () => {
      setPosition({
        x: window.scrollX,
        y: window.scrollY
      });
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updatePosition();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updatePosition();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return position;
}
