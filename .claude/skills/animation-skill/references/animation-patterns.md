# Animation Patterns

## Table of Contents
- Entry/Exit Animations
- Stagger & Cascade Effects
- Scroll-Based Animations
- Gesture-Based Animations
- State Feedback Animations
- Component Library Patterns
- Loading States
- Notifications & Toasts

## Entry/Exit Animations

### Fade In/Out

```tsx
'use client';

import { motion } from 'framer-motion';

export default function FadeExample() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      Fade in/out content
    </motion.div>
  );
}
```

### Slide In/Out

```tsx
import { motion } from 'framer-motion';

export default function SlideExample() {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      Slides in from left, out to right
    </motion.div>
  );
}
```

### Scale & Fade

```tsx
export default function ScaleFadeExample() {
  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.5, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      Scales up and fades in
    </motion.div>
  );
}
```

### Rotate & Fade

```tsx
export default function RotateExample() {
  return (
    <motion.div
      initial={{ rotate: -10, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      exit={{ rotate: 10, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      Rotates into view
    </motion.div>
  );
}
```

## Stagger & Cascade Effects

### List Stagger

```tsx
'use client';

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

export default function StaggerList({ items }) {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map(item => (
        <motion.li key={item.id} variants={item}>
          {item.text}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

### Reverse Stagger

```tsx
const container = {
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
      staggerDirection: -1, // Reverse order
    },
  },
};
```

### Grid Stagger

```tsx
const gridContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

export default function StaggerGrid({ items }) {
  return (
    <motion.div
      className="grid grid-cols-3 gap-4"
      variants={gridContainer}
      initial="hidden"
      animate="show"
    >
      {items.map(item => (
        <motion.div
          key={item.id}
          variants={item}
          className="bg-blue-500 p-6 rounded"
        >
          {item.text}
        </motion.div>
      ))}
    </motion.div>
  );
}
```

## Scroll-Based Animations

### Viewport-Aware Animation

```tsx
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ScrollIntoView() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      Animates when scrolled into view
    </motion.div>
  );
}
```

### Parallax Scroll

```tsx
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <motion.div style={{ y }} className="bg-blue-500 h-96">
      Content moves faster than scroll
    </motion.div>
  );
}
```

### Sticky Element Animation

```tsx
import { motion, useScroll, useTransform } from 'framer-motion';

export default function StickyHeader() {
  const { scrollY } = useScroll();
  const opacity = useTransform(
    scrollY,
    [0, 100],
    [0, 1]
  );

  return (
    <motion.header
      style={{ opacity }}
      className="sticky top-0 backdrop-blur"
    >
      Header fades in on scroll
    </motion.header>
  );
}
```

### Progress Bar on Scroll

```tsx
import { motion, useScroll } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 h-1 bg-blue-500"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
```

## Gesture-Based Animations

### Tap Animation

```tsx
'use client';

import { motion } from 'framer-motion';

export default function TapExample() {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-3 bg-blue-500 text-white rounded"
    >
      Tap Me
    </motion.button>
  );
}
```

### Drag Animation

```tsx
import { motion } from 'framer-motion';

export default function DraggableCard() {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      dragElastic={0.2}
      whileDrag={{ scale: 1.1 }}
      className="bg-blue-500 p-8 cursor-grab"
    >
      Drag me around
    </motion.div>
  );
}
```

### Swipe to Delete

```tsx
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function SwipeDelete() {
  const [deleted, setDeleted] = useState(false);

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: -200, right: 0 }}
      onDragEnd={(_, { offset, velocity }) => {
        if (offset.x < -100) {
          setDeleted(true);
        }
      }}
      animate={deleted ? { x: -500, opacity: 0 } : { x: 0, opacity: 1 }}
      className="bg-white p-4 border"
    >
      Swipe left to delete
    </motion.div>
  );
}
```

### Hover Menu Animation

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function HoverMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button>Menu</button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute mt-2 bg-white border rounded shadow"
          >
            {/* Menu items */}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

## State Feedback Animations

### Loading Spinner

```tsx
import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
    />
  );
}
```

### Shake on Error

```tsx
export default function ShakeError() {
  return (
    <motion.div
      animate={{ x: [-10, 10, -10, 0] }}
      transition={{ duration: 0.4 }}
      className="bg-red-100 border border-red-500 p-4 rounded"
    >
      Error occurred!
    </motion.div>
  );
}
```

### Pulse on Success

```tsx
export default function SuccessPulse() {
  return (
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 0.6 }}
      className="text-2xl"
    >
      ✓ Success!
    </motion.div>
  );
}
```

### Bounce Notification

```tsx
export default function BounceNotification() {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: 'spring',
        damping: 8,
        stiffness: 100,
      }}
      className="bg-green-500 text-white p-4 rounded"
    >
      Notification bounced in!
    </motion.div>
  );
}
```

## Component Library Patterns

### Modal Animation (Headless UI + Framer Motion)

```tsx
'use client';

import { Dialog } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function AnimatedModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      <AnimatePresence>
        {isOpen && (
          <Dialog
            as={motion.div}
            open={isOpen}
            onClose={() => setIsOpen(false)}
            static
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 flex items-center justify-center"
            >
              <Dialog.Panel className="bg-white rounded-lg p-6">
                <Dialog.Title>Modal Title</Dialog.Title>
                <button onClick={() => setIsOpen(false)}>Close</button>
              </Dialog.Panel>
            </motion.div>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
```

### Card Hover Animation (ShadCN UI)

```tsx
import { motion } from 'framer-motion';

export default function AnimatedCard() {
  return (
    <motion.div
      className="border rounded-lg p-6 cursor-pointer"
      whileHover={{
        scale: 1.02,
        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
      }}
      transition={{ duration: 0.2 }}
    >
      <h3>Card Title</h3>
      <p>Card content with hover animation</p>
    </motion.div>
  );
}
```

### Drawer Animation

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function AnimatedDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Drawer</button>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              className="fixed right-0 top-0 h-screen w-80 bg-white shadow-lg"
            >
              <button onClick={() => setIsOpen(false)}>Close</button>
              {/* Drawer content */}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
```

## Loading States

### Skeleton Screen

```tsx
import { motion } from 'framer-motion';

export default function SkeletonLoader() {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="space-y-4"
    >
      <div className="h-4 bg-gray-200 rounded" />
      <div className="h-4 bg-gray-200 rounded w-5/6" />
      <div className="h-32 bg-gray-200 rounded" />
    </motion.div>
  );
}
```

### Progress Ring

```tsx
import { motion } from 'framer-motion';

export default function ProgressRing({ progress = 65 }) {
  const circumference = 2 * Math.PI * 45;

  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="45" fill="none" stroke="#e5e7eb" strokeWidth="4" />
      <motion.circle
        cx="60"
        cy="60"
        r="45"
        fill="none"
        stroke="#3b82f6"
        strokeWidth="4"
        strokeDasharray={circumference}
        strokeDashoffset={circumference - (progress / 100) * circumference}
        transition={{ duration: 0.5 }}
      />
    </svg>
  );
}
```

## Notifications & Toasts

### Toast with Auto-Dismiss

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Toast({ message, duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="fixed bottom-4 right-4 bg-green-500 text-white p-4 rounded"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```
