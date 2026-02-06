'use client'

import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'

interface PauseConfirmationSheetProps {
  spellName: string
  onConfirm: () => void
  onClose: () => void
  variant?: 'sheet' | 'modal'
  theme?: 'dark' | 'light'
}

export function PauseConfirmationSheet({
  spellName,
  onConfirm,
  onClose,
  variant = 'sheet',
  theme = 'dark',
}: PauseConfirmationSheetProps) {
  const bg = theme === 'dark' ? 'bg-dark-900' : 'bg-white'
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const handleBg = theme === 'dark' ? 'bg-dark-600' : 'bg-light-400'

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

        <h2 className={cn('text-lg font-semibold mb-2', textPrimary)}>
          Pause {spellName}?
        </h2>
        <p className={cn('text-sm mb-6', textSecondary)}>
          No new executions will run while paused. Your position remains open.
        </p>

        <div className="space-y-1">
          <Button onClick={onConfirm} className="w-full" theme={theme}>
            Pause Spell
          </Button>
          <Button onClick={onClose} variant="ghost" className="w-full" theme={theme}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
