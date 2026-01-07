# Testing Animations

## Table of Contents
- Visual Regression Testing
- Animation Timing Tests
- Accessibility Testing
- Performance Testing
- Manual Testing

## Visual Regression Testing

### With Playwright

```bash
npm install -D @playwright/test
```

```typescript
// tests/animation.spec.ts
import { test, expect } from '@playwright/test';

test('modal animation', async ({ page }) => {
  await page.goto('/modal-example');

  // Take snapshot of closed modal
  await expect(page).toHaveScreenshot('modal-closed.png');

  // Open modal
  await page.click('button:has-text("Open Modal")');

  // Wait for animation to complete
  await page.waitForTimeout(400);

  // Take snapshot of open modal
  await expect(page).toHaveScreenshot('modal-open.png');
});
```

### With Percy

```bash
npm install -D @percy/cli @percy/playwright
```

```typescript
import percySnapshot from '@percy/playwright';

test('card animation', async ({ page }) => {
  await page.goto('/cards');
  await percySnapshot(page, 'cards-initial');

  // Trigger hover animation
  await page.hover('.card');
  await percySnapshot(page, 'cards-hover');
});
```

## Animation Timing Tests

### Test Animation Duration

```typescript
// tests/animation-timing.spec.ts
import { test, expect } from '@playwright/test';

test('fade-in animation completes in correct time', async ({ page }) => {
  await page.goto('/fade-in-example');

  const element = page.locator('[data-testid="animated-box"]');

  // Element should be hidden initially
  expect(await element.evaluate(el => getComputedStyle(el).opacity)).toBe('0');

  // After animation duration + buffer
  await page.waitForTimeout(350); // 300ms animation + 50ms buffer

  // Element should be visible
  expect(await element.evaluate(el => getComputedStyle(el).opacity)).toBe('1');
});
```

### Test Stagger Animation Order

```typescript
test('stagger animation animates items in order', async ({ page }) => {
  await page.goto('/stagger-list');

  const items = page.locator('[data-testid="stagger-item"]');

  for (let i = 0; i < (await items.count()); i++) {
    const item = items.nth(i);

    // Calculate expected animation start time
    const expectedDelay = i * 100; // 100ms stagger

    // Wait until animation should have started
    await page.waitForTimeout(expectedDelay + 50);

    // Check if opacity changed from 0 to 1
    const opacity = await item.evaluate(el => getComputedStyle(el).opacity);
    expect(parseFloat(opacity)).toBeGreaterThan(0);
  }
});
```

## Accessibility Testing

### Test Reduced Motion Support

```typescript
test('respects prefers-reduced-motion', async ({ browser }) => {
  const context = await browser.createBrowserContext({
    reducedMotion: 'reduce',
  });

  const page = await context.newPage();
  await page.goto('/animations');

  // With reduced motion, animation duration should be minimal
  const element = page.locator('[data-testid="animated"]');

  const startTime = Date.now();
  await page.waitForSelector('[data-testid="animated"][data-visible="true"]');
  const duration = Date.now() - startTime;

  // Should complete very quickly (< 50ms)
  expect(duration).toBeLessThan(50);
});
```

### Test Screen Reader Announcements

```typescript
test('announces loading state to screen readers', async ({ page }) => {
  await page.goto('/loading-example');

  // Trigger loading
  await page.click('button:has-text("Load")');

  // Check for screen reader announcement
  const announcement = page.locator('[role="status"]');
  expect(await announcement.textContent()).toContain('Loading');

  // Wait for completion
  await page.waitForSelector('[role="status"]:has-text("Complete")');
  expect(await announcement.textContent()).toContain('Complete');
});
```

### Test Keyboard Navigation

```typescript
test('keyboard navigation works with animations', async ({ page }) => {
  await page.goto('/interactive-components');

  // Tab to button
  await page.press('body', 'Tab');

  // Check focus is visible
  const focused = await page.evaluate(() => {
    return document.activeElement?.className || '';
  });
  expect(focused).toContain('focus');

  // Enter should trigger animation
  await page.press('body', 'Enter');
  await page.waitForTimeout(300); // Wait for animation

  // Verify animation completed
  const element = page.locator('[data-testid="animated"]');
  expect(await element.evaluate(el => getComputedStyle(el).opacity)).toBe('1');
});
```

## Performance Testing

### Test Animation FPS

```typescript
// tests/animation-fps.spec.ts
import { test } from '@playwright/test';

test('animation runs at 60fps', async ({ page }) => {
  await page.goto('/smooth-animation');

  const fps = await page.evaluate(() => {
    return new Promise<number>(resolve => {
      let frameCount = 0;
      let startTime = performance.now();

      function countFrames() {
        frameCount++;
        const elapsed = performance.now() - startTime;

        if (elapsed >= 1000) { // Measure for 1 second
          resolve(frameCount);
        } else {
          requestAnimationFrame(countFrames);
        }
      }

      requestAnimationFrame(countFrames);
    });
  });

  // Should be close to 60 FPS (allow 10% variance)
  expect(fps).toBeGreaterThan(54);
});
```

### Test Core Web Vitals Impact

```typescript
import { getCLS, getFID, getLCP } from 'web-vitals';

test('animations do not impact Core Web Vitals', () => {
  const vitals = {
    cls: 0,
    fid: 0,
    lcp: 0,
  };

  getCLS(metric => {
    vitals.cls = metric.value;
  });

  getFID(metric => {
    vitals.fid = metric.value;
  });

  getLCP(metric => {
    vitals.lcp = metric.value;
  });

  // CLS should be < 0.1
  expect(vitals.cls).toBeLessThan(0.1);

  // FID should be < 100ms
  expect(vitals.fid).toBeLessThan(100);

  // LCP should be < 2.5s
  expect(vitals.lcp).toBeLessThan(2500);
});
```

## Manual Testing Checklist

### Visual Testing
- [ ] Animation looks smooth on desktop
- [ ] Animation looks smooth on mobile
- [ ] Animation looks smooth on low-end devices
- [ ] No jank or frame drops
- [ ] Colors and contrast are maintained
- [ ] Animation doesn't break layout

### Accessibility Testing
- [ ] Reduced motion preference respected
- [ ] Screen reader announcements present
- [ ] Keyboard navigation works
- [ ] Focus is always visible
- [ ] No flashing/strobing (< 3 Hz)
- [ ] Animation doesn't interfere with content

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Device Testing
- [ ] Desktop (1920x1080, 2560x1440)
- [ ] Tablet (iPad, Android tablet)
- [ ] Mobile (iPhone, Android phone)
- [ ] Low-end devices
- [ ] High-end devices

### Network Testing
- [ ] 4G
- [ ] 3G
- [ ] Slow 4G (DevTools throttling)
- [ ] Offline

## Unit Testing Animations

### Test Component Renders with Animation

```typescript
import { render } from '@testing-library/react';
import { motion } from 'framer-motion';

test('animated component renders', () => {
  const { container } = render(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      Content
    </motion.div>
  );

  expect(container.firstChild).toBeInTheDocument();
});
```

### Test Animation Props

```typescript
test('animation props applied correctly', () => {
  const { container } = render(
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      data-testid="animated"
    />
  );

  const element = container.querySelector('[data-testid="animated"]');
  expect(element).toHaveAttribute('data-testid', 'animated');
});
```

## Integration Testing

### Test Animation Sequence

```typescript
test('modal open/close animation sequence', async ({ page }) => {
  await page.goto('/modal');

  const modal = page.locator('[data-testid="modal"]');
  const backdrop = page.locator('[data-testid="backdrop"]');

  // Initially hidden
  expect(await modal.evaluate(el => getComputedStyle(el).opacity)).toBe('0');

  // Open modal
  await page.click('button:has-text("Open")');
  await page.waitForTimeout(350); // Wait for animation

  // Should be visible
  expect(await modal.evaluate(el => getComputedStyle(el).opacity)).toBe('1');

  // Close modal
  await page.click('button:has-text("Close")');
  await page.waitForTimeout(300); // Wait for animation

  // Should be hidden again
  expect(await modal.evaluate(el => getComputedStyle(el).opacity)).toBe('0');
});
```

## Debugging Animations

### Chrome DevTools Animation Inspector

1. Open DevTools (F12)
2. Go to Animations tab
3. Reload page
4. Scroll through animations
5. Play/pause/slow down animations

### React DevTools Profiler

```tsx
import { Profiler } from 'react';

<Profiler id="animations" onRender={console.log}>
  <AnimatedComponents />
</Profiler>
```

### Performance Auditing

```typescript
// Log animation performance
performance.mark('animation-start');
// Animation runs...
performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');

const measure = performance.getEntriesByName('animation')[0];
console.log(`Animation: ${measure.duration}ms`);
```
