# Navbar Animations and Micro-Interactions

## Tailwind Animation Configuration

### Add to tailwind.config.ts

```js
import type { Config } from 'tailwindcss'

const config: Config = {
  theme: {
    extend: {
      animation: {
        // Menu animations
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-out': 'slideOut 0.3s ease-in',
        'slide-down': 'slideDown 0.2s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'fade-out': 'fadeOut 0.3s ease-in',
        // Link animations
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        // Button animations
        'bounce-light': 'bounceLight 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideOut: {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        bounceLight: {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'translateY(-5px)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
      },
    },
  },
}

export default config
```

## Menu Animations

### Mobile Menu Slide-In

```tsx
{isMenuOpen && (
  <div className="
    /* Position */
    absolute top-full left-0 right-0
    /* Animation */
    animate-slide-in
    /* Other styles */
    bg-white dark:bg-slate-900
    shadow-lg
  ">
    {/* Menu items */}
  </div>
)}
```

### Alternative: Slide Down from Top

```tsx
{isMenuOpen && (
  <div className="
    /* Animation */
    animate-slide-down
    /* Positioning */
    origin-top
  ">
    {/* Menu items */}
  </div>
)}
```

### Smooth Height Transition (Without animation property)

```tsx
'use client'

import { useState } from 'react'
import { useRef, useEffect } from 'react'

export function MenuWithHeightTransition() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (isOpen && menuRef.current) {
      setHeight(menuRef.current.scrollHeight)
    } else {
      setHeight(0)
    }
  }, [isOpen])

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>Menu</button>

      <div
        ref={menuRef}
        style={{ height: `${height}px` }}
        className="
          overflow-hidden
          transition-[height] duration-300 ease-out
        "
      >
        {/* Menu items */}
      </div>
    </>
  )
}
```

## Link and Button Animations

### Link Hover Animation (Underline Slide)

```tsx
<a
  href="/"
  className="
    /* Base */
    relative py-2
    /* Text color */
    text-gray-700 dark:text-gray-300
    /* Focus state */
    focus:outline-none focus:ring-2 focus:ring-blue-500 rounded

    /* Pseudo-element for animated underline */
    before:content-['']
    before:absolute
    before:bottom-0
    before:left-0
    before:w-full
    before:h-0.5
    before:bg-blue-600
    dark:before:bg-blue-400
    /* Underline animation */
    before:origin-left
    before:scale-x-0
    hover:before:scale-x-100
    before:transition-transform
    before:duration-300
    before:ease-out
  "
>
  Home
</a>
```

### Button Click Ripple Effect

```tsx
'use client'

import { useState } from 'react'

interface RippleEvent extends React.MouseEvent<HTMLButtonElement> {
  detail?: { x: number; y: number }
}

export function ButtonWithRipple() {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleClick = (e: RippleEvent) => {
    const button = e.currentTarget
    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ripple = { id: Date.now(), x, y }
    setRipples(prev => [...prev, ripple])

    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== ripple.id))
    }, 600)
  }

  return (
    <button
      onClick={handleClick}
      className="
        relative overflow-hidden px-6 py-2
        bg-blue-600 text-white rounded-lg
        hover:bg-blue-700 transition-colors
        focus:outline-none focus:ring-2 focus:ring-blue-500
      "
    >
      {/* Ripple effect */}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
          }}
          className="
            absolute w-1 h-1 bg-white rounded-full
            animate-ping pointer-events-none
          "
        />
      ))}
      Click me
    </button>
  )
}
```

### Button Hover Scale

```tsx
<button className="
  /* Base */
  px-6 py-2 bg-blue-600 text-white rounded-lg

  /* Hover animation */
  hover:scale-105
  hover:shadow-lg

  /* Smooth transition */
  transition-all duration-200 ease-out

  /* Remove scaling on active */
  active:scale-95
">
  Button
</button>
```

## Hamburger Menu Animation

### Animated Hamburger Icon

```tsx
'use client'

interface HamburgerProps {
  isOpen: boolean
  onClick: () => void
}

export function AnimatedHamburger({ isOpen, onClick }: HamburgerProps) {
  return (
    <button
      onClick={onClick}
      className="
        relative w-6 h-6 flex flex-col justify-center items-center
        focus:outline-none focus:ring-2 focus:ring-blue-500 rounded
      "
      aria-label="Toggle menu"
      aria-expanded={isOpen}
    >
      {/* Top line */}
      <span
        className={`
          absolute w-6 h-0.5 bg-current
          transition-all duration-300
          ${isOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'}
        `}
      />
      {/* Middle line */}
      <span
        className={`
          absolute w-6 h-0.5 bg-current
          transition-all duration-300
          ${isOpen ? 'opacity-0' : 'opacity-100'}
        `}
      />
      {/* Bottom line */}
      <span
        className={`
          absolute w-6 h-0.5 bg-current
          transition-all duration-300
          ${isOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'}
        `}
      />
    </button>
  )
}
```

## Scroll Effects

### Navbar Reveal on Scroll

```tsx
'use client'

import { useState, useEffect } from 'react'

export function NavbarRevealOnScroll() {
  const [isVisible, setIsVisible] = useState(true)
  const [prevScrollY, setPrevScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Show navbar when scrolling up, hide when scrolling down
      if (currentScrollY < prevScrollY) {
        setIsVisible(true)
      } else if (currentScrollY > 100) {
        setIsVisible(false)
      }

      setPrevScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [prevScrollY])

  return (
    <nav
      className={`
        /* Position */
        fixed top-0 left-0 right-0 z-50
        /* Colors */
        bg-white dark:bg-slate-900
        /* Shadow on scroll */
        transition-all duration-300
        ${isVisible ? 'translate-y-0' : '-translate-y-full'}
      `}
    >
      {/* Navbar content */}
    </nav>
  )
}
```

### Scroll Progress Indicator

```tsx
'use client'

import { useState, useEffect } from 'react'

export function ScrollProgressIndicator() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(scrollPercent)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900">
      {/* Navbar content */}

      {/* Progress bar */}
      <div
        className="
          absolute bottom-0 left-0 h-1
          bg-gradient-to-r from-blue-500 to-blue-600
          transition-all duration-100 ease-out
        "
        style={{ width: `${scrollProgress}%` }}
      />
    </nav>
  )
}
```

## Dropdown Menu Animations

### Smooth Dropdown

```tsx
'use client'

import { useState } from 'react'

export function DropdownWithAnimation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative group">
      <button
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="px-4 py-2 hover:text-blue-600 transition-colors"
      >
        Services
      </button>

      {/* Dropdown menu */}
      <div
        className={`
          /* Position */
          absolute top-full left-0 mt-2
          /* Size */
          w-48
          /* Colors */
          bg-white dark:bg-slate-800 rounded-lg shadow-lg
          /* Animation */
          origin-top
          transition-all duration-200 ease-out
          ${isOpen
            ? 'opacity-100 scale-y-100 visible'
            : 'opacity-0 scale-y-95 invisible'
          }
        `}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {/* Menu items */}
      </div>
    </div>
  )
}
```

## Page Transition Animations

### Fade In on Mount

```tsx
'use client'

import { useEffect, useState } from 'react'

export function Navbar() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <nav
      className={`
        transition-opacity duration-500
        ${mounted ? 'opacity-100' : 'opacity-0'}
      `}
    >
      {/* Navbar content */}
    </nav>
  )
}
```

## CSS-Only Animations (No JavaScript)

### Hover Scale with Transition

```css
/* styles/navbar.css */
.nav-link {
  transition: transform 150ms ease-out, color 150ms ease-out;
}

.nav-link:hover {
  transform: scale(1.05);
  color: #2563eb;
}

.nav-link:active {
  transform: scale(0.95);
}
```

### Menu with Group Hover

```tsx
<div className="group">
  <button className="hover:text-blue-600 transition-colors">
    Menu
  </button>

  <div className="
    absolute hidden group-hover:block
    bg-white shadow-lg rounded-lg
    group-hover:animate-fade-in
  ">
    {/* Menu items */}
  </div>
</div>
```

## Performance Considerations

### Use Transform and Opacity

```tsx
// Good: Efficient animations
<div className="
  transition-transform duration-300
  hover:translate-y-[-2px]
  hover:shadow-lg
">
  Content
</div>

// Bad: Causes layout recalculation
<div className="
  transition-all duration-300
  hover:padding-top-4  /* Causes layout shift */
">
  Content
</div>
```

### Reduce Motion for Accessibility

```tsx
// Respect user preference
<div className="
  transition-all duration-300
  /* Reduce motion for accessibility */
  motion-reduce:transition-none
  motion-reduce:animate-none
">
  Content
</div>
```

### Will-change Property

```tsx
// Use sparingly for frequently animated elements
<button className="will-change-transform hover:scale-110 transition-transform">
  Button
</button>
```

## Animation Timing Functions

```tsx
// Common Tailwind timing functions
'ease-linear'      // Constant speed
'ease-in'          // Slow start, fast end
'ease-out'         // Fast start, slow end
'ease-in-out'      // Slow start and end

// Use in animations
<div className="transition-all duration-300 ease-out hover:scale-105">
```

## Testing Animations

### Disable Animations in Tests

```tsx
// In test setup
const disableAnimations = () => {
  const style = document.createElement('style')
  style.textContent = `
    * {
      animation: none !important;
      transition: none !important;
    }
  `
  document.head.appendChild(style)
}

describe('Navbar', () => {
  beforeEach(() => {
    disableAnimations()
  })
})
```

### Visual Regression Testing

```bash
# Use tools like Percy or Chromatic
npm install --save-dev @percy/cli @percy/cypress
```
