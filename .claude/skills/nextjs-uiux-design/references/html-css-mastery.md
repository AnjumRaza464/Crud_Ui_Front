# HTML & CSS Mastery

## Semantic HTML

Use semantic elements for meaning and accessibility:

```html
<!-- Good: Semantic HTML -->
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Article Title</h1>
    <p>Article content...</p>
  </article>

  <aside>
    <h2>Related Links</h2>
    <ul>
      <li><a href="#">Link 1</a></li>
    </ul>
  </aside>
</main>

<footer>
  <p>&copy; 2024 Company</p>
</footer>
```

**Common semantic elements:**
- `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`
- `<aside>`, `<footer>`, `<figure>`, `<figcaption>`
- `<time>`, `<address>`, `<blockquote>`

**Benefits:**
- Better SEO
- Improved accessibility
- Clearer code structure
- Assistive technology support

## Advanced CSS Layout

### Flexbox

One-dimensional layouts:

```css
/* Navigation bar */
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
}

nav ul {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}
```

**Key properties:**
- `justify-content` - Align along main axis
- `align-items` - Align along cross axis
- `gap` - Space between items
- `flex-wrap` - Allow wrapping
- `flex: 1` - Make item grow equally

### CSS Grid

Two-dimensional layouts:

```css
.dashboard {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 1rem;
  height: 100vh;
}

.header {
  grid-column: 1 / -1;
}

.sidebar {
  grid-row: 2 / 4;
}

.main {
  grid-column: 2;
  grid-row: 2;
}

.footer {
  grid-column: 1 / -1;
}
```

**Key properties:**
- `grid-template-columns`, `grid-template-rows`
- `grid-column`, `grid-row`
- `gap` - Space between grid items
- `auto-fit`, `minmax()` - Responsive grids

### Responsive Grids

```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
```

## CSS Variables & Custom Properties

Dynamic, reusable values:

```css
:root {
  /* Colors */
  --color-primary: #0070f3;
  --color-secondary: #ff0080;
  --color-text: #111;
  --color-bg: #fff;

  /* Typography */
  --font-size-base: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;

  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text: #eee;
    --color-bg: #111;
  }
}

/* Usage */
button {
  background-color: var(--color-primary);
  color: white;
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
}
```

## Animations & Transitions

### CSS Transitions

Smooth property changes:

```css
button {
  background-color: var(--color-primary);
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: var(--color-secondary);
}
```

### CSS Animations

Keyframe animations:

```css
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.dialog {
  animation: slideIn 0.3s ease;
}
```

### Transform Properties

```css
.card {
  transition: transform 0.2s ease;
}

.card:hover {
  transform: scale(1.05) translateY(-5px);
}
```

**Common transforms:**
- `translateX()`, `translateY()` - Position
- `scale()` - Size
- `rotate()` - Rotation
- `skew()` - Skewing

## Performance Optimization

### Minimize Repaints & Reflows

Avoid expensive operations:

```css
/* Bad: Changes layout frequently */
div {
  width: 100%;
  height: auto;
  padding: 10px;
  border: 1px solid #ccc;
}

/* Good: More stable */
div {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}
```

### Use contain for Performance

Isolate component rendering:

```css
.card {
  contain: layout style paint;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
```

### Will-change for Animations

Hint at upcoming changes:

```css
button {
  will-change: transform;
  transition: transform 0.3s ease;
}

button:hover {
  transform: scale(1.05);
}
```

## Pseudo-elements & Advanced Selectors

### Content Generation

```css
/* Add icons before links */
a[href^="http"]::before {
  content: "🔗 ";
}

/* Numbered lists */
li::before {
  content: counter(list);
  counter-increment: list;
}
```

### Advanced Selectors

```css
/* Child combinator */
.container > .item { }

/* Sibling combinator */
.header + .main { }

/* General sibling */
.item ~ .item { }

/* Attribute selector */
input[type="text"] { }
button[disabled] { }

/* Pseudo-classes */
a:visited { }
input:focus { }
li:last-child { }
li:nth-child(2n) { } /* Even children */
```

## Common Patterns

### Truncate Text

```css
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.clamp-lines {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

### Center Content

```css
/* Flexbox */
.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Grid */
.grid-center {
  display: grid;
  place-items: center;
}

/* Absolute positioning */
.absolute-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

### Aspect Ratio

```css
.video-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 */
}

.video-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Modern CSS */
.video-container {
  aspect-ratio: 16 / 9;
}
```
