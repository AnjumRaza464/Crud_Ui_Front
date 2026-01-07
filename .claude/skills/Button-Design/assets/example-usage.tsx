'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'

/**
 * Example Usage Showcase
 *
 * Copy these patterns into your application for common button use cases.
 * All examples use the glassmorphism Button component.
 */

// ============================================================================
// SECTION 1: Basic Variants
// ============================================================================

export function BasicVariantsExample() {
  return (
    <div className="flex flex-wrap gap-4 p-8">
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button variant="danger">Danger Button</Button>
    </div>
  )
}

// ============================================================================
// SECTION 2: Button Sizes
// ============================================================================

export function SizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-4 p-8">
      <Button size="sm" variant="primary">
        Small
      </Button>
      <Button size="md" variant="primary">
        Medium (Default)
      </Button>
      <Button size="lg" variant="primary">
        Large
      </Button>
    </div>
  )
}

// ============================================================================
// SECTION 3: Button States
// ============================================================================

export function StatesExample() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadingClick = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <div className="space-y-4 p-8">
      {/* Default State */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Default State
        </p>
        <Button variant="primary">Normal Button</Button>
      </div>

      {/* Hover State - visible on desktop */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Hover State (move cursor over button)
        </p>
        <Button variant="primary">Hover to see elevation</Button>
      </div>

      {/* Active State - visible when held down */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Active State (hold mouse button down)
        </p>
        <Button variant="primary">Press to see scale down</Button>
      </div>

      {/* Disabled State */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Disabled State
        </p>
        <Button variant="primary" disabled>
          Disabled Button
        </Button>
      </div>

      {/* Loading State */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Loading State
        </p>
        <Button
          variant="primary"
          isLoading={isLoading}
          onClick={handleLoadingClick}
        >
          Click to load (2 seconds)
        </Button>
      </div>
    </div>
  )
}

// ============================================================================
// SECTION 4: Form Submission
// ============================================================================

export function FormSubmissionExample() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log('Form submitted:', formData)
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-8">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="your@email.com"
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-900"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="••••••••"
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-900"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          disabled={isSubmitting}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        isLoading={isSubmitting}
        fullWidth
      >
        {isSubmitting ? 'Signing in...' : 'Sign In'}
      </Button>
    </form>
  )
}

// ============================================================================
// SECTION 5: Button Groups
// ============================================================================

export function ButtonGroupsExample() {
  return (
    <div className="space-y-6 p-8">
      {/* Horizontal Group */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Horizontal Group (Dialog Actions)
        </p>
        <div className="flex gap-3">
          <Button variant="outline">Cancel</Button>
          <Button variant="primary">Save Changes</Button>
        </div>
      </div>

      {/* Destructive Confirmation */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Destructive Action Confirmation
        </p>
        <div className="flex gap-3">
          <Button variant="secondary">Keep Item</Button>
          <Button variant="danger">Delete Forever</Button>
        </div>
      </div>

      {/* Vertical Group - Mobile */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Vertical Group (Mobile-friendly)
        </p>
        <div className="space-y-2">
          <Button variant="primary" fullWidth>
            Primary Action
          </Button>
          <Button variant="outline" fullWidth>
            Secondary Action
          </Button>
        </div>
      </div>

      {/* Multi-option Group */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Multiple Options
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm">
            Option 1
          </Button>
          <Button variant="secondary" size="sm">
            Option 2
          </Button>
          <Button variant="secondary" size="sm">
            Option 3
          </Button>
          <Button variant="primary" size="sm">
            Proceed
          </Button>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// SECTION 6: Responsive Buttons
// ============================================================================

export function ResponsiveButtonsExample() {
  return (
    <div className="space-y-6 p-8">
      {/* Full width on mobile, inline on desktop */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Responsive Sizing
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" className="sm:flex-1">
            Mobile Full, Desktop Flex
          </Button>
          <Button variant="primary" className="sm:flex-1">
            Resize to see change
          </Button>
        </div>
      </div>

      {/* Size adjustment for screen sizes */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Size Responsive (Tailwind classes)
        </p>
        <Button
          variant="primary"
          size="sm"
          className="sm:px-8 sm:py-3 sm:text-base"
        >
          Responsive Size Button
        </Button>
      </div>
    </div>
  )
}

// ============================================================================
// SECTION 7: Action Examples
// ============================================================================

export function ActionExamplesExample() {
  const [count, setCount] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText('Copied to clipboard!')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6 p-8">
      {/* Counter Button */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Counter: {count}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setCount(Math.max(0, count - 1))}
          >
            Decrease
          </Button>
          <Button variant="primary" onClick={() => setCount(count + 1)}>
            Increase
          </Button>
        </div>
      </div>

      {/* Copy to Clipboard */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Copy Button
        </p>
        <Button
          variant={copied ? 'secondary' : 'primary'}
          onClick={handleCopy}
        >
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </Button>
      </div>

      {/* Toggle State */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Toggle Example
        </p>
        <Button
          variant={count % 2 === 0 ? 'primary' : 'secondary'}
          onClick={() => setCount(count + 1)}
        >
          {count % 2 === 0 ? 'State A' : 'State B'}
        </Button>
      </div>
    </div>
  )
}

// ============================================================================
// SECTION 8: Full Page Example
// ============================================================================

export default function FullPageExample() {
  const [activeSection, setActiveSection] = useState<string>('variants')

  const sections = [
    { id: 'variants', label: 'Variants', component: BasicVariantsExample },
    { id: 'sizes', label: 'Sizes', component: SizesExample },
    { id: 'states', label: 'States', component: StatesExample },
    { id: 'form', label: 'Form', component: FormSubmissionExample },
    { id: 'groups', label: 'Groups', component: ButtonGroupsExample },
    { id: 'responsive', label: 'Responsive', component: ResponsiveButtonsExample },
    { id: 'actions', label: 'Actions', component: ActionExamplesExample },
  ]

  const CurrentComponent =
    sections.find((s) => s.id === activeSection)?.component || BasicVariantsExample

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Button Design System
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Production-ready glassmorphism buttons with accessibility
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={
                  activeSection === section.id ? 'primary' : 'outline'
                }
                size="sm"
                onClick={() => setActiveSection(section.id)}
              >
                {section.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-lg bg-white shadow-lg dark:bg-gray-800">
          <CurrentComponent />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 border-t border-gray-200 bg-white py-8 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            All buttons use Tailwind CSS and ShadCN UI patterns
          </p>
        </div>
      </div>
    </div>
  )
}
