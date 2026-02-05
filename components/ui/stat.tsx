'use client'

import { cn } from '@/lib/utils'

interface StatProps {
  label: string
  value: string
  className?: string
  theme?: 'dark' | 'light'
}

export function Stat({ label, value, className, theme = 'dark' }: StatProps) {
  const labelColor = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const valueColor = theme === 'dark' ? 'text-white' : 'text-black'

  return (
    <div
      className={className}
      data-component="Stat"
      data-file="components/ui/stat.tsx"
      data-props={`label="${label}", value="${value}"`}
    >
      <p className={cn('text-sm mb-0.5', labelColor)}>
        {label}
      </p>
      <p className={cn('text-sm font-medium', valueColor)}>{value}</p>
    </div>
  )
}
