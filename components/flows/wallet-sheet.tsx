'use client'

import { X, Copy, ExternalLink, LogOut, ChevronRight, Image } from 'lucide-react'
import { Button, Card, Stat } from '@/components/ui'
import { cn } from '@/lib/utils'

interface WalletSheetProps {
  onClose: () => void
  onDisconnect: () => void
  variant?: 'sheet' | 'modal' | 'dropdown'
  theme?: 'dark' | 'light'
}

const WALLET_DATA = {
  address: '0x4f2...8a3d',
  fullAddress: '0x4f2a1b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8a3d',
  ens: 'vitalik.eth',
  totalBalance: '$12,847.50',
  assets: [
    { symbol: 'ETH', name: 'Ethereum', balance: '2.45', value: '$4,532.10', icon: '◇' },
    { symbol: 'USDC', name: 'USD Coin', balance: '5,250.00', value: '$5,250.00', icon: '○' },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', balance: '0.035', value: '$1,523.40', icon: '₿' },
    { symbol: 'AAVE', name: 'Aave', balance: '12.5', value: '$1,542.00', icon: '◈' },
  ],
}

export function WalletSheet({ onClose, onDisconnect, variant = 'sheet', theme = 'dark' }: WalletSheetProps) {
  const bg = theme === 'dark' ? 'bg-dark-900' : 'bg-white'
  const bgOverlay = 'bg-black/5 backdrop-blur-sm'
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'
  const cardBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(WALLET_DATA.fullAddress)
  }

  const isModal = variant === 'modal'
  const isDropdown = variant === 'dropdown'

  if (isDropdown) {
    return (
      <div className="absolute inset-0 z-50">
        <div className="absolute inset-0" onClick={onClose} />
        
        <div className={cn(
          'absolute top-2 right-2 w-[280px] rounded-2xl shadow-xl overflow-hidden animate-slide-up',
          theme === 'dark' ? 'bg-dark-900 border border-dark-700' : 'bg-white border border-light-700'
        )}>
          {/* Compact Header */}
          <div className={cn('flex items-center justify-between px-2 py-2 border-b', border)}>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className={cn('text-sm font-medium', textPrimary)}>{WALLET_DATA.ens}</span>
            </div>
            <button onClick={onClose} className={textSecondary}>
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>

          {/* Balance */}
          <div className={cn('px-2 py-2 border-b', border)}>
            <p className={cn('text-xs', textSecondary)}>Balance</p>
            <p className={cn('text-lg font-semibold', textPrimary)}>{WALLET_DATA.totalBalance}</p>
          </div>

          {/* Quick Actions */}
          <div className="p-2 space-y-1">
            <button 
              onClick={handleCopyAddress}
              className={cn('w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors', theme === 'dark' ? 'hover:bg-dark-800' : 'hover:bg-light-800', textPrimary)}
            >
              <Copy size={14} className={textSecondary} strokeWidth={1.5} />
              Copy Address
            </button>
            <button className={cn('w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors', theme === 'dark' ? 'hover:bg-dark-800' : 'hover:bg-light-800', textPrimary)}>
              <ExternalLink size={14} className={textSecondary} strokeWidth={1.5} />
              View on Explorer
            </button>
            <button 
              onClick={onDisconnect}
              className={cn('w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors text-red-500', theme === 'dark' ? 'hover:bg-dark-800' : 'hover:bg-light-800')}
            >
              <LogOut size={14} strokeWidth={1.5} />
              Disconnect
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('absolute inset-0 z-50 flex', isModal ? 'items-center justify-center' : 'items-end')}>
      <div className={cn('absolute inset-0', bgOverlay)} onClick={onClose} />
      
      <div className={cn(
        'relative w-full max-h-[85%] overflow-auto',
        isModal ? 'max-w-[360px] rounded-2xl mx-4' : 'rounded-t-2xl',
        bg
      )}>
        {/* Header */}
        <div className={cn('flex items-center justify-between p-2 border-b', border)}>
          <h2 className={cn('text-base font-semibold', textPrimary)}>Wallet</h2>
          <button onClick={onClose} className={textSecondary}>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-2 space-y-2">
          {/* Address Card */}
          <Card theme={theme}>
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className={cn('text-sm font-medium', textPrimary)}>{WALLET_DATA.ens || WALLET_DATA.address}</p>
                <p className={cn('text-xs', textSecondary)}>{WALLET_DATA.address}</p>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={handleCopyAddress}
                  className={cn('p-1.5 rounded-md transition-colors', theme === 'dark' ? 'hover:bg-dark-700' : 'hover:bg-light-700')}
                >
                  <Copy size={14} className={textSecondary} strokeWidth={1.5} />
                </button>
                <a 
                  href="#" 
                  className={cn('p-1.5 rounded-md transition-colors', theme === 'dark' ? 'hover:bg-dark-700' : 'hover:bg-light-700')}
                >
                  <ExternalLink size={14} className={textSecondary} strokeWidth={1.5} />
                </a>
              </div>
            </div>
            <div className={cn('pt-2 border-t', border)}>
              <p className={cn('text-xs mb-0.5', textSecondary)}>Total Balance</p>
              <p className={cn('text-xl font-semibold', textPrimary)}>{WALLET_DATA.totalBalance}</p>
            </div>
          </Card>

          {/* Assets */}
          <div>
            <p className={cn('text-sm font-medium mb-2', textSecondary)}>Assets</p>
            <div className="space-y-1">
              {WALLET_DATA.assets.map((asset) => (
                <Card key={asset.symbol} theme={theme} className="!p-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={cn('w-5 h-5 rounded-full flex items-center justify-center', cardBg)}>
                        <Image size={12} strokeWidth={1.5} className={textSecondary} />
                      </div>
                      <div>
                        <p className={cn('text-sm font-medium', textPrimary)}>{asset.symbol}</p>
                        <p className={cn('text-xs', textSecondary)}>{asset.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn('text-sm font-medium', textPrimary)}>{asset.balance}</p>
                      <p className={cn('text-xs', textSecondary)}>{asset.value}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <p className={cn('text-sm font-medium mb-2', textSecondary)}>Quick Actions</p>
            <div className="space-y-1">
              <button className={cn('w-full flex items-center justify-between p-2 rounded-card transition-colors', cardBg, theme === 'dark' ? 'hover:bg-dark-700' : 'hover:bg-light-700')}>
                <span className={cn('text-sm', textPrimary)}>View on Explorer</span>
                <ExternalLink size={14} className={textSecondary} strokeWidth={1.5} />
              </button>
              <button className={cn('w-full flex items-center justify-between p-2 rounded-card transition-colors', cardBg, theme === 'dark' ? 'hover:bg-dark-700' : 'hover:bg-light-700')}>
                <span className={cn('text-sm', textPrimary)}>Transaction History</span>
                <ChevronRight size={14} className={textSecondary} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Disconnect */}
          <Button 
            variant="secondary" 
            className="w-full" 
            theme={theme}
            onClick={onDisconnect}
          >
            <LogOut size={14} strokeWidth={1.5} className="mr-2" />
            Disconnect Wallet
          </Button>
        </div>
      </div>
    </div>
  )
}
