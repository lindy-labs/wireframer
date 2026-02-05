'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'default' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  theme?: 'dark' | 'light'
}

export function IconButton({
  children,
  variant = 'default',
  size = 'md',
  theme = 'dark',
  className,
  ...props
}: IconButtonProps) {
  const variants = {
    default: theme === 'dark'
      ? 'bg-dark-800 text-white hover:bg-dark-700'
      : 'bg-light-800 text-light-50 hover:bg-light-700',
    ghost: theme === 'dark'
      ? 'text-dark-200 hover:text-white hover:bg-dark-800'
      : 'text-light-400 hover:text-light-50 hover:bg-light-800',
  }

  const sizes = {
    sm: 'w-[28px] h-[28px]',
    md: 'w-[32px] h-[32px]',
    lg: 'w-[40px] h-[40px]',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        'disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      data-component="IconButton"
      data-file="components/ui/icon-button.tsx"
      data-props={`variant="${variant}", size="${size}"`}
      {...props}
    >
      {children}
    </button>
  )
}
