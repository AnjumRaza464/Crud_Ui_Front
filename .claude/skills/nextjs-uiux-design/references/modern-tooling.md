# Modern Styling & Animation Tooling

## Tailwind CSS

Utility-first CSS framework for rapid UI development.

### Setup

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Configuration

```js
// tailwind.config.js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0070f3',
        secondary: '#ff0080',
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
  plugins: [],
};
```

### Common Utilities

```tsx
// Layout
<div className="flex gap-4 p-8">
  <div className="flex-1">Full-width content</div>
  <div className="w-64">Sidebar</div>
</div>

// Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {items.map(item => <Item key={item.id} />)}
</div>

// Styling
<button className="
  bg-blue-500 hover:bg-blue-600
  text-white font-bold py-2 px-4
  rounded-lg transition-colors
">
  Click Me
</button>

// Dark mode
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Content
</div>
```

### Custom Components

```tsx
// components/Button.tsx
type ButtonVariant = 'primary' | 'secondary';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-blue-500 hover:bg-blue-600 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
};

interface ButtonProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export default function Button({ variant = 'primary', children }: ButtonProps) {
  return (
    <button className={`
      py-2 px-4 rounded-lg font-semibold transition-colors
      ${variants[variant]}
    `}>
      {children}
    </button>
  );
}
```

### CSS Utilities Layer

```css
/* globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .card {
    @apply bg-white rounded-lg shadow-md p-6;
  }

  .btn-primary {
    @apply px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600;
  }
}
```

## CSS-in-JS Solutions

### styled-components

Style components with template literals:

```bash
npm install styled-components
```

```tsx
// components/Button.tsx
import styled from 'styled-components';

interface StyledButtonProps {
  $variant?: 'primary' | 'secondary';
}

const StyledButton = styled.button<StyledButtonProps>`
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  ${props =>
    props.$variant === 'primary'
      ? `
        background-color: #0070f3;
        color: white;

        &:hover {
          background-color: #0056b3;
        }
      `
      : `
        background-color: #f0f0f0;
        color: #111;

        &:hover {
          background-color: #e0e0e0;
        }
      `
  }
`;

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
}

export default function Button({
  variant = 'primary',
  children,
  onClick,
}: ButtonProps) {
  return (
    <StyledButton $variant={variant} onClick={onClick}>
      {children}
    </StyledButton>
  );
}
```

### Emotion

CSS-in-JS with better performance:

```bash
npm install @emotion/react @emotion/styled
```

```tsx
// components/Card.tsx
import styled from '@emotion/styled';

const StyledCard = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const CardTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
`;

interface CardProps {
  title: string;
  children: React.ReactNode;
}

export default function Card({ title, children }: CardProps) {
  return (
    <StyledCard>
      <CardTitle>{title}</CardTitle>
      {children}
    </StyledCard>
  );
}
```

## Animation Libraries

### Framer Motion

Advanced animations and gestures:

```bash
npm install framer-motion
```

```tsx
'use client';

import { motion } from 'framer-motion';

// Simple animation
export default function AnimatedBox() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 bg-blue-500 text-white rounded-lg"
    >
      Animated Box
    </motion.div>
  );
}

// Hover animation
function HoverCard() {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateZ: 2 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-pointer p-6 bg-white rounded-lg shadow"
    >
      Hover and tap me
    </motion.div>
  );
}

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function List({ items }) {
  return (
    <motion.ul
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map(item => (
        <motion.li key={item.id} variants={itemVariants}>
          {item.name}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

### React Spring

Physics-based animations:

```bash
npm install react-spring
```

```tsx
'use client';

import { useSpring, animated } from '@react-spring/web';

function SpringBox() {
  const spring = useSpring({
    from: { opacity: 0, x: -100 },
    to: { opacity: 1, x: 0 },
    config: { duration: 500 },
  });

  return <animated.div style={spring}>Animated with Spring</animated.div>;
}

// Interactive spring
function InteractiveSpring() {
  const [flipped, setFlipped] = useState(false);

  const spring = useSpring({
    rotateY: flipped ? 180 : 0,
    config: { mass: 5, tension: 2, friction: 50 },
  });

  return (
    <animated.div
      style={{
        transform: spring.rotateY.to(y => `perspective(1200px) rotateY(${y}deg)`),
      }}
      onClick={() => setFlipped(!flipped)}
    >
      Click to flip
    </animated.div>
  );
}
```

## Advanced CSS Patterns

### CSS Grid Animation

```tsx
'use client';

import { motion } from 'framer-motion';

export default function GridAnimation() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
    },
  };

  return (
    <motion.div
      className="grid grid-cols-3 gap-4"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {[1, 2, 3, 4, 5, 6].map(i => (
        <motion.div
          key={i}
          variants={item}
          className="bg-blue-500 h-32 rounded-lg"
        />
      ))}
    </motion.div>
  );
}
```

### Scroll Animations

```tsx
'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function ScrollSection() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      Content appears when scrolled into view
    </motion.section>
  );
}
```

## Page Transitions

### Next.js with Framer Motion

```tsx
// app/layout.tsx
'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body>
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
      </body>
    </html>
  );
}
```

## Performance Optimization

### GPU Acceleration

```css
.animated-element {
  will-change: transform;
  transform: translateZ(0);
}
```

### Use CSS for Simple Animations

```tsx
// Prefer CSS animations for simple, repetitive animations
const style = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .fade-in {
    animation: fadeIn 0.3s ease-in;
  }
`;
```

### Reduce Motion

```tsx
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const config = motionPreference
  ? { duration: 0 }
  : { duration: 0.3 };
```

## Choosing Tools

| Tool | Best For | Complexity |
|------|----------|-----------|
| Tailwind CSS | Rapid prototyping, utility-first | Low |
| CSS Modules | Component-scoped styles | Low |
| Styled Components | Dynamic styles, theming | Medium |
| Framer Motion | Complex animations, gestures | High |
| React Spring | Physics-based animations | High |
| CSS Animations | Simple, performant animations | Low |
