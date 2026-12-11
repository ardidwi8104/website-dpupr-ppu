'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A single, quiet entrance for content that enters the viewport.
 * Motion stays within a few pixels and is disabled for reduced-motion users.
 */
const FadeIn = ({ children, delay = 0, duration = 500, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          window.setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '40px' }
    );

    observer.observe(currentElement);
    return () => observer.unobserve(currentElement);
  }, [delay]);

  return (
    <div
      ref={elementRef}
      className={`transition-[opacity,transform] ease-quiet ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default FadeIn;
