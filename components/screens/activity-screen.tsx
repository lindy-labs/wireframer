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
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

export function ActivityScreen({
  onNavigate,
  onSelectHistoryItem,
  onConnect,
  onWalletClick,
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
      <div className={cn('px-2 py-3', !isDesktop && 'pb-16')}>
        <h1 className={cn('text-xl font-semibold tracking-tight mb-3', textPrimary)}>
          Activity
        </h1>

        {/* Filter tabs */}
        <div className="flex gap-1 mb-3 overflow-x-auto no-scrollbar">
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

        {/* Activity list */}
        {filteredHistory.length === 0 ? (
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
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={cn('font-medium', textPrimary)}>{item.name}</h3>
                      <Pill 
                        active={item.status === 'completed'} 
                        theme={theme}
                        className={item.status === 'failed' ? 'bg-red-500/10 text-red-500' : item.status === 'cancelled' ? 'bg-dark-700 text-dark-300' : ''}
                      >
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </Pill>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn('text-xs', textSecondary)}>{item.date}</span>
                      <span className={cn('text-xs', textSecondary)}>{item.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn('text-sm font-medium', getPnlColor(item.pnl))}>
                      {item.pnl}
                    </span>
                    <ChevronRight size={16} className={textSecondary} strokeWidth={1.5} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
