'use client'

import { ChevronLeft, ExternalLink } from 'lucide-react'
import { Card, Stat, Button, IconButton, Layout, Pill } from '@/components/ui'
import { type ActiveSpell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface SpellManagementScreenProps {
  spell: ActiveSpell
  onNavigate: (screen: string) => void
  onPause: () => void
  onResume: () => void
  onCancel: () => void
  onConnect?: () => void
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

const EXECUTION_LOG = [
  { timestamp: 'Feb 4, 10:30am', action: 'Compounded 12.5 USDC', txHash: '0x1a2b...3c4d' },
  { timestamp: 'Feb 3, 10:30am', action: 'Compounded 11.8 USDC', txHash: '0x2b3c...4d5e' },
  { timestamp: 'Feb 2, 10:30am', action: 'Compounded 12.1 USDC', txHash: '0x3c4d...5e6f' },
]

export function SpellManagementScreen({
  spell,
  onNavigate,
  onPause,
  onResume,
  onCancel,
  onConnect,
  isConnected = true,
  isDesktop = false,
  theme = 'dark',
}: SpellManagementScreenProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'
  const textGreen = 'text-green-500'

  const isPaused = spell.status === 'paused'

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      isDesktop={isDesktop}
      theme={theme}
    >
      <div className={cn('px-2 py-2', !isDesktop && 'pb-32')}>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <IconButton variant="ghost" size="sm" theme={theme} onClick={() => onNavigate('home')}>
              <ChevronLeft size={16} strokeWidth={1.5} />
            </IconButton>
            <h1 className={cn('text-xl font-semibold tracking-tight', textPrimary)}>
              {spell.name}
            </h1>
          </div>
          <Pill active={!isPaused} theme={theme} className={isPaused ? 'bg-amber-500/10 text-amber-500' : ''}>
            {isPaused ? 'Paused' : 'Active'}
          </Pill>
        </div>

        {/* Paused banner */}
        {isPaused && (
          <div className={cn('rounded-card p-3 mb-3 bg-amber-500/10')}>
            <p className="text-sm text-amber-500">
              This spell is paused. No new executions will run.
            </p>
          </div>
        )}

        {/* Performance */}
        <Card theme={theme} className="mb-3">
          <div className="flex items-baseline justify-between mb-1">
            <span className={cn('text-sm', textSecondary)}>Current Value</span>
            <div className="flex items-center gap-1">
              <span className={cn('text-xs', textGreen)}>{spell.earnedPercent}</span>
            </div>
          </div>
          <p className={cn('text-2xl font-semibold mb-3', textPrimary)}>
            ${spell.currentValue}
          </p>
          
          {/* Chart placeholder */}
          <div className={cn('h-24 rounded-lg mb-3 flex items-center justify-center', theme === 'dark' ? 'bg-dark-800' : 'bg-light-800')}>
            <span className={cn('text-xs', textSecondary)}>Performance chart</span>
          </div>

          {/* Timeframe tabs */}
          <div className="flex gap-1">
            {['1D', '1W', '1M', 'ALL'].map((t, i) => (
              <button
                key={t}
                className={cn(
                  'flex-1 py-1 text-xs rounded-md',
                  i === 2 ? (theme === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black') : textSecondary
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </Card>

        {/* Position Details */}
        <Card theme={theme} className="mb-3">
          <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Position Details</h3>
          <div className="space-y-1">
            {[
              { label: 'Entry amount', value: `$${spell.deposited}` },
              { label: 'Current position', value: `$${spell.currentValue}` },
              { label: 'Current APY', value: spell.apy },
              { label: 'Protocol', value: spell.protocol },
              { label: 'Running since', value: spell.startDate || 'Jan 15, 2026' },
              { label: 'Total yield earned', value: spell.earned },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className={cn('text-sm', textSecondary)}>{item.label}</span>
                <span className={cn('text-sm', textPrimary)}>{item.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Execution Log */}
        <Card theme={theme} className="mb-3">
          <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Recent Executions</h3>
          <div className="space-y-1">
            {EXECUTION_LOG.map((log, i) => (
              <div key={i} className={cn('flex items-center justify-between py-1', i < EXECUTION_LOG.length - 1 && `border-b ${border}`)}>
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

      {/* Fixed action buttons */}
      <div className={cn(
        'px-2 pt-3 pb-4 space-y-1',
        !isDesktop && (theme === 'dark' 
          ? 'sticky bottom-0 bg-gradient-to-t from-dark-900 via-dark-900 to-transparent'
          : 'sticky bottom-0 bg-gradient-to-t from-white via-white to-transparent')
      )}>
        {isPaused ? (
          <Button onClick={onResume} className="w-full" theme={theme}>
            Resume Spell
          </Button>
        ) : (
          <Button onClick={onPause} variant="secondary" className="w-full" theme={theme}>
            Pause Spell
          </Button>
        )}
        <Button onClick={onCancel} variant="ghost" className="w-full text-red-500 hover:text-red-600" theme={theme}>
          Cancel Spell
        </Button>
      </div>
    </Layout>
  )
}
