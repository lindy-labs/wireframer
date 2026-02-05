'use client'

import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  theme?: 'dark' | 'light'
}

export function Card({ children, className, onClick, theme = 'dark' }: CardProps) {
  const bg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'
  const hover = onClick ? (theme === 'dark' ? 'hover:bg-dark-700 cursor-pointer active:scale-[0.98]' : 'hover:bg-light-700 cursor-pointer active:scale-[0.98]') : ''

  return (
    <div
      className={cn(bg, 'rounded-card p-2 transition-all', hover, className)}
      onClick={onClick}
      data-component="Card"
      data-file="components/ui/card.tsx"
      data-props={`clickable="${!!onClick}"`}
    >
      {children}
    </div>
  )
}
