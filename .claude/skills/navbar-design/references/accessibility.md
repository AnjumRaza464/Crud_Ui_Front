# Navbar Accessibility Guide

## ARIA Attributes

### Navigation Container

```tsx
// Semantic HTML
<nav className="...">
  {/* Use semantic nav tag for screen readers */}
</nav>

// With aria-label for multiple navs
<nav aria-label="Main navigation">
  {/* Primary nav */}
</nav>

<nav aria-label="Secondary navigation">
  {/* Footer nav, etc. */}
</nav>
```

### Links with aria-current

```tsx
<a
  href="/"
  className={isActive ? 'active-styles' : 'normal-styles'}
  aria-current={isActive ? 'page' : undefined}
>
  Home
</a>

// For section or step indicators
<a aria-current="step">Step 1</a>
<a aria-current="location">Current Page</a>
```

### Menu Button (Hamburger)

```tsx
<button
  onClick={toggleMenu}
  aria-label="Toggle navigation menu"
  aria-expanded={isMenuOpen}
  aria-controls="mobile-menu"
  className="..."
>
  {isMenuOpen ? <X /> : <Menu />}
</button>

<div id="mobile-menu" role="navigation" aria-hidden={!isMenuOpen}>
  {/* Menu items */}
</div>
```

### Dropdown Menus

```tsx
<div
  role="menu"
  aria-label="Submenu for Services"
  aria-hidden={!isOpen}
>
  <a role="menuitem" href="#service1">
    Web Design
  </a>
  <a role="menuitem" href="#service2">
    Development
  </a>
</div>
```

## Keyboard Navigation

### Tab Order

```tsx
// Natural tab order through document
<nav>
  <a href="/">Home</a>  {/* Tab 1 */}
  <a href="/about">About</a>  {/* Tab 2 */}
  <button>Menu</button>  {/* Tab 3 */}
</nav>

// Don't use positive tabindex - let HTML dictate order
<a href="#" tabindex={-1}>Skip (hidden)</a>
```

### Escape Key Handler

```tsx
'use client'

import { useEffect } from 'react'

export function NavbarWithEscapeHandler() {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  return (
    // Navbar JSX
  )
}
```

### Focus Management

```tsx
import { useRef, useEffect } from 'react'

export function MobileMenu({ isOpen, onClose }: Props) {
  const menuRef = useRef<HTMLDivElement>(null)
  const firstItemRef = useRef<HTMLAnchorElement>(null)

  // Move focus to menu when opened
  useEffect(() => {
    if (isOpen && firstItemRef.current) {
      firstItemRef.current.focus()
    }
  }, [isOpen])

  // Trap focus within menu
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      const focusableElements = menuRef.current?.querySelectorAll(
        'a, button, [tabindex]:not([tabindex="-1"])'
      )
      if (!focusableElements) return

      const firstElement = focusableElements[0] as HTMLElement
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

      // Shift+Tab on first element -> focus last
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault()
        lastElement.focus()
      }
      // Tab on last element -> focus first
      else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <div ref={menuRef} role="navigation">
      <a ref={firstItemRef} href="/">Home</a>
      {/* Other menu items */}
    </div>
  )
}
```

## Screen Reader Announcements

### Skip Links

```tsx
// Hidden but focusable link at top
<a
  href="#main-content"
  className="
    absolute -top-10 left-0 z-50
    px-4 py-2 bg-blue-600 text-white
    focus:top-0 transition-all
  "
>
  Skip to main content
</a>

<nav>
  {/* Navigation */}
</nav>

<main id="main-content">
  {/* Page content */}
</main>
```

### Announce Menu State Changes

```tsx
'use client'

import { useEffect } from 'react'

export function NavbarWithAnnouncements() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const announceRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (announceRef.current) {
      announceRef.current.textContent = isMenuOpen
        ? 'Menu opened'
        : 'Menu closed'
    }
  }, [isMenuOpen])

  return (
    <>
      {/* Navbar content */}

      {/* Screen reader only announcement area */}
      <div
        ref={announceRef}
        role="status"
        aria-live="polite"
        className="sr-only"
      />
    </>
  )
}
```

## Focus Indicators

### Visible Focus States

```tsx
<a
  href="/"
  className="
    /* Default state */
    text-gray-700 dark:text-gray-300
    /* Hover state */
    hover:text-blue-600 dark:hover:text-blue-400
    /* Focus state - VISIBLE */
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:ring-offset-2
    dark:focus:ring-offset-slate-900
    focus:rounded-md
    /* Transition */
    transition-all duration-200
  "
>
  Link
</a>
```

### Focus Within Parent

```tsx
<nav className="
  focus-within:ring-2
  focus-within:ring-blue-500
  focus-within:rounded-lg
">
  {/* Navigation items */}
</nav>
```

## Color Contrast

### WCAG AA Compliant Colors

```tsx
// Good: Dark text on light background
<div className="bg-white text-gray-900">
  {/* Contrast ratio > 4.5:1 */}
</div>

// Good: Light text on dark background
<div className="bg-slate-900 text-white">
  {/* Contrast ratio > 4.5:1 */}
</div>

// Good: Blue link on white
<a href="#" className="text-blue-600">Link</a>  {/* Ratio: 8.6:1 */}

// Good: Blue link on dark
<a href="#" className="dark:text-blue-400">Link</a>  {/* Ratio: 6.5:1 */}
```

### Don't Rely on Color Alone

```tsx
// Bad: Only color indicates state
<a href="#" className={active ? 'text-blue-600' : 'text-gray-700'}>
  Link
</a>

// Good: Color + border/underline
<a
  href="#"
  className={`
    transition-all
    ${active
      ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
      : 'text-gray-700 dark:text-gray-300 border-b-2 border-transparent'
    }
  `}
>
  Link
</a>
```

## Text Considerations

### Font Sizes

```tsx
// Navigation text should be readable
<nav className="text-base md:text-lg">
  {/* Minimum 16px on mobile */}
</nav>
```

### Line Height

```tsx
// Adequate line height for readability
<nav className="leading-normal">
  {/* 1.5 or higher */}
</nav>
```

### Text Truncation

```tsx
// Don't hide important content
<a href="#" className="
  /* Good: truncate with ellipsis */
  truncate
  /* Bad: would hide content */
  /* overflow-hidden */
">
  Navigation Link Text
</a>
```

## Mobile Accessibility

### Touch Targets

```tsx
// Minimum 48x48px touch target
<button className="
  /* Minimum 44px per WCAG, 48px recommended */
  px-3 py-3  /* 12px + 12px padding = 48px */
  sm:px-4 sm:py-2
  font-medium
">
  Menu
</button>

// For small icons, add padding
<button className="
  p-2  /* 8px padding around icon */
  /* Total: icon(24px) + padding(16px) = 40px */
  /* Still acceptable if icon is not primary action */
">
  <Menu className="w-6 h-6" />
</button>
```

### Spacing Between Touch Targets

```tsx
// 8px minimum between interactive elements
<div className="flex gap-2 sm:gap-4">
  <button>Action 1</button>
  <button>Action 2</button>
</div>
```

### Avoid Hover-Only Content

```tsx
// Bad: Tooltip only visible on hover
<a href="#" title="Services">Services</a>

// Good: Always visible or accessible
<a href="#" className="
  flex items-center gap-2
  hover:text-blue-600
  focus:text-blue-600
">
  Services
  <InfoIcon className="w-4 h-4" />
</a>
```

## Testing Accessibility

### Keyboard Navigation Checklist

- [ ] All interactive elements reachable via Tab key
- [ ] Tab order is logical
- [ ] Focus indicator is visible (ring/outline)
- [ ] No keyboard traps
- [ ] Escape key closes menus/modals
- [ ] Enter/Space activates buttons

### Screen Reader Testing

- [ ] Navigation announces correctly
- [ ] Links have descriptive text
- [ ] Active page is announced (aria-current)
- [ ] Menu state changes announced
- [ ] Icons have alt text or aria-label

### Color & Vision

- [ ] Text contrast meets WCAG AA (4.5:1)
- [ ] Color not sole indicator of state
- [ ] Works with browser zoom (200%)
- [ ] Works in high contrast mode

### Mobile Testing

- [ ] Touch targets 48px minimum
- [ ] 8px spacing between targets
- [ ] No horizontal scrolling required
- [ ] Readable at 200% zoom
- [ ] Works in dark mode

## Semantic HTML

### Structure

```tsx
// Semantic: Clear structure for all readers
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  {/* Page content */}
</main>

<footer>
  {/* Footer content */}
</footer>
```

### Headings

```tsx
// Logical heading hierarchy
<header>
  <h1>Site Title</h1>
  <nav aria-label="Main navigation">
    {/* Navigation doesn't need heading */}
  </nav>
</header>

<main>
  <h2>Page Title</h2>
  <h3>Section Title</h3>
</main>
```

## Tools for Testing

- **axe DevTools** - Browser extension for accessibility audits
- **WAVE** - Web Accessibility Evaluation Tool
- **Lighthouse** - Chrome DevTools built-in
- **NVDA** - Free screen reader for testing
- **VoiceOver** - Built-in on Mac/iOS
- **JAWS** - Commercial screen reader
- **Color Contrast Checker** - Check WCAG ratios
