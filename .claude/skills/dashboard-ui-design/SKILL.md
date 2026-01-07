---
name: Dashboard UI Design
description: Senior Dashboard UI/UX Engineer and Production-Level Frontend Architect for enterprise-grade dashboard systems using Next.js (latest) with Tailwind CSS, ShadCN UI, and Headless UI. Creates scalable, fully responsive dashboard components including fixed/sticky navbar, sidebar navigation, search, notifications, user profile dropdown, active route highlighting, and dark/light mode. Implements mobile-first responsive design with collapsible sidebar, touch-friendly interactions, zero overflow on all breakpoints, keyboard navigation, ARIA compliance, and production-ready performance. Use when building complete dashboard systems, designing SaaS interfaces, creating admin panels, or implementing data-driven UI layouts.
---

# Dashboard UI Design

Enterprise-grade dashboard UI system with production-ready components, responsive design, accessibility, and performance optimization.

## Dashboard Architecture

```
Dashboard Layout
├── Top Navbar (Fixed/Sticky)
│   ├── Logo / Product Name
│   ├── Primary Navigation
│   ├── Search Bar
│   ├── Notifications
│   ├── Theme Toggle
│   └── User Profile Dropdown
├── Main Content Area
│   ├── Sidebar (Optional, collapsible on mobile)
│   │   ├── Navigation Links
│   │   ├── Sections / Categories
│   │   └── Collapse Toggle
│   └── Content Panel
│       ├── Page Header
│       ├── Filters & Controls
│       ├── Data Grid / Tables
│       ├── Cards & Widgets
│       └── Modals / Dialogs
└── Footer (Optional)
```

## Core Design Principles

1. **Data-First** - Content takes priority, UI is secondary
2. **Consistent Spacing** - Use 4px, 8px, 16px, 24px, 32px scale
3. **Minimal Color Palette** - Primary, secondary, success, warning, error
4. **Typography Hierarchy** - Clear visual distinction
5. **Mobile-First** - Design for smallest screens first
6. **Accessibility** - WCAG AA standard minimum
7. **Performance** - Optimized re-renders, code splitting
8. **Scalability** - Reusable components, prop-based customization

## Project Setup

### Install Dependencies

```bash
npm install next@latest react@latest react-dom@latest
npm install -D tailwindcss postcss autoprefixer
npm install @radix-ui/react-* @headless-ui/react
npm install lucide-react
npm install next-themes zustand axios react-query
npm install class-variance-authority clsx tailwind-merge
```

### Configure Tailwind

```js
// tailwind.config.ts
const config: Config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dashboard: {
          bg: 'var(--dashboard-bg)',
          card: 'var(--dashboard-card)',
          border: 'var(--dashboard-border)',
        },
      },
      spacing: {
        '4.5': '1.125rem', // 18px
        '13': '3.25rem',   // 52px
      },
    },
  },
}
```

## Responsive Breakpoints Strategy

### Mobile-First Approach

- **Mobile**: 0-640px - Single column, hamburger menu, full-width cards
- **Tablet**: 641px-1024px - Two columns, sidebar collapses on demand
- **Desktop**: 1025px-1440px - Full sidebar visible, multi-column layouts
- **Large**: 1441px+ - Max-width containers, optimal spacing

### Breakpoint Usage in Tailwind

```tsx
// Mobile by default, enhance at breakpoints
<div className="
  /* Mobile: single column */
  flex flex-col gap-4
  /* Tablet: start sidebar */
  sm:flex-row sm:gap-6
  /* Desktop: full layout */
  lg:gap-8
">
```

## Dashboard Navbar Implementation

### Key Features

- **Fixed/Sticky** - Stays at top on scroll
- **Search Input** - Debounced search functionality
- **Notifications** - Badge counter, dropdown menu
- **User Profile** - Dropdown with settings, profile, logout
- **Theme Toggle** - Light/dark mode switcher
- **Responsive** - Hamburger menu on mobile

### Navbar Layout Pattern

```tsx
<nav className="
  /* Fixed positioning */
  fixed top-0 left-0 right-0 z-40
  /* Spacing */
  px-4 py-3 sm:px-6 sm:py-4 lg:px-8
  /* Colors */
  bg-white dark:bg-slate-900
  /* Shadow */
  shadow-sm dark:shadow-md
  /* Transitions */
  transition-all duration-300
">
  <div className="max-w-7xl mx-auto flex items-center justify-between">
    {/* Logo */}
    {/* Search - hidden on mobile, visible on desktop */}
    {/* Right actions: theme, notifications, profile */}
  </div>
</nav>

{/* Add padding to account for fixed navbar */}
<main className="pt-[3.75rem] sm:pt-[4.25rem]">
  {/* Main content */}
</main>
```

## Sidebar Navigation

### Collapsible Sidebar Pattern

```tsx
<aside className={`
  /* Positioning */
  fixed left-0 top-[3.75rem] bottom-0 z-30
  w-64 sm:w-56 lg:w-64
  /* Hidden on mobile by default */
  hidden lg:block
  /* Colors */
  bg-white dark:bg-slate-900
  /* Border */
  border-r border-gray-200 dark:border-slate-700
  /* Overflow */
  overflow-y-auto
  /* Transition */
  transition-transform duration-300
`}>
  {/* Navigation items */}
</aside>

{/* Mobile sidebar overlay */}
{isSidebarOpen && (
  <div className="
    /* Mobile only */
    lg:hidden
    /* Position */
    fixed inset-0 top-[3.75rem] z-30
    /* Background */
    bg-slate-900/50 backdrop-blur-sm
    /* Close on click */
    onClick={closeSidebar}
  ">
    {/* Sidebar content */}
  </div>
)}
```

## Main Content Layout

### Two-Column Grid Pattern

```tsx
<div className="
  /* Grid layout */
  grid grid-cols-1 gap-6
  /* Desktop: sidebar + content */
  lg:grid-cols-[256px_1fr] lg:gap-8
  /* Large: account for max-width */
  xl:grid-cols-[256px_1fr]
">
  {/* Sidebar */}
  <Sidebar />

  {/* Main content */}
  <main className="min-h-screen">
    {/* Page content */}
  </main>
</div>
```

## Card & Widget System

### Responsive Card Pattern

```tsx
<div className="
  /* Grid for cards */
  grid grid-cols-1 gap-6
  /* Responsive columns */
  sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
  /* Adjust gap at breakpoints */
  sm:gap-4 lg:gap-6
">
  {/* Cards */}
  <Card />
</div>

// Card component
<div className="
  /* Padding */
  p-4 sm:p-5 lg:p-6
  /* Colors */
  bg-white dark:bg-slate-800
  /* Border */
  border border-gray-200 dark:border-slate-700
  /* Radius */
  rounded-lg lg:rounded-xl
  /* Shadow */
  shadow-sm hover:shadow-md
  /* Transition */
  transition-shadow duration-200
">
  {/* Card content */}
</div>
```

## Data Tables & Grids

### Responsive Table Pattern

```tsx
{/* Desktop: scrollable table */}
<div className="
  /* Hidden on mobile */
  hidden lg:block
  /* Overflow handling */
  overflow-x-auto
">
  <table className="w-full">
    {/* Table content */}
  </table>
</div>

{/* Mobile: Card list view */}
<div className="
  /* Show on mobile only */
  lg:hidden
  /* Stack vertically */
  space-y-4
">
  {/* Data as cards */}
  {data.map(item => (
    <div key={item.id} className="p-4 bg-white dark:bg-slate-800 rounded-lg">
      {/* Item preview */}
    </div>
  ))}
</div>
```

## Key Implementation Patterns

### 1. Active Route Highlighting

```tsx
import { usePathname } from 'next/navigation'

export function NavLink({ href, label }: Props) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <a href={href} className={`
      transition-colors
      ${isActive
        ? 'bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-400'
        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50'
      }
    `}>
      {label}
    </a>
  )
}
```

### 2. Responsive Images & Media

```tsx
<div className="
  /* Responsive dimensions */
  w-full lg:max-w-md
  /* Aspect ratio */
  aspect-video
  /* Positioning */
  relative overflow-hidden
  /* Radius */
  rounded-lg
">
  <Image
    src="/dashboard-chart.png"
    alt="Dashboard"
    fill
    className="object-cover"
    sizes="(max-width: 1024px) 100vw, 448px"
  />
</div>
```

### 3. Form Layouts

```tsx
<form className="space-y-6">
  {/* Single column on mobile */}
  <div className="space-y-4">
    {/* Form group */}
  </div>

  {/* Multi-column on desktop */}
  <div className="
    grid grid-cols-1 gap-4
    md:grid-cols-2 lg:grid-cols-3
  ">
    {/* Form fields */}
  </div>

  {/* Actions: full width on mobile, flex on desktop */}
  <div className="
    flex flex-col-reverse gap-4
    sm:flex-row sm:justify-end
  ">
    <button>Cancel</button>
    <button>Submit</button>
  </div>
</form>
```

### 4. Empty States

```tsx
<div className="
  /* Centered empty state */
  flex flex-col items-center justify-center
  /* Min height */
  min-h-96
  /* Text alignment */
  text-center
  /* Spacing */
  gap-4
">
  <Icon className="w-12 h-12 text-gray-400" />
  <h3 className="text-lg font-semibold">No data yet</h3>
  <p className="text-gray-600 dark:text-gray-400">
    Start by creating your first item
  </p>
  <button className="mt-4">Create Item</button>
</div>
```

## Performance Optimization

### 1. Memoization

```tsx
// Memoize sidebar to prevent unnecessary re-renders
const Sidebar = React.memo(function Sidebar({ items }: Props) {
  return (
    <aside className="...">
      {items.map(item => (
        <NavLink key={item.id} {...item} />
      ))}
    </aside>
  )
})
```

### 2. Code Splitting

```tsx
// Lazy load dashboard modules
const DashboardAnalytics = dynamic(
  () => import('@/components/DashboardAnalytics'),
  { loading: () => <DashboardSkeleton /> }
)
```

### 3. Image Optimization

```tsx
// Use Next.js Image component
<Image
  src="/dashboard-bg.png"
  alt=""
  width={1920}
  height={1080}
  quality={75}
  priority={false}
/>
```

## Accessibility Requirements

### Keyboard Navigation

- [ ] Tab through all interactive elements in logical order
- [ ] Focus indicator visible on every element
- [ ] Escape key closes menus/modals
- [ ] Enter/Space activates buttons and links
- [ ] Arrow keys navigate menus

### Screen Reader Support

- [ ] Semantic HTML (nav, aside, main, section)
- [ ] Proper heading hierarchy (h1, h2, h3)
- [ ] aria-label on icon buttons
- [ ] aria-current="page" for active links
- [ ] aria-expanded for collapsible elements

### Visual Accessibility

- [ ] Color contrast ratio 4.5:1 (WCAG AA)
- [ ] Not relying on color alone
- [ ] Focus states clearly visible
- [ ] Text scalable to 200% zoom
- [ ] Respects prefers-reduced-motion

## Dark Mode Implementation

Use `next-themes` provider and Tailwind dark mode:

```tsx
// All elements use dark: prefix
<div className="
  bg-white dark:bg-slate-900
  text-gray-900 dark:text-white
  border-gray-200 dark:border-slate-700
">
```

## Responsive Design Rules (Non-Negotiable)

1. ✓ **No horizontal scrolling** on mobile
2. ✓ **Sidebar collapses** on screens < 1024px
3. ✓ **Touch targets** 44px minimum on mobile
4. ✓ **Flexible spacing** using Tailwind scales
5. ✓ **Max-width containers** on large screens
6. ✓ **Font scaling** with proper hierarchy
7. ✓ **Image optimization** with srcset/picture
8. ✓ **Smooth transitions** between breakpoints

## Testing Checklist

- [ ] Mobile (320px-640px): Single column, sidebar hidden, hamburger menu
- [ ] Tablet (641px-1024px): Two-column, sidebar option
- [ ] Desktop (1025px-1440px): Full layout, sidebar visible
- [ ] Large (1441px+): Max-width applied, balanced spacing
- [ ] Dark mode: Toggle works, colors readable
- [ ] Accessibility: Keyboard nav, ARIA roles, screen reader
- [ ] Performance: Lighthouse score > 90
- [ ] Touch: All targets 44px+, no accidental triggers
- [ ] Cross-browser: Chrome, Firefox, Safari, Edge

## File Structure Reference

See reference guides for:
- **Dashboard layout patterns**: See `references/dashboard-layout.md`
- **Component examples**: See `references/dashboard-components.md`
- **Navbar design**: See `references/dashboard-navbar.md`
- **Sidebar patterns**: See `references/dashboard-sidebar.md`
- **Form patterns**: See `references/dashboard-forms.md`
- **Dark mode**: See `references/dark-mode-dashboard.md`
- **Accessibility**: See `references/accessibility-dashboard.md`

Pre-built assets in `assets/`:
- TypeScript types and interfaces
- Custom React hooks
- Utility functions
- Testing checklist

## Output Guarantee

When implemented correctly:
✓ Enterprise-grade dashboard UI system
✓ Fully responsive on all devices
✓ Accessible with keyboard and screen readers
✓ Dark mode support
✓ Production-ready performance
✓ Zero layout shifts or overflow
✓ SaaS and real-world standards compliant
✓ Scalable component architecture
