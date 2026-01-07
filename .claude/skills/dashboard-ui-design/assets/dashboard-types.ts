// types/dashboard.ts

export interface NavItem {
  id: string
  label: string
  href: string
  icon?: React.ReactNode
  badge?: {
    count: number
    color?: 'red' | 'blue' | 'green'
  }
  submenu?: NavItem[]
}

export interface Notification {
  id: string
  title: string
  description: string
  time: string
  read: boolean
  type: 'info' | 'success' | 'warning' | 'error'
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: string
}

export interface DashboardLayoutProps {
  children: React.ReactNode
  sidebarItems?: NavItem[]
  user?: User
}

export interface StatCardData {
  label: string
  value: string | number
  trend?: string
  trendUp?: boolean
  icon?: React.ReactNode
}

export interface TableColumn {
  id: string
  header: string
  accessor: (row: any) => React.ReactNode
  width?: string
  sortable?: boolean
}

export interface TableData {
  columns: TableColumn[]
  data: any[]
  isLoading?: boolean
  isEmpty?: boolean
  pagination?: {
    current: number
    total: number
    pageSize: number
  }
}

export interface DashboardState {
  isSidebarOpen: boolean
  theme: 'light' | 'dark'
  user?: User
  notifications: Notification[]
}

export interface DashboardActions {
  toggleSidebar: () => void
  toggleTheme: () => void
  logout: () => void
  clearNotifications: () => void
}

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info'
export type AlertType = 'info' | 'success' | 'warning' | 'error'

export interface FormError {
  field: string
  message: string
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export type ResponsiveBreakpoint = 'mobile' | 'tablet' | 'desktop' | 'large'
