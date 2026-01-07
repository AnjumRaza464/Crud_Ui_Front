/**
 * Animation Component Templates - Production-ready animated components
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ReactNode, useState } from 'react';
import { ANIMATION_VARIANTS, MODAL_ANIMATIONS } from './animation-config';

/**
 * Animated Button Component
 */
export function AnimatedButton({
  children,
  onClick,
  variant = 'default',
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'primary' | 'danger';
  disabled?: boolean;
}) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={disabled}
      data-variant={variant}
      className="px-4 py-2 rounded-lg font-semibold transition-colors"
    >
      {children}
    </motion.button>
  );
}

/**
 * Animated Card Component
 */
export function AnimatedCard({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={ANIMATION_VARIANTS.fadeInUp}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ delay, duration: 0.3 }}
      className={`rounded-lg border shadow-sm p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated List with Stagger
 */
export function AnimatedList({
  items,
  renderItem,
  staggerDelay = 0.1,
}: {
  items: any[];
  renderItem: (item: any, index: number) => ReactNode;
  staggerDelay?: number;
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <motion.ul
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, index) => (
        <motion.li key={item.id || index} variants={itemVariants}>
          {renderItem(item, index)}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/**
 * Animated Loading Spinner
 */
export function LoadingSpinner({
  size = 'md',
}: {
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-4',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div role="status" aria-live="polite">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: 'linear',
        }}
        aria-hidden="true"
        className={`${sizes[size]} border-blue-500 border-t-transparent rounded-full`}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

/**
 * Animated Modal Component
 */
export function AnimatedModal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  const { backdrop, content } = MODAL_ANIMATIONS.scaleCenter;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            {...backdrop}
            onClick={onClose}
            className="fixed inset-0 bg-black/50"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className="fixed inset-0 flex items-center justify-center p-4"
          >
            <motion.div
              {...content}
              className={`bg-white rounded-lg shadow-xl ${sizes[size]}`}
            >
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-lg font-semibold">{title}</h2>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">{children}</div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Animated Drawer/Sidebar
 */
export function AnimatedDrawer({
  isOpen,
  onClose,
  side = 'right',
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  side?: 'left' | 'right';
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: side === 'right' ? 400 : -400 }}
            animate={{ x: 0 }}
            exit={{ x: side === 'right' ? 400 : -400 }}
            className={`fixed top-0 h-screen w-80 bg-white shadow-lg z-50 ${
              side === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            <div className="p-6">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Animated Tabs
 */
export function AnimatedTabs({
  tabs,
  defaultTab = 0,
}: {
  tabs: { label: string; content: ReactNode }[];
  defaultTab?: number;
}) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div>
      {/* Tab buttons */}
      <div className="flex border-b">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === index
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4"
          >
            {tabs[activeTab].content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Animated Toast/Notification
 */
export function AnimatedToast({
  message,
  type = 'info',
  onClose,
  duration = 3000,
}: {
  message: string;
  type?: 'info' | 'success' | 'error' | 'warning';
  onClose?: () => void;
  duration?: number;
}) {
  const [isVisible, setIsVisible] = useState(true);

  const colors = {
    info: 'bg-blue-500',
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          onAnimationComplete={() => {
            const timer = setTimeout(() => {
              setIsVisible(false);
              onClose?.();
            }, duration);
            return () => clearTimeout(timer);
          }}
          className={`fixed bottom-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg`}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Animated Form Group with Error
 */
export function AnimatedFormGroup({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block font-medium text-gray-700">{label}</label>
      {children}

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-red-500 text-sm"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Animated Progress Bar
 */
export function AnimatedProgressBar({
  progress,
  showLabel = true,
}: {
  progress: number;
  showLabel?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-blue-500"
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {showLabel && (
        <div className="text-sm text-gray-600">{Math.round(progress)}%</div>
      )}
    </div>
  );
}

/**
 * Animated Collapse/Accordion
 */
export function AnimatedCollapse({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 font-medium"
      >
        {title}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t px-4 py-3"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Animated Badge/Pulse
 */
export function AnimatedBadge({
  children,
  animate = true,
}: {
  children: ReactNode;
  animate?: boolean;
}) {
  return (
    <motion.span
      animate={animate ? { scale: [1, 1.1, 1] } : {}}
      transition={{
        repeat: animate ? Infinity : 0,
        duration: 2,
      }}
      className="inline-block px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-medium"
    >
      {children}
    </motion.span>
  );
}
