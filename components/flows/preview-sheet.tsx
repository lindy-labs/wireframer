'use client'

import { X } from 'lucide-react'
import { Sheet, Card, Button } from '@/components/ui'
import { type Spell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface PreviewSheetProps {
  spell: Spell
  amount: string
  onClose: () => void
  onCast: () => void
  variant?: 'sheet' | 'modal'
  theme?: 'dark' | 'light'
}

export function PreviewSheet({ spell, amount, onClose, onCast, variant = 'sheet', theme = 'dark' }: PreviewSheetProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-light-50'
  const textSecondary = theme === 'dark' ? 'text-dark-200' : 'text-light-400'
  const textMuted = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-600' : 'border-light-600'

  const items = [
    ['Spell', spell?.name || 'Auto-Compound'],
    ['Deposit', `${amount || '1,000'} USDC`],
    ['Frequency', 'Every 6 hours'],
    ['Est. yield', spell?.yield || '12.4%'],
  ]

  return (
    <Sheet onClose={onClose} variant={variant} theme={theme}>
      <div className="px-2 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className={cn('text-xl font-semibold', textPrimary)}>Review</h2>
          <Button variant="ghost" size="icon" onClick={onClose} theme={theme} className="h-[36px] w-[36px]">
            <X size={24} strokeWidth={1.5} />
          </Button>
        </div>

        <Card theme={theme} className="mb-2">
          {items.map(([label, value], i, arr) => (
            <div
              key={label}
              className={cn('flex justify-between py-1', i < arr.length - 1 ? `border-b ${border}` : '')}
            >
              <span className={cn('text-sm', textSecondary)}>{label}</span>
              <span className={cn('text-sm font-medium', textPrimary)}>{value}</span>
            </div>
          ))}
        </Card>

        <Card theme={theme} className="mb-3">
          <div className="flex justify-between">
            <span className={cn('text-sm', textSecondary)}>Network fee</span>
            <span className={cn('text-sm', textPrimary)}>~$2.50</span>
          </div>
        </Card>

        <p className={cn('text-xs text-center mb-3', textMuted)}>
          By casting, you authorize automatic transactions. Cancel anytime.
        </p>

        <Button onClick={onCast} className="w-full" theme={theme}>
          Cast Spell
        </Button>
      </div>
    </Sheet>
  )
}
