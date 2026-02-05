'use client'

import { useState } from 'react'
import { ChevronRight, Heart } from 'lucide-react'
import { Card, Stat, Button, Layout } from '@/components/ui'
import { SPELLS, type Spell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface DiscoverScreenProps {
  onNavigate: (screen: string) => void
  onSelectSpell: (spell: Spell) => void
  onConnect?: () => void
  onWalletClick?: () => void
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
  favoriteSpellIds?: number[]
  onToggleFavorite?: (spellId: number) => void
}

export function DiscoverScreen({ onNavigate, onSelectSpell, onConnect, onWalletClick, isConnected = true, isDesktop = false, theme = 'dark', favoriteSpellIds = [], onToggleFavorite }: DiscoverScreenProps) {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Yield', 'Accumulate', 'Protection']
  const filtered = filter === 'All' ? SPELLS : SPELLS.filter((s) => s.category === filter)

  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      onWalletClick={onWalletClick}
      onNavigate={onNavigate}
      activeTab="discover"
      isDesktop={isDesktop}
      theme={theme}
    >
      <div className={cn('px-2 py-3', !isDesktop && 'pb-16')}>
        <h1 className={cn('text-xl font-semibold tracking-tight mb-2', textPrimary)}>
          Discover
        </h1>
        <div className="px-0 pb-2 flex gap-1 overflow-x-auto no-scrollbar">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setFilter(f)}
              theme={theme}
            >
              {f}
            </Button>
          ))}
        </div>
        <div className="px-0 space-y-1">
          {filtered.map((spell) => (
            <Card
              key={spell.id}
              theme={theme}
              onClick={() => {
                onSelectSpell(spell)
                onNavigate('detail')
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className={cn('font-medium mb-0.5', textPrimary)}>{spell.name}</h3>
                  <p className={cn('text-sm', textSecondary)}>{spell.description}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleFavorite?.(spell.id)
                    }}
                    className={cn(
                      'p-1 rounded-full transition-colors',
                      favoriteSpellIds.includes(spell.id) 
                        ? 'text-red-500' 
                        : theme === 'dark' ? 'text-dark-400 hover:text-dark-200' : 'text-light-400 hover:text-light-300'
                    )}
                  >
                    <Heart 
                      size={18} 
                      strokeWidth={1.5}
                      fill={favoriteSpellIds.includes(spell.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                  <ChevronRight
                    size={20}
                    className={textSecondary}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
              <div className={cn('grid grid-cols-4 gap-1 pt-2 border-t', border)}>
                <Stat label="Min" value={spell.minimum} theme={theme} />
                <Stat label="Asset" value={spell.asset.split(' ')[0]} theme={theme} />
                <Stat label="Casts" value={spell.casts} theme={theme} />
                <Stat label="Yield" value={spell.yield} theme={theme} />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  )
}
