# Responsive Design Patterns

## Mobile-First Approach

Start with mobile, then enhance for larger screens:

```css
/* Mobile (default) */
body {
  font-size: 16px;
  padding: 1rem;
}

.container {
  display: flex;
  flex-direction: column;
}

/* Tablet */
@media (min-width: 640px) {
  body {
    padding: 2rem;
  }

  .container {
    flex-direction: row;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  body {
    font-size: 18px;
    padding: 3rem;
  }

  .container {
    gap: 2rem;
  }
}
```

## Common Breakpoints

```css
/* Mobile First */
/* Default: 0px - 639px (small phones) */
@media (min-width: 640px) { /* Small: 640px - 767px */ }
@media (min-width: 768px) { /* Medium: 768px - 1023px */ }
@media (min-width: 1024px) { /* Large: 1024px - 1279px */ }
@media (min-width: 1280px) { /* XL: 1280px+ */ }
```

**Best practice:** Use min-width for mobile-first (progressive enhancement)

## Fluid Typography

Scale text based on viewport:

```css
/* Option 1: With calc() */
body {
  font-size: clamp(1rem, 2.5vw, 1.5rem);
}

h1 {
  font-size: clamp(1.5rem, 5vw, 3rem);
}

/* Option 2: Traditional media queries */
body {
  font-size: 16px;
}

@media (min-width: 768px) {
  body {
    font-size: 18px;
  }
}

@media (min-width: 1024px) {
  body {
    font-size: 20px;
  }
}
```

## Flexible Images

Always responsive images:

```html
<!-- Responsive images with srcset -->
<img
  src="/images/hero-small.jpg"
  srcset="
    /images/hero-small.jpg 640w,
    /images/hero-medium.jpg 1024w,
    /images/hero-large.jpg 1920w"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"
  alt="Hero image"
/>

<!-- With Next.js Image -->
<Image
  src="/hero.jpg"
  alt="Hero"
  fill
  sizes="(max-width: 768px) 100vw, 80vw"
  className="object-cover"
/>
```

## Flexible Layouts

### Responsive Grid

```css
/* Auto-fit grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

/* Auto-fill (keeps empty tracks) */
.grid-fill {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
```

### Responsive Flexbox

```css
.flex-responsive {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.flex-responsive > * {
  flex: 1 1 250px; /* min 250px, grow equally */
}
```

## Media Query Features

```css
/* Dark mode preference */
@media (prefers-color-scheme: dark) {
  body {
    background-color: #1a1a1a;
    color: #fff;
  }
}

/* Reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Pointer device capability */
@media (hover: hover) {
  button:hover {
    background-color: #0056b3;
  }
}

@media (hover: none) {
  /* Touch devices - no hover */
  button:active {
    background-color: #0056b3;
  }
}

/* Orientation */
@media (orientation: landscape) {
  body {
    flex-direction: row;
  }
}

/* Screen aspect ratio */
@media (aspect-ratio: 1 / 1) {
  .square {
    width: 100%;
    height: 100%;
  }
}
```

## Touch-Friendly Design

### Sizing

```css
/* Minimum 44x44px for touch targets */
button,
a,
input[type="checkbox"],
input[type="radio"] {
  min-width: 44px;
  min-height: 44px;
}

/* Adequate spacing between touch targets */
.button + .button {
  margin-left: 0.5rem;
}
```

### Avoiding Touch Issues

```css
/* Disable zoom on input focus (keeps user-set zoom) */
input,
textarea,
select {
  font-size: 16px; /* Prevents auto-zoom on iOS */
}

/* Better touch feedback */
button {
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

/* Active state feedback */
button:active {
  opacity: 0.8;
}
```

## Container Queries

Modern alternative to media queries:

```css
.card-container {
  container-type: inline-size;
}

.card {
  display: flex;
  flex-direction: column;
}

/* Adapt to container size, not viewport */
@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 100px 1fr;
  }
}
```

## Viewport Meta Tag

Required in HTML head:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes"
/>
```

## Testing Responsive Design

### Browser DevTools
- Device emulation with various screen sizes
- Throttle network speed
- Test touch interactions
- Check media query breakpoints

### Real Device Testing
- iPhone, Android phones, tablets
- Different orientations
- Network conditions
- Real touch interactions

### Tools
- Chrome DevTools device emulation
- Responsive Design Checker
- BrowserStack
- Physical devices

## Responsive Component Pattern

```tsx
// components/ResponsiveCard.tsx
'use client';

export default function ResponsiveCard({ title, description }) {
  return (
    <article className="
      rounded-lg border border-gray-200 p-4
      sm:p-6 md:p-8
      sm:flex sm:gap-4
      md:flex-col
    ">
      <h2 className="
        text-lg sm:text-xl md:text-2xl
        font-bold
      ">
        {title}
      </h2>
      <p className="
        text-sm sm:text-base
        text-gray-600
        mt-2 sm:mt-0 md:mt-4
      ">
        {description}
      </p>
    </article>
  );
}
```

With Tailwind CSS, responsive prefix each utility:
- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+
- `2xl:` - 1536px+
