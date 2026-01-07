# Dark Mode Implementation for Navbar

## Setup with next-themes

### Installation

```bash
npm install next-themes
```

### Providers Configuration

```tsx
// app/providers.tsx
'use client'

import { ThemeProvider } from 'next-themes'
import { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      {children}
    </ThemeProvider>
  )
}
```

### Root Layout Setup

```tsx
// app/layout.tsx
import { Providers } from './providers'
import '@/styles/globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950 text-gray-900 dark:text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
```

**Important**: `suppressHydrationWarning` prevents hydration mismatch when theme changes.

## Tailwind Configuration

### Enable Dark Mode

```js
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class', // Use class strategy
  theme: {
    extend: {},
  },
  plugins: [],
}

export default config
```

## Navbar Dark Mode Styles

### Complete Example

```tsx
// components/navbar/Navbar.tsx
'use client'

export function Navbar() {
  return (
    <nav className="
      /* Light mode */
      bg-white text-gray-900 shadow-sm
      /* Dark mode - override light styles */
      dark:bg-slate-900 dark:text-white dark:shadow-slate-950

      /* On scroll */
      sticky top-0 z-50
      ${scrolled ? `
        /* Light mode scroll effect */
        shadow-md bg-white/95 backdrop-blur-sm
        /* Dark mode scroll effect */
        dark:shadow-lg dark:bg-slate-900/95
      ` : ''}
      transition-all duration-300
    ">
      {/* Content */}
    </nav>
  )
}
```

### Color Palette Strategy

```tsx
// Define consistent color pairs
const colors = {
  // Background
  bg: {
    light: 'bg-white',
    dark: 'dark:bg-slate-900',
  },
  // Text
  text: {
    light: 'text-gray-900',
    dark: 'dark:text-white',
    secondary: {
      light: 'text-gray-600',
      dark: 'dark:text-gray-300',
    },
  },
  // Hover
  hover: {
    light: 'hover:bg-gray-100 hover:text-gray-900',
    dark: 'dark:hover:bg-slate-800 dark:hover:text-white',
  },
  // Border
  border: {
    light: 'border-gray-200',
    dark: 'dark:border-slate-700',
  },
}

// Usage
<nav className={`${colors.bg.light} ${colors.bg.dark} ${colors.text.light} ${colors.text.dark}`}>
  {/* Content */}
</nav>
```

## Component Examples

### Navigation Links with Dark Mode

```tsx
// components/navbar/NavLink.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function NavLink({ href, label }: Props) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`
        /* Padding */
        px-3 py-2 rounded-md
        /* Font */
        font-medium text-sm

        /* Light mode - inactive */
        text-gray-700
        hover:text-blue-600
        hover:bg-gray-50

        /* Dark mode - inactive */
        dark:text-gray-300
        dark:hover:text-blue-400
        dark:hover:bg-slate-800

        /* Light mode - active */
        ${isActive && `
          text-blue-600
          bg-blue-50
          border-b-2 border-blue-600
        `}

        /* Dark mode - active */
        ${isActive && `
          dark:text-blue-400
          dark:bg-slate-800
          dark:border-blue-400
        `}

        /* Transitions */
        transition-colors duration-200
      `}
    >
      {label}
    </Link>
  )
}
```

### Theme Toggle Button

```tsx
// components/navbar/ThemeToggle.tsx
'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Return placeholder of same size
    return <div className="w-10 h-10" />
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`
        /* Size */
        p-2.5

        /* Light mode */
        bg-gray-100 text-gray-900
        hover:bg-gray-200
        active:bg-gray-300

        /* Dark mode */
        dark:bg-slate-800 dark:text-yellow-400
        dark:hover:bg-slate-700
        dark:active:bg-slate-600

        /* Shape */
        rounded-lg

        /* Focus */
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        focus:ring-offset-2
        dark:focus:ring-offset-slate-900

        /* Transitions */
        transition-all duration-200
      `}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Current theme: ${isDark ? 'dark' : 'light'}`}
    >
      {isDark ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  )
}
```

## Mobile Menu Dark Mode

```tsx
// Mobile menu styled for both themes
{isMenuOpen && (
  <div className="
    /* Position */
    absolute top-full left-0 right-0
    /* Size */
    max-h-96 overflow-y-auto

    /* Light mode */
    bg-white border-t border-gray-200
    shadow-lg

    /* Dark mode */
    dark:bg-slate-800
    dark:border-slate-700
    dark:shadow-xl dark:shadow-black/50

    /* Animation */
    animate-slide-down

    /* Layout */
    lg:hidden
    p-4 space-y-2
  ">
    {navItems.map(item => (
      <a
        key={item.href}
        href={item.href}
        className={`
          /* Block layout */
          block w-full px-4 py-2.5 rounded-lg

          /* Font */
          font-medium

          /* Light mode */
          text-gray-700
          hover:bg-gray-100
          hover:text-blue-600

          /* Dark mode */
          dark:text-gray-300
          dark:hover:bg-slate-700
          dark:hover:text-blue-400

          /* Transitions */
          transition-colors duration-150
        `}
      >
        {item.label}
      </a>
    ))}
  </div>
)}
```

## CSS Classes Reference

### Common Dark Mode Pairs

```tsx
// Background
'bg-white dark:bg-slate-900'
'bg-gray-50 dark:bg-slate-800'
'bg-gray-100 dark:bg-slate-700'

// Text
'text-gray-900 dark:text-white'
'text-gray-700 dark:text-gray-300'
'text-gray-600 dark:text-gray-400'

// Border
'border-gray-200 dark:border-slate-700'
'border-gray-300 dark:border-slate-600'

// Shadow
'shadow-md dark:shadow-lg'
'shadow-sm dark:shadow-md'

// Hover
'hover:bg-gray-100 dark:hover:bg-slate-800'
'hover:text-blue-600 dark:hover:text-blue-400'

// Active/Focus
'focus:ring-blue-500 dark:focus:ring-blue-400'
'active:bg-gray-200 dark:active:bg-slate-700'
```

## Advanced: Custom Theme Colors

### Extend Tailwind Theme

```js
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom brand colors
        brand: {
          light: '#ffffff',
          dark: '#1e293b',
          50: '#f8fafc',
          900: '#0f172a',
        },
      },
    },
  },
}

export default config
```

### Use Custom Colors

```tsx
<nav className="bg-brand-light dark:bg-brand-dark text-brand-900 dark:text-white">
  {/* Content */}
</nav>
```

## System Preference Detection

### Respect User's System Preference

```tsx
// In providers.tsx
<ThemeProvider
  attribute="class"
  defaultTheme="system" // Use system preference
  enableSystem={true}   // Automatically detect
>
  {children}
</ThemeProvider>
```

### Manual System Preference Check

```tsx
'use client'

import { useEffect, useState } from 'react'

export function useSystemTheme() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setIsDark(prefersDark)

    // Listen for changes
    const listener = (e: MediaQueryListEvent) => setIsDark(e.matches)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', listener)

    return () => {
      window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', listener)
    }
  }, [])

  return isDark
}
```

## CSS Variables Approach (Alternative)

### Define Theme Variables

```css
/* styles/globals.css */
:root {
  /* Light theme */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --border: #e2e8f0;
}

@media (prefers-color-scheme: dark) {
  :root {
    /* Dark theme */
    --bg-primary: #0f172a;
    --bg-secondary: #1e293b;
    --text-primary: #f8fafc;
    --text-secondary: #cbd5e1;
    --border: #334155;
  }
}
```

### Use in Components

```tsx
<nav style={{
  backgroundColor: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  borderColor: 'var(--border)',
}}>
  {/* Content */}
</nav>
```

## Flash Prevention

### Script to Prevent Flash

```tsx
// app/layout.tsx
import { Providers } from './providers'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (localStorage.theme === 'dark' ||
                  (!('theme' in localStorage) &&
                   window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark')
              } else {
                document.documentElement.classList.remove('dark')
              }
            `,
          }}
        />
      </head>
      <body className="bg-white dark:bg-slate-950">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
```

## Testing Dark Mode

### Browser DevTools

1. Open DevTools (F12)
2. Press Ctrl+Shift+P (Cmd+Shift+P on Mac)
3. Search "Rendering"
4. Find "Emulate CSS media feature prefers-color-scheme"
5. Select "dark" or "light"

### Testing Checklist

- [ ] Theme toggles correctly
- [ ] All colors visible in dark mode
- [ ] Text contrast sufficient (4.5:1 WCAG AA)
- [ ] Images readable in dark mode
- [ ] No flash on page load
- [ ] System preference respected
- [ ] Local storage persists choice
- [ ] Mobile dark mode works
- [ ] Animations visible in both themes
- [ ] Hover/focus states clear

## Performance Optimization

### Avoid Unnecessary Re-renders

```tsx
// Memoize theme-dependent components
const NavLink = React.memo(function NavLink({ href, isActive }: Props) {
  return (
    <a href={href} className={isActive ? 'active' : 'inactive'}>
      Link
    </a>
  )
})
```

### Use CSS Custom Properties for Performance

```css
/* Better for performance than JS-driven theme switching */
:root {
  --navbar-bg: white;
  --navbar-text: black;
}

@media (prefers-color-scheme: dark) {
  :root {
    --navbar-bg: #1e293b;
    --navbar-text: white;
  }
}
```

## Accessibility with Dark Mode

### Sufficient Contrast

```tsx
// Ensure colors have sufficient contrast in both modes
<a href="#" className="
  /* Light mode: blue on white */
  text-blue-600  /* Contrast: 8.6:1 */
  /* Dark mode: lighter blue on dark */
  dark:text-blue-400  /* Contrast: 6.5:1 */
">
  Link
</a>
```

### Respect prefers-reduced-motion

```tsx
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
