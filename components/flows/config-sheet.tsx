'use client'

import { useState, useMemo } from 'react'
import { X } from 'lucide-react'
import { Sheet, Card, Button } from '@/components/ui'
import { type Spell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface ConfigSheetProps {
  spell: Spell
  onClose: () => void
  onPreview: () => void
  amount: string
  setAmount: (amount: string) => void
  variant?: 'sheet' | 'modal'
  theme?: 'dark' | 'light'
}

const BALANCE = 5000

export function ConfigSheet({
  spell,
  onClose,
  onPreview,
  amount,
  setAmount,
  variant = 'sheet',
  theme = 'dark',
}: ConfigSheetProps) {
  const [selectedFreq, setSelectedFreq] = useState(0)

  const textPrimary = theme === 'dark' ? 'text-white' : 'text-light-50'
  const textSecondary = theme === 'dark' ? 'text-dark-200' : 'text-light-400'
  const textMuted = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const cardBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'

  const numericAmount = useMemo(() => {
    const parsed = parseFloat(amount.replace(/,/g, ''))
    return isNaN(parsed) ? 0 : parsed
  }, [amount])

  const minimum = parseFloat(spell?.minimum || '100')
  const isInsufficientBalance = numericAmount > BALANCE
  const isBelowMinimum = numericAmount > 0 && numericAmount < minimum
  const isEmpty = numericAmount === 0
  const hasError = isInsufficientBalance || isBelowMinimum

  const errorMessage = isInsufficientBalance 
    ? 'Insufficient balance' 
    : isBelowMinimum 
    ? `Minimum $${minimum} required` 
    : null

  const formatAmount = (value: number) => value.toLocaleString()

  const spellFee = (numericAmount * 0.001).toFixed(2)
  const gasEstimate = '2.50'
  const totalFees = (parseFloat(spellFee) + parseFloat(gasEstimate)).toFixed(2)

  return (
    <Sheet onClose={onClose} variant={variant} theme={theme}>
      <div className="px-2 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className={cn('text-xl font-semibold', textPrimary)}>{spell?.name || 'Configure'}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} theme={theme} className="h-[36px] w-[36px]">
            <X size={24} strokeWidth={1.5} />
          </Button>
        </div>

        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <label className={cn('text-sm', textSecondary)}>Amount</label>
            <span className={cn('text-sm', textMuted)}>Balance: {BALANCE.toLocaleString()} {spell?.asset?.split(' ')[0] || 'USDC'}</span>
          </div>
          <div className={cn(
            'rounded-card p-2 flex items-center justify-between border',
            cardBg,
            hasError ? 'border-red-500' : 'border-transparent'
          )}>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className={cn('bg-transparent text-2xl font-medium outline-none w-full', textPrimary)}
            />
            <span className={cn('font-medium flex-shrink-0', textPrimary)}>{spell?.asset?.split(' ')[0] || 'USDC'}</span>
          </div>
          {errorMessage && (
            <p className="text-xs text-red-500 mt-1">{errorMessage}</p>
          )}
          <div className="flex gap-1 mt-2">
            {[
              { label: '25%', value: BALANCE * 0.25 },
              { label: '50%', value: BALANCE * 0.5 },
              { label: 'MAX', value: BALANCE },
            ].map((opt) => (
              <Button
                key={opt.label}
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => setAmount(formatAmount(opt.value))}
                theme={theme}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>

        <Card theme={theme} className="mb-3">
          <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Preview</h3>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className={textSecondary}>You'll deposit</span>
              <span className={textPrimary}>{amount || '0'} {spell?.asset?.split(' ')[0] || 'USDC'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className={textSecondary}>Est. APY</span>
              <span className={textPrimary}>{spell?.yield || '12.4%'}</span>
            </div>
          </div>
        </Card>

        <Card theme={theme} className="mb-3">
          <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Fees</h3>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className={textSecondary}>Spell fee (0.1%)</span>
              <span className={textPrimary}>${spellFee}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className={textSecondary}>Gas estimate</span>
              <span className={textPrimary}>~${gasEstimate}</span>
            </div>
            <div className="flex justify-between text-sm pt-1 border-t border-dark-700">
              <span className={textSecondary}>Total</span>
              <span className={textPrimary}>~${totalFees}</span>
            </div>
          </div>
        </Card>

        <Button 
          onClick={onPreview} 
          className="w-full" 
          theme={theme}
          disabled={isEmpty || hasError}
        >
          {isEmpty ? 'Enter Amount' : hasError ? errorMessage : 'Cast Spell'}
        </Button>
      </div>
    </Sheet>
  )
}
