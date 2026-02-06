'use client'

import { ChevronLeft, ExternalLink } from 'lucide-react'
import { Card, Stat, Button, IconButton, Layout, Pill } from '@/components/ui'
import { type SpellHistoryItem } from '@/lib/data'
import { cn } from '@/lib/utils'

interface SpellSummaryScreenProps {
  spell: SpellHistoryItem
  onNavigate: (screen: string) => void
  onRecast: () => void
  onConnect?: () => void
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

const EXECUTION_HISTORY = [
  { timestamp: 'Jan 30, 2026', action: 'Spell cancelled', txHash: '0x1a2b...3c4d' },
  { timestamp: 'Jan 28, 2026', action: 'Compounded 15.2 USDC', txHash: '0x2b3c...4d5e' },
  { timestamp: 'Jan 25, 2026', action: 'Compounded 14.8 USDC', txHash: '0x3c4d...5e6f' },
  { timestamp: 'Jan 22, 2026', action: 'Compounded 14.1 USDC', txHash: '0x4d5e...6f7g' },
  { timestamp: 'Jan 15, 2026', action: 'Spell cast', txHash: '0x5e6f...7g8h' },
]

export function SpellSummaryScreen({
  spell,
  onNavigate,
  onRecast,
  onConnect,
  isConnected = true,
  isDesktop = false,
  theme = 'dark',
}: SpellSummaryScreenProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'

  const getPnlColor = (pnl: string) => {
    if (pnl.startsWith('+')) return 'text-green-500'
    if (pnl.startsWith('-')) return 'text-red-500'
    return textSecondary
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed': return ''
      case 'cancelled': return 'bg-dark-700 text-dark-300'
      case 'failed': return 'bg-red-500/10 text-red-500'
      default: return ''
    }
  }

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      isDesktop={isDesktop}
      theme={theme}
    >
      <div className={cn('px-2 py-3', !isDesktop && 'pb-20')}>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <IconButton variant="ghost" size="sm" theme={theme} onClick={() => onNavigate('activity')}>
              <ChevronLeft size={16} strokeWidth={1.5} />
            </IconButton>
            <h1 className={cn('text-xl font-semibold tracking-tight', textPrimary)}>
              {spell.name}
            </h1>
          </div>
          <Pill 
            active={spell.status === 'completed'} 
            theme={theme}
            className={getStatusStyle(spell.status)}
          >
            {spell.status.charAt(0).toUpperCase() + spell.status.slice(1)}
          </Pill>
        </div>

        {/* Summary Card */}
        <Card theme={theme} className="mb-3">
          <div className="text-center mb-4">
            <p className={cn('text-sm mb-1', textSecondary)}>Total P&L</p>
            <p className={cn('text-3xl font-semibold', getPnlColor(spell.pnl))}>
              {spell.pnl}
            </p>
            <p className={cn('text-sm', getPnlColor(spell.pnlPercent))}>
              {spell.pnlPercent}
            </p>
          </div>

          <div className={cn('grid grid-cols-2 gap-3 pt-3 border-t', border)}>
            <Stat label="Entry amount" value={`$${spell.entryAmount}`} theme={theme} />
            <Stat label="Exit amount" value={`$${spell.exitAmount}`} theme={theme} />
            <Stat label="Duration" value={spell.duration} theme={theme} />
            <Stat label="APY achieved" value={spell.apy} theme={theme} />
          </div>
        </Card>

        {/* Details */}
        <Card theme={theme} className="mb-3">
          <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Details</h3>
          <div className="space-y-2">
            {[
              { label: 'Asset', value: spell.asset },
              { label: 'Protocol', value: spell.protocol },
              { label: 'Date closed', value: spell.date },
              { label: 'Total yield earned', value: spell.pnl },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className={cn('text-sm', textSecondary)}>{item.label}</span>
                <span className={cn('text-sm', textPrimary)}>{item.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Execution History */}
        <Card theme={theme} className="mb-3">
          <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Execution History</h3>
          <div className="space-y-2">
            {EXECUTION_HISTORY.map((log, i) => (
              <div key={i} className={cn('flex items-center justify-between py-1', i < EXECUTION_HISTORY.length - 1 && `border-b ${border}`)}>
                <div>
                  <p className={cn('text-sm', textPrimary)}>{log.action}</p>
                  <p className={cn('text-xs', textSecondary)}>{log.timestamp}</p>
                </div>
                <button className="flex items-center gap-1 text-xs text-blue-500">
                  <span>{log.txHash}</span>
                  <ExternalLink size={12} />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Fixed CTA */}
      <div className={cn(
        'px-2 pt-3 pb-4',
        !isDesktop && (theme === 'dark'
          ? 'sticky bottom-0 bg-gradient-to-t from-dark-900 via-dark-900 to-transparent'
          : 'sticky bottom-0 bg-gradient-to-t from-white via-white to-transparent')
      )}>
        <Button onClick={onRecast} className="w-full" theme={theme}>
          Recast This Spell
        </Button>
      </div>
    </Layout>
  )
}
