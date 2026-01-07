// utils/navbar.ts

import { NavItem, DEFAULT_BREAKPOINTS } from './navbar-types'

/**
 * Flatten nested nav items for easier processing
 */
export function flattenNavItems(items: NavItem[]): NavItem[] {
  return items.reduce<NavItem[]>((acc, item) => {
    acc.push(item)
    if (item.submenu) {
      acc.push(...flattenNavItems(item.submenu))
    }
    return acc
  }, [])
}

/**
 * Find active nav item based on pathname
 */
export function findActiveNavItem(pathname: string, items: NavItem[]): NavItem | null {
  const flattened = flattenNavItems(items)
  return flattened.find(item => item.href === pathname) || null
}

/**
 * Check if pathname matches item (including parent paths)
 */
export function isNavItemActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + '/')
}

/**
 * Check if has active children
 */
export function hasActiveChild(pathname: string, item: NavItem): boolean {
  if (!item.submenu) return false
  return item.submenu.some(child => isNavItemActive(pathname, child.href))
}

/**
 * Get current breakpoint based on window width
 */
export function getCurrentBreakpoint(width: number = typeof window !== 'undefined' ? window.innerWidth : 1024): string {
  if (width < DEFAULT_BREAKPOINTS.tablet) return 'mobile'
  if (width < DEFAULT_BREAKPOINTS.desktop) return 'tablet'
  if (width < DEFAULT_BREAKPOINTS.largeDesktop) return 'desktop'
  return 'large'
}

/**
 * Check if current breakpoint matches given breakpoint
 */
export function isBreakpoint(width: number, breakpoint: 'mobile' | 'tablet' | 'desktop' | 'large'): boolean {
  const current = getCurrentBreakpoint(width)
  return current === breakpoint
}

/**
 * Check if breakpoint is at least the given size
 */
export function isBreakpointUp(width: number, breakpoint: 'mobile' | 'tablet' | 'desktop' | 'large'): boolean {
  const current = getCurrentBreakpoint(width)
  const order = ['mobile', 'tablet', 'desktop', 'large']
  return order.indexOf(current) >= order.indexOf(breakpoint)
}

/**
 * Check if should show mobile menu
 */
export function shouldShowMobileMenu(width: number): boolean {
  return width < DEFAULT_BREAKPOINTS.desktop
}

/**
 * Get CSS class names with conditional logic
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

/**
 * Smooth scroll to element
 */
export function smoothScrollToElement(elementId: string): void {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * Check if element is in viewport
 */
export function isElementInViewport(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

/**
 * Get scroll position relative to element
 */
export function getElementScrollOffset(element: HTMLElement): number {
  let offsetTop = 0
  let current = element

  while (current) {
    offsetTop += current.offsetTop
    current = current.offsetParent as HTMLElement
  }

  return offsetTop
}

/**
 * Close navbar menu on route change detection
 */
export function closeNavbarOnRouteChange(callback: () => void): void {
  if (typeof window === 'undefined') return

  // This would be used in conjunction with next/navigation
  // to close menu when route changes
  callback()
}

/**
 * Get contrasting text color based on background
 */
export function getContrastingTextColor(hexColor: string): 'light' | 'dark' {
  const r = parseInt(hexColor.substr(1, 2), 16)
  const g = parseInt(hexColor.substr(3, 2), 16)
  const b = parseInt(hexColor.substr(5, 2), 16)

  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance > 0.5 ? 'dark' : 'light'
}

/**
 * Safely access nested object properties
 */
export function safeGet<T>(obj: any, path: string, defaultValue: T): T {
  const keys = path.split('.')
  let result = obj

  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = result[key]
    } else {
      return defaultValue
    }
  }

  return result
}

/**
 * Format nav items with default values
 */
export function normalizeNavItems(items: NavItem[]): NavItem[] {
  return items.map(item => ({
    ...item,
    target: item.target || '_self',
    submenu: item.submenu ? normalizeNavItems(item.submenu) : undefined,
  }))
}

/**
 * Get nav item breadcrumb path
 */
export function getNavItemBreadcrumb(pathname: string, items: NavItem[]): string[] {
  const breadcrumb: string[] = ['/']
  const parts = pathname.split('/').filter(Boolean)

  for (const part of parts) {
    breadcrumb.push('/' + part)
  }

  return breadcrumb
}

/**
 * Check if nav item is external link
 */
export function isExternalLink(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://')
}

/**
 * Format external link attributes
 */
export function getExternalLinkAttrs(href: string) {
  if (isExternalLink(href)) {
    return {
      target: '_blank' as const,
      rel: 'noopener noreferrer',
    }
  }
  return {}
}

/**
 * Create aria-label from nav item
 */
export function createAriaLabel(item: NavItem): string {
  let label = item.label

  if (item.badge) {
    label += ` (${item.badge.text})`
  }

  if (item.submenu) {
    label += ` with ${item.submenu.length} submenu items`
  }

  return label
}

/**
 * Calculate navbar height for layout offset
 */
export function getNavbarOffset(navbarElement: HTMLElement | null): number {
  if (!navbarElement) return 0
  return navbarElement.offsetHeight
}

/**
 * Manage focus for accessibility
 */
export function manageFocus(element: HTMLElement | null, shouldFocus: boolean): void {
  if (!element) return

  if (shouldFocus) {
    setTimeout(() => element.focus(), 100)
  }
}

/**
 * Detect if touch device
 */
export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false

  return (
    (typeof window !== 'undefined' &&
      ('ontouchstart' in window ||
        (navigator as any).maxTouchPoints > 0 ||
        (navigator as any).msMaxTouchPoints > 0)) ||
    false
  )
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0

  return (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      fn(...args)
    }
  }
}

/**
 * Format time for cache headers
 */
export function getCacheTime(minutes: number): number {
  return minutes * 60 * 1000
}

/**
 * Log navbar performance metrics
 */
export function logPerformanceMetrics(label: string, callback: () => void): void {
  if (typeof window === 'undefined' || !window.performance) return

  const start = performance.now()
  callback()
  const end = performance.now()

  console.debug(`[${label}] took ${(end - start).toFixed(2)}ms`)
}
