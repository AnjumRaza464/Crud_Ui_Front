# Tailwind CSS Navbar Patterns

## Responsive Navbar Base

```tsx
// Mobile-first approach
<nav className="
  /* Mobile base: full width, compact */
  flex items-center justify-between px-4 py-3 bg-white
  /* Tablet: more padding */
  sm:px-6 sm:py-4
  /* Desktop: centered with max-width */
  lg:px-8 lg:max-w-7xl lg:mx-auto
  /* Dark mode */
  dark:bg-slate-900
  /* Fixed positioning */
  sticky top-0 z-50 w-full
">
```

## Navbar Layout Patterns

### Two-Section Layout (Logo + Navigation)

```tsx
<nav className="flex items-center justify-between px-4 py-3">
  {/* Logo - flexible */}
  <div className="flex items-center gap-2 flex-shrink-0">
    <Logo />
    <span className="font-bold text-lg hidden sm:inline">Company</span>
  </div>

  {/* Navigation - expands */}
  <div className="flex-1 flex justify-center">
    <ul className="hidden lg:flex gap-8">
      {/* Nav items */}
    </ul>
  </div>

  {/* Right actions - flex-shrink-0 */}
  <div className="flex items-center gap-4 flex-shrink-0">
    <Button>Sign In</Button>
  </div>
</nav>
```

### Three-Section Layout

```tsx
<nav className="flex items-center justify-between px-4 py-3">
  {/* Left: Logo */}
  <div className="flex-shrink-0 w-12 h-12">
    <Logo />
  </div>

  {/* Center: Navigation (hidden on mobile) */}
  <div className="hidden lg:flex flex-1 justify-center">
    <ul className="flex gap-8">Nav items</ul>
  </div>

  {/* Right: Actions */}
  <div className="flex items-center gap-4 flex-shrink-0">
    <ThemeToggle />
    <Hamburger />
  </div>
</nav>
```

## Mobile Menu Patterns

### Slide-In Menu (Side)

```tsx
{isOpen && (
  <div className="
    /* Animation */
    animate-slide-in
    /* Positioning */
    fixed inset-0 top-[3.5rem] z-40
    /* Size - full viewport minus navbar */
    h-[calc(100vh-3.5rem)]
    /* Overflow */
    overflow-y-auto
    /* Colors */
    bg-white dark:bg-slate-900
    /* Not visible on desktop */
    lg:hidden
  ">
    {/* Menu items */}
  </div>
)}
```

### Dropdown Menu (Below Navbar)

```tsx
{isOpen && (
  <div className="
    /* Position */
    absolute top-full left-0 right-0
    /* Colors */
    bg-white dark:bg-slate-800
    /* Border */
    border-t border-gray-200 dark:border-slate-700
    /* Spacing */
    p-4
    /* Not on desktop */
    lg:hidden
    /* Animation */
    animate-fade-in
  ">
    {/* Menu items */}
  </div>
)}
```

## Navigation Link Patterns

### Active Link Styling

```tsx
const isActive = pathname === href

<a href={href} className={`
  /* Base styling */
  px-3 py-2 font-medium transition-all duration-200

  /* Active state */
  ${isActive
    ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
    : 'text-gray-700 dark:text-gray-300'
  }

  /* Hover state */
  ${!isActive && 'hover:text-blue-600 dark:hover:text-blue-400'}

  /* Focus state */
  focus:outline-none focus:ring-2 focus:ring-blue-500
`}>
  Link
</a>
```

### Desktop Nav Items

```tsx
<ul className="
  /* Hide on mobile */
  hidden lg:flex
  /* Layout */
  items-center gap-8
">
  {navItems.map(item => (
    <li key={item.href}>
      <a href={item.href} className="
        text-gray-700 dark:text-gray-300
        hover:text-blue-600 dark:hover:text-blue-400
        transition-colors font-medium
      ">
        {item.label}
      </a>
    </li>
  ))}
</ul>
```

### Mobile Nav Items

```tsx
<ul className="
  /* Stack vertically */
  space-y-2
">
  {navItems.map(item => (
    <li key={item.href}>
      <a href={item.href} className="
        block px-4 py-2 rounded-lg
        text-gray-700 dark:text-gray-300
        hover:bg-blue-50 dark:hover:bg-slate-700
        hover:text-blue-600 dark:hover:text-blue-400
        transition-colors duration-200
        /* Active state */
        ${isActive && 'bg-blue-50 dark:bg-slate-700 text-blue-600'}
      ">
        {item.label}
      </a>
    </li>
  ))}
</ul>
```

## Button Patterns

### Hamburger Button

```tsx
<button className="
  /* Size */
  p-2
  /* Visibility */
  lg:hidden
  /* Colors */
  hover:bg-gray-100 dark:hover:bg-slate-800
  /* Shape */
  rounded-lg
  /* Transitions */
  transition-colors duration-200
  /* Focus */
  focus:outline-none focus:ring-2 focus:ring-blue-500
">
  {isOpen ? <X /> : <Menu />}
</button>
```

### Action Button

```tsx
<button className="
  /* Size & Spacing */
  px-4 py-2 sm:px-6 sm:py-2.5
  /* Colors */
  bg-blue-600 text-white
  /* Hover & Active */
  hover:bg-blue-700 active:bg-blue-800
  /* Shape */
  rounded-lg
  /* Font */
  font-semibold text-sm sm:text-base
  /* Transitions */
  transition-all duration-200
  /* Dark mode */
  dark:bg-blue-700 dark:hover:bg-blue-800
  /* Focus */
  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
">
  Sign In
</button>
```

## Scroll Effects

### Navbar with Blur on Scroll

```tsx
const [scrolled, setScrolled] = useState(false)

useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 0)
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}, [])

<nav className={`
  sticky top-0 z-50
  ${scrolled
    ? 'shadow-md backdrop-blur-md bg-white/80 dark:bg-slate-900/80'
    : 'bg-white dark:bg-slate-900'
  }
  transition-all duration-300
`}>
```

### Navbar with Shadow on Scroll

```tsx
<nav className={`
  sticky top-0 z-50
  ${scrolled ? 'shadow-lg' : 'shadow-none'}
  transition-shadow duration-300
`}>
```

## Responsive Spacing

### Padding Strategy

```tsx
<nav className="
  /* Mobile: compact */
  px-4 py-3
  /* Tablet: more space */
  sm:px-6 sm:py-4
  /* Desktop: generous */
  lg:px-8 lg:py-4
">
```

### Gap Strategy

```tsx
<ul className="
  /* Mobile: tight gap */
  flex gap-2
  /* Desktop: wider gap */
  lg:gap-8
">
```

## Logo Positioning

### Logo with Text

```tsx
<a href="/" className="
  /* Layout */
  flex items-center gap-2
  /* Size */
  flex-shrink-0
  /* Font */
  font-bold text-lg
  /* Text visibility */
  hover:opacity-80 transition-opacity
">
  <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">
    L
  </div>
  <span className="hidden sm:inline">Company</span>
</a>
```

### Logo Only

```tsx
<a href="/" className="
  flex-shrink-0
  inline-flex items-center justify-center
  w-10 h-10 bg-blue-600 rounded-lg
  hover:bg-blue-700 transition-colors
">
  <span className="text-white font-bold">L</span>
</a>
```

## Dark Mode Toggle

### Icon-Only Toggle

```tsx
<button className="
  /* Size */
  p-2
  /* Colors */
  hover:bg-gray-100 dark:hover:bg-slate-800
  /* Shape */
  rounded-lg
  /* Focus */
  focus:outline-none focus:ring-2 focus:ring-blue-500
  /* Transition */
  transition-colors duration-200
">
  {theme === 'dark' ? (
    <Sun className="w-5 h-5 text-yellow-500" />
  ) : (
    <Moon className="w-5 h-5 text-slate-700" />
  )}
</button>
```

### Toggle with Text

```tsx
<button className="
  /* Layout */
  flex items-center gap-2 px-3 py-2
  /* Colors */
  bg-gray-100 dark:bg-slate-800
  hover:bg-gray-200 dark:hover:bg-slate-700
  /* Shape */
  rounded-lg
  /* Font */
  text-sm font-medium
  /* Transition */
  transition-colors duration-200
">
  <Sun className="w-4 h-4" />
  <span className="hidden sm:inline">Light</span>
</button>
```

## Common Responsive Breakpoints

```tsx
// Tailwind breakpoint prefixes
sm: 640px   // Small tablets, landscape phones
md: 768px   // Tablets
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
2xl: 1536px // Extra large displays

// Navbar pattern
<div className="
  hidden       /* Hide by default (mobile) */
  lg:flex      /* Show on desktop */
  items-center
  gap-8
">
```

## Performance Classes

### Remove Unnecessary Repaints

```tsx
// Use these to prevent layout shifts
<nav className="will-change-transform">
  {/* Content */}
</nav>

// GPU-accelerated animations
<div className="
  animate-slide-in
  transform transition-transform duration-300
">
```

### Efficient State Classes

```tsx
// Bad: Creates class each render
className={isOpen ? 'block' : 'hidden'}

// Good: Use classNames or conditional
className={`${isOpen ? 'block' : 'hidden'} ...`}
```

## Common Navbar Variants

### Minimal Navbar

```tsx
<nav className="flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900">
  <a href="/" className="font-bold">Logo</a>
  <button className="lg:hidden">Menu</button>
  <ul className="hidden lg:flex gap-6">
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
```

### Full-Featured Navbar

```tsx
<nav className="
  sticky top-0 z-50 w-full
  flex items-center justify-between px-4 py-3
  bg-white dark:bg-slate-900
  shadow-sm hover:shadow-md transition-shadow
">
  <Logo />
  <Navigation />
  <div className="flex gap-2">
    <ThemeToggle />
    <SearchBar />
    <UserMenu />
    <Hamburger />
  </div>
</nav>
```

### e-Commerce Navbar

```tsx
<nav className="bg-white dark:bg-slate-900">
  <div className="flex items-center justify-between px-4 py-2 sm:px-6">
    <Logo />
    <SearchBar className="hidden lg:block flex-1 mx-8" />
    <div className="flex items-center gap-4">
      <Cart />
      <ThemeToggle />
      <Hamburger className="lg:hidden" />
      <Menu className="hidden lg:flex gap-6" />
    </div>
  </div>
</nav>
```
