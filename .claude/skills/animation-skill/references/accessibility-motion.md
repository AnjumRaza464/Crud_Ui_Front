# Accessibility & Motion Design

## Table of Contents
- Prefers Reduced Motion
- Motion Guidelines
- Testing with Assistive Tech
- Accessibility Patterns
- Common Mistakes

## Prefers Reduced Motion

### Media Query Support

```tsx
'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function AccessibleAnimation() {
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
    >
      Motion-aware animation
    </motion.div>
  );
}
```

### Hook Approach

```tsx
// hooks/useReducedMotion.ts
import { useEffect, useState } from 'react';

export function useReducedMotion() {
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

// Usage
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function AnimatedComponent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
    >
      Content
    </motion.div>
  );
}
```

### CSS Media Query

```css
/* Disable all animations for users who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Or keep animations but make them instant */
@media (prefers-reduced-motion: reduce) {
  .fade-in {
    animation: none;
    opacity: 1;
  }
}
```

## Motion Guidelines

### Duration Standards

| Animation Type | Recommended Duration |
|---|---|
| Feedback (error/success) | 200-300ms |
| Micro-interactions | 100-300ms |
| Page transitions | 300-500ms |
| Entrance animations | 300-500ms |
| Exit animations | 200-300ms |
| Loading states | 1-2 seconds (repeating) |
| Modal animations | 300-400ms |

### Easing Functions

```tsx
// Recommended easing functions
export const easings = {
  // For entering elements
  easeOut: 'cubic-bezier(0.0, 0.0, 0.2, 1)',

  // For exiting elements
  easeIn: 'cubic-bezier(0.4, 0.0, 1, 1)',

  // General purpose
  easeInOut: 'cubic-bezier(0.4, 0.0, 0.2, 1)',

  // Bouncy
  easeOutBounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
};
```

### Flashing & Strobing Avoidance

```tsx
// GOOD: Gradual animation
export default function SafeAnimation() {
  return (
    <motion.div
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 2 }}
      className="h-8 bg-blue-500"
    />
  );
}

// BAD: Rapid flashing (< 3 flashes per second)
// Avoid this pattern:
animate={{ opacity: [0, 1, 0, 1, 0, 1] }}
transition={{ duration: 0.5 }} // 6 flashes in 0.5s = 12 flashes/second!
```

## Testing with Assistive Technology

### Screen Reader Considerations

```tsx
// Announce animation state changes
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ScreenReaderFriendly() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsLoading(!isLoading)}
        aria-busy={isLoading}
      >
        Load
      </button>

      {isLoading && (
        <>
          {/* Visual spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity }}
            className="w-8 h-8 border-4 border-blue-500 rounded-full"
            aria-hidden="true"
          />

          {/* Screen reader announcement */}
          <div className="sr-only" role="status" aria-live="polite">
            Loading...
          </div>
        </>
      )}
    </div>
  );
}
```

### Keyboard Navigation

```tsx
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function KeyboardAnimated() {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.button
      animate={isFocused ? { scale: 1.05 } : { scale: 1 }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      Keyboard interactive button
    </motion.button>
  );
}
```

## Accessibility Patterns

### Progress Indication

```tsx
import { motion } from 'framer-motion';

export default function AccessibleProgress({ progress }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Upload progress"
    >
      {/* Visual bar */}
      <motion.div
        className="h-2 bg-blue-500"
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
      />

      {/* Text label */}
      <span className="text-sm">{progress}%</span>
    </div>
  );
}
```

### Loading State Announcement

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function AccessibleLoading() {
  const [state, setState] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  return (
    <>
      {/* Visual feedback */}
      <AnimatePresence>
        {state === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
          >
            Loading...
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen reader announcement */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {state === 'loading' && 'Loading...'}
        {state === 'success' && 'Successfully completed'}
        {state === 'error' && 'An error occurred'}
      </div>
    </>
  );
}
```

### Focus Management

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    if (isOpen) {
      // Focus first focusable element in modal
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  const handleCloseModal = () => {
    setIsOpen(false);
    // Return focus to trigger button
    triggerRef.current?.focus();
  };

  return (
    <>
      <button ref={triggerRef} onClick={handleOpenModal}>
        Open Modal
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <h2 id="dialog-title">Dialog Title</h2>
            <p>Dialog content</p>
            <button ref={closeButtonRef} onClick={handleCloseModal}>
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

## Common Mistakes

### 1. Too Much Motion

```tsx
// BAD: Multiple simultaneous animations
<motion.div
  animate={{
    rotate: 360,
    scale: [1, 1.2, 1],
    y: [0, 10, 0],
    x: [0, 5, 0],
  }}
  transition={{ duration: 2 }}
/>

// GOOD: Purposeful animation
<motion.div
  animate={{ scale: [1, 1.05, 1] }}
  transition={{ duration: 0.5 }}
/>
```

### 2. Animations That Distract

```tsx
// BAD: Auto-playing animations on load
useEffect(() => {
  setAnimated(true); // Constant movement
}, []);

// GOOD: Purposeful, triggered animations
onClick={() => setAnimated(true)}
```

### 3. Ignoring Reduced Motion

```tsx
// BAD: No reduced motion support
<motion.div animate={{ rotate: 360 }} />

// GOOD: Respects user preference
<motion.div
  animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
  transition={{ duration: prefersReducedMotion ? 0 : 1 }}
/>
```

### 4. Missing ARIA Labels

```tsx
// BAD: Visual loading indicator without announcement
<motion.div
  animate={{ rotate: 360 }}
  className="w-8 h-8 border-4 rounded-full"
/>

// GOOD: ARIA and visual feedback
<div role="status" aria-live="polite">
  <motion.div
    animate={{ rotate: 360 }}
    aria-hidden="true"
  />
  <span className="sr-only">Loading...</span>
</div>
```

## Accessibility Checklist

- [ ] Support `prefers-reduced-motion` media query
- [ ] Keep animations short (< 500ms for most cases)
- [ ] Avoid rapid flashing (< 3 flashes/second)
- [ ] Announce loading/state changes with ARIA
- [ ] Test keyboard navigation
- [ ] Maintain focus visibility
- [ ] Use semantic HTML within animations
- [ ] Provide text alternatives
- [ ] Test with screen readers (NVDA, JAWS, VoiceOver)
- [ ] Don't auto-play animations on page load
- [ ] Ensure color is not the only indicator
- [ ] Allow users to disable animations in settings
