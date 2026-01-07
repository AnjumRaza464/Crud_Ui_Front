# Dashboard Layout Patterns

## Complete Dashboard Layout

```tsx
// app/dashboard/layout.tsx
'use client'

import { DashboardNav } from '@/components/dashboard/DashboardNav'
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar'
import { useDashboardState } from '@/hooks/useDashboard'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isSidebarOpen, toggleSidebar } = useDashboardState()

  return (
    <div className="flex h-screen flex-col bg-gray-50 dark:bg-slate-950">
      {/* Fixed Top Navbar */}
      <DashboardNav onMenuClick={toggleSidebar} />

      {/* Main Layout Grid */}
      <div className="
        /* Flex container */
        flex flex-1 overflow-hidden
        /* Top offset for navbar */
        pt-[3.75rem] sm:pt-[4.25rem]
      ">
        {/* Desktop Sidebar (visible on lg+) */}
        <DashboardSidebar className="hidden lg:flex" />

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div className="
            /* Mobile only */
            lg:hidden
            /* Overlay */
            fixed inset-0 top-[3.75rem] z-30
            bg-slate-900/50 backdrop-blur-sm
            /* Close on background click */
            onClick={toggleSidebar}
          " />
        )}

        {/* Mobile Sidebar */}
        <DashboardSidebar
          isOpen={isSidebarOpen}
          onClose={toggleSidebar}
          className="
            fixed left-0 top-[3.75rem] bottom-0 z-40
            w-64 lg:w-56 lg:relative lg:z-auto
            transform transition-transform duration-300
            ${!isSidebarOpen && 'lg:translate-x-0' || '-translate-x-full'}
          "
        />

        {/* Main Content */}
        <main className="
          flex-1 overflow-y-auto overflow-x-hidden
          bg-white dark:bg-slate-900
        ">
          {/* Page wrapper with padding */}
          <div className="
            min-h-full
            px-4 py-6 sm:px-6 lg:px-8
            max-w-7xl mx-auto
          ">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
```

## Grid Layouts for Content

### Single Column (Mobile)

```tsx
<div className="space-y-6">
  <Card title="Widget 1">Content</Card>
  <Card title="Widget 2">Content</Card>
  <Card title="Widget 3">Content</Card>
</div>
```

### Two Column (Tablet/Desktop)

```tsx
<div className="
  grid grid-cols-1 gap-6
  lg:grid-cols-2
">
  <Card title="Widget 1">Content</Card>
  <Card title="Widget 2">Content</Card>
  <Card title="Widget 3" className="lg:col-span-2">
    Spans full width on desktop
  </Card>
</div>
```

### Three Column (Desktop)

```tsx
<div className="
  grid grid-cols-1 gap-6
  md:grid-cols-2
  lg:grid-cols-3
">
  <Card>Widget 1</Card>
  <Card>Widget 2</Card>
  <Card>Widget 3</Card>
</div>
```

### Four Column (Large Displays)

```tsx
<div className="
  grid grid-cols-1 gap-6
  sm:grid-cols-2
  lg:grid-cols-3
  xl:grid-cols-4
">
  <Card>Widget 1</Card>
  <Card>Widget 2</Card>
  <Card>Widget 3</Card>
  <Card>Widget 4</Card>
</div>
```

## Sidebar Patterns

### Vertical Navigation

```tsx
<nav className="
  /* Stack vertically */
  flex flex-col gap-2
  /* Spacing */
  p-4 space-y-1
">
  <NavItem href="/dashboard" active={true}>
    Dashboard
  </NavItem>
  <NavItem href="/analytics">Analytics</NavItem>
  <NavItem href="/projects">Projects</NavItem>

  {/* Section divider */}
  <div className="
    border-t border-gray-200 dark:border-slate-700
    my-2
  " />

  <NavItem href="/settings">Settings</NavItem>
  <NavItem href="/help">Help</NavItem>
</nav>
```

### Sidebar with Sections

```tsx
<aside className="w-64">
  {/* Main section */}
  <div className="p-4">
    <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
      Navigation
    </h3>
    <nav className="mt-4 space-y-2">
      <NavItem href="/dashboard">Dashboard</NavItem>
      <NavItem href="/analytics">Analytics</NavItem>
    </nav>
  </div>

  {/* Divider */}
  <div className="border-t border-gray-200 dark:border-slate-700" />

  {/* Settings section */}
  <div className="p-4">
    <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
      Settings
    </h3>
    <nav className="mt-4 space-y-2">
      <NavItem href="/settings">Settings</NavItem>
      <NavItem href="/profile">Profile</NavItem>
    </nav>
  </div>
</aside>
```

### Collapsible Sidebar Section

```tsx
'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'

export function CollapsibleSection({ title, items }: Props) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          /* Full width */
          w-full
          /* Padding */
          px-4 py-2
          /* Layout */
          flex items-center justify-between
          /* Colors */
          hover:bg-gray-100 dark:hover:bg-slate-800
          /* Radius */
          rounded
          /* Transition */
          transition-colors
        "
      >
        <span className="font-medium">{title}</span>
        <ChevronRight
          className={`
            w-4 h-4
            transition-transform duration-200
            ${isOpen ? 'rotate-90' : ''}
          `}
        />
      </button>

      {isOpen && (
        <nav className="
          space-y-1
          mt-2
          ml-2
          pl-2
          border-l-2 border-gray-200 dark:border-slate-700
        ">
          {items.map(item => (
            <NavItem key={item.href} {...item} />
          ))}
        </nav>
      )}
    </div>
  )
}
```

## Page Header Patterns

### Simple Header

```tsx
<header className="
  mb-6 sm:mb-8 lg:mb-10
  border-b border-gray-200 dark:border-slate-700
  pb-4 sm:pb-6
">
  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
    Dashboard Title
  </h1>
  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
    Welcome back! Here's what's happening today.
  </p>
</header>
```

### Header with Actions

```tsx
<div className="
  flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between
  pb-4 sm:pb-6 border-b border-gray-200 dark:border-slate-700
  mb-6
">
  <div>
    <h1 className="text-2xl sm:text-3xl font-bold">Projects</h1>
    <p className="text-sm text-gray-600 dark:text-gray-400">
      Manage your projects and teams
    </p>
  </div>

  <div className="flex gap-2 sm:gap-4">
    <button className="btn btn-secondary">Filter</button>
    <button className="btn btn-primary">New Project</button>
  </div>
</div>
```

## Card & Widget Layouts

### Stat Card

```tsx
<div className="
  p-6 rounded-lg
  bg-white dark:bg-slate-800
  border border-gray-200 dark:border-slate-700
  shadow-sm hover:shadow-md
  transition-shadow
">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
      <p className="text-3xl font-bold text-gray-900 dark:text-white">
        $45,231.89
      </p>
      <p className="text-sm text-green-600 dark:text-green-400 mt-2">
        +12.5% from last month
      </p>
    </div>
    <div className="
      w-12 h-12 rounded-lg
      bg-blue-100 dark:bg-blue-900/30
      flex items-center justify-center
    ">
      <TrendingUp className="w-6 h-6 text-blue-600" />
    </div>
  </div>
</div>
```

### Dashboard Stats Grid

```tsx
<div className="
  grid grid-cols-1 gap-6
  sm:grid-cols-2
  lg:grid-cols-4
">
  <StatCard label="Total Users" value="2,543" trend="+12%" />
  <StatCard label="Revenue" value="$45.2K" trend="+8%" />
  <StatCard label="Active Projects" value="24" trend="+3%" />
  <StatCard label="Conversion Rate" value="3.2%" trend="-2%" />
</div>
```

## Table Layouts

### Responsive Table with Horizontal Scroll

```tsx
<div className="
  /* Show scrollbar on mobile */
  overflow-x-auto
  /* Border */
  rounded-lg border border-gray-200 dark:border-slate-700
">
  <table className="
    w-full
    /* Text sizing */
    text-sm sm:text-base
    /* Spacing */
    border-collapse
  ">
    <thead className="
      bg-gray-50 dark:bg-slate-800
      border-b border-gray-200 dark:border-slate-700
    ">
      <tr>
        <th className="px-4 py-3 sm:px-6 text-left font-semibold">Name</th>
        <th className="px-4 py-3 sm:px-6 text-left font-semibold">Status</th>
        <th className="px-4 py-3 sm:px-6 text-right font-semibold">Revenue</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(row => (
        <tr
          key={row.id}
          className="
            border-b border-gray-200 dark:border-slate-700
            hover:bg-gray-50 dark:hover:bg-slate-800/50
            transition-colors
          "
        >
          <td className="px-4 py-3 sm:px-6">{row.name}</td>
          <td className="px-4 py-3 sm:px-6">
            <Badge status={row.status} />
          </td>
          <td className="px-4 py-3 sm:px-6 text-right font-medium">
            {row.revenue}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
```

### Mobile Card List Alternative

```tsx
{/* Desktop table - hidden on mobile */}
<div className="hidden lg:block overflow-x-auto rounded-lg border">
  <table className="w-full">
    {/* Table content */}
  </table>
</div>

{/* Mobile cards - visible on mobile */}
<div className="lg:hidden space-y-4">
  {rows.map(row => (
    <div
      key={row.id}
      className="
        p-4 rounded-lg
        bg-white dark:bg-slate-800
        border border-gray-200 dark:border-slate-700
        space-y-3
      "
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{row.name}</h3>
          <Badge status={row.status} />
        </div>
        <span className="text-lg font-bold">{row.revenue}</span>
      </div>
    </div>
  ))}
</div>
```

## Content Sections

### Section with Border

```tsx
<section className="
  mt-8 pt-8
  border-t-2 border-gray-200 dark:border-slate-700
">
  <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
    Section Title
  </h2>

  {/* Content */}
</section>
```

### Sidebar with Main Content

```tsx
<div className="
  grid grid-cols-1 gap-6
  lg:grid-cols-[300px_1fr]
">
  {/* Sidebar - collapsible on mobile */}
  <aside className="
    hidden lg:block
    h-fit rounded-lg
    bg-white dark:bg-slate-800
    border border-gray-200 dark:border-slate-700
    p-6
  ">
    {/* Sidebar content */}
  </aside>

  {/* Main content */}
  <main>
    {/* Main content */}
  </main>
</div>
```

## Max-Width Container

```tsx
{/* Constrain content on large displays */}
<div className="
  max-w-7xl mx-auto
  px-4 sm:px-6 lg:px-8
  py-6 sm:py-8 lg:py-10
">
  {/* Content */}
</div>
```

## Spacing Scale

```tsx
// Consistent spacing throughout dashboard
const spacing = {
  xs: '0.5rem',    // 8px
  sm: '1rem',      // 16px
  md: '1.5rem',    // 24px
  lg: '2rem',      // 32px
  xl: '3rem',      // 48px
}

// Usage in Tailwind
<div className="p-4 sm:p-6 lg:p-8 gap-4 sm:gap-6 lg:gap-8">
```
