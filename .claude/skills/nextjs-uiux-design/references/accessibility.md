# Accessibility (a11y) Guide

## Semantic HTML Foundation

Use proper elements for meaning:

```html
<!-- Navigation -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>

<!-- Main content -->
<main>
  <h1>Page Title</h1>

  <!-- Article section -->
  <article>
    <h2>Article Title</h2>
    <time datetime="2024-01-15">January 15, 2024</time>
    <p>Article content...</p>
  </article>

  <!-- Sidebar -->
  <aside>
    <h2>Related</h2>
    <ul>
      <li><a href="#">Link</a></li>
    </ul>
  </aside>
</main>

<!-- Footer -->
<footer>
  <p>&copy; 2024 Company</p>
</footer>
```

## ARIA Labels & Roles

### Labeling Form Inputs

```html
<!-- Proper labels -->
<label for="email">Email:</label>
<input id="email" type="email" required />

<!-- Aria-label when no visible label -->
<button aria-label="Close menu">
  <span aria-hidden="true">&times;</span>
</button>

<!-- Aria-describedby for additional context -->
<input
  type="password"
  id="password"
  aria-describedby="password-hint"
/>
<p id="password-hint">At least 8 characters</p>
```

### Complex Widgets

```html
<!-- Tabs -->
<div role="tablist">
  <button role="tab" aria-selected="true" aria-controls="panel1">
    Tab 1
  </button>
  <button role="tab" aria-selected="false" aria-controls="panel2">
    Tab 2
  </button>
</div>

<div id="panel1" role="tabpanel" aria-labelledby="tab1">
  Content 1
</div>

<!-- Dropdown menu -->
<button aria-haspopup="menu" aria-expanded="false">
  Menu
</button>

<!-- Dialog -->
<div role="dialog" aria-labelledby="dialog-title" aria-modal="true">
  <h2 id="dialog-title">Confirm Action</h2>
  <p>Are you sure?</p>
</div>
```

## Keyboard Navigation

### Focus Management

```css
/* Always visible focus indicator */
*:focus-visible {
  outline: 2px solid #0070f3;
  outline-offset: 2px;
}

/* Don't remove default outline */
:focus {
  outline: 2px solid #0070f3;
}

/* Only show outline on keyboard navigation */
:focus:not(:focus-visible) {
  outline: none;
}
```

### Interactive Elements

```html
<!-- Keyboard-accessible button -->
<button onClick={handleClick}>
  Click Me
</button>

<!-- Link vs Button distinction -->
<a href="/page">Navigate to page</a>
<button onClick={handleAction}>Perform action</button>

<!-- Ensure tabindex is used sparingly -->
<div tabindex="0" role="button" onClick={handleClick}>
  Custom button
</div>
```

### Focus Trap (Modal/Dialog)

```tsx
'use client';

import { useEffect, useRef } from 'react';

export default function Modal({ onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Focus first focusable element
    const focusable = modalRef.current?.querySelector(
      'button, input, [tabindex]'
    );
    focusable?.focus();

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div role="dialog" ref={modalRef} aria-modal="true">
      <button onClick={onClose}>Close</button>
      <p>Modal content</p>
    </div>
  );
}
```

## Color Contrast

### WCAG Standards

- **Normal text**: 4.5:1 contrast ratio (AA), 7:1 (AAA)
- **Large text**: 3:1 contrast ratio (AA), 4.5:1 (AAA)

```css
/* Good contrast */
.text-primary {
  color: #111; /* Dark text */
  background-color: #fff; /* Light background */
  /* Contrast ratio: 20:1 */
}

/* Acceptable for large text only */
.text-secondary {
  color: #666;
  background-color: #fff;
  /* Contrast ratio: 4.5:1 */
}

/* Failed contrast */
.text-bad {
  color: #888;
  background-color: #fff;
  /* Contrast ratio: 2.4:1 - too low */
}
```

### Dark Mode

```css
:root {
  --color-text: #111;
  --color-bg: #fff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-text: #fff;
    --color-bg: #111;
  }
}

body {
  color: var(--color-text);
  background-color: var(--color-bg);
}
```

## Text Alternatives

### Images

```html
<!-- Meaningful alt text -->
<img
  src="/hero.jpg"
  alt="Team working together in office"
/>

<!-- Decorative image -->
<img
  src="/decoration.svg"
  alt=""
  aria-hidden="true"
/>

<!-- Icon with label -->
<button aria-label="Close">
  <svg aria-hidden="true" width="24" height="24">
    <path d="..." />
  </svg>
</button>
```

### Video & Audio

```html
<!-- Captions and transcript -->
<video controls>
  <source src="video.mp4" type="video/mp4" />
  <track kind="captions" src="captions.vtt" />
</video>

<!-- Audio transcript -->
<audio controls>
  <source src="audio.mp3" type="audio/mpeg" />
</audio>
<p><a href="/transcript.txt">Audio Transcript</a></p>
```

## Skip Links

Allow keyboard users to skip repetitive content:

```html
<a href="#main-content" className="skip-link">
  Skip to main content
</a>

<nav><!-- Navigation --></nav>

<main id="main-content">
  <!-- Main content -->
</main>
```

```css
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #000;
  color: white;
  padding: 8px;
  text-decoration: none;
}

.skip-link:focus {
  top: 0;
}
```

## Form Accessibility

```html
<!-- Proper form structure -->
<form>
  <fieldset>
    <legend>Shipping Address</legend>

    <div>
      <label for="street">Street Address:</label>
      <input
        id="street"
        type="text"
        required
        aria-required="true"
      />
    </div>

    <div>
      <label for="city">City:</label>
      <input id="city" type="text" />
    </div>

    <!-- Error messages -->
    <div>
      <label for="zip">Zip Code:</label>
      <input
        id="zip"
        type="text"
        pattern="[0-9]{5}"
        aria-describedby="zip-error"
      />
      <span id="zip-error" role="alert">
        Zip code must be 5 digits
      </span>
    </div>
  </fieldset>

  <button type="submit">Submit</button>
</form>
```

## Animation & Motion

```css
/* Respect user motion preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Animated elements should still be accessible */
.animated {
  animation: slideIn 0.3s ease;
}
```

## Testing Accessibility

### Manual Testing
1. **Keyboard only**: Use Tab, Enter, Space, Arrow keys
2. **Screen reader**: NVDA (Windows), JAWS (Windows), VoiceOver (macOS)
3. **Color contrast**: Use WebAIM Contrast Checker
4. **Zoom**: Test at 200% zoom
5. **Mobile**: Test with mobile screen readers

### Automated Tools
- axe DevTools (Chrome/Firefox)
- WAVE (WebAIM)
- Lighthouse (Chrome DevTools)
- Accessibility Insights (Microsoft)

### React Component Example

```tsx
'use client';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'warning';
  onClose: () => void;
}

export default function Alert({ message, type, onClose }: AlertProps) {
  return (
    <div
      role="alert"
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      className={`alert alert-${type}`}
    >
      <p>{message}</p>
      <button onClick={onClose} aria-label="Close alert">
        Close
      </button>
    </div>
  );
}
```

## WCAG 2.1 Checklist (Level AA)

- [ ] Sufficient color contrast (4.5:1 for normal text)
- [ ] Semantic HTML structure
- [ ] Keyboard accessible navigation
- [ ] Visible focus indicators
- [ ] Form labels and error messages
- [ ] Alternative text for images
- [ ] Descriptive link text
- [ ] Page title and headings
- [ ] Proper heading hierarchy (h1 → h2 → h3, etc.)
- [ ] Captions for video and audio
- [ ] Respects prefers-reduced-motion
- [ ] No automatic content changes
- [ ] Focus trap in modals
- [ ] ARIA labels where needed
