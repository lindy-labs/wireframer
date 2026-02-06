'use client'

import { X, ChevronRight, Wallet } from 'lucide-react'
import { Sheet, Card, IconButton } from '@/components/ui'
import { cn } from '@/lib/utils'

interface ConnectSheetProps {
  onClose: () => void
  onConnect: () => void
  variant?: 'sheet' | 'modal'
  theme?: 'dark' | 'light'
}

export function ConnectSheet({ onClose, onConnect, variant = 'sheet', theme = 'dark' }: ConnectSheetProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const iconBg = theme === 'dark' ? 'bg-dark-700' : 'bg-light-700'

  const wallets = ['MetaMask', 'WalletConnect', 'Coinbase']

  return (
    <Sheet onClose={onClose} variant={variant} theme={theme}>
      <div className={cn('px-2', variant === 'modal' ? 'py-2' : 'pb-6')}>
        <div className="flex items-center justify-between mb-3">
          <h2 className={cn('text-xl font-semibold', textPrimary)}>Connect Wallet</h2>
          <IconButton variant="ghost" size="sm" onClick={onClose} theme={theme}>
            <X size={20} strokeWidth={1.5} />
          </IconButton>
        </div>
        <div className="space-y-1">
          {wallets.map((w) => (
            <Card
              key={w}
              theme={theme}
              onClick={onConnect}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div className={cn('w-5 h-5 rounded-card flex items-center justify-center', iconBg)}>
                  <Wallet size={20} className={textSecondary} strokeWidth={1.5} />
                </div>
                <span className={cn('font-medium', textPrimary)}>{w}</span>
              </div>
              <ChevronRight size={20} className={textSecondary} strokeWidth={1.5} />
            </Card>
          ))}
        </div>
      </div>
    </Sheet>
  )
}
