/**
 * Animation Hooks - Production-ready utility hooks for common animation patterns
 */

import { useEffect, useState, useRef } from 'react';
import { useMotionValue, useTransform, useScroll } from 'framer-motion';

/**
 * Hook to detect if user prefers reduced motion
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to get animation config based on motion preference
 */
export function useAnimationConfig(normalDuration: number = 300) {
  const prefersReducedMotion = useReducedMotion();

  return {
    duration: prefersReducedMotion ? 0 : normalDuration,
    delay: prefersReducedMotion ? 0 : 0,
    enabled: !prefersReducedMotion,
  };
}

/**
 * Hook to detect when element is in viewport
 */
export function useInViewport(
  threshold: number = 0.1,
  options: { once?: boolean } = {}
) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setHasBeenInView(true);
        } else {
          if (!options.once) {
            setIsInView(false);
          }
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, options.once]);

  return {
    ref,
    isInView: options.once ? hasBeenInView : isInView,
  };
}

/**
 * Hook for scroll-based parallax effect
 */
export function useParallax(offset: number = 50) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, offset]);
  return y;
}

/**
 * Hook for scroll progress
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}

/**
 * Hook to detect if touch device
 */
export function useTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(
      () =>
        window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
        navigator.maxTouchPoints > 0
    );
  }, []);

  return isTouch;
}

/**
 * Hook to trigger animation on scroll
 */
export function useScrollAnimation() {
  const { scrollY } = useScroll();
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    return scrollY.onChange(latest => {
      // Calculate progress (0-1) based on scroll
      const progress = Math.min(latest / 500, 1);
      setAnimationProgress(progress);
    });
  }, [scrollY]);

  return animationProgress;
}

/**
 * Hook to measure animation performance
 */
export function useAnimationPerformance(animationName: string) {
  useEffect(() => {
    performance.mark(`${animationName}-start`);

    return () => {
      performance.mark(`${animationName}-end`);
      performance.measure(
        animationName,
        `${animationName}-start`,
        `${animationName}-end`
      );

      const measure = performance.getEntriesByName(animationName)[0];
      if (measure) {
        console.log(`[Animation] ${animationName}: ${measure.duration.toFixed(2)}ms`);
      }
    };
  }, [animationName]);
}

/**
 * Hook to debounce animation values
 */
export function useDebouncedValue<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook to handle animation lifecycle
 */
export function useAnimationState(initialState: 'idle' | 'animating' | 'done' = 'idle') {
  const [state, setState] = useState(initialState);

  const start = () => setState('animating');
  const complete = () => setState('done');
  const reset = () => setState('idle');

  return { state, start, complete, reset };
}

/**
 * Hook to create repeating animation timing
 */
export function useRepeatAnimation(count: number = Infinity, delay: number = 0) {
  const [isActive, setIsActive] = useState(true);
  const countRef = useRef(0);

  useEffect(() => {
    if (!isActive || (count !== Infinity && countRef.current >= count)) {
      return;
    }

    const timer = setTimeout(() => {
      countRef.current++;
      if (count !== Infinity && countRef.current >= count) {
        setIsActive(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [isActive, count, delay]);

  return {
    isActive,
    count: countRef.current,
    reset: () => {
      countRef.current = 0;
      setIsActive(true);
    },
  };
}

/**
 * Hook to handle animation cancellation
 */
export function useAnimationCancel() {
  const animationFrameIds = useRef<number[]>([]);

  const addAnimationFrame = (id: number) => {
    animationFrameIds.current.push(id);
  };

  const cancelAll = () => {
    animationFrameIds.current.forEach(id => cancelAnimationFrame(id));
    animationFrameIds.current = [];
  };

  useEffect(() => {
    return () => cancelAll();
  }, []);

  return { addAnimationFrame, cancelAll };
}

/**
 * Hook to detect device capability for animations
 */
export function useAnimationCapability() {
  const [capability, setCapability] = useState({
    supportsWebAnimation: false,
    supportsFramerMotion: false,
    supportsTransforms: false,
  });

  useEffect(() => {
    setCapability({
      supportsWebAnimation: 'animate' in Element.prototype,
      supportsFramerMotion: typeof window !== 'undefined',
      supportsTransforms: CSS.supports('transform', 'translateX(0)'),
    });
  }, []);

  return capability;
}
