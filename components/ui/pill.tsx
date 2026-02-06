'use client'

import { cn } from '@/lib/utils'

interface PillProps {
  children: React.ReactNode
  active?: boolean
  className?: string
  theme?: 'dark' | 'light'
}

export function Pill({ children, active = false, className, theme = 'dark' }: PillProps) {
  const styles = active
    ? theme === 'dark'
      ? 'bg-white text-black'
      : 'bg-black text-white'
    : theme === 'dark'
    ? 'bg-dark-700 text-dark-300'
    : 'bg-light-700 text-light-400'

  return (
    <span
      className={cn('px-1 py-0.5 text-xs font-medium rounded-pill', styles, className)}
      data-component="Pill"
      data-file="components/ui/pill.tsx"
      data-props={`active="${active}"`}
    >
      {children}
    </span>
  )
}
