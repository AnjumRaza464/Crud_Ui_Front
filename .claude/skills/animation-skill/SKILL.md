---
name: animation-skill
description: Advanced animation and motion UI design skill for building modern, high-performance animations and motion-driven user interfaces. Use this skill when: (1) Building smooth page transitions and layout animations, (2) Creating micro-interactions (hover, focus, loading, feedback states), (3) Implementing scroll-based and viewport-aware animations, (4) Designing motion-driven UI components (modals, drawers, menus, cards), (5) Optimizing animations for performance (GPU acceleration, reduced reflows), (6) Building accessible animations with reduced motion support, (7) Creating production-ready animated components, (8) Integrating animation frameworks (Framer Motion, React Spring), (9) Using component libraries (Magic UI, Headless UI, Mantine UI, HeroUI, ShadCN UI, Tailwind UI), (10) Implementing gesture-based animations (swipe, drag).
---

# Animation Skill

Master modern, high-performance animations and motion-driven user interfaces using production-ready frameworks and best practices.

## Core Capabilities

### 1. Page Transitions & Route Animations
Smooth transitions between pages/routes using Framer Motion or React Spring with optimal performance.

### 2. Micro-Interactions
Feedback animations for user actions: hover effects, focus states, loading spinners, success/error feedback.

### 3. Scroll-Based Animations
Viewport-aware and parallax animations triggered by scroll position.

### 4. Motion-Driven Components
Animated modals, drawers, menus, cards, and other UI elements with smooth entrance/exit animations.

### 5. Performance Optimization
GPU-accelerated transforms, reduced reflows, and proper animation scheduling.

### 6. Accessible Animations
Support for `prefers-reduced-motion`, ARIA-friendly behavior, and inclusive motion design.

## Supported Frameworks & Libraries

**Animation Libraries:**
- Framer Motion - Declarative animations with gesture support
- React Spring - Physics-based animations
- TailwindCSS - Utility-first animation utilities

**UI Component Libraries:**
- Magic UI - Motion effects and micro-interactions
- Headless UI - Accessible, unstyled primitives
- Mantine UI - Rich production-ready components
- HeroUI - Modern motion-optimized elements
- ShadCN UI - Composable, scalable components
- Tailwind UI - Utility-friendly UI patterns

## Quick Start: Basic Animation

```tsx
'use client';

import { motion } from 'framer-motion';

export default function FadeInComponent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      Animated content
    </motion.div>
  );
}
```

**Key Principles:**
- Use `initial`, `animate`, `exit` for state-driven animations
- Prefer transforms (opacity, scale, translate) over property changes
- Always consider `prefers-reduced-motion` for accessibility
- Measure performance using DevTools

## Animation Pattern Categories

### Entry/Exit Animations
See [animation-patterns.md](references/animation-patterns.md) - Entry/Exit section

### Stagger & Cascade Effects
See [animation-patterns.md](references/animation-patterns.md) - Stagger section

### Scroll-Driven Animations
See [animation-patterns.md](references/animation-patterns.md) - Scroll section

### Gesture-Based Animations
See [animation-patterns.md](references/animation-patterns.md) - Gestures section

### State-Based Animations
See [animation-patterns.md](references/animation-patterns.md) - State Feedback section

### Component Animations
See [animation-patterns.md](references/animation-patterns.md) - Component Library section

## Framework Integration

- **Framer Motion setup**: See [framework-guides.md](references/framework-guides.md)
- **React Spring setup**: See [framework-guides.md](references/framework-guides.md)
- **TailwindCSS animations**: See [framework-guides.md](references/framework-guides.md)
- **Component library integration**: See [framework-guides.md](references/framework-guides.md)

## Performance & Optimization

- **Optimize animations**: See [performance-optimization.md](references/performance-optimization.md)
- **GPU acceleration**: See [performance-optimization.md](references/performance-optimization.md)
- **Measuring performance**: See [performance-optimization.md](references/performance-optimization.md)
- **Testing animations**: See [testing-animations.md](references/testing-animations.md)

## Accessibility & Motion

- **Reduced motion support**: See [accessibility-motion.md](references/accessibility-motion.md)
- **Motion guidelines**: See [accessibility-motion.md](references/accessibility-motion.md)
- **Testing with screen readers**: See [accessibility-motion.md](references/accessibility-motion.md)

## Best Practices

See [best-practices.md](references/best-practices.md) for:
- Do's and don'ts
- Common gotchas and solutions
- Production-ready patterns
- Performance metrics
- Testing strategies

## Reusable Assets

### Animation Hooks
Utility hooks for common animation patterns: `useInView()`, `useScroll()`, `useGesture()`

**Location:** `assets/hooks/`

### Component Templates
Starter templates for animated components: modals, drawers, cards, notifications

**Location:** `assets/components/`

### Configuration Files
Ready-to-use configuration for Framer Motion, React Spring, TailwindCSS

**Location:** `assets/config/`

## Common Animation Workflows

### Building a Modal with Animation

1. Use Framer Motion's `AnimatePresence` for enter/exit
2. Implement backdrop animation separately
3. Stack animations for dialog → content
4. Handle keyboard escape with animation
5. Test `prefers-reduced-motion`

**See:** [animation-patterns.md](references/animation-patterns.md) - Component Library section

### Creating Scroll Animations

1. Use `useInView` or `useScroll` hook
2. Define animation variants for visible/hidden states
3. Apply to container and stagger children
4. Optimize with `will-change` CSS
5. Test performance on mobile

**See:** [animation-patterns.md](references/animation-patterns.md) - Scroll section

### Animating Form Validation

1. Shake effect on validation error
2. Checkmark animation on success
3. Pulse effect for loading state
4. Smooth transitions between states
5. Accessible feedback with `aria-live` regions

**See:** [animation-patterns.md](references/animation-patterns.md) - State Feedback section

## Performance Checklist

- [ ] Use transforms only (translate, rotate, scale, opacity)
- [ ] GPU acceleration with `will-change`
- [ ] Debounce scroll animations
- [ ] Test on low-end devices
- [ ] Measure Core Web Vitals impact
- [ ] Implement `prefers-reduced-motion`
- [ ] Minimize animation duration (< 300ms for feedback)
- [ ] Use CSS animations for simple, repeating animations
- [ ] Throttle gesture animations
- [ ] Profile with DevTools Performance tab

## Accessibility Checklist

- [ ] Support `prefers-reduced-motion`
- [ ] Test keyboard navigation with animations
- [ ] Ensure animations don't distract from content
- [ ] Use ARIA live regions for state changes
- [ ] Avoid flashing/strobing (< 3 times/second)
- [ ] Provide alternative feedback methods
- [ ] Test with screen readers
- [ ] Announce important state changes
- [ ] Allow users to disable animations in settings
- [ ] Don't auto-play videos/animations on load

## Next Steps

1. **Start simple**: Master basic fade/scale animations first
2. **Learn framework**: Choose Framer Motion or React Spring
3. **Build components**: Create reusable animated components
4. **Optimize**: Profile and improve performance
5. **Test**: Accessibility and cross-device testing
