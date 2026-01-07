import React from 'react'
import { cn } from '@/lib/utils' // From ShadCN utils or create custom

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  fullWidth?: boolean
  children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // Base styles shared by all buttons
    const baseStyles =
      'relative inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100'

    // Size variants
    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm min-h-[36px]',
      md: 'px-6 py-2.5 text-base min-h-[44px]',
      lg: 'px-8 py-3 text-lg min-h-[52px]',
    }

    // Variant styles with glassmorphism effect
    const variantStyles = {
      // Primary: Solid glass effect with gradient
      primary:
        'bg-gradient-to-br from-blue-500 to-blue-600 text-white backdrop-blur-md border border-blue-400/30 shadow-lg hover:shadow-xl hover:from-blue-400 hover:to-blue-500 focus-visible:ring-blue-500 focus-visible:ring-offset-0 dark:from-blue-600 dark:to-blue-700 dark:border-blue-500/30 dark:hover:from-blue-500 dark:hover:to-blue-600 dark:focus-visible:ring-blue-400',

      // Secondary: Muted glass effect
      secondary:
        'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900 backdrop-blur-md border border-gray-300/50 shadow-md hover:shadow-lg hover:from-gray-50 hover:to-gray-100 focus-visible:ring-gray-400 focus-visible:ring-offset-0 dark:from-gray-700 dark:to-gray-800 dark:text-gray-50 dark:border-gray-600/50 dark:hover:from-gray-600 dark:hover:to-gray-700 dark:focus-visible:ring-gray-500',

      // Outline: Transparent with border emphasis
      outline:
        'bg-white/50 text-gray-900 backdrop-blur-md border-2 border-gray-300 shadow-sm hover:bg-gray-50/80 hover:shadow-md hover:border-gray-400 focus-visible:ring-gray-400 focus-visible:ring-offset-0 dark:bg-gray-900/50 dark:text-gray-50 dark:border-gray-600 dark:hover:bg-gray-800/80 dark:hover:border-gray-500 dark:focus-visible:ring-gray-500',

      // Danger: Red accent glass effect
      danger:
        'bg-gradient-to-br from-red-500 to-red-600 text-white backdrop-blur-md border border-red-400/30 shadow-lg hover:shadow-xl hover:from-red-400 hover:to-red-500 focus-visible:ring-red-500 focus-visible:ring-offset-0 dark:from-red-600 dark:to-red-700 dark:border-red-500/30 dark:hover:from-red-500 dark:hover:to-red-600 dark:focus-visible:ring-red-400',
    }

    const widthStyles = fullWidth ? 'w-full' : ''

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          sizeStyles[size],
          variantStyles[variant],
          widthStyles,
          className
        )}
        aria-busy={isLoading}
        aria-disabled={disabled || isLoading}
        {...props}
      >
        {/* Loading spinner overlay */}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <svg
              className="h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-label="Loading"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </span>
        )}

        {/* Button content with fade effect during loading */}
        <span
          className={cn(
            'transition-opacity duration-200',
            isLoading ? 'opacity-0' : 'opacity-100'
          )}
        >
          {children}
        </span>
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
