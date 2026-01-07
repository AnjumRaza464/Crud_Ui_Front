---
name: Navbar Design
description: Senior Frontend Engineer and Responsive UI/UX Specialist for production-ready modern responsive navbars using Next.js (latest version). Creates fully responsive navigation with mobile-first approach across all screen sizes (mobile, tablet, laptop, desktop, large). Features include logo/branding, navigation links, active route highlighting, hamburger menu with animation, accessibility (ARIA roles, keyboard navigation), sticky navbar with scroll effects, and dark mode support. Uses Tailwind CSS and ShadCN/Headless UI with smooth micro-interactions and zero overflow issues. Use when building navbars, implementing navigation systems, creating responsive header components, or designing sticky/fixed navigation patterns.
---

# Navbar Design

Enterprise-grade navbar component system for Next.js with complete responsive design, accessibility, animations, and dark mode support.

## Core Features

1. **Responsive Design** - Mobile-first approach with fluid layout across all breakpoints
2. **Mobile Hamburger Menu** - Smooth animations with slide/fade transitions
3. **Active Route Highlighting** - Visual indicator for current page
4. **Sticky/Fixed Behavior** - Blur/shadow effect on scroll
5. **Accessibility First** - ARIA labels, keyboard navigation, focus management
6. **Dark Mode** - Complete theme switching with system preference detection
7. **Micro-Interactions** - Smooth transitions and hover effects
8. **Touch-Friendly** - 48px+ tap targets on mobile devices
9. **Performance Optimized** - Minimal re-renders, efficient animations
10. **Scalable Structure** - Clean component hierarchy and composition

## Quick Architecture Overview

```
navbar/
├── Navbar (main container)
│   ├── NavbarBrand (logo + company name)
│   ├── NavbarMenu (desktop navigation)
│   │   ├── NavLink (individual links with active state)
│   │   └── ThemeToggle (dark mode)
│   ├── NavbarMobile (mobile-specific)
│   │   ├── HamburgerButton (menu toggle)
│   │   └── MobileMenu (slide-out or dropdown)
│   └── Authentication (login/signup if needed)
```

## Step 1: Project Setup

Ensure your Next.js project has:

```bash
npm install next@latest react@latest react-dom@latest
npm install -D tailwindcss postcss autoprefixer
npm install @radix-ui/react-dialog @radix-ui/react-slot
npm install class-variance-authority clsx tailwind-merge
npm install next-themes  # For dark mode
npm install zustand     # For mobile menu state (optional)
```

### Configure Tailwind

```js
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
}
export default config
```

## Step 2: Breakpoints & Responsive Rules

### Breakpoint Strategy (Mobile-First)

- **Mobile**: 0-640px - Single column, hamburger menu
- **Tablet**: 641px-1024px - 2-3 nav items visible, menu expands
- **Desktop**: 1025px+ - Full horizontal nav visible

### Mobile-First Rules

1. **Start with mobile**: Base styles for 320px+
2. **Mobile menu**: Hamburger on sm breakpoint
3. **Tablet transition**: sm: prefix at 640px
4. **Desktop enhancement**: lg: prefix at 1024px
5. **Never hardcode widths**: Use flex, grid, and max-w-*

## Step 3: Key Implementation Patterns

### Responsive Classes Strategy

```tsx
// Mobile-first: base classes for mobile
<nav className="
  /* Mobile: full width, compact padding */
  flex items-center justify-between px-4 py-3 bg-white

  /* Tablet and up: more padding */
  sm:px-6 sm:py-4

  /* Desktop: max-width container */
  lg:px-8 lg:max-w-7xl lg:mx-auto

  /* Dark mode */
  dark:bg-slate-900

  /* Transitions */
  transition-all duration-300
">
```

### Hamburger Menu Pattern (Mobile)

```tsx
// Hidden on desktop (lg:hidden), visible on mobile
<button className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-slate-800">
  {/* Icon */}
</button>

// Hidden on mobile (hidden lg:flex), visible on desktop
<div className="hidden lg:flex items-center gap-8">
  {/* Desktop nav */}
</div>
```

### Active Link Highlighting

Use Next.js usePathname() hook:

```tsx
const pathname = usePathname()
const isActive = pathname === href
```

Apply active styles:

```tsx
className={`
  transition-colors
  ${isActive
    ? 'text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600'
    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600'
  }
`}
```

### Sticky Navbar with Scroll Effect

```tsx
// Track scroll position with useEffect or external library
const [scrolled, setScrolled] = useState(false)

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 0)
  }
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}, [])

// Apply styles based on scroll state
<nav className={`
  sticky top-0 z-50
  ${scrolled
    ? 'shadow-md backdrop-blur-sm bg-white/80 dark:bg-slate-900/80'
    : 'bg-white dark:bg-slate-900'
  }
  transition-all duration-300
`}>
```

### Mobile Menu Animation (Slide-In)

```tsx
// Menu visible state controlled by state
{isMenuOpen && (
  <div className="
    /* Animation on mobile */
    animate-slide-in
    /* Position */
    absolute top-full left-0 right-0
    /* Size */
    sm:hidden
    /* Styling */
    bg-white dark:bg-slate-900 shadow-lg
    /* Spacing */
    p-4 space-y-2
  ">
    {/* Menu items */}
  </div>
)}
```

### Accessibility Structure

```tsx
// Semantic HTML
<nav className="...">
  {/* Brand */}
  <a href="/" aria-label="Company home">
    Logo
  </a>

  {/* Main navigation */}
  <ul className="...">
    <li>
      <a href="/about" aria-current={isActive ? 'page' : undefined}>
        About
      </a>
    </li>
  </ul>

  {/* Hamburger with aria-label and aria-expanded */}
  <button
    aria-label="Toggle menu"
    aria-expanded={isMenuOpen}
    aria-controls="mobile-menu"
  >
    Menu
  </button>
</nav>

{/* Mobile menu with proper aria-hidden and id */}
<div id="mobile-menu" role="navigation" aria-hidden={!isMenuOpen}>
  {/* Menu items */}
</div>
```

## Step 4: Dark Mode Implementation

### Theme Provider Setup

```tsx
// app/providers.tsx
'use client'
import { ThemeProvider } from 'next-themes'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  )
}
```

### Theme Toggle Component

```tsx
'use client'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  )
}
```

### Dark Mode Classes

```tsx
// All components use dark: prefix
<div className="bg-white dark:bg-slate-900">
  <p className="text-gray-900 dark:text-gray-100">Text</p>
  <a href="#" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
    Link
  </a>
</div>
```

## Step 5: Performance Optimization

### Prevent Unnecessary Re-renders

```tsx
// Use React.memo for nav links
const NavLink = React.memo(({ href, children, active }: Props) => {
  // Component code
})

// Use useCallback for event handlers
const handleMenuToggle = useCallback(() => {
  setMenuOpen(prev => !prev)
}, [])
```

### Optimize Images

```tsx
import Image from 'next/image'

<Image
  src="/logo.svg"
  alt="Company logo"
  width={40}
  height={40}
  priority // Navbar logo is above-the-fold
/>
```

### Code Splitting

Keep navbar lightweight; defer non-critical components:

```tsx
// Lazy load user menu if not immediately visible
const UserMenu = dynamic(() => import('./UserMenu'), {
  loading: () => <div className="w-10 h-10 bg-gray-200 rounded" />,
})
```

## Responsive Design Rules (Non-Negotiable)

1. ✓ **No overflow on any screen** - Always test at 320px
2. ✓ **Fluid spacing** - Use rem, em, or flexible units
3. ✓ **Touch targets** - 48px minimum on mobile
4. ✓ **No hardcoded widths** - Use flex, grid, max-w-*
5. ✓ **Font scaling** - Use clamp() or media queries
6. ✓ **Hamburger on mobile** - Show sm:hidden, hidden lg:block pattern
7. ✓ **Proper z-index** - Navbar z-50, mobile menu z-40
8. ✓ **Keyboard navigation** - Tab through all elements

## Common Responsive Issues & Fixes

### Issue: Text Overflow on Mobile
```tsx
// BAD: Fixed width
<a href="#" className="w-100">Products</a>

// GOOD: Flexible with text truncation
<a href="#" className="truncate flex-1">Products</a>
```

### Issue: Menu Doesn't Stack on Tablet
```tsx
// Add responsive class
<div className="hidden md:flex lg:flex items-center">
  {/* Use sm: for 640px, md: for 768px, lg: for 1024px */}
</div>
```

### Issue: Hamburger Menu Not Closing
```tsx
// Ensure click handler is attached and state updates
onClick={() => setIsMenuOpen(!isMenuOpen)}

// Also close on link click
<a href="#" onClick={() => setIsMenuOpen(false)}>Link</a>
```

### Issue: Dark Mode Flash on Page Load
```tsx
// Use suppressHydrationWarning
<html suppressHydrationWarning>
  <body className="dark">
```

## Testing Checklist

- [ ] Mobile (320px) - Single column, hamburger visible
- [ ] Tablet (640px) - Menu expands, hamburger visible
- [ ] Desktop (1024px) - Full nav, hamburger hidden
- [ ] Touch targets - All 48px+
- [ ] Keyboard nav - Tab through all elements
- [ ] Dark mode - Toggle works, no flash
- [ ] Active links - Highlight correctly
- [ ] Animations - Smooth, performant
- [ ] Accessibility - ARIA labels present
- [ ] Cross-browser - Chrome, Firefox, Safari, Edge

## File Structure Reference

See reference guides for:
- **Complete navbar component**: See `references/navbar-component.md`
- **Tailwind patterns**: See `references/tailwind-patterns.md`
- **Accessibility patterns**: See `references/accessibility.md`
- **Dark mode implementation**: See `references/dark-mode.md`
- **Animation patterns**: See `references/animations.md`

Pre-built templates in `assets/`:
- Full navbar component template
- TypeScript interfaces
- Configuration utilities
- Example implementations

## Output Guarantee

When implemented correctly:
✓ Production-ready navbar component
✓ Fully responsive on all devices
✓ Accessible with keyboard and screen readers
✓ Smooth animations and transitions
✓ Dark mode support
✓ Zero overflow issues
✓ Enterprise-grade code quality
✓ Ready for real-world applications
