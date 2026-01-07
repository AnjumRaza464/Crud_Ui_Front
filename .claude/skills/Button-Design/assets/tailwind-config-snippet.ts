/**
 * Tailwind CSS Configuration Snippet
 *
 * Add these configurations to your tailwind.config.ts to ensure the Button
 * component works properly with all glassmorphism effects and utilities.
 */

import type { Config } from 'tailwindcss'

// ============================================================================
// COMPLETE CONFIG EXAMPLE
// ============================================================================

const config: Config = {
  // Ensure dark mode is enabled
  darkMode: 'class',

  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    extend: {
      // ====================================================================
      // COLORS
      // ====================================================================
      colors: {
        // Ensure blue, gray, and red colors are available
        blue: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#3b82f6',  // Primary
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',  // Secondary
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        red: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',  // Danger
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
      },

      // ====================================================================
      // BACKDROP BLUR
      // ====================================================================
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
      },

      // ====================================================================
      // BOX SHADOW - For glassmorphism depth
      // ====================================================================
      boxShadow: {
        // Light shadows for buttons
        'glass-sm': '0 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.06)',
        'glass': '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
        'glass-md': '0 10px 25px rgba(0, 0, 0, 0.1), 0 5px 10px rgba(0, 0, 0, 0.05)',
        'glass-lg': '0 20px 25px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1)',
        'glass-xl': '0 25px 50px rgba(0, 0, 0, 0.15), 0 25px 50px rgba(0, 0, 0, 0.15)',

        // Default Tailwind shadows work too
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },

      // ====================================================================
      // BORDER RADIUS - For modern, rounded buttons
      // ====================================================================
      borderRadius: {
        none: '0',
        sm: '0.375rem',
        DEFAULT: '0.5rem',
        md: '0.625rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        full: '9999px',
      },

      // ====================================================================
      // TRANSITIONS - For smooth animations
      // ====================================================================
      transitionDuration: {
        DEFAULT: '200ms',
        75: '75ms',
        100: '100ms',
        150: '150ms',
        200: '200ms',
        300: '300ms',
        500: '500ms',
        700: '700ms',
        1000: '1000ms',
      },

      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      // ====================================================================
      // ANIMATIONS - For loading spinner and micro-interactions
      // ====================================================================
      animation: {
        spin: 'spin 1s linear infinite',
        ping: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        bounce: 'bounce 1s infinite',
      },

      keyframes: {
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        ping: {
          '75%, 100%': { transform: 'scale(2)', opacity: '0' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        bounce: {
          '0%, 100%': {
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0.8,0,1,1)',
          },
          '50%': {
            transform: 'none',
            animationTimingFunction: 'cubic-bezier(0,0,0.2,1)',
          },
        },
      },

      // ====================================================================
      // MIN HEIGHT - For touch targets (44x44px minimum)
      // ====================================================================
      minHeight: {
        0: '0px',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        7: '1.75rem',
        8: '2rem',
        9: '2.25rem',
        10: '2.5rem',
        11: '2.75rem',
        12: '3rem',
        '36px': '36px',  // Small button
        '44px': '44px',  // Standard/accessible button
        '52px': '52px',  // Large button
      },

      // ====================================================================
      // MIN WIDTH - For symmetrical buttons
      // ====================================================================
      minWidth: {
        0: '0px',
        full: '100%',
        min: 'min-content',
        max: 'max-content',
        fit: 'fit-content',
        '44px': '44px',  // Accessible minimum
      },

      // ====================================================================
      // FONT WEIGHTS - For text hierarchy
      // ====================================================================
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',  // Buttons use medium
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },

      // ====================================================================
      // LETTER SPACING - For text clarity
      // ====================================================================
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0em',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em',
      },
    },
  },

  plugins: [
    // Add any plugins you use (e.g., @tailwindcss/forms, @tailwindcss/typography)
  ],
}

export default config

// ============================================================================
// IMPORTANT SETUP INSTRUCTIONS
// ============================================================================

/**
 * 1. INSTALL TAILWIND CSS
 *
 *    npm install -D tailwindcss postcss autoprefixer
 *    npx tailwindcss init -p
 *
 *
 * 2. CONFIGURE HTML ELEMENT FOR DARK MODE
 *
 *    In your root layout or HTML file, add the 'dark' class:
 *
 *    <html className="dark">
 *      {* your app *}
 *    </html>
 *
 *    Or use a dynamic theme provider:
 *
 *    const [isDark, setIsDark] = useState(false)
 *    <html className={isDark ? 'dark' : ''}>
 *
 *
 * 3. ENSURE UTILITIES ARE ENABLED
 *
 *    The following utilities must be enabled in your Tailwind config:
 *    - backdrop-blur (for glassmorphism)
 *    - box-shadow (for depth)
 *    - transform (for animations)
 *    - transition (for smooth effects)
 *    - opacity (for fade effects)
 *    - scale (for press feedback)
 *
 *
 * 4. ADD TO YOUR CSS
 *
 *    In your global CSS file (e.g., styles/globals.css):
 *
 *    @tailwind base;
 *    @tailwind components;
 *    @tailwind utilities;
 *
 *
 * 5. CREATE utils FILE FOR cn() HELPER
 *
 *    Create src/lib/utils.ts:
 *
 *    import { type ClassValue, clsx } from "clsx"
 *    import { twMerge } from "tailwind-merge"
 *
 *    export function cn(...inputs: ClassValue[]) {
 *      return twMerge(clsx(inputs))
 *    }
 *
 *    Install dependencies:
 *    npm install clsx tailwind-merge
 *
 */

// ============================================================================
// MINIMAL CONFIG (If you only want the essentials)
// ============================================================================

/**
 * If you already have Tailwind configured, just ensure:
 *
 * 1. Dark mode enabled:
 *    darkMode: 'class'
 *
 * 2. These classes are available:
 *    - backdrop-blur-md
 *    - border (with color variants)
 *    - rounded-lg
 *    - shadow-lg, shadow-xl
 *    - transition-all
 *    - duration-200
 *    - ease-out
 *    - hover:, active:, focus-visible:, disabled:
 *    - scale-95, scale-100
 *    - opacity-0, opacity-50, opacity-100
 *    - min-h-[44px] or similar
 *
 * 3. The cn() utility function is available
 *
 * Everything else will work automatically!
 */

// ============================================================================
// COMMON TAILWIND CLASS REFERENCE
// ============================================================================

/**
 * BACKDROP BLUR (Glassmorphism)
 * backdrop-blur-md, backdrop-blur-lg, etc.
 *
 * SHADOWS (Depth)
 * shadow-sm, shadow-md, shadow-lg, shadow-xl
 *
 * COLORS
 * bg-blue-500, text-blue-600, border-blue-400
 * Supports: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
 *
 * ROUNDED CORNERS
 * rounded-sm, rounded, rounded-md, rounded-lg, rounded-xl
 *
 * TRANSITIONS
 * transition-all, duration-150, duration-200, duration-300, ease-out
 *
 * TRANSFORMS
 * scale-95, scale-100, translate-y-0, translate-y-1
 *
 * OPACITY
 * opacity-0, opacity-50, opacity-100
 *
 * STATES
 * hover:, active:, focus-visible:, disabled:, dark:
 *
 * RESPONSIVE
 * sm:, md:, lg:, xl:, 2xl:
 * Example: sm:px-8 lg:px-12
 *
 */
