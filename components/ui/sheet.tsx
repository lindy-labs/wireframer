'use client'

import { cn } from '@/lib/utils'

interface SheetProps {
  children: React.ReactNode
  onClose: () => void
  variant?: 'sheet' | 'modal'
  theme?: 'dark' | 'light'
}

export function Sheet({ children, onClose, variant = 'sheet', theme = 'dark' }: SheetProps) {
  const bg = theme === 'dark' ? 'bg-dark-900' : 'bg-light-900'
  const overlay = theme === 'dark' ? 'bg-dark-950/80' : 'bg-light-50/60'
  const handle = theme === 'dark' ? 'bg-dark-500' : 'bg-light-500'

  if (variant === 'modal') {
    return (
      <div
        className="absolute inset-0 z-50 fade-in flex items-center justify-center p-4"
        data-component="Sheet"
        data-file="components/ui/sheet.tsx"
        data-props={`variant="modal"`}
      >
        <div className={cn('absolute inset-0', overlay)} onClick={onClose} />
        <div className={cn('relative w-full max-w-[360px] rounded-card', bg)}>
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className="absolute inset-0 z-50 fade-in"
      data-component="Sheet"
      data-file="components/ui/sheet.tsx"
      data-props={`variant="sheet"`}
    >
      <div className={cn('absolute inset-0', overlay)} onClick={onClose} />
      <div className={cn('absolute bottom-0 left-0 right-0 rounded-t-sheet sheet-enter', bg)}>
        <div className="flex justify-center pt-1 pb-2">
          <div className={cn('w-5 h-0.5 rounded-pill', handle)} />
        </div>
        {children}
      </div>
    </div>
  )
}
