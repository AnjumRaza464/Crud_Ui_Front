// hooks/useDashboard.ts

'use client'

import { useState, useCallback, useEffect, useRef } from 'react'

/**
 * Hook for managing sidebar state
 */
export function useSidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggle = useCallback(() => setIsOpen(prev => !prev), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, close])

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = 'unset'
      }
    }
  }, [isOpen])

  return { isOpen, toggle, open, close }
}

/**
 * Hook for dropdown state management
 */
export function useDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return {
    isOpen,
    toggle: () => setIsOpen(!isOpen),
    close: () => setIsOpen(false),
    ref,
  }
}

/**
 * Hook for managing data with loading/error states
 */
export function useData<T>(
  fetcher: () => Promise<T>,
  deps: any[] = []
) {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let mounted = true

    const fetchData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const result = await fetcher()
        if (mounted) {
          setData(result)
        }
      } catch (err) {
        if (mounted) {
          setError(err as Error)
        }
      } finally {
        if (mounted) {
          setIsLoading(false)
        }
      }
    }

    fetchData()
    return () => {
      mounted = false
    }
  }, deps)

  return { data, isLoading, error }
}

/**
 * Hook for pagination
 */
export function usePagination(itemsPerPage: number = 10) {
  const [currentPage, setCurrentPage] = useState(1)

  const getPageItems = (items: any[]) => {
    const startIdx = (currentPage - 1) * itemsPerPage
    const endIdx = startIdx + itemsPerPage
    return items.slice(startIdx, endIdx)
  }

  const getTotalPages = (itemCount: number) => {
    return Math.ceil(itemCount / itemsPerPage)
  }

  return {
    currentPage,
    setCurrentPage,
    getPageItems,
    getTotalPages,
  }
}

/**
 * Hook for debounced search
 */
export function useDebouncedSearch(
  items: any[],
  searchKey: string,
  delay: number = 300
) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredItems, setFilteredItems] = useState(items)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      const query = searchQuery.toLowerCase()
      const filtered = items.filter(item =>
        String(item[searchKey]).toLowerCase().includes(query)
      )
      setFilteredItems(filtered)
    }, delay)

    return () => clearTimeout(timeoutRef.current)
  }, [searchQuery, items, searchKey, delay])

  return {
    searchQuery,
    setSearchQuery,
    filteredItems,
  }
}

/**
 * Hook for managing form state
 */
export function useForm<T extends Record<string, any>>(
  initialValues: T,
  onSubmit: (values: T) => Promise<void>
) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      setValues(prev => ({
        ...prev,
        [name]: value,
      }))
      // Clear error on change
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }))
    },
    []
  )

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      setIsSubmitting(true)
      try {
        await onSubmit(values)
      } catch (err) {
        console.error(err)
      } finally {
        setIsSubmitting(false)
      }
    },
    [values, onSubmit]
  )

  return {
    values,
    setValues,
    errors,
    setErrors,
    handleChange,
    handleSubmit,
    isSubmitting,
  }
}

/**
 * Hook for table sorting
 */
export function useTableSort<T extends Record<string, any>>(
  data: T[],
  initialKey?: keyof T
) {
  const [sortKey, setSortKey] = useState<keyof T | null>(
    initialKey || null
  )
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  const getSortedData = useCallback(() => {
    if (!sortKey) return data

    return [...data].sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1
      return 0
    })
  }, [data, sortKey, sortOrder])

  const toggleSort = useCallback(
    (key: keyof T) => {
      if (sortKey === key) {
        setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'))
      } else {
        setSortKey(key)
        setSortOrder('asc')
      }
    },
    [sortKey]
  )

  return {
    sortKey,
    sortOrder,
    toggleSort,
    getSortedData,
  }
}

/**
 * Hook for managing filter state
 */
export function useFilter<T extends Record<string, any>>(
  data: T[]
) {
  const [filters, setFilters] = useState<Partial<T>>({})

  const getFilteredData = useCallback(() => {
    return data.filter(item => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true
        return String(item[key as keyof T])
          .toLowerCase()
          .includes(String(value).toLowerCase())
      })
    })
  }, [data, filters])

  const updateFilter = useCallback(
    (key: keyof T, value: any) => {
      setFilters(prev => ({
        ...prev,
        [key]: value,
      }))
    },
    []
  )

  const clearFilters = useCallback(() => {
    setFilters({})
  }, [])

  return {
    filters,
    updateFilter,
    clearFilters,
    getFilteredData,
  }
}

/**
 * Hook for notifications
 */
export function useNotifications() {
  const [notifications, setNotifications] = useState<
    Array<{
      id: string
      message: string
      type: 'success' | 'error' | 'info' | 'warning'
    }>
  >([])

  const addNotification = useCallback(
    (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
      const id = Date.now().toString()
      setNotifications(prev => [...prev, { id, message, type }])

      // Auto-remove after 5 seconds
      setTimeout(() => {
        removeNotification(id)
      }, 5000)
    },
    []
  )

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  return {
    notifications,
    addNotification,
    removeNotification,
  }
}

/**
 * Hook for responsive breakpoint detection
 */
export function useResponsive() {
  const [breakpoint, setBreakpoint] = useState<
    'mobile' | 'tablet' | 'desktop' | 'large'
  >('desktop')

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 640) setBreakpoint('mobile')
      else if (width < 1024) setBreakpoint('tablet')
      else if (width < 1440) setBreakpoint('desktop')
      else setBreakpoint('large')
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return breakpoint
}

/**
 * Hook for mounted state (prevent hydration errors)
 */
export function useMounted() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return isMounted
}
