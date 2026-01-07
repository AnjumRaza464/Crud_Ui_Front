---
name: Button-Design
description: Production-ready glassmorphism button components using Next.js, Tailwind CSS, and ShadCN UI. Create modern, accessible buttons with multiple variants (primary, secondary, outline, danger), states (hover, active, focus, disabled, loading), smooth micro-interactions, and full dark/light mode support. Use this skill when building: (1) Enterprise-grade button components, (2) Modern glassmorphism UI patterns, (3) Accessible interactive elements, (4) Reusable component libraries, (5) SaaS interfaces with premium design, (6) Any interactive button-based UI requiring professional standards.
---

# Button-Design Skill

Create production-ready, glassmorphism-based buttons that meet modern UI/UX standards.

## Quick Start

Use the provided button component (`scripts/button-component.tsx`) as your base. It includes:

- **4 Button Variants**: primary, secondary, outline, danger
- **5 Button States**: default, hover, active, focus, disabled
- **Loading Animation**: Smooth spinner with pulse effect
- **Responsive Design**: Works perfectly on all screen sizes
- **Accessibility**: ARIA labels, keyboard navigation, proper contrast ratios
- **Dark/Light Mode**: Full theme support with Tailwind CSS

### Basic Usage

```tsx
import { Button } from '@/components/ui/button'

export default function Example() {
  return (
    <>
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="danger">Delete</Button>
      <Button disabled>Disabled</Button>
      <Button isLoading>Loading...</Button>
    </>
  )
}
```

## Design Philosophy

### Glassmorphism Principles

- **Backdrop blur** with transparency creates depth
- **Subtle borders** define the component without hardness
- **Layered transparency** adds premium feel
- **Soft shadows** enhance elevation

### Accessibility First

- Minimum contrast ratio 4.5:1 (AA) for normal text
- Clear focus states for keyboard users
- ARIA attributes for screen readers
- Touch-friendly sizing (minimum 44x44px)

### Micro-interactions

- 150-300ms transition duration (not too slow, not jarring)
- GPU-accelerated animations using `transform` and `opacity`
- Loading states with pulse effect
- Hover scale and shadow elevation

## Reference Materials

### Detailed Guides

- **[Variants Guide](references/variants-guide.md)**: Button variants, color systems, styling patterns
- **[Accessibility Checklist](references/accessibility-checklist.md)**: WCAG standards, keyboard navigation, ARIA attributes
- **[Micro-interactions](references/micro-interactions.md)**: Animation patterns, timing, performance optimization

### Implementation Files

- **[Button Component](scripts/button-component.tsx)**: Production-ready React component
- **[Usage Examples](assets/example-usage.tsx)**: Copy-paste ready examples
- **[Tailwind Config](assets/tailwind-config-snippet.ts)**: Theme configuration

## Implementation Workflow

### 1. Component Integration

1. Copy `scripts/button-component.tsx` to your project's component directory
2. Adjust imports based on your project structure
3. Configure Tailwind theme (see `assets/tailwind-config-snippet.ts`)

### 2. Customization

- Modify color palette in the variant object
- Adjust animation duration based on your design system
- Add additional variants following the existing pattern
- Customize glass effect blur amount

### 3. Testing Checklist

- [ ] All variants render correctly
- [ ] Hover/active/focus states visible
- [ ] Disabled state prevents interaction
- [ ] Loading spinner animates smoothly
- [ ] Dark mode toggle works
- [ ] Keyboard navigation (Tab, Enter, Space)
- [ ] Responsive on mobile (44x44px minimum)
- [ ] Touch-friendly on tablets
- [ ] Screen reader announces button label and state

### 4. Production Deployment

- Ensure Tailwind CSS is properly configured
- Test on target browsers (Chrome, Firefox, Safari, Edge)
- Verify performance with DevTools (animations at 60fps)
- Test with accessibility tools (axe, Lighthouse)

## Key Files

| File | Purpose |
|------|---------|
| `scripts/button-component.tsx` | Main production component |
| `references/variants-guide.md` | Color/styling reference |
| `references/accessibility-checklist.md` | A11y standards |
| `references/micro-interactions.md` | Animation patterns |
| `assets/example-usage.tsx` | Real-world examples |
| `assets/tailwind-config-snippet.ts` | Theme setup |

## Design Tokens

### Colors (Light Mode)
- Primary: `#3B82F6` (blue-500)
- Secondary: `#6B7280` (gray-500)
- Danger: `#EF4444` (red-500)
- Background: `#F9FAFB` (gray-50)

### Colors (Dark Mode)
- Primary: `#60A5FA` (blue-400)
- Secondary: `#9CA3AF` (gray-400)
- Danger: `#F87171` (red-400)
- Background: `#1F2937` (gray-900)

### Spacing & Sizes

- Small: `8px 16px`
- Default: `12px 24px`
- Large: `16px 32px`
- Touch target: Minimum 44x44px

### Animation

- Duration: 150ms (quick) to 300ms (smooth)
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out)
- GPU-accelerated: Use `transform` and `opacity` only

## Common Patterns

### Loading State

```tsx
<Button isLoading variant="primary">
  Processing...
</Button>
```

### Icon Buttons

Extend the component with icon support:

```tsx
<Button variant="secondary">
  <TrashIcon size={18} />
  Delete
</Button>
```

### Full Width

```tsx
<Button variant="primary" className="w-full">
  Submit Form
</Button>
```

### Button Groups

Create button groups with consistent spacing:

```tsx
<div className="flex gap-3">
  <Button variant="outline">Cancel</Button>
  <Button variant="primary">Save</Button>
</div>
```

## Performance Optimization

- Buttons use CSS transitions (not JS)
- GPU acceleration via `transform` and `opacity`
- No layout shift on state changes
- Minimal repaints with optimized CSS

## Dark Mode Support

The component automatically responds to `dark:` Tailwind classes. Ensure your layout includes:

```tsx
<html className="dark">
  {/* Your app */}
</html>
```

Or use a theme provider for dynamic switching.

## Troubleshooting

### Blur effect not visible
- Ensure parent has background image or color
- Check Tailwind CSS is properly configured
- Verify backdrop-blur utilities are enabled

### Animations not smooth
- Check browser DevTools: animations should hit 60fps
- Reduce blur amount if performance issues occur
- Use `will-change: transform` sparingly

### Accessibility issues
- Use browser DevTools accessibility inspector
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Verify keyboard navigation with Tab key
- Check contrast ratios in light/dark modes

## Next Steps

1. Read [Variants Guide](references/variants-guide.md) for detailed styling
2. Review [Accessibility Checklist](references/accessibility-checklist.md)
3. Copy component and examples to your project
4. Customize colors to match your brand
5. Test in target environments

