# Next.js Essentials

## App Router Fundamentals

### Project Structure

```
app/
  layout.tsx          # Root layout
  page.tsx            # Home page
  dashboard/
    layout.tsx        # Dashboard layout
    page.tsx          # Dashboard page
    settings/
      page.tsx        # Nested route
  api/
    route.ts          # Route handler
```

### Creating Pages and Routes

Files named `page.tsx` create routes:
- `app/page.tsx` → `/`
- `app/dashboard/page.tsx` → `/dashboard`
- `app/blog/[slug]/page.tsx` → `/blog/:slug` (dynamic)

### Layouts

Layouts wrap child pages and persist across navigation:

```tsx
// app/layout.tsx - Root layout
export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}
```

## Server & Client Components

### Server Components (Default)

By default, components run on the server. They can:
- Access databases and APIs securely
- Handle authentication and authorization
- Process sensitive information
- Reduce client-side JavaScript

```tsx
// app/posts/page.tsx - Server Component
export default async function PostsPage() {
  // This runs on the server
  const posts = await fetchPosts();

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

### Client Components

Mark with `'use client'` directive for interactivity:

```tsx
// app/components/Counter.tsx
'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

**Use client components for:**
- Event listeners (onClick, onChange, etc.)
- State and effects (useState, useEffect, etc.)
- Hooks (useContext, useReducer, etc.)
- Browser APIs (localStorage, sessionStorage)

## Data Fetching

### Server-Side Fetching (Recommended)

Fetch data directly in Server Components:

```tsx
// app/products/page.tsx
export default async function ProductsPage() {
  const response = await fetch('https://api.example.com/products', {
    next: { revalidate: 60 } // ISR: Revalidate every 60 seconds
  });
  const products = await response.json();

  return (
    <div>
      {products.map(product => (
        <Product key={product.id} {...product} />
      ))}
    </div>
  );
}
```

### Client-Side Fetching

For interactive components that need to refetch:

```tsx
'use client';

import { useEffect, useState } from 'react';

export default function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    setLoading(true);
    fetch(`/api/search?q=${query}`)
      .then(res => res.json())
      .then(data => {
        setResults(data);
        setLoading(false);
      });
  }, [query]);

  if (loading) return <p>Loading...</p>;
  return <div>{results.map(r => <Result key={r.id} {...r} />)}</div>;
}
```

### Route Handlers (API Routes)

Create API endpoints in `app/api/`:

```tsx
// app/api/posts/route.ts
export async function GET(request: Request) {
  const posts = await db.posts.findMany();
  return Response.json(posts);
}

export async function POST(request: Request) {
  const data = await request.json();
  const post = await db.posts.create(data);
  return Response.json(post, { status: 201 });
}
```

## Image Optimization

Always use `next/image` for optimization:

```tsx
import Image from 'next/image';

export default function Hero() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero image"
      width={1200}
      height={600}
      priority
      sizes="(max-width: 768px) 100vw, 80vw"
    />
  );
}
```

Benefits:
- Automatic format selection (WebP, AVIF)
- Responsive image sizing
- Lazy loading by default
- Prevention of Cumulative Layout Shift

## Styling

### CSS Modules

Scoped styles per component:

```css
/* app/button.module.css */
.button {
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  border: none;
  cursor: pointer;
}

.primary {
  background-color: #0070f3;
  color: white;
}
```

```tsx
import styles from './button.module.css';

export default function Button() {
  return <button className={styles.button}>Click me</button>;
}
```

### Tailwind CSS

Global utility classes:

```tsx
export default function Card() {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold">Title</h2>
      <p className="text-gray-600">Description</p>
    </div>
  );
}
```

## Metadata & SEO

```tsx
// app/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to our site',
  openGraph: {
    title: 'Home',
    description: 'Welcome to our site',
    images: ['/og-image.jpg'],
  },
};

export default function Page() {
  return <div>Content</div>;
}
```

## Middleware

Handle requests before they reach route handlers:

```tsx
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Check authentication, redirect, etc.
  if (!request.cookies.get('auth')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
```

## Performance Tips

1. **Prefer Server Components** - Reduce JavaScript sent to client
2. **Use Image Component** - Automatic optimization
3. **Implement ISR** - Revalidate static pages on demand
4. **Code Splitting** - Automatically done for route segments
5. **Font Optimization** - Use next/font for self-hosted fonts
6. **Dynamic Imports** - For components loaded on-demand

```tsx
// Dynamic import for better code splitting
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```
