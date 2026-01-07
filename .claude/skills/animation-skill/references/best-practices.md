# Animation Best Practices

## Table of Contents
- Design Principles
- Do's and Don'ts
- Common Gotchas
- Production Patterns
- Performance Guidelines

## Design Principles

### Purpose-Driven Motion

Every animation should serve a purpose:
- **Feedback**: Confirm user action
- **Wayfinding**: Guide user attention
- **Context**: Show relationships between elements
- **Branding**: Reinforce visual identity

### Duration Guidelines

| Animation Type | Recommended Duration |
|---|---|
| Hover/Focus feedback | 100-150ms |
| Micro-interaction | 150-300ms |
| Page transition | 300-500ms |
| Modal entrance | 300-400ms |
| Loading animation | 1-2s (repeating) |
| Form validation | 200-300ms |

### Easing Guidelines

```typescript
// Entrance animations - ease out (deceleration)
export const easeOut = 'cubic-bezier(0.0, 0.0, 0.2, 1)';

// Exit animations - ease in (acceleration)
export const easeIn = 'cubic-bezier(0.4, 0.0, 1, 1)';

// General purpose - ease in-out
export const easeInOut = 'cubic-bezier(0.4, 0.0, 0.2, 1)';

// Bouncy - overshoot
export const easeOutBounce = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
```

## Do's ✓

### DO: Test on Real Devices

```typescript
// Test on multiple device types and network speeds
const testDevices = [
  'iPhone 12', // High-end iOS
  'iPhone SE', // Mid-range iOS
  'Pixel 6', // High-end Android
  'Moto G7', // Low-end Android
  'iPad', // Tablet
];
```

### DO: Respect User Preferences

```tsx
export default function AnimationAware() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  return (
    <motion.div
      animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
      transition={{ duration: prefersReducedMotion ? 0 : 1 }}
    />
  );
}
```

### DO: Use Meaningful Transitions

```tsx
// GOOD: Animation conveys state change
<motion.button
  animate={isLoading ? { scale: 0.8 } : { scale: 1 }}
  transition={{ type: 'spring', damping: 10 }}
>
  {isLoading ? 'Loading...' : 'Submit'}
</motion.button>

// Good: Clear entrance animation
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2 }}
>
  Important content
</motion.div>
```

### DO: Ensure Animations Scale

```tsx
// Component designed for reusability
export default function AnimatedCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="card"
    >
      Content
    </motion.div>
  );
}

// Use stagger for multiple instances
{items.map((item, index) => (
  <AnimatedCard key={item.id} delay={index * 0.1} />
))}
```

### DO: Provide Fallbacks

```tsx
export default function AnimationFallback() {
  const [supportsMotion, setSupportsMotion] = useState(true);

  useEffect(() => {
    try {
      // Test if animation framework is available
      const { motion } = require('framer-motion');
      setSupportsMotion(true);
    } catch {
      setSupportsMotion(false);
    }
  }, []);

  if (!supportsMotion) {
    return <div>Content without animation</div>;
  }

  return <motion.div>Animated content</motion.div>;
}
```

## Don'ts ✗

### DON'T: Auto-Play Animations on Load

```tsx
// BAD: Animations constantly playing
export default function BadAnimation() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 2 }}
    />
  );
}

// GOOD: Animation triggered by user action
export default function GoodAnimation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
      <motion.div
        animate={isOpen ? { height: 200 } : { height: 0 }}
      />
    </>
  );
}
```

### DON'T: Ignore Accessibility

```tsx
// BAD: No accessibility support
<motion.div
  animate={{ rotate: 360 }}
  className="w-8 h-8 border-4 rounded-full"
/>

// GOOD: Full accessibility
<div
  role="status"
  aria-live="polite"
  aria-label="Loading"
>
  <motion.div
    animate={{ rotate: 360 }}
    aria-hidden="true"
    className="w-8 h-8 border-4 rounded-full"
  />
</div>
```

### DON'T: Animate Layout Properties

```tsx
// BAD: Causes reflow
animate={{
  width: 200,
  height: 100,
  padding: 10,
  margin: 5,
}}

// GOOD: Use transforms
animate={{
  scale: 1.2,
  x: 20,
  y: 10,
}}
```

### DON'T: Create Distracting Motion

```tsx
// BAD: Too much simultaneous motion
animate={{
  rotate: 360,
  scale: [1, 1.5, 1],
  y: [0, 20, 0],
  x: [0, 30, 0],
  opacity: [1, 0.5, 1],
}}

// GOOD: Purposeful, focused motion
animate={{
  scale: [1, 1.05, 1],
}}
```

### DON'T: Forget Performance

```tsx
// BAD: No performance consideration
{largeArray.map(item => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 1 }}
  />
))}

// GOOD: Optimize for performance
{largeArray.slice(0, 10).map(item => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 1 }}
  />
))}
```

## Common Gotchas

### Gotcha 1: useRef Not Updated in Animation

```tsx
// PROBLEM: Ref doesn't get updated while animating
const ref = useRef(null);
const [width, setWidth] = useState(0);

const handleClick = () => {
  // ref.current.offsetWidth is stale during animation
  console.log(ref.current?.offsetWidth);
};

// SOLUTION: Use onAnimationComplete callback
<motion.div
  ref={ref}
  animate={{ width: 200 }}
  onAnimationComplete={() => {
    console.log(ref.current?.offsetWidth); // Now accurate
  }}
/>
```

### Gotcha 2: Animation Doesn't Start on Mount

```tsx
// PROBLEM: Initial animation doesn't play
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
/>

// SOLUTION: Ensure AnimatePresence or use exit
import { AnimatePresence } from 'framer-motion';

<AnimatePresence>
  <motion.div
    key="content"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  />
</AnimatePresence>
```

### Gotcha 3: Stagger Not Working

```tsx
// PROBLEM: Stagger doesn't apply
const variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

<motion.ul variants={variants} initial="hidden" animate="show">
  {items.map(item => (
    <motion.li key={item.id}>{item.text}</motion.li>
  ))}
</motion.ul>

// SOLUTION: Add variants to children
const itemVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

<motion.ul variants={variants} initial="hidden" animate="show">
  {items.map(item => (
    <motion.li key={item.id} variants={itemVariants}>
      {item.text}
    </motion.li>
  ))}
</motion.ul>
```

### Gotcha 4: Memory Leaks with Animations

```tsx
// PROBLEM: Animation continues after unmount
export default function Component() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity }}
    />
  );
}

// SOLUTION: Clean up animations on unmount
export default function Component() {
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    return () => setIsMounted(false);
  }, []);

  return isMounted ? (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity }}
    />
  ) : null;
}
```

### Gotcha 5: Animation Libraries Conflict

```tsx
// PROBLEM: Multiple animation libraries interfere
// Framer Motion and React Spring might conflict

// SOLUTION: Choose one framework per component
// Or carefully isolate them

const FramerComponent = () => (
  <motion.div animate={{ x: 100 }} />
);

const SpringComponent = () => (
  <animated.div style={springProps} />
);

// Keep them separate in different parts of app
export default function App() {
  return (
    <div>
      <FramerComponent />
      <div style={{ clear: 'both' }}>
        <SpringComponent />
      </div>
    </div>
  );
}
```

## Production Patterns

### Loading Indicator Pattern

```tsx
import { motion } from 'framer-motion';

export default function LoadingIndicator() {
  return (
    <div role="status" aria-live="polite">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: 'linear',
        }}
        aria-hidden="true"
        className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}
```

### Modal with Animations Pattern

```tsx
import { motion, AnimatePresence } from 'framer-motion';

export default function Modal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center"
          >
            <div className="bg-white rounded-lg p-6 max-w-md">
              {/* Content */}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

### Page Transition Pattern

```tsx
import { motion } from 'framer-motion';

export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Page content */}
    </motion.div>
  );
}
```

## Performance Guidelines

### Animation Budget
- Total animation time: < 20ms per frame (60fps)
- Maximum concurrent animations: 5-10
- Maximum animated elements: 50-100
- Mobile: 2-3 concurrent animations

### File Size Budget
- Framer Motion: ~40KB
- React Spring: ~25KB
- TailwindCSS: Minimal overhead

### Measurement Targets
- Core Web Vitals: No negative impact
- Time to Interactive: < 3.5s
- Frame rate: 60fps
- First Paint: < 1s

## Animation Checklist

- [ ] Purpose-driven (serves a function)
- [ ] Respects `prefers-reduced-motion`
- [ ] Uses GPU-accelerated properties
- [ ] Duration appropriate (usually 200-500ms)
- [ ] Tested on real devices
- [ ] Tested on slow networks
- [ ] Keyboard accessible
- [ ] Screen reader friendly
- [ ] No flashing/strobing
- [ ] Performance optimized
- [ ] Cross-browser tested
- [ ] Mobile-friendly
- [ ] Accessible focus states
- [ ] Fails gracefully without JS
