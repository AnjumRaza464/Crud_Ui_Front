# Vanilla CSS Responsive Patterns

## Mobile-First Media Queries

### Basic Structure
```css
/* Mobile first: base styles for 320px and up */
.container {
  width: 100%;
  padding: 1rem;
}

/* Tablet and up */
@media (min-width: 481px) {
  .container {
    width: 90%;
    padding: 1.5rem;
  }
}

/* Desktop and up */
@media (min-width: 769px) {
  .container {
    width: 85%;
    max-width: 1200px;
    padding: 2rem;
    margin: 0 auto;
  }
}

/* Large displays */
@media (min-width: 1025px) {
  .container {
    max-width: 1400px;
  }
}
```

## Flexbox Responsive Layouts

### Stacking Columns on Mobile
```css
.grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 769px) {
  .grid {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .grid > * {
    flex: 1 1 calc(50% - 0.5rem);
  }
}

@media (min-width: 1025px) {
  .grid > * {
    flex: 1 1 calc(33.333% - 0.667rem);
  }
}
```

### Navigation Menu Toggle
```css
/* Mobile: vertical stacked menu */
.nav-menu {
  display: none;
  flex-direction: column;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #ddd;
}

.nav-menu.active {
  display: flex;
}

.hamburger {
  display: flex;
  cursor: pointer;
}

/* Desktop: horizontal menu */
@media (min-width: 769px) {
  .nav-menu {
    display: flex;
    flex-direction: row;
    position: static;
    background: transparent;
    border-top: none;
    gap: 2rem;
  }

  .hamburger {
    display: none;
  }
}
```

## CSS Grid Responsive Layouts

### Auto-Fit Grid
```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 481px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 769px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1025px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Responsive Grid with auto-fit
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}
```

## Responsive Typography

### Fluid Typography (clamp)
```css
/* Font scales responsively between mobile and desktop */
body {
  font-size: clamp(16px, 2vw, 18px);
  line-height: 1.5;
}

h1 {
  font-size: clamp(24px, 5vw, 48px);
  margin-bottom: clamp(1rem, 3vw, 2rem);
}

h2 {
  font-size: clamp(20px, 4vw, 36px);
}
```

### Traditional Media Query Approach
```css
/* Mobile: smaller text */
body {
  font-size: 14px;
  line-height: 1.5;
}

h1 {
  font-size: 24px;
  margin-bottom: 1rem;
}

/* Tablet and up */
@media (min-width: 481px) {
  body {
    font-size: 15px;
  }

  h1 {
    font-size: 32px;
    margin-bottom: 1.5rem;
  }
}

/* Desktop and up */
@media (min-width: 769px) {
  body {
    font-size: 16px;
  }

  h1 {
    font-size: 40px;
    margin-bottom: 2rem;
  }
}
```

## Responsive Images

### Responsive Image with srcset
```html
<img
  src="image-small.jpg"
  srcset="
    image-small.jpg 480w,
    image-medium.jpg 768w,
    image-large.jpg 1024w,
    image-xlarge.jpg 1440w
  "
  sizes="
    (max-width: 480px) 100vw,
    (max-width: 768px) 90vw,
    (max-width: 1024px) 85vw,
    1200px
  "
  alt="Description"
/>
```

### Picture Element for Art Direction
```html
<picture>
  <!-- Mobile: cropped version -->
  <source
    media="(max-width: 480px)"
    srcset="image-mobile.jpg"
  />
  <!-- Tablet -->
  <source
    media="(max-width: 768px)"
    srcset="image-tablet.jpg"
  />
  <!-- Desktop and up -->
  <source
    media="(min-width: 769px)"
    srcset="image-desktop.jpg"
  />
  <!-- Fallback -->
  <img src="image-desktop.jpg" alt="Description" />
</picture>
```

### Responsive Image Container
```css
/* Image always fits its container */
.image-container {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.image-container img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
}

/* Maintain aspect ratio */
.image-16-9 {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  overflow: hidden;
}

.image-16-9 img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

## Touch-Friendly UI

### Buttons
```css
/* Touch-friendly buttons: 44x44px minimum */
button {
  min-width: 44px;
  min-height: 44px;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 16px; /* Prevents zoom on iOS */
}

/* Adequate spacing */
button + button {
  margin-left: 0.5rem;
}
```

### Links
```css
a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.25rem;
}

/* Larger touch target */
a.button {
  min-height: 48px;
  padding: 0.75rem 1rem;
}
```

## Responsive Spacing

### Consistent Spacing Scale
```css
:root {
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
}

/* Mobile spacing */
.container {
  padding: var(--space-md);
  margin-bottom: var(--space-lg);
}

/* Desktop spacing */
@media (min-width: 769px) {
  .container {
    padding: var(--space-xl);
    margin-bottom: var(--space-2xl);
  }
}
```

## Responsive Containers

### Container Queries Alternative (with max-width)
```css
.wrapper {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.sidebar-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 769px) {
  .sidebar-layout {
    grid-template-columns: 2fr 1fr;
  }
}
```

## Hide/Show Elements Responsively

### Display Control
```css
/* Hide on mobile, show on desktop */
.desktop-only {
  display: none;
}

@media (min-width: 769px) {
  .desktop-only {
    display: block;
  }
}

/* Show on mobile, hide on desktop */
.mobile-only {
  display: block;
}

@media (min-width: 769px) {
  .mobile-only {
    display: none;
  }
}
```

## Breakpoint Mixin Variables

### CSS Custom Properties Approach
```css
:root {
  --breakpoint-mobile: 320px;
  --breakpoint-tablet: 481px;
  --breakpoint-desktop: 769px;
  --breakpoint-large: 1025px;
}

/* Usage: @media (min-width: var(--breakpoint-tablet)) { ... } */
```

## Viewport Meta Tag (Required)

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

This is essential for responsive design to work correctly.

## Common Pitfalls to Avoid

1. **Don't use fixed widths** - Use percentages or flexible units
2. **Don't forget viewport meta tag** - Required for mobile browsers
3. **Don't ignore touch targets** - Minimum 44x44px on mobile
4. **Don't use max-width larger than content needs** - Keep it reasonable
5. **Don't rely on hover alone** - Provide focus states for keyboard/touch
6. **Don't forget img height auto** - Prevents aspect ratio distortion
7. **Don't use hardcoded pixel values for fonts** - Use rem or em
