---
name: nextjs-uiux-design
description: Comprehensive UI/UX design and development skill for building beautiful, production-ready websites with Next.js, React, and modern web technologies. Use this skill when building or designing: (1) Full-stack web applications with Next.js App Router, (2) Responsive, accessible components and design systems, (3) Performance-optimized web experiences, (4) Mobile-first designs with advanced CSS, (5) Complex form handling and validation, (6) Accessible and semantic HTML structures, (7) Modern styling solutions with Tailwind CSS or CSS-in-JS, (8) State management and data fetching patterns, (9) Animated interfaces and micro-interactions.
---

# Next.js UI/UX Design

A comprehensive skill for building beautiful, production-ready websites using Next.js, React, and modern web technologies. This skill covers HTML, CSS, JavaScript, responsive design, accessibility, performance optimization, and modern tooling.

## Core Capabilities

### 1. Next.js & React Architecture
Build scalable applications using Next.js 15+ with App Router, Server Components, and Client Components. Understand routing, layouts, nested routes, and dynamic segments. Implement proper component composition patterns, data fetching strategies (Server Components, Route Handlers, fetch), and rendering optimization (SSR, SSG, ISR).

**Key workflows:** Setting up projects → Routing structures → Component organization → Data fetching

### 2. HTML & CSS Mastery
Write semantic HTML that's accessible and SEO-friendly. Master advanced CSS: Flexbox, Grid, custom properties (CSS variables), pseudo-elements, and animations. Create performant stylesheets that scale.

**See:** [HTML & CSS Reference](references/html-css-mastery.md)

### 3. Responsive & Mobile-First Design
Design for all screen sizes using mobile-first approach, media queries, and fluid typography. Optimize touch interactions for mobile devices. Test across browsers and devices.

**See:** [Responsive Design Patterns](references/responsive-design.md)

### 4. Accessibility (a11y)
Build inclusive interfaces meeting WCAG 2.1 standards. Use semantic HTML, ARIA labels, keyboard navigation, focus management, and color contrast. Test with assistive technologies.

**See:** [Accessibility Guide](references/accessibility.md)

### 5. Design Systems & Component Libraries
Create reusable, maintainable component systems. Define design tokens (colors, typography, spacing). Build component documentation and usage patterns.

**See:** [Design Systems Guide](references/design-systems.md)

### 6. Modern Styling Solutions
Master Tailwind CSS, CSS Modules, CSS-in-JS (styled-components, Emotion). Choose the right styling approach for your project. Implement theme switching and dark mode.

**See:** [Modern Tooling Reference](references/modern-tooling.md)

### 7. Forms & Validation
Design accessible forms with proper validation. Implement real-time feedback, error handling, and success states. Use form libraries (React Hook Form) effectively.

**See:** [Forms & Validation Guide](references/forms-validation.md)

### 8. Performance Optimization
Optimize images with Next.js Image component. Implement code splitting, lazy loading, and efficient data fetching. Use Web Vitals metrics and profiling tools.

**See:** [Performance Optimization Reference](references/performance-optimization.md)

### 9. Animations & Interactions
Add micro-interactions and smooth animations using CSS, Framer Motion, or other libraries. Create delightful user experiences without sacrificing performance.

**See:** [Modern Tooling Reference](references/modern-tooling.md) - Animation Libraries section

## Quick Start: Building a Component

```jsx
// app/components/Button.tsx - Server Component with client interactivity
'use client';

import { ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
}
```

Key practices:
- Use TypeScript for type safety
- Implement proper ARIA attributes
- Follow semantic HTML
- Use CSS Modules or Tailwind for styling
- Handle disabled and loading states

## Common Workflows

### Building a New Feature

1. **Plan the component structure** - Identify server vs client boundaries
2. **Create semantic HTML** - Use proper tags and ARIA labels
3. **Style responsively** - Mobile-first, test breakpoints
4. **Implement interactions** - Add client-side logic where needed
5. **Test accessibility** - Keyboard navigation, screen readers
6. **Optimize performance** - Images, code splitting, data fetching
7. **Add animations** - Smooth transitions and micro-interactions

### Styling Decisions

**Tailwind CSS** → Rapid prototyping, consistent design tokens, utility-first approach
**CSS Modules** → Component-scoped styles, prevents naming conflicts
**CSS-in-JS** → Dynamic styling, runtime flexibility, component encapsulation

### Data Fetching Patterns

**Server Components** → Direct database access, secure API calls, SEO-friendly
**Route Handlers** → API endpoints for client-side fetching
**Client-side fetch()** → Interactive components, real-time updates

## Resources by Task

- **Setting up a Next.js project**: See [Next.js Essentials](references/next-js-essentials.md)
- **Creating reusable components**: See [Design Systems Guide](references/design-systems.md)
- **Making sites responsive**: See [Responsive Design Patterns](references/responsive-design.md)
- **Improving accessibility**: See [Accessibility Guide](references/accessibility.md)
- **Optimizing performance**: See [Performance Optimization](references/performance-optimization.md)
- **Advanced styling**: See [HTML & CSS Mastery](references/html-css-mastery.md) and [Modern Tooling](references/modern-tooling.md)
- **Building forms**: See [Forms & Validation Guide](references/forms-validation.md)

## Design Tokens Template

See `assets/design-tokens.json` for a starter design system configuration.

## Next.js Project Template

See `assets/next-js-template/` for a configured Next.js 15+ project with:
- App Router setup
- Tailwind CSS configured
- TypeScript enabled
- Basic component structure
- ESLint and formatting configured

## Best Practices Checklist

- [ ] Use semantic HTML (`<button>`, `<nav>`, `<main>`, etc.)
- [ ] Test keyboard navigation (Tab, Enter, Escape)
- [ ] Ensure sufficient color contrast (WCAG AA minimum)
- [ ] Optimize images (use next/image component)
- [ ] Implement responsive design mobile-first
- [ ] Use TypeScript for component props
- [ ] Handle error states and loading states
- [ ] Test on real devices and browsers
- [ ] Check Web Vitals metrics
- [ ] Document component usage and props
