// types/navbar.ts

export interface NavItem {
  label: string
  href: string
  target?: '_blank' | '_self' | '_parent' | '_top'
  rel?: string
  icon?: React.ReactNode
  badge?: {
    text: string
    color?: 'red' | 'blue' | 'green' | 'yellow'
  }
  submenu?: NavItem[]
}

export interface NavbarProps {
  brand?: {
    label: string
    logo?: React.ReactNode
    href?: string
  }
  items: NavItem[]
  sticky?: boolean
  showThemeToggle?: boolean
  showSearchBar?: boolean
  authSection?: {
    isLoggedIn: boolean
    userName?: string
    onLogout?: () => void
  }
  className?: string
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}

export interface NavLinkProps {
  href: string
  label: string
  isActive: boolean
  onClick?: () => void
  className?: string
  icon?: React.ReactNode
}

export interface MobileMenuProps {
  isOpen: boolean
  items: NavItem[]
  onClose: () => void
  onItemClick?: () => void
  className?: string
}

export interface ThemeToggleProps {
  className?: string
  onToggle?: (theme: 'light' | 'dark') => void
}

export interface HamburgerProps {
  isOpen: boolean
  onClick: () => void
  className?: string
  color?: 'light' | 'dark' | 'auto'
}

export interface NavbarState {
  isMenuOpen: boolean
  isScrolled: boolean
  activeIndex: number | null
  openDropdownIndex: number | null
}

export interface NavbarActions {
  toggleMenu: () => void
  closeMenu: () => void
  toggleDropdown: (index: number) => void
  setActive: (index: number) => void
}

export type NavbarVariant = 'default' | 'minimal' | 'ecommerce' | 'corporate'

export interface ResponsiveBreakpoints {
  mobile: number      // 320px
  tablet: number      // 640px
  desktop: number     // 1024px
  largeDesktop: number // 1440px
}

export const DEFAULT_BREAKPOINTS: ResponsiveBreakpoints = {
  mobile: 320,
  tablet: 640,
  desktop: 1024,
  largeDesktop: 1440,
}
