---
name: Responsive Design Responsibility
description: Comprehensive responsive design specialist ensuring full cross-device compatibility. Use when fixing layout issues, testing responsiveness across screen sizes, optimizing typography/images for mobile, ensuring mobile-first design compliance, or resolving browser compatibility issues. Handles manual inspections and automated testing for mobile, tablet, desktop, and large displays with current industry standards.
---

# Responsive Design Responsibility

This skill ensures your entire project or website is fully responsive across all devices. It identifies, fixes, and optimizes responsiveness issues while maintaining consistency across platforms.

## Core Responsibilities

1. **Verify full responsiveness** - Test all screen sizes (mobile: 320px-480px, tablet: 481px-768px, desktop: 769px-1024px, large: 1025px+)
2. **Identify and resolve issues** - Layout, spacing, overflow, alignment, and scaling problems
3. **Ensure mobile-first compliance** - Design from small screens upward
4. **Test across browsers** - Chrome, Firefox, Safari, Edge compatibility
5. **Optimize assets** - Typography, images, and UI components for all resolutions
6. **Enforce best practices** - Current responsive web standards and industry standards
7. **Guarantee consistency** - Unified UI/UX across all platforms

## Quick Start: Manual Inspection Process

### 1. Identify Responsiveness Issues
Ask yourself these questions:
- Does the layout stack properly on mobile?
- Are margins/padding consistent across breakpoints?
- Do images scale appropriately without distortion?
- Is text readable on small screens?
- Do modals/overlays fit properly on all sizes?
- Are touch targets (buttons) at least 44x44px on mobile?

### 2. Diagnose the Problem
- **Layout issue**: Use browser DevTools to inspect grid/flexbox
- **Typography issue**: Check font sizes, line-height, letter-spacing
- **Image issue**: Verify responsive image techniques (srcset, picture element, object-fit)
- **Overflow issue**: Look for horizontal scrolling or hidden content
- **Alignment issue**: Verify flexbox/grid alignment properties

### 3. Fix the Issue
- Adjust CSS breakpoints and media queries
- Update component layout for mobile constraints
- Optimize responsive images with `srcset` or `picture` elements
- Adjust spacing using relative units (rem, em, %)
- Test the fix across breakpoints

## Automated Testing

Use the provided testing script to validate responsive behavior:

```bash
node scripts/test-responsive.js [--url <URL>] [--breakpoints <config>]
```

This script:
- Tests predefined breakpoints (320px, 480px, 768px, 1024px, 1280px)
- Validates viewport rendering
- Checks for overflow issues
- Detects unoptimized images
- Reports results in JSON format

See `references/testing-guide.md` for detailed testing procedures.

## Responsive Design Standards

### Breakpoints (Mobile-First Approach)
- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 1024px
- **Large**: 1025px - 1440px
- **Extra Large**: 1441px+

### Typography Standards
- **Base font size**: 16px minimum on mobile, 16-18px on desktop
- **Line height**: 1.5-1.6 for body text
- **Heading scaling**: Use relative units (rem/em) or clamp()
- **Mobile heading reduction**: ~80-90% of desktop size

### Image Optimization
- Use responsive images: `srcset` attribute or `<picture>` element
- Optimize file sizes: WebP format with JPEG fallback
- Maintain aspect ratios with CSS aspect-ratio property
- Use `object-fit` for flexible image containers

### Touch-Friendly UI
- Button minimum size: 44x44px (iOS standard)
- Link minimum size: 48x48px recommended
- Touch target spacing: 8px minimum between interactive elements
- Avoid hover-only interactions on mobile

## Framework-Specific Guidance

### Vanilla CSS/HTML
- Use CSS media queries with mobile-first approach
- Leverage CSS Grid and Flexbox for layouts
- Use CSS custom properties (variables) for breakpoint consistency
- Reference: `references/vanilla-css-patterns.md`

### Tailwind CSS
- Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- Configure custom breakpoints in `tailwind.config.js` if needed
- Use `@apply` for mobile-first utility combinations
- Reference: `references/tailwind-patterns.md`

### React/Next.js
- Use responsive hooks and components from UI libraries
- Implement responsive images with Next.js `Image` component
- Use CSS-in-JS or CSS Modules for scoped breakpoint styling
- Reference: `references/react-patterns.md`

## Workflow for Fixing Responsiveness Issues

### Step 1: Reproduce the Issue
1. Open browser DevTools (F12)
2. Enable device emulation (mobile, tablet, desktop)
3. Test specific breakpoints where issue appears
4. Document which breakpoints are affected

### Step 2: Inspect the Root Cause
1. Use DevTools Elements inspector
2. Check computed CSS for conflicting styles
3. Verify flexbox/grid properties
4. Look for hardcoded pixel widths or overflow issues
5. Check for z-index stacking problems on small screens

### Step 3: Implement the Fix
1. Update media queries for affected breakpoint
2. Adjust layout properties (width, flex, grid)
3. Modify typography and spacing if needed
4. Update responsive images if applicable
5. Test across all affected breakpoints

### Step 4: Validate the Fix
1. Test on real devices if possible
2. Verify fix doesn't break other breakpoints
3. Check browser compatibility (Chrome, Firefox, Safari, Edge)
4. Ensure touch targets are accessible on mobile
5. Validate performance isn't impacted

## Common Issues and Solutions

### Layout Breaks on Mobile
- **Cause**: Fixed widths or overflow-hidden containers
- **Fix**: Use max-width, width: 100%, or flexible layouts (Flexbox/Grid)

### Text Unreadable on Small Screens
- **Cause**: Font too small or line-height too tight
- **Fix**: Use rem units, increase base font size, adjust line-height in media queries

### Images Distorted
- **Cause**: Fixed height with responsive width
- **Fix**: Use aspect-ratio property or maintain aspect ratio with padding-bottom trick

### Touch Targets Too Small
- **Cause**: Button padding or size not meeting 44x44px standard
- **Fix**: Increase padding and use flexbox/grid to align properly

### Horizontal Scrolling
- **Cause**: Content wider than viewport, overflow issues
- **Fix**: Check for fixed widths, padding, margins causing overflow

## Cross-Browser Testing Checklist

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari
- [ ] Test with browser zoom (75%, 100%, 125%)
- [ ] Test with dark mode enabled
- [ ] Test with reduced motion settings

## Resources

- **Testing Procedures**: See `references/testing-guide.md`
- **Vanilla CSS Patterns**: See `references/vanilla-css-patterns.md`
- **Tailwind CSS Patterns**: See `references/tailwind-patterns.md`
- **React Patterns**: See `references/react-patterns.md`
- **Browser Compatibility**: See `references/browser-compatibility.md`
- **Automated Testing**: Use `scripts/test-responsive.js`

## Output Guarantee

When this skill is applied, you can expect:
- A fully responsive website working flawlessly on all devices
- Consistent UI/UX across mobile, tablet, desktop, and large displays
- Mobile-first, accessible design following current web standards
- No layout breaks, overflow issues, or scaling problems
- Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- Optimized performance for responsive assets
- Production-ready implementation
