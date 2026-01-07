# Navbar Testing Checklist

## Project: ___________________  Date: __________  Tester: ________________

---

## Mobile Testing (320px - 640px)

### Layout
- [ ] Hamburger menu visible
- [ ] Logo/brand properly sized and aligned
- [ ] No horizontal scrolling
- [ ] Content fits within viewport
- [ ] Padding/margins appropriate for small screens
- [ ] Navigation links not visible on mobile

### Hamburger Menu
- [ ] Hamburger button is 48x48px minimum
- [ ] Animation is smooth (slide-in, fade, rotation)
- [ ] Icon changes (X/Menu) on toggle
- [ ] Menu closes on navigation link click
- [ ] Menu closes on Escape key press
- [ ] Menu closes on back button press

### Mobile Menu
- [ ] Menu expands/collapses smoothly
- [ ] All navigation items visible and readable
- [ ] Menu items are 44px+ tall for touch
- [ ] Spacing between items adequate (8px+)
- [ ] Active link is highlighted correctly
- [ ] No overflow or clipping of text

### Touch Targets
- [ ] All buttons/links are 44x44px minimum
- [ ] Spacing between touch targets (8px+)
- [ ] No accidental touches triggering actions
- [ ] Visual feedback on tap/click

### Typography
- [ ] Base font size is 16px or larger
- [ ] Line height adequate for readability
- [ ] No text overflow or truncation
- [ ] Headings readable on mobile

---

## Tablet Testing (641px - 1024px)

### Layout
- [ ] Proper transition from mobile to tablet styles
- [ ] Navigation items start to appear/expand
- [ ] Logo properly proportioned
- [ ] Hamburger menu behavior appropriate
- [ ] Spacing balanced for medium screens

### Navigation
- [ ] Menu items visibility changes at breakpoint
- [ ] Dropdown menus accessible (if present)
- [ ] Mobile menu still available if needed
- [ ] Desktop menu starts showing on larger tablets

### Content
- [ ] Images scale appropriately
- [ ] Text readable at tablet size
- [ ] Active link highlighting clear
- [ ] Hover states work (if applicable)

### Functionality
- [ ] All interactive elements accessible
- [ ] Form inputs (if any) properly sized
- [ ] Buttons easily tappable
- [ ] No layout breaks between 641px-1024px

---

## Desktop Testing (1025px+)

### Layout
- [ ] Full horizontal navigation visible
- [ ] Hamburger menu hidden on desktop
- [ ] Navigation items properly spaced
- [ ] Logo/brand appropriately sized
- [ ] Content centered and balanced
- [ ] Max-width applied if applicable

### Navigation
- [ ] All nav links visible without menu
- [ ] Dropdown menus work smoothly (if present)
- [ ] Active link clearly indicated
- [ ] Hover states visible and functional
- [ ] Focus states keyboard-accessible

### Spacing & Alignment
- [ ] Items properly aligned vertically
- [ ] Consistent padding/margins
- [ ] White space appropriate
- [ ] No cramped or stretched appearance

### Interactive Elements
- [ ] Buttons have adequate hover effects
- [ ] Links have clear visited/unvisited states
- [ ] Theme toggle works smoothly
- [ ] No missing functionality

---

## Responsive Design Rules

### Breakpoint Testing
- [ ] Mobile breakpoint (320px) - single column
- [ ] Tablet breakpoint (640px) - transitions smoothly
- [ ] Desktop breakpoint (1024px) - full horizontal
- [ ] Large breakpoint (1440px) - proper max-width

### Layout Flow
- [ ] Mobile-first approach maintained
- [ ] CSS media queries working correctly
- [ ] Flexbox/Grid layouts responsive
- [ ] No hardcoded widths causing overflow
- [ ] Padding/margins use relative units

### No Overflow Issues
- [ ] No horizontal scrolling on any screen
- [ ] All content fits within viewport
- [ ] Images don't cause overflow
- [ ] Text wraps properly
- [ ] Dropdowns fit on screen

---

## Theme/Dark Mode Testing

### Light Mode
- [ ] Colors clearly visible and readable
- [ ] All text has sufficient contrast
- [ ] Images display properly
- [ ] Backgrounds appropriate

### Dark Mode
- [ ] Toggle button works correctly
- [ ] Dark colors applied to all elements
- [ ] Text remains readable (WCAG AA minimum)
- [ ] No flash on toggle
- [ ] Images visible in dark mode
- [ ] Consistent theming throughout navbar

### System Preference
- [ ] System dark mode preference detected
- [ ] User choice persists across refreshes
- [ ] No flash on page load
- [ ] Respects prefers-color-scheme

---

## Accessibility Testing

### Keyboard Navigation
- [ ] Tab through all elements in logical order
- [ ] Focus indicator visible on every element
- [ ] Hamburger button focusable
- [ ] All links and buttons reachable via Tab
- [ ] Escape key closes menu
- [ ] Enter/Space activates buttons

### Screen Reader
- [ ] Navigation announced correctly
- [ ] Active page indicated (aria-current)
- [ ] Menu state changes announced
- [ ] Hamburger button has aria-label
- [ ] aria-expanded status updated
- [ ] Links have descriptive text (not "click here")

### Visual Accessibility
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] Not relying on color alone for state
- [ ] Active links clearly indicated (not just color)
- [ ] Focus states highly visible
- [ ] Text scales properly at 200% zoom

### Touch & Mobile
- [ ] Touch targets 44x48px minimum
- [ ] 8px spacing between targets
- [ ] No hover-only content
- [ ] Readable on mobile without zoom
- [ ] Works with keyboard (no touch required)

---

## Animation & Performance

### Animations
- [ ] Menu open/close animation smooth
- [ ] No jank or stuttering
- [ ] Animations respect prefers-reduced-motion
- [ ] Hamburger icon animation smooth
- [ ] Transitions are performant

### Performance
- [ ] Navbar loads quickly
- [ ] No layout shifts (CLS < 0.1)
- [ ] Smooth scrolling (60 fps)
- [ ] No excessive re-renders
- [ ] Lighthouse performance good

### Scroll Effects
- [ ] Sticky navbar works correctly
- [ ] Scroll blur/shadow effect smooth
- [ ] No performance issues on scroll
- [ ] Mobile menu behaves correctly on scroll

---

## Cross-Browser Testing

### Desktop Browsers
- [ ] Chrome (latest) - All features work
- [ ] Firefox (latest) - Styling correct
- [ ] Safari (latest) - Layout intact
- [ ] Edge (latest) - Consistent rendering

### Mobile Browsers
- [ ] Safari iOS - Touch targets working
- [ ] Chrome Android - Menu animation smooth
- [ ] Samsung Internet - Colors correct
- [ ] Firefox Mobile - Navigation functional

---

## Special Cases

### Long Titles/Text
- [ ] Brand name truncates/wraps appropriately
- [ ] Long nav items don't break layout
- [ ] Text doesn't overlap other elements

### Many Navigation Items
- [ ] All items fit without excessive wrapping
- [ ] Submenu structure clear (if applicable)
- [ ] No items hidden unintentionally

### Authentication States
- [ ] User profile menu (if applicable) works
- [ ] Login/logout buttons properly styled
- [ ] User info displays correctly

### Search Bar (if applicable)
- [ ] Search input properly sized on mobile
- [ ] Search button accessible on all screens
- [ ] Results overlay doesn't break navbar

---

## Responsive Features Verification

- [ ] Hamburger menu hides on desktop (lg:hidden)
- [ ] Desktop nav hidden on mobile (hidden lg:flex)
- [ ] Responsive font sizes
- [ ] Responsive padding/margins
- [ ] Responsive gap/spacing
- [ ] Responsive logo visibility (text hidden sm:inline)
- [ ] Responsive grid/flex layouts

---

## Common Issues Checklist

### Mobile Issues
- [ ] Navbar doesn't collapse properly
- [ ] Menu items overflow on scroll
- [ ] Hamburger icon not visible
- [ ] Navigation links not clickable
- [ ] Mobile menu doesn't close

### Tablet Issues
- [ ] Layout breaks between mobile and tablet
- [ ] Wrong items visible at this breakpoint
- [ ] Spacing inconsistent
- [ ] Menu behavior unexpected

### Desktop Issues
- [ ] Hamburger visible on desktop
- [ ] Navigation items wrap incorrectly
- [ ] Dropdowns cut off at screen edge
- [ ] Excessive whitespace

### Theme Issues
- [ ] Colors not switching properly
- [ ] Flash on theme toggle
- [ ] Dark mode text unreadable
- [ ] System preference not respected

---

## Sign-Off

### Overall Assessment
- [ ] All critical issues resolved
- [ ] No blockers remaining
- [ ] Responsive on all breakpoints
- [ ] Accessible for keyboard/screen reader
- [ ] Performance acceptable
- [ ] Dark mode working

### Device Testing Summary

**Mobile (tested at):**
- [ ] 320px (iPhone SE)
- [ ] 390px (iPhone 14)
- [ ] 430px (iPhone 14 Pro Max)
- [ ] 360px (Android common)

**Tablet (tested at):**
- [ ] 768px (iPad)
- [ ] 1024px (iPad Pro)
- [ ] 640px (Galaxy Tab)

**Desktop (tested at):**
- [ ] 1280px
- [ ] 1440px
- [ ] 1920px
- [ ] 2560px (4K)

### Browser Testing Summary
- [ ] Chrome: ✓ / ✗
- [ ] Firefox: ✓ / ✗
- [ ] Safari: ✓ / ✗
- [ ] Edge: ✓ / ✗
- [ ] Mobile Safari: ✓ / ✗
- [ ] Mobile Chrome: ✓ / ✗

### Sign-Off
- **Tester Name:** _____________________________
- **Date:** _____________________________
- **Status:** [ ] Approved  [ ] Needs Work
- **Issues Resolved:** _____________________________

---

## Issues Found & Fixes Applied

| Issue | Severity | Breakpoint | Status | Fix Applied | Date Fixed |
|-------|----------|-----------|--------|-------------|-----------|
|       |          |           |        |             |           |
|       |          |           |        |             |           |
|       |          |           |        |             |           |
|       |          |           |        |             |           |
|       |          |           |        |             |           |

---

## Notes & Observations

_Use this space for additional observations, recommendations, or follow-up items:_

____________________________________________________________________________

____________________________________________________________________________

____________________________________________________________________________

____________________________________________________________________________

____________________________________________________________________________
