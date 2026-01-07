# Performance Optimization

## Core Web Vitals

### Largest Contentful Paint (LCP)
Time when the largest content element becomes visible. Target: < 2.5s

### First Input Delay (FID)
Response time to first user interaction. Target: < 100ms

### Cumulative Layout Shift (CLS)
Visual stability during page load. Target: < 0.1

## Image Optimization

### Use next/image

```tsx
import Image from 'next/image';

export default function Hero() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero image"
      width={1200}
      height={600}
      priority // Load immediately for above-fold
      sizes="(max-width: 768px) 100vw, 80vw"
      className="object-cover"
    />
  );
}
```

Benefits:
- Automatic format selection (WebP, AVIF)
- Responsive image sizing
- Lazy loading (default)
- Prevents layout shift
- Server-side optimization

### Responsive Images

```tsx
<Image
  src="/image.jpg"
  alt="Description"
  fill // Fill container
  sizes="
    (max-width: 640px) 100vw,
    (max-width: 1024px) 80vw,
    1200px
  "
  className="object-cover"
/>
```

### Image Formats

- **Modern**: WebP, AVIF (automatic with next/image)
- **Legacy**: JPEG, PNG
- **SVG**: Icons, logos (vector)

## Code Splitting

### Dynamic Imports

```tsx
// Load component only when needed
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./Chart'), {
  loading: () => <p>Loading chart...</p>,
  ssr: false, // Optional: disable server-side rendering
});

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <HeavyChart />
    </div>
  );
}
```

### Route-Based Code Splitting

Next.js automatically splits code by route:
- Each page is its own bundle
- Only necessary JS loads per page
- No additional configuration needed

## Server vs Client Components

### Prefer Server Components

```tsx
// Better: Use server components for data fetching
export default async function ProductList() {
  const products = await fetchProducts(); // Secure, no JS sent to client

  return (
    <div>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
```

### Use Client Components Sparingly

```tsx
'use client';

import { useState } from 'react';

export default function ProductCard({ product }) {
  const [inCart, setInCart] = useState(false);

  return (
    <div>
      <h2>{product.name}</h2>
      <button onClick={() => setInCart(!inCart)}>
        {inCart ? 'Remove' : 'Add'} to Cart
      </button>
    </div>
  );
}
```

## Data Fetching Optimization

### ISR (Incremental Static Regeneration)

```tsx
// Revalidate every 60 seconds
export const revalidateTime = 60;

export default async function Page() {
  const data = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 }
  });

  return <div>{data}</div>;
}
```

### On-Demand Revalidation

```tsx
// app/api/revalidate/route.ts
import { revalidatePath } from 'next/cache';

export async function POST(request: Request) {
  const secret = request.headers.get('x-api-secret');

  if (secret !== process.env.REVALIDATE_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }

  revalidatePath('/');
  return Response.json({ revalidated: true, now: Date.now() });
}
```

## Bundle Size Optimization

### Analyze Bundle

```bash
npm install -D @next/bundle-analyzer
```

```js
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // Next.js config
});
```

```bash
ANALYZE=true npm run build
```

### Tree-Shaking

Use ES modules for automatic tree-shaking:

```ts
// Good: Named exports for tree-shaking
export function utilA() { }
export function utilB() { }

// Usage - only utilA is included in bundle
import { utilA } from './utils';
```

## Font Optimization

### Use next/font

```tsx
// app/layout.tsx
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const playfair = Playfair_Display({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <h1 className={playfair.className}>Title</h1>
        {children}
      </body>
    </html>
  );
}
```

Benefits:
- Fonts hosted with your site
- No external requests
- Zero layout shift
- Automatic subsetting

## Caching Strategies

### Browser Caching

```tsx
export async function generateMetadata() {
  return {
    // Cache for 1 hour
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  };
}
```

### Route Handlers with Caching

```tsx
// app/api/data/route.ts
export async function GET(request: Request) {
  const response = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // Cache for 1 hour
  });

  return Response.json(await response.json());
}
```

## Rendering Optimization

### Use Memoization

```tsx
'use client';

import { memo } from 'react';

// Memoize expensive component
const ExpensiveComponent = memo(function Component({ data }) {
  return <div>{/* expensive rendering */}</div>;
});

export default function Parent() {
  return <ExpensiveComponent data={data} />;
}
```

### useDeferredValue for Updates

```tsx
'use client';

import { useDeferredValue, useState } from 'react';

export default function SearchList() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(
    () => expensiveSearch(deferredQuery),
    [deferredQuery]
  );

  return (
    <>
      <input onChange={e => setQuery(e.target.value)} />
      <SearchResults results={results} />
    </>
  );
}
```

## Database Query Optimization

### Use select() for Specific Fields

```tsx
// Bad: Fetches all fields
const users = await db.users.findMany();

// Good: Only fetch needed fields
const users = await db.users.findMany({
  select: {
    id: true,
    name: true,
    email: true,
  },
});
```

### Batch Queries

```tsx
// Bad: N+1 query problem
const users = await db.users.findMany();
const posts = await Promise.all(
  users.map(user => db.posts.findMany({ where: { userId: user.id } }))
);

// Good: Use relations
const users = await db.users.findMany({
  include: { posts: true },
});
```

## Monitoring Performance

### Web Vitals

```tsx
// app/layout.tsx
'use client';

import { useReportWebVitals } from 'next/web-vitals';

export function useWebVitals() {
  useReportWebVitals(metric => {
    console.log(metric); // Send to analytics
  });
}
```

### React DevTools Profiler

- Record component renders
- Identify slow components
- Understand re-render causes
- Optimize based on data

## Performance Checklist

- [ ] Use `next/image` for all images
- [ ] Prefer Server Components
- [ ] Implement code splitting with dynamic imports
- [ ] Configure ISR for frequently accessed pages
- [ ] Use `next/font` for custom fonts
- [ ] Analyze bundle size regularly
- [ ] Cache API responses appropriately
- [ ] Optimize database queries
- [ ] Use memoization for expensive components
- [ ] Monitor Core Web Vitals
- [ ] Test on slow networks (DevTools throttling)
- [ ] Test on slow devices (DevTools CPU throttling)
