'use client'

import { useState } from 'react'
import { ChevronRight, Heart, Search } from 'lucide-react'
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
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const textGreen = theme === 'dark' ? 'text-green-400' : 'text-green-600'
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
      <div className={cn('px-2 py-2', !isDesktop && 'pb-16')}>
        <h1 className={cn('text-xl font-semibold tracking-tight mb-1', textPrimary)}>
          Discover
        </h1>
        <div className="px-0 pb-1 flex gap-1 overflow-x-auto no-scrollbar">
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
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className={cn('w-12 h-12 rounded-full flex items-center justify-center mb-3', theme === 'dark' ? 'bg-dark-800' : 'bg-light-800')}>
                <Search size={24} className={textSecondary} strokeWidth={1.5} />
              </div>
              <p className={cn('text-lg font-medium mb-1', textPrimary)}>No spells found</p>
              <p className={cn('text-sm text-center mb-4', textSecondary)}>
                Try a different category filter
              </p>
              <Button onClick={() => setFilter('All')} theme={theme}>
                Show All
              </Button>
            </div>
          ) : filtered.map((spell) => (
            <Card
              key={spell.id}
              theme={theme}
              onClick={() => {
                onSelectSpell(spell)
                onNavigate('detail')
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <h3 className={cn('text-sm font-medium truncate', textPrimary)}>{spell.name}</h3>
                  <span className={cn('text-xs flex-shrink-0', textGreen)}>{spell.yield}</span>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleFavorite?.(spell.id)
                    }}
                    className={cn(
                      'p-0.5 rounded-full transition-colors',
                      favoriteSpellIds.includes(spell.id) 
                        ? 'text-red-500' 
                        : theme === 'dark' ? 'text-dark-400 hover:text-dark-200' : 'text-light-400 hover:text-light-300'
                    )}
                  >
                    <Heart 
                      size={14} 
                      strokeWidth={1.5}
                      fill={favoriteSpellIds.includes(spell.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                  <ChevronRight size={14} className={textSecondary} strokeWidth={1.5} />
                </div>
              </div>
              <p className={cn('text-xs mb-1', textSecondary)}>{spell.description}</p>
              <div className={cn('flex items-center gap-3 pt-1.5 border-t text-xs', border, textSecondary)}>
                <span>Min {spell.minimum}</span>
                <span>{spell.asset.split(' ')[0]}</span>
                <span>{spell.casts} casts</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  )
}
