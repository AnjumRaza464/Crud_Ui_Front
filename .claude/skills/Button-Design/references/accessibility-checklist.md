# Accessibility Checklist

Comprehensive accessibility standards for the Button component to ensure compliance with WCAG 2.1 Level AA/AAA.

## Color & Contrast

### Contrast Ratios

- [ ] All button text has minimum 4.5:1 contrast (WCAG AA)
- [ ] Hover states maintain 4.5:1 minimum contrast
- [ ] Active states maintain 4.5:1 minimum contrast
- [ ] Disabled states remain distinguishable (50% opacity acceptable)
- [ ] Focus indicators have 3:1 contrast with adjacent colors

**Testing Tools:**
- WebAIM Contrast Checker
- Lighthouse DevTools
- Axe DevTools
- WAVE Browser Extension

### Color Alone

- [ ] Don't convey information through color alone
- [ ] Danger buttons use shape/position + color
- [ ] Loading states include spinner icon + aria-busy
- [ ] State changes visible beyond color (hover elevation, scale)

---

## Keyboard Navigation

### Focus Management

- [ ] All buttons receive focus via Tab key
- [ ] Focus order is logical (reading order)
- [ ] Focus indicator is clearly visible (2px ring)
- [ ] Focus ring has sufficient contrast (3:1 minimum)
- [ ] Focus indicator appears within button bounds

**Testing:**
```bash
# Keyboard-only navigation test
1. Tab through all buttons
2. Verify focus visible and logical order
3. Verify Shift+Tab goes backward
4. Test on all browsers
```

### Activation

- [ ] Enter key activates button
- [ ] Space key activates button
- [ ] Click/touch activates button
- [ ] No keyboard traps
- [ ] Focus returns appropriately after action

**Code Example:**
```tsx
<button
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick()
    }
  }}
>
  Click Me
</button>
```

---

## ARIA Attributes

### Required Attributes

- [ ] `aria-disabled="true"` on disabled buttons
- [ ] `aria-busy="true"` during loading state
- [ ] `aria-label` for icon-only buttons
- [ ] `aria-description` for complex buttons with additional context

**Examples:**

```tsx
// Disabled button
<button aria-disabled="true" disabled>
  Disabled
</button>

// Loading button
<button aria-busy="true">
  Saving...
</button>

// Icon-only button
<button aria-label="Delete item">
  <TrashIcon />
</button>

// Button with description
<button aria-label="Save" aria-description="Save current changes">
  Save
</button>
```

### Optional Attributes

- [ ] `aria-pressed="true/false"` for toggle buttons
- [ ] `aria-expanded="true/false"` for buttons opening menus
- [ ] `aria-haspopup="menu"` for buttons with menus
- [ ] `role="button"` only if not a native button element

---

## Visual Design

### Size & Touch Targets

- [ ] Minimum 44x44px button size (WCAG AAA)
- [ ] 12px minimum gap between adjacent buttons
- [ ] Touch targets appropriately spaced on mobile
- [ ] No smaller than 24x24px for icon-only buttons

**Implementation:**
```tsx
const sizeStyles = {
  sm: 'px-3 py-1.5 min-h-[36px]',     // 36px minimum
  md: 'px-6 py-2.5 min-h-[44px]',     // 44px recommended
  lg: 'px-8 py-3 min-h-[52px]',       // Larger for prominence
}
```

### Focus Indicators

- [ ] Focus ring visible on all button states
- [ ] Focus ring has 3:1 contrast with background
- [ ] Focus ring appears outside button bounds
- [ ] Focus ring thickness minimum 2px
- [ ] Sufficient focus ring offset (2px)

**CSS Pattern:**
```css
button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
```

### Disabled State

- [ ] Clearly visually distinct from enabled state
- [ ] Cursor changes to not-allowed
- [ ] No hover effects on disabled buttons
- [ ] Text remains readable (not too faded)

**Contrast Check:**
- Disabled text should still have 3:1 contrast for readability

---

## Screen Reader Support

### Announcement Content

- [ ] Button purpose is clear from label alone
- [ ] Button label describes action (e.g., "Save", not "OK")
- [ ] State changes announced (e.g., "Loading")
- [ ] Loading states clearly communicated

**Test with:**
- NVDA (Windows)
- JAWS (Windows)
- VoiceOver (macOS/iOS)
- TalkBack (Android)

### Testing Script

```bash
# With NVDA or JAWS enabled:
1. Tab to button
2. Verify label is read
3. Press Enter
4. Verify action is announced
5. Test with Narrator (Windows built-in)
```

### Label Requirements

```tsx
// Good: Clear label
<Button>Save Changes</Button>

// Good: Icon with aria-label
<Button aria-label="Delete item">
  <TrashIcon />
</Button>

// Bad: No context
<Button>OK</Button>

// Bad: Only aria-label without visible text
<Button aria-label="Save">
  <SaveIcon />
</Button>
```

---

## State Communication

### Loading State

- [ ] Loading state is communicated in multiple ways:
  - Visual: Spinner animation
  - Text: "Loading..." or status update
  - ARIA: `aria-busy="true"`
  - Prevented: Button is disabled

```tsx
<Button
  isLoading
  aria-busy="true"
  aria-label="Saving changes, please wait"
>
  Saving...
</Button>
```

### Disabled State

- [ ] Disabled button:
  - Shows disabled styling (50% opacity)
  - Has disabled cursor
  - ARIA: `aria-disabled="true"`
  - Cannot receive focus (via disabled attribute)
  - No hover/active effects

```tsx
<Button
  disabled
  aria-disabled="true"
>
  Disabled
</Button>
```

### Active/Pressed State

- [ ] For toggle buttons:
  - Visual indication of pressed state
  - ARIA: `aria-pressed="true/false"`
  - Clear distinction from default state

```tsx
<Button
  aria-pressed={isActive}
  className={isActive ? 'bg-blue-600' : 'bg-gray-200'}
>
  Toggle Me
</Button>
```

---

## Animation & Motion

### Reduced Motion Support

- [ ] Respect `prefers-reduced-motion` media query
- [ ] Animations disabled for users who prefer reduced motion
- [ ] Instant transitions for reduced motion preference
- [ ] No seizure-inducing animations (>3 flashes/sec)

**Implementation:**
```css
@media (prefers-reduced-motion: reduce) {
  button {
    transition: none !important;
    animation: none !important;
  }
}
```

### Animation Performance

- [ ] Animations run at 60fps (no jank)
- [ ] Using `transform` and `opacity` (GPU-accelerated)
- [ ] Duration 150-300ms (not too slow or jarring)
- [ ] Smooth easing: `cubic-bezier(0.4, 0, 0.2, 1)`

---

## Testing Procedures

### Automated Testing

```bash
# Using Axe DevTools
npm install --save-dev @axe-core/react

# Using Lighthouse
# Chrome DevTools > Lighthouse > Accessibility
```

### Manual Testing Checklist

**Keyboard Navigation:**
- [ ] Tab through all buttons (forward)
- [ ] Shift+Tab through all buttons (backward)
- [ ] Enter activates buttons
- [ ] Space activates buttons
- [ ] No keyboard traps

**Screen Reader (NVDA on Windows):**
- [ ] Start NVDA
- [ ] Tab to each button
- [ ] Verify label is announced
- [ ] Verify state is announced (loading, disabled)
- [ ] Activate button with Enter/Space
- [ ] Verify action confirmation

**Visual Testing:**
- [ ] Light mode: All text readable
- [ ] Dark mode: All text readable
- [ ] High contrast mode: Focus ring visible
- [ ] Zoom 200%: No layout issues
- [ ] Mobile 320px: Touch targets 44x44px

**Browser/OS Combinations:**
- [ ] Chrome + Windows
- [ ] Firefox + Windows
- [ ] Safari + macOS
- [ ] Chrome + macOS
- [ ] Safari + iOS
- [ ] Chrome + Android

---

## Compliance Standards

### WCAG 2.1 Level AA

**Required (all buttons must meet):**
- 4.5:1 contrast for text on background
- Keyboard accessible
- Focus visible
- Clear labels
- Touch targets 44x44px

### WCAG 2.1 Level AAA

**Recommended (for premium products):**
- 7:1 contrast for text on background
- Enhanced focus indicators
- Clear visual states
- Reduced motion support

### Section 508

- Matches WCAG 2.1 Level AA requirements
- Government compliance standard

---

## Common Issues & Fixes

### Issue: Focus ring not visible

**Solution:**
```css
button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
  border-radius: inherit;
}
```

### Issue: Color contrast too low

**Solution:**
Check contrast with WebAIM tool, increase color darkness or lightness.

### Issue: Loading state not announced

**Solution:**
Add `aria-busy="true"` and `aria-label="Loading..."`.

### Issue: Icon-only buttons unclear

**Solution:**
Always add `aria-label` to icon-only buttons.

### Issue: Hover effects disappear on mobile

**Solution:**
Use `@media (hover: hover)` for hover-only styles.

---

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE Extension](https://wave.webaim.org/extension/)

