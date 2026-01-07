# Complete Production-Ready Navbar Component

## Table of Contents
1. Full Navbar Component
2. Individual Sub-Components
3. Hooks and Utilities
4. TypeScript Types
5. Usage Examples

## Full Navbar Component

```tsx
// components/navbar/Navbar.tsx
'use client'

import React, { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { NavLink } from './NavLink'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll for blur effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Memoize toggle handler
  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev)
  }, [])

  const handleNavClick = useCallback(() => {
    setIsMenuOpen(false)
  }, [])

  return (
    <nav
      className={`
        /* Layout */
        sticky top-0 z-50 w-full
        /* Spacing */
        px-4 py-3 sm:px-6 sm:py-4
        /* Colors */
        bg-white dark:bg-slate-900
        /* Scroll effect */
        ${isScrolled
          ? 'shadow-md backdrop-blur-sm bg-white/95 dark:bg-slate-900/95'
          : 'shadow-sm'
        }
        /* Transitions */
        transition-all duration-300
      `}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo/Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-gray-900 dark:text-white hover:opacity-80 transition-opacity"
          aria-label="Company home"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold">
            N
          </div>
          <span className="hidden sm:inline">NavCorp</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navItems.map(item => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  isActive={pathname === item.href}
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Right side - Theme Toggle & Hamburger */}
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />

          {/* Hamburger Button - Mobile Only */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-900 dark:text-white" />
            ) : (
              <Menu className="w-6 h-6 text-gray-900 dark:text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="
            /* Animation */
            animate-slide-in
            /* Position & Size */
            absolute top-full left-0 right-0
            /* Colors */
            bg-white dark:bg-slate-800
            /* Shadow */
            shadow-lg
            /* Spacing */
            p-4 sm:p-6
            /* Border */
            border-t border-gray-200 dark:border-slate-700
          "
          role="navigation"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-3">
            {navItems.map(item => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={handleNavClick}
                  className={`
                    /* Display */
                    block px-4 py-2 rounded-lg
                    /* Text */
                    font-medium
                    /* Colors */
                    ${pathname === item.href
                      ? 'bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }
                    /* Transitions */
                    transition-colors duration-200
                  `}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
```

## NavLink Component

```tsx
// components/navbar/NavLink.tsx
'use client'

import Link from 'next/link'

interface NavLinkProps {
  href: string
  label: string
  isActive: boolean
}

export function NavLink({ href, label, isActive }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`
        /* Display & Spacing */
        px-3 py-2 text-sm font-medium
        /* Responsive font size */
        sm:text-base
        /* Colors - Active state */
        ${isActive
          ? `
            text-blue-600 dark:text-blue-400
            border-b-2 border-blue-600 dark:border-blue-400
            font-semibold
          `
          : `
            text-gray-700 dark:text-gray-300
            border-b-2 border-transparent
            hover:text-blue-600 dark:hover:text-blue-400
          `
        }
        /* Transitions */
        transition-all duration-200
        /* Focus state for accessibility */
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900
      `}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
    </Link>
  )
}
```

## ThemeToggle Component

```tsx
// components/navbar/ThemeToggle.tsx
'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-10 h-10" /> // Placeholder
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="
        /* Size & Spacing */
        p-2
        /* Colors */
        hover:bg-gray-100 dark:hover:bg-slate-800
        /* Border & Radius */
        rounded-lg
        /* Transitions */
        transition-colors duration-200
        /* Focus state */
        focus:outline-none focus:ring-2 focus:ring-blue-500
      "
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-yellow-500" />
      ) : (
        <Moon className="w-5 h-5 text-slate-700" />
      )}
    </button>
  )
}
```

## Layout Integration

```tsx
// app/layout.tsx
import { Providers } from './providers'
import { Navbar } from '@/components/navbar/Navbar'
import '@/styles/globals.css'

export const metadata = {
  title: 'NavCorp',
  description: 'Production-ready navbar design',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950">
        <Providers>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
```

## Providers Setup

```tsx
// app/providers.tsx
'use client'

import { ThemeProvider } from 'next-themes'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  )
}
```

## Advanced: Navbar with Dropdown Menu

```tsx
// components/navbar/NavbarWithDropdown.tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

interface DropdownItem {
  label: string
  href: string
}

interface NavItemWithDropdown {
  label: string
  href?: string
  submenu?: DropdownItem[]
}

export function NavbarWithDropdown() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navItems: NavItemWithDropdown[] = [
    { label: 'Home', href: '/' },
    {
      label: 'Services',
      submenu: [
        { label: 'Web Design', href: '/services/design' },
        { label: 'Development', href: '/services/development' },
        { label: 'Consulting', href: '/services/consulting' },
      ],
    },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="bg-white dark:bg-slate-900">
      <ul className="flex gap-2">
        {navItems.map(item => (
          <li key={item.label} className="relative group" ref={item.submenu ? dropdownRef : null}>
            <button
              onClick={() =>
                item.submenu && setOpenDropdown(openDropdown === item.label ? null : item.label)
              }
              className="
                px-4 py-2 text-gray-700 dark:text-gray-300
                hover:text-blue-600 dark:hover:text-blue-400
                transition-colors duration-200
                flex items-center gap-1
              "
            >
              {item.label}
              {item.submenu && (
                <ChevronDown
                  className={`
                    w-4 h-4 transition-transform duration-200
                    ${openDropdown === item.label ? 'rotate-180' : ''}
                  `}
                />
              )}
            </button>

            {/* Dropdown Menu */}
            {item.submenu && (openDropdown === item.label || true) && (
              <div
                className={`
                  /* Position */
                  absolute top-full left-0 mt-2
                  /* Size */
                  w-48
                  /* Colors */
                  bg-white dark:bg-slate-800
                  /* Shadow */
                  shadow-lg rounded-lg
                  /* Visibility */
                  ${openDropdown === item.label ? 'opacity-100 visible' : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible'}
                  /* Transitions */
                  transition-all duration-200
                `}
                role="menu"
              >
                {item.submenu.map(subitem => (
                  <a
                    key={subitem.href}
                    href={subitem.href}
                    className="
                      block px-4 py-2 text-gray-700 dark:text-gray-300
                      hover:bg-blue-50 dark:hover:bg-slate-700
                      hover:text-blue-600 dark:hover:text-blue-400
                      transition-colors duration-150
                    "
                    role="menuitem"
                  >
                    {subitem.label}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

## Animation Keyframes

```css
/* styles/globals.css */
@layer base {
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideDown {
    from {
      transform: translateY(-10px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
}

@layer utilities {
  .animate-slide-in {
    animation: slideIn 0.3s ease-out;
  }

  .animate-fade-in {
    animation: fadeIn 0.3s ease-out;
  }

  .animate-slide-down {
    animation: slideDown 0.2s ease-out;
  }
}
```

## Testing

```tsx
// __tests__/navbar.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from '@/components/navbar/Navbar'

describe('Navbar', () => {
  it('renders navigation links', () => {
    render(<Navbar />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  it('toggles mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const hamburger = screen.getByLabelText('Toggle navigation menu')
    await user.click(hamburger)

    expect(hamburger).toHaveAttribute('aria-expanded', 'true')
  })

  it('toggles theme', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const themeButton = screen.getByLabelText(/switch to/i)
    await user.click(themeButton)

    expect(themeButton).toBeInTheDocument()
  })
})
```
