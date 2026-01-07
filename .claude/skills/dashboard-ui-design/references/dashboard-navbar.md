# Dashboard Navbar Reference

## Complete Dashboard Navbar Component

```tsx
// components/dashboard/DashboardNav.tsx
'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Search, Bell, Settings, LogOut, Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'

interface DashboardNavProps {
  onMenuClick: () => void
}

export function DashboardNav({ onMenuClick }: DashboardNavProps) {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [mounted, setMounted] = useState(false)
  const notificationRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
        setShowNotifications(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfile(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav className="
      /* Fixed positioning */
      fixed top-0 left-0 right-0 z-40
      /* Spacing */
      px-4 py-3 sm:px-6 sm:py-4 lg:px-8
      /* Background */
      bg-white dark:bg-slate-900
      /* Border */
      border-b border-gray-200 dark:border-slate-700
      /* Shadow */
      shadow-sm dark:shadow-md
      /* Transition */
      transition-all duration-300
    ">
      <div className="max-w-full flex items-center justify-between gap-4">
        {/* Left: Logo + Mobile Menu Button */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="
              lg:hidden p-2
              hover:bg-gray-100 dark:hover:bg-slate-800
              rounded-lg transition-colors
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6 text-gray-900 dark:text-white" />
          </button>

          {/* Logo */}
          <Link
            href="/dashboard"
            className="
              flex items-center gap-2 font-bold text-xl
              text-gray-900 dark:text-white
              hover:opacity-80 transition-opacity
            "
          >
            <div className="
              w-8 h-8 rounded-lg
              bg-gradient-to-br from-blue-500 to-blue-700
              flex items-center justify-center text-white font-bold
            ">
              D
            </div>
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>

        {/* Center: Search (hidden on mobile) */}
        <div className="
          hidden md:flex flex-1 max-w-md
          items-center gap-2
          px-4 py-2 rounded-lg
          bg-gray-100 dark:bg-slate-800
          border border-gray-200 dark:border-slate-700
        ">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="search"
            placeholder="Search..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="
              flex-1 bg-transparent
              text-gray-900 dark:text-white
              placeholder-gray-500 dark:placeholder-gray-400
              outline-none
            "
          />
        </div>

        {/* Right: Actions */}
        <div className="
          flex items-center gap-2 sm:gap-4
          flex-shrink-0
        ">
          {/* Mobile Search */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
            aria-label="Search"
          >
            <Search className="w-5 h-5 text-gray-900 dark:text-white" />
          </button>

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="
                p-2 hover:bg-gray-100 dark:hover:bg-slate-800
                rounded-lg transition-colors
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>
          )}

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="
                relative p-2
                hover:bg-gray-100 dark:hover:bg-slate-800
                rounded-lg transition-colors
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-gray-900 dark:text-white" />
              {/* Badge */}
              <span className="
                absolute top-1 right-1
                w-2 h-2 bg-red-500 rounded-full
              " />
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="
                absolute right-0 top-full mt-2
                w-80 rounded-lg
                bg-white dark:bg-slate-800
                border border-gray-200 dark:border-slate-700
                shadow-lg
                animate-slide-down
              ">
                <div className="p-4 border-b border-gray-200 dark:border-slate-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Notifications
                  </h3>
                </div>
                <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                  <NotificationItem
                    title="New message"
                    description="You have a new message from John"
                    time="2 minutes ago"
                  />
                  <NotificationItem
                    title="Task completed"
                    description="Your export task has finished"
                    time="1 hour ago"
                  />
                </div>
                <div className="
                  p-4 border-t border-gray-200 dark:border-slate-700
                  text-center
                ">
                  <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View all notifications
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="
                w-8 h-8 rounded-full
                bg-gradient-to-br from-blue-400 to-blue-600
                hover:opacity-80 transition-opacity
                focus:outline-none focus:ring-2 focus:ring-blue-500
                flex items-center justify-center
                text-white font-semibold text-sm
              "
              aria-label="User menu"
            >
              JD
            </button>

            {/* Profile Dropdown */}
            {showProfile && (
              <div className="
                absolute right-0 top-full mt-2
                w-56 rounded-lg
                bg-white dark:bg-slate-800
                border border-gray-200 dark:border-slate-700
                shadow-lg
                animate-slide-down
              ">
                <div className="p-4 border-b border-gray-200 dark:border-slate-700">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    John Doe
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    john@example.com
                  </p>
                </div>

                <nav className="p-2">
                  <a
                    href="#"
                    className="
                      block px-4 py-2 rounded
                      text-gray-700 dark:text-gray-300
                      hover:bg-gray-100 dark:hover:bg-slate-700
                      transition-colors text-sm
                    "
                  >
                    <Settings className="w-4 h-4 inline mr-2" />
                    Settings
                  </a>
                  <button
                    onClick={() => {
                      // Handle logout
                      setShowProfile(false)
                    }}
                    className="
                      w-full text-left px-4 py-2 rounded
                      text-red-600 dark:text-red-400
                      hover:bg-red-50 dark:hover:bg-red-900/20
                      transition-colors text-sm
                    "
                  >
                    <LogOut className="w-4 h-4 inline mr-2" />
                    Logout
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

function NotificationItem({
  title,
  description,
  time,
}: {
  title: string
  description: string
  time: string
}) {
  return (
    <div className="
      p-3 rounded-lg
      hover:bg-gray-50 dark:hover:bg-slate-700
      cursor-pointer transition-colors
    ">
      <div className="flex justify-between items-start">
        <p className="font-medium text-sm text-gray-900 dark:text-white">
          {title}
        </p>
        <span className="text-xs text-gray-500">{time}</span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        {description}
      </p>
    </div>
  )
}
```

## Navbar Responsive Behavior

### Mobile (< 640px)
- Logo hidden (show abbreviation only)
- Search hidden (show icon in right section)
- Hamburger menu visible
- Compact spacing

### Tablet (640px - 1024px)
- Logo visible with text
- Search visible as icon
- Hamburger menu visible
- Standard spacing

### Desktop (1024px+)
- Full logo with text
- Search bar visible in center
- Hamburger menu hidden
- Generous spacing

## Navbar Components Breakdown

### Search Bar (Desktop)

```tsx
<div className="
  hidden md:flex flex-1 max-w-md
  items-center gap-2
  px-4 py-2 rounded-lg
  bg-gray-100 dark:bg-slate-800
  border border-gray-200 dark:border-slate-700
  focus-within:ring-2 focus-within:ring-blue-500
  transition-all
">
  <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />
  <input
    type="search"
    placeholder="Search..."
    className="
      flex-1 bg-transparent
      text-gray-900 dark:text-white
      placeholder-gray-500
      outline-none
    "
  />
</div>
```

### Notification Bell with Badge

```tsx
<button className="
  relative p-2 rounded-lg
  hover:bg-gray-100 dark:hover:bg-slate-800
  transition-colors
  focus:outline-none focus:ring-2 focus:ring-blue-500
">
  <Bell className="w-5 h-5" />
  {/* Badge indicator */}
  <span className="
    absolute top-1 right-1
    w-2.5 h-2.5 bg-red-500 rounded-full
    animate-pulse
  " />
</button>
```

### User Avatar with Dropdown

```tsx
<div className="relative group">
  {/* Avatar button */}
  <button className="
    w-8 h-8 rounded-full
    bg-gradient-to-br from-blue-400 to-blue-600
    flex items-center justify-center
    text-white font-semibold text-sm
    hover:opacity-90 transition-opacity
    focus:outline-none focus:ring-2 focus:ring-blue-500
  ">
    JD
  </button>

  {/* Dropdown - shown on hover/click */}
  <div className="
    absolute right-0 top-full mt-2
    opacity-0 invisible group-hover:opacity-100 group-hover:visible
    transition-all duration-200
    w-56 rounded-lg
    bg-white dark:bg-slate-800
    shadow-lg
  ">
    {/* Dropdown content */}
  </div>
</div>
```

## Navbar States

### Scrolled State

```tsx
const [isScrolled, setIsScrolled] = useState(false)

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 0)
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  return () => window.removeEventListener('scroll', handleScroll)
}, [])

<nav className={`
  fixed top-0 left-0 right-0 z-40
  transition-all duration-300
  ${isScrolled
    ? 'shadow-md bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm'
    : 'shadow-sm bg-white dark:bg-slate-900'
  }
`}>
```

## Accessibility Features

```tsx
{/* Keyboard navigation */}
<button
  onClick={toggleMenu}
  className="..."
  aria-label="Toggle navigation menu"
  aria-expanded={isMenuOpen}
  aria-controls="mobile-menu"
>
  <Menu />
</button>

{/* Notification badge with aria-label */}
<button
  aria-label="Notifications (3 unread)"
  className="..."
>
  <Bell />
  <span className="sr-only">3 unread notifications</span>
</button>

{/* User menu */}
<button
  aria-haspopup="menu"
  aria-expanded={showProfile}
  aria-controls="profile-menu"
>
  {/* Avatar */}
</button>
```
