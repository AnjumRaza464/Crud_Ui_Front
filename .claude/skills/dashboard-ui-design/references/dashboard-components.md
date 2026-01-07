# Dashboard Components

## Stat Card Component

```tsx
interface StatCardProps {
  label: string
  value: string | number
  trend?: string
  trendUp?: boolean
  icon?: React.ReactNode
  onClick?: () => void
}

export function StatCard({
  label,
  value,
  trend,
  trendUp = true,
  icon,
}: StatCardProps) {
  return (
    <div className="
      p-6 rounded-lg
      bg-white dark:bg-slate-800
      border border-gray-200 dark:border-slate-700
      shadow-sm hover:shadow-md
      transition-shadow
    ">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {label}
          </p>
          <p className="
            text-2xl sm:text-3xl font-bold
            text-gray-900 dark:text-white
            mt-2
          ">
            {value}
          </p>
          {trend && (
            <p className={`
              text-sm mt-2
              ${trendUp
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
              }
            `}>
              {trendUp ? '↑' : '↓'} {trend}
            </p>
          )}
        </div>
        {icon && (
          <div className="
            w-12 h-12 rounded-lg
            bg-blue-100 dark:bg-blue-900/30
            flex items-center justify-center
            flex-shrink-0
          ">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
```

## Data Table Component

```tsx
interface Column {
  id: string
  header: string
  accessor: (row: any) => React.ReactNode
  width?: string
}

interface DataTableProps {
  columns: Column[]
  data: any[]
  isLoading?: boolean
  isEmpty?: boolean
}

export function DataTable({
  columns,
  data,
  isLoading,
  isEmpty,
}: DataTableProps) {
  if (isLoading) {
    return <TableSkeleton />
  }

  if (isEmpty || data.length === 0) {
    return (
      <div className="
        text-center py-12
        text-gray-600 dark:text-gray-400
      ">
        No data available
      </div>
    )
  }

  return (
    <div className="
      overflow-x-auto rounded-lg
      border border-gray-200 dark:border-slate-700
    ">
      <table className="w-full text-sm">
        <thead className="
          bg-gray-50 dark:bg-slate-800
          border-b border-gray-200 dark:border-slate-700
        ">
          <tr>
            {columns.map(col => (
              <th
                key={col.id}
                className="px-6 py-3 text-left font-semibold text-gray-900 dark:text-white"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="
                hover:bg-gray-50 dark:hover:bg-slate-700/50
                transition-colors
              "
            >
              {columns.map(col => (
                <td
                  key={col.id}
                  className="px-6 py-4 text-gray-900 dark:text-white"
                >
                  {col.accessor(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

## Form Card Component

```tsx
export function FormCard({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="
      p-6 rounded-lg
      bg-white dark:bg-slate-800
      border border-gray-200 dark:border-slate-700
      shadow-sm
    ">
      <div className="mb-6">
        <h2 className="
          text-lg sm:text-xl font-semibold
          text-gray-900 dark:text-white
        ">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}
      </div>
      <form className="space-y-4">{children}</form>
    </div>
  )
}
```

## Form Field Component

```tsx
export function FormField({
  label,
  error,
  required,
  children,
}: {
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label className="
        block text-sm font-medium
        text-gray-900 dark:text-white
      ">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {children}
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
```

## Badge Component

```tsx
type BadgeVariant = 'success' | 'warning' | 'error' | 'info'

export function Badge({
  label,
  variant = 'info',
}: {
  label: string
  variant?: BadgeVariant
}) {
  const variants = {
    success: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
    warning: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400',
    error: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400',
    info: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400',
  }

  return (
    <span className={`
      inline-flex items-center px-2.5 py-0.5
      rounded-full text-xs font-medium
      ${variants[variant]}
    `}>
      {label}
    </span>
  )
}
```

## Empty State Component

```tsx
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon?: React.ComponentType<{ className: string }>
  title: string
  description: string
  action?: { label: string; onClick: () => void }
}) {
  return (
    <div className="
      flex flex-col items-center justify-center
      min-h-96 p-6 text-center
    ">
      {Icon && (
        <Icon className="w-12 h-12 text-gray-400 mb-4" />
      )}
      <h3 className="
        text-lg font-semibold
        text-gray-900 dark:text-white
      ">
        {title}
      </h3>
      <p className="
        text-gray-600 dark:text-gray-400
        mt-2
      ">
        {description}
      </p>
      {action && (
        <button
          onClick={action.onClick}
          className="
            mt-6 px-4 py-2 rounded-lg
            bg-blue-600 text-white
            hover:bg-blue-700 transition-colors
          "
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
```

## Alert Component

```tsx
type AlertType = 'info' | 'success' | 'warning' | 'error'

export function Alert({
  type = 'info',
  title,
  message,
  onClose,
}: {
  type?: AlertType
  title: string
  message: string
  onClose?: () => void
}) {
  const colors = {
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400',
    success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-400',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-400',
  }

  return (
    <div className={`
      p-4 rounded-lg border
      ${colors[type]}
      flex items-start justify-between
    `}>
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm mt-1">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-current opacity-60 hover:opacity-100"
        >
          ✕
        </button>
      )}
    </div>
  )
}
```

## Loading Skeleton

```tsx
export function TableSkeleton() {
  return (
    <div className="
      border border-gray-200 dark:border-slate-700
      rounded-lg overflow-hidden
    ">
      {/* Header skeleton */}
      <div className="
        bg-gray-50 dark:bg-slate-800
        h-12 flex items-center px-6
        gap-4
      ">
        {[1, 2, 3, 4].map(i => (
          <div
            key={i}
            className="
              flex-1 h-4
              bg-gray-300 dark:bg-slate-700
              rounded animate-pulse
            "
          />
        ))}
      </div>

      {/* Row skeleton */}
      {[1, 2, 3].map(row => (
        <div key={row} className="
          border-t border-gray-200 dark:border-slate-700
          h-16 flex items-center px-6 gap-4
        ">
          {[1, 2, 3, 4].map(col => (
            <div
              key={col}
              className="
                flex-1 h-3
                bg-gray-200 dark:bg-slate-700
                rounded animate-pulse
              "
            />
          ))}
        </div>
      ))}
    </div>
  )
}
```

## Breadcrumb Component

```tsx
export function Breadcrumb({
  items,
}: {
  items: Array<{ label: string; href?: string }>
}) {
  return (
    <nav className="flex items-center gap-2 text-sm">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          {item.href ? (
            <a
              href={item.href}
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              {item.label}
            </a>
          ) : (
            <span className="text-gray-900 dark:text-white font-semibold">
              {item.label}
            </span>
          )}
          {idx < items.length - 1 && (
            <span className="text-gray-400">/</span>
          )}
        </div>
      ))}
    </nav>
  )
}
```

## Tabs Component

```tsx
export function Tabs({
  tabs,
  activeTab,
  onChange,
}: {
  tabs: Array<{ id: string; label: string; content: React.ReactNode }>
  activeTab: string
  onChange: (id: string) => void
}) {
  return (
    <div>
      {/* Tab buttons */}
      <div className="
        flex gap-8 border-b
        border-gray-200 dark:border-slate-700
        overflow-x-auto
      ">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              px-1 py-4 font-medium text-sm
              border-b-2 transition-colors
              ${activeTab === tab.id
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-600 dark:text-gray-400'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {tabs.find(t => t.id === activeTab)?.content}
      </div>
    </div>
  )
}
```
