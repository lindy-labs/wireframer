'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-3 py-1.5 text-sm',
        sm: 'px-2 py-1 text-xs',
        lg: 'px-4 py-2 text-sm',
        icon: 'p-1.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  theme?: 'dark' | 'light'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, theme, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    // Map old theme prop to new CSS variable approach if needed
    const themeVariants = theme ? {
      default: theme === 'dark' ? 'bg-white text-black hover:bg-white/90' : 'bg-black text-white hover:bg-black/90',
      secondary: theme === 'dark' ? 'bg-dark-800 text-dark-100 hover:bg-dark-700' : 'bg-white text-light-300 border border-light-700 hover:bg-light-800',
      ghost: theme === 'dark' ? 'text-dark-200 hover:text-white hover:bg-dark-800' : 'text-light-400 hover:text-light-100 hover:bg-light-800',
    } : null

    const themeClass = themeVariants && variant && themeVariants[variant as keyof typeof themeVariants]

    return (
      <Comp
        className={cn(
          buttonVariants({ variant: themeClass ? undefined : variant, size, className }),
          themeClass,
          className
        )}
        ref={ref}
        data-component="Button"
        data-file="components/ui/button.tsx"
        data-props={`variant="${variant || 'default'}", size="${size || 'default'}"`}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
