# Dark Mode Implementation

## Setup with next-themes

```bash
npm install next-themes
```

## Provider Configuration

```tsx
// app/providers.tsx
'use client'

import { ThemeProvider } from 'next-themes'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      {children}
    </ThemeProvider>
  )
}
```

## Root Layout

```tsx
// app/layout.tsx
import { Providers } from './providers'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950 text-gray-900 dark:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

## Tailwind Configuration

```js
// tailwind.config.ts
const config: Config = {
  darkMode: 'class',
  theme: {
    extend: {},
  },
}

export default config
```

## Common Dark Mode Colors

```tsx
// Background colors
bg-white dark:bg-slate-900  // Cards
bg-gray-50 dark:bg-slate-800  // Secondary
bg-gray-100 dark:bg-slate-700  // Tertiary

// Text colors
text-gray-900 dark:text-white  // Primary
text-gray-600 dark:text-gray-400  // Secondary
text-gray-500 dark:text-gray-500  // Tertiary

// Border colors
border-gray-200 dark:border-slate-700  // Primary
border-gray-300 dark:border-slate-600  // Secondary

// Shadow
shadow-sm dark:shadow-md  // More visible in dark

// Hover states
hover:bg-gray-100 dark:hover:bg-slate-800
```

## Theme Toggle Component

```tsx
'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-10 h-10" /> // Placeholder
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="
        p-2 hover:bg-gray-100 dark:hover:bg-slate-800
        rounded-lg transition-colors
        focus:outline-none focus:ring-2 focus:ring-blue-500
      "
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-yellow-500" />
      ) : (
        <Moon className="w-5 h-5 text-slate-700" />
      )}
    </button>
  )
}
```

## Prevent Flash on Load

```tsx
// app/layout.tsx
<head>
  <script
    dangerouslySetInnerHTML={{
      __html: `
        if (localStorage.theme === 'dark' ||
            (!('theme' in localStorage) &&
             window.matchMedia('(prefers-color-scheme: dark)').matches)) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      `,
    }}
  />
</head>
```

## Testing Dark Mode

### Browser DevTools
1. Open DevTools
2. Ctrl+Shift+P (Cmd+Shift+P on Mac)
3. Search "Rendering"
4. Find "Emulate CSS media feature prefers-color-scheme"
5. Select "dark" or "light"

### Manual Testing
- [ ] Theme toggles without flash
- [ ] All colors visible in both modes
- [ ] Text contrast sufficient
- [ ] Images readable
- [ ] System preference respected
- [ ] Choice persists across sessions
