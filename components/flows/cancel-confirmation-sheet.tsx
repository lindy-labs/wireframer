'use client'

import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'

interface CancelConfirmationSheetProps {
  spellName: string
  currentPosition: string
  estimatedReturn: string
  unwindingFee: string
  onConfirm: () => void
  onClose: () => void
  variant?: 'sheet' | 'modal'
  theme?: 'dark' | 'light'
}

export function CancelConfirmationSheet({
  spellName,
  currentPosition,
  estimatedReturn,
  unwindingFee,
  onConfirm,
  onClose,
  variant = 'sheet',
  theme = 'dark',
}: CancelConfirmationSheetProps) {
  const bg = theme === 'dark' ? 'bg-dark-900' : 'bg-white'
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const handleBg = theme === 'dark' ? 'bg-dark-600' : 'bg-light-400'
  const detailBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-100'

  const isModal = variant === 'modal'

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/5 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          'relative w-full p-4 rounded-t-2xl',
          isModal && 'max-w-md rounded-2xl mb-auto mt-auto',
          bg
        )}
      >
        {!isModal && (
          <div className="flex justify-center mb-4">
            <div className={cn('w-10 h-1 rounded-full', handleBg)} />
          </div>
        )}

        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle size={20} className="text-red-500" strokeWidth={1.5} />
          <h2 className={cn('text-lg font-semibold', textPrimary)}>
            Cancel {spellName}?
          </h2>
        </div>
        <p className={cn('text-sm mb-4', textSecondary)}>
          This will unwind your position and return funds to your wallet. This may take a few minutes.
        </p>

        <div className={cn('rounded-lg p-3 mb-4 space-y-1', detailBg)}>
          <div className="flex justify-between text-sm">
            <span className={textSecondary}>Current position</span>
            <span className={textPrimary}>{currentPosition}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className={textSecondary}>Estimated return</span>
            <span className={textPrimary}>{estimatedReturn}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className={textSecondary}>Unwinding fee</span>
            <span className={textPrimary}>{unwindingFee}</span>
          </div>
        </div>

        <div className="space-y-1">
          <Button 
            onClick={onConfirm} 
            className="w-full bg-red-500 hover:bg-red-600 text-white" 
            theme={theme}
          >
            Cancel Spell
          </Button>
          <Button onClick={onClose} variant="ghost" className="w-full" theme={theme}>
            Keep Active
          </Button>
        </div>
      </div>
    </div>
  )
}
