# Framework Integration Guides

## Table of Contents
- Framer Motion Setup
- React Spring Setup
- TailwindCSS Animations
- Component Library Integration

## Framer Motion Setup

### Installation

```bash
npm install framer-motion
```

### Basic Setup

```tsx
'use client';

import { motion } from 'framer-motion';

export default function FramerMotionExample() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Content
    </motion.div>
  );
}
```

### Configuration Best Practices

```tsx
// config/animations.ts
export const defaultTransition = {
  duration: 0.3,
  ease: 'easeInOut',
};

export const slowTransition = {
  duration: 0.5,
  ease: 'easeInOut',
};

export const springTransition = {
  type: 'spring',
  damping: 10,
  stiffness: 100,
};

export const variants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 20, opacity: 0 },
  },
  slideDown: {
    initial: { y: -20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 },
  },
};
```

### AnimatePresence for Exit Animations

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function AnimatePresenceExample() {
  const [items, setItems] = useState([1, 2, 3]);

  return (
    <AnimatePresence mode="wait">
      {items.map(item => (
        <motion.div
          key={item}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          onAnimationComplete={() => console.log('Animation done')}
        >
          Item {item}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
```

### Gesture Support

```tsx
import { motion } from 'framer-motion';

export default function GestureExample() {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      whileFocus={{ boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.5)' }}
      drag
      dragConstraints={{ left: -50, right: 50 }}
      dragElastic={0.2}
      onDrag={(event, info) => console.log(info.offset.x)}
      className="px-6 py-3 bg-blue-500 text-white rounded"
    >
      Interactive Button
    </motion.button>
  );
}
```

## React Spring Setup

### Installation

```bash
npm install react-spring
```

### Basic Setup

```tsx
'use client';

import { useSpring, animated } from '@react-spring/web';

export default function ReactSpringExample() {
  const spring = useSpring({
    from: { opacity: 0, x: -100 },
    to: { opacity: 1, x: 0 },
    config: { duration: 500 },
  });

  return (
    <animated.div style={spring}>
      Content
    </animated.div>
  );
}
```

### Interactive Spring Animation

```tsx
import { useSpring, animated } from '@react-spring/web';
import { useState } from 'react';

export default function InteractiveSpring() {
  const [flipped, setFlipped] = useState(false);

  const spring = useSpring({
    rotateY: flipped ? 180 : 0,
    config: { mass: 5, tension: 2, friction: 50 },
  });

  return (
    <animated.div
      style={{
        transform: spring.rotateY.to(y => `perspective(1200px) rotateY(${y}deg)`),
        cursor: 'pointer',
      }}
      onClick={() => setFlipped(!flipped)}
    >
      Click to flip
    </animated.div>
  );
}
```

### Trail Animation (List)

```tsx
import { useTrail, animated } from '@react-spring/web';

export default function TrailExample() {
  const [open, setOpen] = useState(false);
  const items = ['Item 1', 'Item 2', 'Item 3'];

  const trail = useTrail(items.length, {
    from: { opacity: 0, x: -100 },
    to: { opacity: open ? 1 : 0, x: open ? 0 : -100 },
  });

  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {trail.map((style, index) => (
        <animated.div key={index} style={style}>
          {items[index]}
        </animated.div>
      ))}
    </div>
  );
}
```

### Transition Animation

```tsx
import { useTransition, animated } from '@react-spring/web';

export default function TransitionExample({ show }) {
  const transitions = useTransition(show, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });

  return transitions((style, item) =>
    item ? (
      <animated.div style={style}>
        Visible content
      </animated.div>
    ) : null
  );
}
```

### Physics-Based Spring Config

```tsx
// Common presets
export const springConfig = {
  default: { mass: 1, tension: 170, friction: 26 },
  gentle: { mass: 1, tension: 120, friction: 14 },
  wobbly: { mass: 1, tension: 180, friction: 12 },
  stiff: { mass: 1, tension: 210, friction: 20 },
  slow: { mass: 1, tension: 280, friction: 60 },
  molasses: { mass: 1, tension: 280, friction: 120 },
};
```

## TailwindCSS Animations

### Built-in Animations

```tsx
// Default TailwindCSS animations
export default function TailwindAnimations() {
  return (
    <div className="space-y-4">
      {/* Pulse */}
      <div className="animate-pulse">Pulsing element</div>

      {/* Bounce */}
      <div className="animate-bounce">Bouncing element</div>

      {/* Spin */}
      <div className="animate-spin">Spinning element</div>

      {/* Ping */}
      <div className="animate-ping">Pinging element</div>
    </div>
  );
}
```

### Custom Tailwind Animations

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideOut: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-10px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(10px)' },
        },
      },
      animation: {
        slideIn: 'slideIn 0.3s ease-in-out',
        slideOut: 'slideOut 0.3s ease-in-out',
        fadeInUp: 'fadeInUp 0.5s ease-out',
        shake: 'shake 0.5s ease-in-out',
      },
    },
  },
};
```

### Using Custom Animations

```tsx
export default function CustomAnimation() {
  return (
    <div className="space-y-4">
      <div className="animate-slideIn">Slides in</div>
      <div className="animate-fadeInUp">Fades in and moves up</div>
      <div className="animate-shake">Shakes</div>
    </div>
  );
}
```

### Hover and Focus Animations

```tsx
export default function HoverAnimations() {
  return (
    <div className="space-y-4">
      {/* Scale on hover */}
      <button className="transition-transform duration-200 hover:scale-110">
        Hover to scale
      </button>

      {/* Color transition */}
      <button className="transition-colors duration-300 bg-blue-500 hover:bg-blue-600">
        Hover for color change
      </button>

      {/* Group animation */}
      <div className="group">
        <span>Hover parent</span>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          Child appears on hover
        </div>
      </div>
    </div>
  );
}
```

## Component Library Integration

### Magic UI Integration

```bash
npm install magic-ui
```

```tsx
import { FlipWords } from '@/components/ui/flip-words';

export default function MagicUIExample() {
  const words = ['beautiful', 'amazing', 'stunning'];

  return (
    <div className="text-2xl font-bold">
      Create
      <FlipWords words={words} /> user interfaces
    </div>
  );
}
```

### ShadCN UI with Framer Motion

```tsx
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function AnimatedButton() {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Button variant="default">Animated ShadCN Button</Button>
    </motion.div>
  );
}
```

### Mantine UI Animation Integration

```tsx
import { Button } from '@mantine/core';
import { motion } from 'framer-motion';

export default function MantineAnimated() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Button>Animated Mantine Button</Button>
    </motion.div>
  );
}
```

### Headless UI + Framer Motion (Menu)

```tsx
import { Menu } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AnimatedMenu() {
  return (
    <Menu>
      <Menu.Button>Menu</Menu.Button>
      <AnimatePresence>
        <Menu.Items
          as={motion.div}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="absolute mt-2 bg-white border rounded shadow"
        >
          <Menu.Item>
            {({ active }) => (
              <button className={active ? 'bg-blue-500' : ''}>
                Option 1
              </button>
            )}
          </Menu.Item>
        </Menu.Items>
      </AnimatePresence>
    </Menu>
  );
}
```

## Framework Comparison

| Feature | Framer Motion | React Spring | TailwindCSS |
|---------|---------------|--------------|------------|
| Ease of use | Very easy | Moderate | Very easy |
| Performance | Excellent | Excellent | Excellent |
| Gesture support | Built-in | No | No |
| Physics-based | No | Yes | No |
| File size | ~40KB | ~25KB | Minimal |
| Best for | Complex UI animations | Physics effects | Simple transitions |

## Choosing a Framework

- **Framer Motion**: Complex UIs, gestures, page transitions
- **React Spring**: Physics-based effects, smooth interactions
- **TailwindCSS**: Simple transitions, hover effects, utility animations
- **Combination**: Use all three together for optimal results
