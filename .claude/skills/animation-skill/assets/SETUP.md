# Animation Skill Setup Guide

## Installation

### 1. Install Framer Motion

```bash
npm install framer-motion
```

### 2. Install Optional Libraries

```bash
# For physics-based animations
npm install react-spring

# For UI components
npm install @headlessui/react
npm install @mantine/core @mantine/hooks
npm install @heroui/react
npm install shacdn-ui
npm install tailwindui

# For advanced animations
npm install magic-ui
```

### 3. TypeScript Support

```bash
npm install -D @types/react @types/react-dom
```

## Setup

### Import Hooks

```tsx
import {
  useReducedMotion,
  useInViewport,
  useParallax,
  useScrollProgress,
} from '@/assets/animation-hooks';
```

### Import Config

```tsx
import {
  ANIMATION_DURATIONS,
  ANIMATION_EASING,
  ANIMATION_VARIANTS,
  MODAL_ANIMATIONS,
} from '@/assets/animation-config';
```

### Import Components

```tsx
import {
  AnimatedButton,
  AnimatedCard,
  AnimatedList,
  LoadingSpinner,
  AnimatedModal,
  AnimatedDrawer,
} from '@/assets/component-templates';
```

## Quick Start

### Basic Animation

```tsx
'use client';

import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Animated content
    </motion.div>
  );
}
```

### With Reduced Motion Support

```tsx
import { useReducedMotion } from '@/assets/animation-hooks';

export default function AccessibleAnimation() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
      transition={{ duration: prefersReducedMotion ? 0 : 1 }}
    />
  );
}
```

### Using Component Templates

```tsx
import { AnimatedModal } from '@/assets/component-templates';
import { useState } from 'react';

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      <AnimatedModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Example Modal"
      >
        <p>Modal content goes here</p>
      </AnimatedModal>
    </>
  );
}
```

## Configuration

### Tailwind CSS Setup

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in',
        slideUp: 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
};
```

### Next.js App Router Setup

```tsx
// app/providers.tsx
'use client';

export function Providers({ children }) {
  return <>{children}</>;
}

// app/layout.tsx
import { Providers } from './providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

## Common Patterns

### Page Transitions

```tsx
// app/layout.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

### Scroll-Based Animation

```tsx
'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export default function ScrollAnimation() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className="h-96 bg-blue-500"
    />
  );
}
```

### Staggered List

```tsx
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function StaggeredList() {
  const items = ['Item 1', 'Item 2', 'Item 3'];

  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map(text => (
        <motion.li key={text} variants={item}>
          {text}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

## Performance Tips

1. **Use GPU-accelerated properties**: `transform`, `opacity`
2. **Avoid layout shifts**: Don't animate `width`, `height`
3. **Debounce scroll animations**: Use `useScroll` properly
4. **Limit concurrent animations**: Max 5-10 at a time
5. **Respect `prefers-reduced-motion`**: Always include
6. **Test on real devices**: Mobile performance is critical
7. **Profile with DevTools**: Check FPS and Core Web Vitals

## Testing

### Test Accessibility

```tsx
// Check for reduced motion support
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
```

### Test Performance

1. Open Chrome DevTools
2. Go to Performance tab
3. Record animation
4. Check FPS (should be 60+)

### Visual Testing with Playwright

```bash
npm install -D @playwright/test
npx playwright install
```

See `references/testing-animations.md` for detailed testing guide.

## Troubleshooting

### Animation not starting?
- Make sure you're using `'use client'` directive
- Check `initial` and `animate` props
- Verify AnimatePresence wrapping

### Performance issues?
- Profile with DevTools
- Reduce number of animated elements
- Use CSS animations for simple repeating animations
- Check for memory leaks

### Accessibility issues?
- Add `role="status"` for announcements
- Use `aria-hidden="true"` for decorative animations
- Implement `prefers-reduced-motion` support
- Test with screen readers

## Resources

- **Framer Motion Docs**: https://www.framer.com/motion/
- **React Spring Docs**: https://react-spring.dev/
- **Animation Patterns**: See `references/animation-patterns.md`
- **Best Practices**: See `references/best-practices.md`
- **Accessibility**: See `references/accessibility-motion.md`
- **Performance**: See `references/performance-optimization.md`
- **Testing**: See `references/testing-animations.md`
