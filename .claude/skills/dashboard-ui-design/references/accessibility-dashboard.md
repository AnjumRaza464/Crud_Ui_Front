# Dashboard Accessibility

## Semantic HTML Structure

```tsx
<div className="flex h-screen flex-col">
  {/* Top navbar - semantic nav tag */}
  <nav className="fixed top-0 z-40">
    {/* Navbar content */}
  </nav>

  {/* Main layout - semantic aside + main */}
  <div className="flex flex-1 pt-16">
    <aside className="hidden lg:block">
      <nav>
        {/* Sidebar links */}
      </nav>
    </aside>

    <main className="flex-1 overflow-y-auto">
      {/* Page content with sections */}
      <section>
        <h1>Page Title</h1>
        {/* Section content */}
      </section>
    </main>
  </div>

  {/* Footer - semantic footer tag */}
  <footer className="border-t p-4">
    {/* Footer content */}
  </footer>
</div>
```

## ARIA Labels and Roles

### Navigation

```tsx
<nav aria-label="Main navigation" className="...">
  <ul>
    <li>
      <a
        href="/dashboard"
        aria-current={pathname === '/dashboard' ? 'page' : undefined}
        className="..."
      >
        Dashboard
      </a>
    </li>
  </ul>
</nav>
```

### Buttons and Icons

```tsx
{/* Icon button with aria-label */}
<button aria-label="Toggle navigation menu">
  <Menu />
</button>

{/* Dropdown menu */}
<button
  aria-haspopup="menu"
  aria-expanded={isOpen}
  aria-controls="user-menu"
>
  Profile
</button>

{/* Notification badge */}
<button aria-label="Notifications (3 unread)">
  <Bell />
  <span className="sr-only">3 unread notifications</span>
</button>
```

### Form Fields

```tsx
<div>
  <label htmlFor="email-input" className="...">
    Email Address
  </label>
  <input
    id="email-input"
    type="email"
    aria-label="Email address"
    aria-required="true"
    required
  />
  <div id="email-error" className="...">
    Please enter a valid email
  </div>
</div>
```

### Tables

```tsx
<table role="grid">
  <caption className="sr-only">
    User data table
  </caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    {/* Table content */}
  </tbody>
</table>
```

## Keyboard Navigation

```tsx
{/* Ensure logical tab order */}
<nav>
  <a href="/" tabIndex={0}>Home</a>  {/* First */}
  <a href="/about" tabIndex={0}>About</a>  {/* Second */}
  <button tabIndex={0}>Search</button>  {/* Third */}
</nav>

{/* Don't use positive tabindex > 0 */}
{/* Use tabindex={-1} to remove from tab order */}

{/* Handle Escape key */}
useEffect(() => {
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeMenu()
    }
  }
  document.addEventListener('keydown', handleEscape)
  return () => document.removeEventListener('keydown', handleEscape)
}, [])
```

## Focus Management

```tsx
{/* Visible focus indicator */}
<button className="
  ...
  focus:outline-none focus:ring-2
  focus:ring-blue-500 focus:ring-offset-2
  dark:focus:ring-offset-slate-900
">
  Button
</button>

{/* Focus visible for keyboard only */}
<a href="#" className="
  ...
  focus-visible:outline-none focus-visible:ring-2
  focus-visible:ring-blue-500
">
  Link
</a>

{/* Programmatic focus */}
const inputRef = useRef<HTMLInputElement>(null)

const handleFocus = () => {
  inputRef.current?.focus()
}

<input ref={inputRef} />
```

## Screen Reader Only Content

```tsx
{/* Hide from screen readers */}
<div aria-hidden="true">
  Decorative icon
</div>

{/* Screen reader only text */}
<span className="sr-only">
  (Opens in new window)
</span>

{/* Add to global CSS */}
<style>{`
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }
`}</style>
```

## Color Contrast

```tsx
// WCAG AA minimum 4.5:1 for normal text, 3:1 for large text

// Good: Dark text on light background
<div className="bg-white text-gray-900">
  {/* 14.8:1 contrast ratio */}
</div>

// Good: Light text on dark background
<div className="bg-slate-900 text-white">
  {/* 12.6:1 contrast ratio */}
</div>

// Good: Link colors
<a className="text-blue-600 dark:text-blue-400">
  {/* Light: 8.6:1 ratio */}
  {/* Dark: 6.5:1 ratio */}
</a>

// Bad: Low contrast (avoid)
<div className="bg-white text-gray-400">
  {/* 3.2:1 ratio - fails WCAG AA */}
</div>
```

## Motion and Animation

```tsx
{/* Respect user's motion preference */}
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

// In CSS
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

// In Tailwind
<div className="
  transition-transform duration-300
  motion-reduce:transition-none
">
  Animated content
</div>
```

## Testing Accessibility

### Keyboard Navigation Checklist

- [ ] All interactive elements reachable via Tab
- [ ] Tab order is logical
- [ ] Focus indicator visible
- [ ] No keyboard traps
- [ ] Escape closes modals/menus

### Screen Reader Testing

- [ ] Landmarks (nav, main, aside) present
- [ ] Headings properly structured (h1, h2, h3)
- [ ] Images have alt text
- [ ] Links have descriptive text
- [ ] Form labels associated with inputs

### Visual Testing

- [ ] Color contrast > 4.5:1
- [ ] Text scales to 200% zoom
- [ ] No color-only information
- [ ] Focus states visible

### Tools

- **axe DevTools** - Browser accessibility audit
- **WAVE** - WebAIM accessibility checker
- **Lighthouse** - Chrome DevTools
- **NVDA** - Free screen reader
- **VoiceOver** - Mac/iOS screen reader
