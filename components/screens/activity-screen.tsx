'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Card, Button, Layout, Pill } from '@/components/ui'
import { SPELL_HISTORY, type SpellHistoryItem } from '@/lib/data'
import { cn } from '@/lib/utils'

interface ActivityScreenProps {
  onNavigate: (screen: string) => void
  onSelectHistoryItem: (item: SpellHistoryItem) => void
  onConnect?: () => void
  onWalletClick?: () => void
  isEmpty?: boolean
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

export function ActivityScreen({
  onNavigate,
  onSelectHistoryItem,
  onConnect,
  onWalletClick,
  isEmpty = false,
  isConnected = true,
  isDesktop = false,
  theme = 'dark',
}: ActivityScreenProps) {
  const [filter, setFilter] = useState<'all' | 'completed' | 'cancelled' | 'failed'>('all')

  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'completed', label: 'Completed' },
    { id: 'cancelled', label: 'Cancelled' },
    { id: 'failed', label: 'Failed' },
  ] as const

  const filteredHistory = filter === 'all' 
    ? SPELL_HISTORY 
    : SPELL_HISTORY.filter(item => item.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-500'
      case 'cancelled': return 'text-dark-400'
      case 'failed': return 'text-red-500'
      default: return textSecondary
    }
  }

  const getPnlColor = (pnl: string) => {
    if (pnl.startsWith('+')) return 'text-green-500'
    if (pnl.startsWith('-')) return 'text-red-500'
    return textSecondary
  }

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      onWalletClick={onWalletClick}
      onNavigate={onNavigate}
      activeTab="activity"
      isDesktop={isDesktop}
      theme={theme}
    >
      <div className={cn('px-2 py-2', !isDesktop && 'pb-16')}>
        <h1 className={cn('text-xl font-semibold tracking-tight mb-2', textPrimary)}>
          Activity
        </h1>

        {/* Filter tabs - hide when empty */}
        {!isEmpty && (
          <div className="flex gap-1 mb-2 overflow-x-auto no-scrollbar">
            {filters.map((f) => (
              <Button
                key={f.id}
                variant={filter === f.id ? 'default' : 'secondary'}
                size="sm"
                onClick={() => setFilter(f.id)}
                theme={theme}
              >
                {f.label}
              </Button>
            ))}
          </div>
        )}

        {/* Activity list */}
        {isEmpty || filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className={cn('text-lg font-medium mb-1', textPrimary)}>No activity yet</p>
            <p className={cn('text-sm text-center mb-4', textSecondary)}>
              Cast your first spell to see activity here
            </p>
            <Button onClick={() => onNavigate('discover')} theme={theme}>
              Discover Spells
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredHistory.map((item) => (
              <Card
                key={item.id}
                theme={theme}
                onClick={() => onSelectHistoryItem(item)}
              >
                {/* Top row: name + status */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className={cn('text-sm font-medium', textPrimary)}>{item.name}</h3>
                  <Pill 
                    active={item.status === 'completed'} 
                    theme={theme}
                    className={cn(item.status === 'failed' ? 'bg-red-500/10 text-red-500' : item.status === 'cancelled' ? (theme === 'dark' ? 'bg-dark-700 text-dark-300' : 'bg-light-700 text-light-400') : '')}
                  >
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </Pill>
                </div>

                {/* Value */}
                <p className={cn('text-xl font-semibold mb-2', getPnlColor(item.pnl))}>
                  {item.pnl}
                </p>

                {/* Bottom row: metadata + arrow */}
                <div className={cn('flex items-center justify-between pt-2 border-t', border)}>
                  <div className={cn('flex items-center gap-3 text-xs', textSecondary)}>
                    <span>{item.date}</span>
                    <span>{item.duration}</span>
                  </div>
                  <ChevronRight size={14} className={textSecondary} strokeWidth={1.5} />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
