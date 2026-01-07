# Micro-Interactions & Animation Patterns

Detailed guide to smooth, performant animations that enhance button feel and user feedback.

## Core Principles

### Animation Timing

**Duration Guidelines:**
- Quick feedback: 150ms (hover effects, state changes)
- Standard: 200ms (default transitions)
- Slow: 300ms (entrance animations, emphasis)
- Never: >500ms (feels unresponsive)

**Easing Functions:**
- `cubic-bezier(0.4, 0, 0.2, 1)` - ease-out (recommended for UI)
- `cubic-bezier(0.25, 0.46, 0.45, 0.94)` - smooth ease
- Linear - use sparingly (feels mechanical)
- Avoid - ease-in (feels unnatural)

### Performance Optimization

**GPU-Accelerated Properties:**
- `transform: scale()` - CPU efficient scaling
- `transform: translateY()` - smooth translations
- `opacity` - layer blending
- Avoid: `width`, `height`, `padding` changes (trigger reflow)

**CSS Pattern:**
```css
button {
  /* Good: GPU-accelerated */
  transition: transform 200ms ease-out, opacity 200ms ease-out, box-shadow 200ms ease-out;
}

button:hover {
  /* Good: GPU properties only */
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

button:active {
  /* Good: Immediate scale feedback */
  transform: scale(0.95) translateY(0);
}
```

---

## Hover State Animation

### Glassmorphism Elevation

When button is hovered, create depth through:
1. Slight upward movement (2-4px)
2. Enhanced shadow
3. Subtle color brightening
4. Backdrop blur enhancement

**Implementation:**
```tsx
const hoverStyles = {
  primary: 'hover:shadow-xl hover:from-blue-400 hover:to-blue-500',
  secondary: 'hover:shadow-lg hover:from-gray-50 hover:to-gray-100',
  outline: 'hover:bg-gray-50/80 hover:shadow-md hover:border-gray-400',
  danger: 'hover:shadow-xl hover:from-red-400 hover:to-red-500',
}
```

**CSS Equivalent:**
```css
button:hover:not(:active) {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  transition: all 200ms ease-out;
}
```

### Mobile Hover Considerations

Touchscreen devices don't have hover states. Use:

```css
@media (hover: hover) {
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
}
```

---

## Active State Animation

### Press Feedback

Create tactile feedback when button is pressed:

**Animation Sequence:**
1. Immediate scale down to 0.95
2. Shadow reduces (button "presses" down)
3. No Y-translation (stays in place)
4. Returns instantly on release

**Implementation:**
```css
button:active {
  transform: scale(0.95);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 100ms ease-out, box-shadow 100ms ease-out;
}
```

**React Implementation:**
```tsx
const activeStyles = 'active:scale-95'

// The component already includes this
```

### Psychology

- Gives feeling of mechanical response
- Confirms click was registered
- Provides haptic-like feedback
- Must be instant (no delay)

---

## Focus State Animation

### Keyboard Navigation Indicator

Clear visual feedback for keyboard users:

**Implementation:**
```css
button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
  border-radius: inherit;
  transition: outline 150ms ease-out, outline-offset 150ms ease-out;
}
```

**Enhanced Version:**
```css
button:focus-visible {
  /* Double ring effect */
  box-shadow:
    0 0 0 2px white,
    0 0 0 4px currentColor;
  outline: none;
}
```

### Animation Timing

- Entry: 150ms ease-out
- Exit: 150ms ease-out
- Quick so it doesn't feel laggy
- Matches hover animation speed

---

## Loading State Animation

### Spinner Design

The component includes an animated SVG spinner with:
- Rotating outer circle
- Filled inner path
- Continuous 1s rotation

**Animation:**
```css
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
```

### Content Transition

When loading starts:
1. Button disabled
2. Spinner appears (positioned absolute)
3. Text content fades out (opacity: 0)
4. On complete: reverse process

**React Code:**
```tsx
<span className={cn(
  'transition-opacity duration-200',
  isLoading ? 'opacity-0' : 'opacity-100'
)}>
  {children}
</span>
```

### Best Practices

- Spinner should be 20-24px for medium buttons
- 150-200ms fade duration
- Show at least 500ms (avoid flicker)
- Include loading text for clarity

---

## Transition Staggering

### Button Groups

When multiple buttons appear, stagger animations for visual interest:

```css
.button-group button:nth-child(1) {
  animation: fadeInUp 300ms ease-out 0ms both;
}

.button-group button:nth-child(2) {
  animation: fadeInUp 300ms ease-out 100ms both;
}

.button-group button:nth-child(3) {
  animation: fadeInUp 300ms ease-out 200ms both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Sequential Interactions

For multi-step flows:
- Button 1 shows 0ms
- Button 2 shows 150ms delay
- Button 3 shows 300ms delay
- Stagger = 100-150ms increment

---

## Transition Properties

### Recommended Settings

```tsx
const baseStyles = 'transition-all duration-200 ease-out'

// Or more specific:
const specificTransitions = `
  transition-colors duration-200 ease-out,
  transition-transform duration-200 ease-out,
  transition-box-shadow duration-200 ease-out,
  transition-opacity duration-200 ease-out
`
```

### Tailwind CSS Classes

```tsx
'transition-all'          // Animate all properties
'duration-200'            // 200ms duration
'ease-out'                // cubic-bezier(0.4, 0, 0.2, 1)
'hover:scale-105'         // 105% scale on hover
'hover:shadow-lg'         // Larger shadow
'active:scale-95'         // 95% scale on press
```

---

## Disabled State Animation

### No Animations

Disabled buttons should not animate:

```tsx
'disabled:opacity-50'           // Visual indication
'disabled:cursor-not-allowed'   // Cursor change
'disabled:scale-100'            // Revert any scale
'disabled:pointer-events-none'  // Prevent clicks
```

### CSS Pattern

```css
button:disabled,
button[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
  /* No transitions or animations */
}
```

---

## Advanced Patterns

### Glassmorphism Blur Enhancement

On hover, increase backdrop blur for depth:

```css
button {
  backdrop-filter: blur(10px);
  transition: backdrop-filter 200ms ease-out;
}

button:hover {
  backdrop-filter: blur(20px);
}
```

### Shadow Animation

Layered shadows for depth:

```css
button {
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.07),
    0 10px 13px rgba(0, 0, 0, 0.05);
}

button:hover {
  box-shadow:
    0 20px 25px rgba(0, 0, 0, 0.15),
    0 25px 50px rgba(0, 0, 0, 0.10);
}
```

### Color Animation

Gradient shift on hover:

```tsx
// Already implemented in component
'hover:from-blue-400 hover:to-blue-500'

// Creates smooth gradient transition
```

---

## Performance Monitoring

### DevTools Inspection

1. Open Chrome DevTools
2. Go to Performance tab
3. Record button interactions
4. Check FPS (should be 60fps)
5. Look for layout shifts (red bars)

**Optimal Profile:**
- Green bars (rendering)
- Consistent 60fps
- No jank or stuttering
- No layout thrashing

### Lighthouse Audit

1. DevTools > Lighthouse
2. Run audit with "Performance"
3. Check CLS (Cumulative Layout Shift)
4. Should be <0.1 (good)

### Animation Test Checklist

- [ ] Hover animation smooth (60fps)
- [ ] Active animation instant
- [ ] Focus ring appears immediately
- [ ] Loading spinner smooth (60fps)
- [ ] No layout shift during animations
- [ ] Disabled state instant (no animation)
- [ ] Mobile tap feedback quick

---

## Reduced Motion Support

### User Preference

```css
@media (prefers-reduced-motion: reduce) {
  button,
  button::before,
  button::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### React Implementation

```tsx
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

const duration = prefersReducedMotion ? '0ms' : '200ms'
```

---

## Common Issues & Fixes

### Issue: Animation feels sluggish

**Solution:**
- Reduce duration to 150ms
- Use `ease-out` not `ease-in`
- Use GPU-accelerated properties only

### Issue: Jank or stuttering

**Solution:**
- Profile in DevTools
- Avoid `width`, `height`, `padding` changes
- Use `transform` and `opacity` only
- Add `will-change: transform` sparingly

### Issue: Animation feels too fast

**Solution:**
- Increase duration to 250-300ms
- Use smoother easing
- Add staggering for multi-element animations

### Issue: Focus ring not visible

**Solution:**
```css
button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
```

---

## Animation Inspiration

### SaaS Products with Great Button Animations

- Vercel: Scale + shadow elevation
- Stripe: Color transition + shadow
- Figma: Scale + opacity + shadow
- Notion: Scale with color gradient

**Key Takeaway:**
Most successful buttons combine 2-3 properties:
1. Scale or translate (movement)
2. Shadow (depth)
3. Color (visual interest)

---

## Animation Checklist

- [ ] Hover animation: 200ms, smooth elevation
- [ ] Active animation: 95% scale, instant
- [ ] Focus animation: Ring appears instantly
- [ ] Loading animation: Smooth spinner
- [ ] Disabled state: No animations
- [ ] GPU acceleration: Using transform/opacity
- [ ] Performance: 60fps minimum
- [ ] Reduced motion: Respected via media query
- [ ] Browser support: Works on all targets
- [ ] Mobile: Tap feedback works

