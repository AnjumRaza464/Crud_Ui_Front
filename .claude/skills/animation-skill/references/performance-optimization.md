# Animation Performance Optimization

## Table of Contents
- GPU Acceleration
- Optimal Animation Properties
- Performance Metrics
- Measuring Performance
- Common Performance Issues

## GPU Acceleration

### What Gets GPU Accelerated

**GPU-accelerated properties:**
- `transform` (translate, scale, rotate, skew)
- `opacity`

**Properties that don't accelerate:**
- `width`, `height`
- `top`, `left`, `right`, `bottom`
- `padding`, `margin`
- `background-color`, `color`

### Using will-change

```css
.animated-element {
  will-change: transform, opacity;
}

/* Use sparingly - has memory cost */
.not-all {
  will-change: auto; /* Reset when done */
}
```

### Enabling GPU Acceleration

```tsx
import { motion } from 'framer-motion';

// GOOD: Uses GPU-accelerated transforms
export default function GPUAccelerated() {
  return (
    <motion.div
      animate={{ x: 100, y: 50, scale: 1.2, opacity: 0.8 }}
      transition={{ duration: 0.5 }}
      className="will-change-transform"
    >
      Smooth animation
    </motion.div>
  );
}

// BAD: Not GPU accelerated - janky
export default function NotAccelerated() {
  return (
    <motion.div
      animate={{ width: 200, height: 200, top: 50 }}
      transition={{ duration: 0.5 }}
    >
      Choppy animation
    </motion.div>
  );
}
```

## Optimal Animation Properties

### Position Changes

```tsx
// GOOD: Use transform
<motion.div animate={{ x: 100 }} />

// BAD: Use left/top
<motion.div animate={{ left: 100 }} style={{ position: 'relative' }} />
```

### Size Changes

```tsx
// GOOD: Scale (GPU accelerated)
<motion.div animate={{ scale: 1.5 }} />

// BAD: Width/height (causes reflow)
<motion.div animate={{ width: 150 }} />
```

### Visibility

```tsx
// GOOD: Opacity (GPU accelerated)
<motion.div animate={{ opacity: 0 }} />

// BAD: display (triggers reflow)
<motion.div animate={{ display: 'none' }} />
```

### Complete Property Map

| Task | Preferred | Avoid |
|------|-----------|-------|
| Move element | `transform: translateX()` | `left`, `margin-left` |
| Scale element | `transform: scale()` | `width`, `height` |
| Rotate element | `transform: rotate()` | CSS rotation |
| Fade element | `opacity` | `display: none` |
| Show/hide | `opacity` + `pointer-events` | `display` |

## Performance Metrics

### Core Web Vitals Impact

```tsx
// Track animation impact on Core Web Vitals
export function logWebVitals(metric) {
  console.log(`${metric.name}: ${metric.value}ms`);

  if (metric.name === 'CLS') {
    // CLS should be < 0.1 (animations can cause shifts!)
    console.warn('Cumulative Layout Shift detected');
  }

  if (metric.name === 'FID' && metric.value > 100) {
    // FID should be < 100ms
    console.warn('First Input Delay too high');
  }
}
```

### Frame Rate

```tsx
// Monitor FPS
export function measureFPS() {
  let lastTime = performance.now();
  let frames = 0;

  function measureFrame() {
    frames++;
    const currentTime = performance.now();

    if (currentTime >= lastTime + 1000) {
      console.log(`FPS: ${frames}`);
      frames = 0;
      lastTime = currentTime;
    }

    requestAnimationFrame(measureFrame);
  }

  requestAnimationFrame(measureFrame);
}
```

## Measuring Performance

### DevTools Performance Tab

```typescript
// Mark animation start/end
performance.mark('animation-start');

// Run animation...

performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');

const measure = performance.getEntriesByName('animation')[0];
console.log(`Animation took ${measure.duration}ms`);
```

### React DevTools Profiler

```tsx
// Wrap component to profile
import { Profiler } from 'react';

<Profiler id="animated-list" onRender={(id, phase, actualDuration) => {
  console.log(`${id} (${phase}) took ${actualDuration}ms`);
}}>
  <AnimatedList />
</Profiler>
```

### Check for Layout Thrashing

```tsx
// BAD: Layout thrashing (multiple reflows)
export default function BadAnimation() {
  const [box, setBox] = useState(null);

  const handleClick = () => {
    // Read - triggers reflow
    const width = box.offsetWidth;
    // Write - triggers reflow
    box.style.width = width + 10 + 'px';
    // Read - another reflow!
    const height = box.offsetHeight;
    // Write - another reflow!
    box.style.height = height + 10 + 'px';
  };

  return <div ref={setBox} onClick={handleClick} />;
}

// GOOD: Batch reads and writes
export default function GoodAnimation() {
  const boxRef = useRef(null);

  const handleClick = () => {
    // Batch all reads first
    const width = boxRef.current.offsetWidth;
    const height = boxRef.current.offsetHeight;

    // Then batch all writes
    boxRef.current.style.width = width + 10 + 'px';
    boxRef.current.style.height = height + 10 + 'px';
  };

  return <div ref={boxRef} onClick={handleClick} />;
}
```

## Common Performance Issues

### Issue 1: Too Many Animated Elements

```tsx
// BAD: 1000 animated items
{items.map(item => (
  <motion.div
    key={item.id}
    animate={{ rotate: 360 }}
    transition={{ duration: 2, repeat: Infinity }}
  />
))}

// GOOD: Use CSS animation for repetitive, simple animations
{items.map(item => (
  <div
    key={item.id}
    className="animate-spin"
  />
))}
```

### Issue 2: Unnecessary Re-renders

```tsx
// BAD: Component re-renders on every frame
export default function BadAnimation() {
  const [counter, setCounter] = useState(0);

  return (
    <motion.div
      animate={{ rotate: counter }}
      onAnimationFrame={() => setCounter(c => c + 1)}
    />
  );
}

// GOOD: Let Framer Motion handle it
export default function GoodAnimation() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity }}
    />
  );
}
```

### Issue 3: Animating Non-GPU Properties

```tsx
// BAD: Animates multiple properties, some not GPU accelerated
animate={{
  width: 200,           // Reflow!
  height: 100,          // Reflow!
  backgroundColor: 'blue', // Repaint!
  x: 50,                // OK
  opacity: 0.5,         // OK
}}

// GOOD: Use separate elements or CSS
<motion.div animate={{ x: 50, opacity: 0.5 }} />
<motion.div
  className="bg-blue-500"
  animate={{ width: 200, height: 100 }}
/>
```

### Issue 4: Debouncing Scroll Events

```tsx
import { useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function OptimizedScroll() {
  const { scrollY } = useScroll();
  const [throttledScrollY, setThrottledScrollY] = useState(0);

  useEffect(() => {
    let lastTime = 0;

    const unsubscribe = scrollY.onChange(latest => {
      const now = Date.now();
      if (now - lastTime >= 16) { // ~60fps
        setThrottledScrollY(latest);
        lastTime = now;
      }
    });

    return unsubscribe;
  }, [scrollY]);

  const y = useTransform(throttledScrollY, [0, 500], [0, 100]);

  return <motion.div style={{ y }} />;
}
```

## Performance Optimization Checklist

- [ ] Use GPU-accelerated properties (transform, opacity)
- [ ] Avoid animating layout properties (width, height, top, left)
- [ ] Add `will-change` to frequently animated elements
- [ ] Limit number of simultaneously animated elements
- [ ] Use CSS animations for simple, repetitive animations
- [ ] Debounce/throttle scroll-based animations
- [ ] Profile with DevTools Performance tab
- [ ] Measure Core Web Vitals impact
- [ ] Test on low-end devices
- [ ] Monitor FPS during animations
- [ ] Batch DOM reads and writes
- [ ] Consider animation complexity vs. benefit
- [ ] Use `AnimatePresence` for proper cleanup
- [ ] Test performance on mobile networks
- [ ] Lazy load animation libraries if possible

## Optimization Tools

### Web Vitals Library

```bash
npm install web-vitals
```

```tsx
import { getCLS, getFID, getLCP } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getLCP(console.log);
```

### Lighthouse Audit

Use Chrome DevTools → Lighthouse to audit:
- Performance score
- LCP (Largest Contentful Paint)
- CLS (Cumulative Layout Shift)
- FID (First Input Delay)
