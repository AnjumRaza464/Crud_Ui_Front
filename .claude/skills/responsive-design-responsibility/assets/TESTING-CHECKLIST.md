# Responsive Design Testing Checklist

## Project: ________________________  Date: ________  Tester: ____________

---

## Mobile Testing (320px - 480px)

### Layout & Structure
- [ ] Single column layout on mobile
- [ ] No horizontal scrolling
- [ ] Content fits viewport width
- [ ] Proper padding/margins on small screens
- [ ] Navigation menu is mobile-friendly (hamburger/toggle)

### Typography
- [ ] Base font size is 16px or larger
- [ ] Line height is adequate (1.5+ minimum)
- [ ] Headings readable at mobile size
- [ ] No text overflow or truncation issues
- [ ] Letter spacing appropriate

### Images & Media
- [ ] Images scale down proportionally
- [ ] Images don't distort aspect ratio
- [ ] Alt text present on all images
- [ ] Videos responsive and playable
- [ ] No unnecessary high-res images

### Interactive Elements
- [ ] Buttons are 44x44px minimum
- [ ] Links are touch-friendly (min 44px height)
- [ ] Spacing between tap targets (8px+)
- [ ] Form inputs are touch-friendly
- [ ] No accidental touch triggers

### Specific Components
- [ ] Forms stack vertically
- [ ] Modals/popups fit within viewport
- [ ] Dropdown menus accessible on touch
- [ ] Carousel/sliders work on mobile
- [ ] Side panels toggle properly

---

## Tablet Testing (481px - 768px)

### Layout & Structure
- [ ] Two-column or flexible layout
- [ ] Navigation adapts properly
- [ ] Sidebars stack or merge as needed
- [ ] No odd spacing or alignment issues
- [ ] Content centered appropriately

### Typography
- [ ] Font sizes scaled appropriately
- [ ] Line heights optimized for readability
- [ ] Heading hierarchy maintained
- [ ] No overflow or wrapping issues
- [ ] Contrast meets accessibility standards

### Images & Media
- [ ] Images scale correctly at this size
- [ ] Aspect ratios maintained
- [ ] High-quality on higher DPI devices
- [ ] Lazy loading works properly
- [ ] Image galleries responsive

### Forms & Input
- [ ] Form labels visible with inputs
- [ ] Multi-column forms work
- [ ] Input fields sized appropriately
- [ ] Dropdowns accessible
- [ ] Form spacing comfortable

### Navigation
- [ ] Primary navigation visible/accessible
- [ ] Mobile menu transitions work
- [ ] Breadcrumbs functional if present
- [ ] Pagination controls visible
- [ ] Search functionality accessible

---

## Desktop Testing (769px - 1024px)

### Layout & Structure
- [ ] Multi-column layouts display correctly
- [ ] Sidebars display properly
- [ ] Full navigation visible
- [ ] Content well-distributed
- [ ] No excessive whitespace

### Typography
- [ ] Heading sizes appropriate for desktop
- [ ] Line length readable (50-80 characters)
- [ ] Reading experience comfortable
- [ ] Proper hierarchy and emphasis
- [ ] Code blocks properly formatted

### Images & Media
- [ ] Images at full quality
- [ ] Hover effects work
- [ ] Image galleries/carousels functional
- [ ] Video embeds responsive
- [ ] Background images display correctly

### Interactive Elements
- [ ] Hover states visible and clear
- [ ] Focus states visible for keyboard nav
- [ ] Dropdowns expand/collapse properly
- [ ] Tooltips display correctly
- [ ] Animations smooth (60 fps)

### Desktop Features
- [ ] Desktop-specific navigation works
- [ ] Sidebar functionality optimal
- [ ] Nested menus work
- [ ] Desktop widgets functional
- [ ] Multi-panel layouts balanced

---

## Large Display Testing (1025px+)

### Layout & Structure
- [ ] Max-width constraints applied
- [ ] Content doesn't stretch excessively
- [ ] Proper use of whitespace
- [ ] Layout balanced at large sizes
- [ ] Readability maintained

### Typography
- [ ] Font sizes appropriate for distance
- [ ] Line length manageable
- [ ] No excessive letter spacing
- [ ] Heading hierarchy clear
- [ ] Proper text alignment

### Content Distribution
- [ ] Multi-column layouts stable
- [ ] Sidebar widths reasonable
- [ ] Content not too wide to read
- [ ] Navigation accessible
- [ ] Footer properly spaced

### Performance
- [ ] Page loads quickly
- [ ] No layout shift with large images
- [ ] Animations perform well
- [ ] No unnecessary resources loaded
- [ ] Scrolling smooth and responsive

---

## Cross-Browser Testing

### Chrome (Desktop & Mobile)
- [ ] Layout renders correctly
- [ ] CSS effects work
- [ ] JavaScript functions properly
- [ ] Images display correctly
- [ ] Forms submit successfully

### Firefox (Desktop & Mobile)
- [ ] Layout renders correctly
- [ ] Media queries work
- [ ] WebFonts load properly
- [ ] No vendor prefix issues
- [ ] Performance acceptable

### Safari (Desktop & iOS)
- [ ] Layout responsive
- [ ] iOS viewport meta tag working
- [ ] Safe areas respected (notch, home bar)
- [ ] Font rendering clear
- [ ] Touch interactions work

### Edge (Desktop)
- [ ] CSS Grid/Flexbox work
- [ ] Animations smooth
- [ ] Form validation works
- [ ] Responsive images display
- [ ] No rendering glitches

### Samsung Internet (Android)
- [ ] Layout responsive
- [ ] Touch targets accessible
- [ ] Images optimize for screen
- [ ] Navigation functional
- [ ] Performance acceptable

---

## Orientation Testing

### Portrait Mode
- [ ] Content readable
- [ ] Navigation accessible
- [ ] Keyboard doesn't cover input
- [ ] Layout optimal for height
- [ ] Scrolling smooth

### Landscape Mode
- [ ] Content fits horizontally
- [ ] No horizontal scrolling
- [ ] Layout adapts properly
- [ ] Navigation still functional
- [ ] Readability maintained

---

## Touch Device Testing

### Touch Interactions
- [ ] All buttons tappable (44x44px+)
- [ ] Accurate tap targeting
- [ ] No accidental triggers
- [ ] Double-tap zoom works as expected
- [ ] Pinch-zoom functional

### Gestures
- [ ] Swipe works for carousels
- [ ] Long-press activates context menu
- [ ] Scroll momentum works
- [ ] Pull-to-refresh (if applicable)
- [ ] Drag-and-drop functional

### Keyboard (for devices with keyboard)
- [ ] Tab navigation works
- [ ] Focus visible on all elements
- [ ] Form submission with keyboard
- [ ] Escape closes modals
- [ ] Enter activates buttons

---

## Accessibility Testing

### Keyboard Navigation
- [ ] Tab order logical
- [ ] Focus indicator visible
- [ ] No keyboard traps
- [ ] All functionality keyboard accessible
- [ ] Escape key works

### Color & Contrast
- [ ] Text contrast meets WCAG AA
- [ ] Not relying on color alone
- [ ] Links distinguishable from text
- [ ] Focus states visible
- [ ] Dark mode rendering correct

### Screen Reader Testing
- [ ] Headings properly marked (H1, H2, etc.)
- [ ] Images have alt text
- [ ] Form labels associated with inputs
- [ ] Links have descriptive text
- [ ] Lists properly structured

### Zoom & Text Scaling
- [ ] Page readable at 200% zoom
- [ ] Text can scale without issues
- [ ] Layout stable with text resize
- [ ] No content cutoff
- [ ] Navigation accessible zoomed

---

## Performance Testing

### Page Speed
- [ ] Load time < 3 seconds on 4G
- [ ] First Contentful Paint (FCP) < 1.8s
- [ ] Largest Contentful Paint (LCP) < 2.5s
- [ ] Cumulative Layout Shift (CLS) < 0.1

### Network Conditions
- [ ] Test on Slow 4G
- [ ] Test on Fast 3G
- [ ] Test offline (service worker)
- [ ] Images lazy load properly
- [ ] CSS/JS bundled efficiently

### Visual Stability
- [ ] No layout shift during loading
- [ ] Images load with placeholder
- [ ] Web fonts don't cause FOUT
- [ ] Animations smooth on mobile
- [ ] Scrolling jank-free

---

## Device-Specific Testing

### iPhone Testing
- [ ] Viewport meta tag correct
- [ ] Safe areas respected
- [ ] Notch handling proper
- [ ] Home indicator not covered
- [ ] Input doesn't trigger zoom

### Android Testing
- [ ] Status bar visibility
- [ ] Navigation bar handling
- [ ] Screen orientation works
- [ ] Multiple device sizes tested
- [ ] Touch feedback immediate

### Tablet Testing
- [ ] Split-view/multitasking works
- [ ] Proper use of screen real estate
- [ ] Orientation switching smooth
- [ ] Stylus input supported (if applicable)
- [ ] Landscape layout optimized

---

## Common Issue Verification

### Layout Issues
- [ ] No horizontal scrolling on mobile
- [ ] No overflow:hidden surprises
- [ ] Margins/padding consistent
- [ ] Columns align properly
- [ ] Grid/Flexbox working

### Typography Issues
- [ ] No unreadable text on small screens
- [ ] Font fallbacks working
- [ ] Web fonts load properly
- [ ] Line breaks appropriate
- [ ] Hyphenation works

### Image Issues
- [ ] Responsive images using srcset
- [ ] No distorted aspect ratios
- [ ] Proper object-fit usage
- [ ] Lazy loading implemented
- [ ] Alt text meaningful

### Form Issues
- [ ] Touch-friendly input fields
- [ ] Labels associated with inputs
- [ ] Validation messages clear
- [ ] Error states visible
- [ ] Success states clear

---

## Final Sign-Off

### Overall Assessment
- [ ] All critical issues fixed
- [ ] No blocker issues remain
- [ ] Performance acceptable
- [ ] Accessibility requirements met
- [ ] Cross-browser testing complete

### Sign-Off
- **Tester Name:** _____________________
- **Date:** _____________________
- **Status:** [ ] Approved  [ ] Needs Work
- **Comments:** ___________________________________________________________________

---

## Issues Found & Fixes Applied

| Issue | Severity | Breakpoint | Status | Fix Applied |
|-------|----------|-----------|--------|-------------|
|       |          |           |        |             |
|       |          |           |        |             |
|       |          |           |        |             |
|       |          |           |        |             |
|       |          |           |        |             |

---

**Notes:**

_Use this space for additional observations, recommendations, or follow-up items:_

____________________________________________________________________________

____________________________________________________________________________

____________________________________________________________________________
