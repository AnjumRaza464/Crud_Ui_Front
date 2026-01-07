# Dashboard UI Testing Checklist

## Responsive Design

- [ ] Mobile (320px-640px): Single column, sidebar hidden, hamburger menu
- [ ] Tablet (641px-1024px): Sidebar toggleable, two-column layout
- [ ] Desktop (1025px-1440px): Full sidebar visible, multi-column
- [ ] Large (1441px+): Max-width containers, optimized spacing
- [ ] No horizontal scrolling on any breakpoint
- [ ] Images scale properly on all sizes

## Navbar Testing

- [ ] Fixed/sticky positioning works
- [ ] Logo displays correctly on all breakpoints
- [ ] Search bar appears/hides at appropriate breakpoints
- [ ] Notifications dropdown functions
- [ ] User profile dropdown opens/closes
- [ ] Theme toggle switches modes
- [ ] All interactive elements keyboard accessible

## Sidebar Testing

- [ ] Collapses on mobile screens
- [ ] Toggles smoothly with animation
- [ ] Navigation links highlight active page
- [ ] Sidebar scrolls independently
- [ ] Submenu sections expand/collapse (if applicable)
- [ ] Focus visible on all links

## Layout Testing

- [ ] Content grid changes columns at breakpoints
- [ ] Cards responsive and don't overflow
- [ ] Tables scrollable on mobile
- [ ] Forms stack on mobile, multi-column on desktop
- [ ] Adequate padding/margins on all sizes

## Dark Mode Testing

- [ ] Toggle button works
- [ ] All colors update in dark mode
- [ ] Text readable in both modes
- [ ] No flash on toggle
- [ ] System preference detected
- [ ] Preference persists across sessions

## Component Testing

### Stat Cards
- [ ] Display value, label, trend
- [ ] Icon position correct
- [ ] Responsive on all breakpoints
- [ ] Hover effect visible

### Data Tables
- [ ] Headers sticky or visible
- [ ] Rows alternate colors for readability
- [ ] Responsive on mobile (card view)
- [ ] Sorting works (if implemented)
- [ ] Pagination functions

### Forms
- [ ] Labels associated with inputs
- [ ] Validation messages display
- [ ] Submit button responds
- [ ] Disabled states visible
- [ ] Required field indicators clear

### Dropdowns/Modals
- [ ] Close on outside click
- [ ] Close on Escape key
- [ ] Focus trapped inside
- [ ] Overlay displays
- [ ] Smooth animations

## Accessibility

### Keyboard Navigation
- [ ] Tab order logical
- [ ] Focus visible everywhere
- [ ] All buttons keyboard accessible
- [ ] Escape closes modals/dropdowns
- [ ] No keyboard traps

### Screen Reader
- [ ] Navigation announces correctly
- [ ] Active pages announced
- [ ] Icons have aria-labels
- [ ] Form errors announced
- [ ] Empty states described

### Visual
- [ ] Color contrast > 4.5:1
- [ ] Not relying on color alone
- [ ] Focus indicators obvious
- [ ] Text readable at 200% zoom

## Performance

- [ ] Lighthouse score > 90
- [ ] No layout shifts (CLS < 0.1)
- [ ] Load time < 2 seconds
- [ ] Smooth scrolling (60 fps)
- [ ] Images optimized

## Cross-Browser

- [ ] Chrome: All features work
- [ ] Firefox: Layout correct
- [ ] Safari: Styling intact
- [ ] Edge: Rendering consistent
- [ ] Mobile browsers: Touch friendly

## Touch & Mobile

- [ ] All buttons 44px+
- [ ] Adequate spacing between targets
- [ ] No hover-only content
- [ ] Swipe gestures work (if applicable)
- [ ] Touch feedback immediate

## Sign-Off

**Date:** _____________
**Tester:** _____________
**Status:** [ ] Pass [ ] Fail

**Issues Found:**

| Issue | Severity | Component | Status |
|-------|----------|-----------|--------|
|       |          |           |        |
|       |          |           |        |
