/**
 * Animation Configuration - Production-ready animation presets and configs
 */

export const ANIMATION_DURATIONS = {
  instant: 0,
  fast: 100,
  base: 200,
  normal: 300,
  slow: 500,
  slower: 700,
  slowest: 1000,
};

export const ANIMATION_DELAYS = {
  none: 0,
  xs: 50,
  sm: 100,
  md: 150,
  lg: 200,
  xl: 300,
};

/**
 * Easing functions following material-ui design principles
 */
export const ANIMATION_EASING = {
  // Standard (most animations)
  easeInOut: 'cubic-bezier(0.4, 0.0, 0.2, 1)',

  // Emphasized (entering, more dynamic)
  easeOut: 'cubic-bezier(0.0, 0.0, 0.2, 1)',

  // Decelerated (exiting, fading out)
  easeIn: 'cubic-bezier(0.4, 0.0, 1, 1)',

  // Sharp (precise, sudden)
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',

  // Bouncy
  easeOutBounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',

  // Elastic
  elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',

  // Linear (for continuous animations like spinners)
  linear: 'linear',
};

/**
 * Spring physics presets for react-spring
 */
export const SPRING_CONFIG = {
  default: {
    mass: 1,
    tension: 170,
    friction: 26,
  },
  gentle: {
    mass: 1,
    tension: 120,
    friction: 14,
  },
  wobbly: {
    mass: 1,
    tension: 180,
    friction: 12,
  },
  stiff: {
    mass: 1,
    tension: 210,
    friction: 20,
  },
  slow: {
    mass: 1,
    tension: 280,
    friction: 60,
  },
  molasses: {
    mass: 1,
    tension: 280,
    friction: 120,
  },
};

/**
 * Animation variants for common patterns
 */
export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },

  fadeInDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },

  fadeInLeft: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },

  fadeInRight: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },

  slideUp: {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 100, opacity: 0 },
  },

  slideDown: {
    initial: { y: -100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -100, opacity: 0 },
  },

  slideLeft: {
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -100, opacity: 0 },
  },

  slideRight: {
    initial: { x: 100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 100, opacity: 0 },
  },

  scaleIn: {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
  },

  scaleInCenter: {
    initial: { scale: 0.95, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.95, opacity: 0 },
  },

  rotateIn: {
    initial: { rotate: -10, opacity: 0 },
    animate: { rotate: 0, opacity: 1 },
    exit: { rotate: 10, opacity: 0 },
  },
};

/**
 * Stagger container variants
 */
export const STAGGER_CONTAINER = (staggerDelay: number = 0.1) => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0,
    },
  },
});

/**
 * Stagger item variants
 */
export const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
  },
};

/**
 * Modal/Dialog animation presets
 */
export const MODAL_ANIMATIONS = {
  // Fade + Scale
  scaleCenter: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.2 },
    },
    content: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      transition: { duration: 0.2 },
    },
  },

  // Slide from top
  slideDown: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    content: {
      initial: { opacity: 0, y: -50 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -50 },
    },
  },

  // Slide from bottom
  slideUp: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    content: {
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 50 },
    },
  },

  // Zoom in
  zoomIn: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    content: {
      initial: { opacity: 0, scale: 0 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0 },
    },
  },
};

/**
 * Drawer/Sidebar animation presets
 */
export const DRAWER_ANIMATIONS = {
  slideFromRight: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    drawer: {
      initial: { x: 400 },
      animate: { x: 0 },
      exit: { x: 400 },
    },
  },

  slideFromLeft: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    drawer: {
      initial: { x: -400 },
      animate: { x: 0 },
      exit: { x: -400 },
    },
  },

  slideFromTop: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    drawer: {
      initial: { y: -500 },
      animate: { y: 0 },
      exit: { y: -500 },
    },
  },

  slideFromBottom: {
    backdrop: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    drawer: {
      initial: { y: 500 },
      animate: { y: 0 },
      exit: { y: 500 },
    },
  },
};

/**
 * Transition presets
 */
export const TRANSITION_PRESETS = {
  default: {
    duration: ANIMATION_DURATIONS.normal,
    ease: ANIMATION_EASING.easeInOut,
  },

  fast: {
    duration: ANIMATION_DURATIONS.fast,
    ease: ANIMATION_EASING.easeInOut,
  },

  slow: {
    duration: ANIMATION_DURATIONS.slow,
    ease: ANIMATION_EASING.easeInOut,
  },

  gentle: {
    duration: ANIMATION_DURATIONS.normal,
    ease: ANIMATION_EASING.easeOut,
  },

  snappy: {
    duration: ANIMATION_DURATIONS.fast,
    ease: ANIMATION_EASING.sharp,
  },

  bouncy: {
    type: 'spring',
    damping: 8,
    stiffness: 100,
  },

  spring: {
    type: 'spring',
    damping: 10,
    stiffness: 100,
  },
};

/**
 * Get animation config
 */
export function getAnimationConfig(preset: keyof typeof TRANSITION_PRESETS) {
  return TRANSITION_PRESETS[preset] || TRANSITION_PRESETS.default;
}

/**
 * Get variant config
 */
export function getVariantConfig(variant: keyof typeof ANIMATION_VARIANTS) {
  return ANIMATION_VARIANTS[variant] || ANIMATION_VARIANTS.fadeIn;
}

/**
 * Merge animation configs
 */
export function mergeAnimationConfig(
  base: any = {},
  override: any = {}
) {
  return {
    ...base,
    ...override,
  };
}
