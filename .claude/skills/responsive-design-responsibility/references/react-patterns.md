# React/Next.js Responsive Patterns

## Responsive Hook for Window Size

### Custom useWindowSize Hook
```js
import { useState, useEffect } from 'react';

function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    function handleResize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

export default useWindowSize;
```

### Using useWindowSize
```jsx
function App() {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  return (
    <div>
      {isMobile ? (
        <MobileLayout />
      ) : (
        <DesktopLayout />
      )}
    </div>
  );
}
```

## Media Query Hook

### useMediaQuery Hook
```js
import { useState, useEffect } from 'react';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

export default useMediaQuery;
```

### Using useMediaQuery
```jsx
function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(max-width: 1024px)');

  return (
    <div>
      {isMobile ? (
        <p>Mobile view</p>
      ) : isTablet ? (
        <p>Tablet view</p>
      ) : (
        <p>Desktop view</p>
      )}
    </div>
  );
}
```

## Next.js Image Optimization

### Responsive Next.js Image
```jsx
import Image from 'next/image';

export default function ResponsiveImage() {
  return (
    <div className="relative w-full h-64 md:h-96 lg:h-screen">
      <Image
        src="/image.jpg"
        alt="Responsive image"
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw,
               (max-width: 1024px) 90vw,
               1200px"
      />
    </div>
  );
}
```

## CSS Modules Responsive

### Responsive CSS Module
```css
/* styles.module.css */
.container {
  width: 100%;
  padding: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 481px) {
  .container {
    width: 90%;
  }

  .grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 769px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .grid {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
```

### Using CSS Module
```jsx
import styles from './styles.module.css';

export default function Component() {
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </div>
    </div>
  );
}
```

## CSS-in-JS Responsive (Emotion/Styled-Components)

### Styled-Components
```jsx
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  padding: 1rem;

  @media (min-width: 481px) {
    width: 90%;
    padding: 1.5rem;
  }

  @media (min-width: 769px) {
    max-width: 1200px;
    margin: 0 auto;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 481px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (min-width: 769px) {
    grid-template-columns: 1fr 1fr 1fr;
  }
`;

export default function Component() {
  return (
    <Container>
      <Grid>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </Grid>
    </Container>
  );
}
```

### Emotion
```jsx
import { css } from '@emotion/react';
import styled from '@emotion/styled';

const container = css`
  width: 100%;
  padding: 1rem;

  @media (min-width: 481px) {
    width: 90%;
  }

  @media (min-width: 769px) {
    max-width: 1200px;
    margin: 0 auto;
  }
`;

const Container = styled.div`
  ${container}
`;
```

## Tailwind CSS with React

### Responsive Tailwind Classes
```jsx
export default function Grid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="p-4 bg-white rounded-lg shadow">Item 1</div>
      <div className="p-4 bg-white rounded-lg shadow">Item 2</div>
      <div className="p-4 bg-white rounded-lg shadow">Item 3</div>
    </div>
  );
}
```

## Navigation Responsive Component

### Mobile-Friendly Navigation
```jsx
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="font-bold">Logo</div>

          {/* Hamburger button - visible on mobile */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>

          {/* Menu - hidden on mobile */}
          <ul className="hidden md:flex gap-6">
            <li>
              <a href="#" className="hover:text-blue-600">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Services
              </a>
            </li>
          </ul>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <ul className="md:hidden flex flex-col gap-4 pb-4">
            <li>
              <a href="#" className="hover:text-blue-600">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Services
              </a>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}
```

## Form Component Responsive

### Responsive Form
```jsx
export default function ContactForm() {
  return (
    <form className="max-w-2xl mx-auto p-4">
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Name</label>
        <input
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Phone</label>
          <input
            type="tel"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Message</label>
        <textarea
          rows="5"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
        ></textarea>
      </div>

      <button className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg">
        Send Message
      </button>
    </form>
  );
}
```

## Grid Component

### Responsive Grid Component
```jsx
export default function ResponsiveGrid({ children, columns = 3 }) {
  const gridClass =
    {
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    }[columns] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return <div className={`grid ${gridClass} gap-4`}>{children}</div>;
}
```

## Hide/Show Responsive Component

### Show Only on Breakpoint
```jsx
export default function ResponsiveVisibility() {
  return (
    <>
      {/* Mobile only */}
      <div className="md:hidden">
        <p>Mobile content</p>
      </div>

      {/* Desktop only */}
      <div className="hidden md:block">
        <p>Desktop content</p>
      </div>
    </>
  );
}
```

## Server Component with Responsive Image (Next.js 13+)

```jsx
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full h-64 md:h-96 lg:h-screen">
      <Image
        src="/hero-image.jpg"
        alt="Hero"
        fill
        className="object-cover"
        sizes="
          (max-width: 640px) 100vw,
          (max-width: 1024px) 100vw,
          (max-width: 1280px) 100vw,
          100vw
        "
        priority
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <h1 className="text-2xl md:text-4xl lg:text-5xl text-white font-bold text-center px-4">
          Welcome
        </h1>
      </div>
    </section>
  );
}
```

## Best Practices

1. **Use Tailwind for rapid development**: Faster than writing custom CSS
2. **Keep hooks at top level**: `useWindowSize`, `useMediaQuery`
3. **Avoid unnecessary re-renders**: Memoize components with responsive logic
4. **Test on real devices**: Emulation doesn't catch everything
5. **Use Next.js Image component**: Optimizes images automatically
6. **Mobile-first approach**: Base styles for mobile, enhance for larger screens
7. **Accessible touch targets**: Minimum 44x44px on mobile
8. **Consider performance**: Images and scripts for appropriate breakpoints
