'use client'

import { ChevronRight, Zap, TrendingUp, Heart } from 'lucide-react'
import { Card, Stat, Button, Layout, Pill } from '@/components/ui'
import { SPELLS, ACTIVE_SPELLS, type Spell, type ActiveSpell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface HomeScreenProps {
  onNavigate: (screen: string) => void
  onSelectSpell: (spell: Spell) => void
  onSelectActiveSpell?: (spell: ActiveSpell) => void
  onConnect?: () => void
  onWalletClick?: () => void
  isEmpty?: boolean
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
  favoriteSpellIds?: number[]
}

export function HomeScreen({ onNavigate, onSelectSpell, onSelectActiveSpell, onConnect, onWalletClick, isEmpty = false, isConnected = true, isDesktop = false, theme = 'dark', favoriteSpellIds = [] }: HomeScreenProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const textGreen = theme === 'dark' ? 'text-green-400' : 'text-green-600'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'
  const iconBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-700'

  // Calculate portfolio totals
  const totalValue = ACTIVE_SPELLS.reduce((sum, s) => sum + parseFloat(s.currentValue.replace(',', '')), 0)
  const totalDeposited = ACTIVE_SPELLS.reduce((sum, s) => sum + parseFloat(s.deposited.replace(',', '')), 0)
  const totalEarned = totalValue - totalDeposited
  const totalPercent = ((totalEarned / totalDeposited) * 100).toFixed(1)

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      onWalletClick={onWalletClick}
      onNavigate={onNavigate}
      activeTab="home"
      isDesktop={isDesktop}
      theme={theme}
    >
      <div className={cn('px-2 py-3', !isDesktop && 'pb-16')}>
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center px-4 py-10">
            <div className={cn('w-8 h-8 rounded-pill flex items-center justify-center mb-3', iconBg)}>
              <Zap size={32} className={textSecondary} strokeWidth={1.5} />
            </div>
            <p className={cn('text-lg font-medium mb-1', textPrimary)}>No active spells</p>
            <p className={cn('text-center text-sm mb-4', textSecondary)}>
              Cast your first spell to start automating
            </p>
            <Button onClick={() => onNavigate('discover')} theme={theme}>
              Discover Spells
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Portfolio Summary */}
            <Card theme={theme}>
              <div className="flex items-center justify-between mb-2">
                <span className={cn('text-sm', textSecondary)}>Total Position</span>
                <div className={cn('flex items-center gap-1 text-sm', textGreen)}>
                  <TrendingUp size={14} strokeWidth={1.5} />
                  <span>+{totalPercent}%</span>
                </div>
              </div>
              <p className={cn('text-2xl font-semibold mb-3', textPrimary)}>
                ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
              <div className={cn('grid grid-cols-3 gap-2 pt-2 border-t', border)}>
                <Stat label="Deposited" value={`$${totalDeposited.toLocaleString()}`} theme={theme} />
                <Stat label="Earned" value={`+$${totalEarned.toFixed(2)}`} theme={theme} />
                <Stat label="Spells" value={ACTIVE_SPELLS.length.toString()} theme={theme} />
              </div>
            </Card>

            {/* Active Spells */}
            <div>
              <p className={cn('text-sm font-medium mb-2', textSecondary)}>Active Positions</p>
              <div className="space-y-1">
                {ACTIVE_SPELLS.map((spell) => (
                  <Card
                    key={spell.id}
                    theme={theme}
                    onClick={() => {
                      if (onSelectActiveSpell) {
                        onSelectActiveSpell(spell)
                        onNavigate('spell-management')
                      }
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className={cn('font-medium', textPrimary)}>{spell.name}</h3>
                          <Pill active theme={theme}>{spell.apy} APY</Pill>
                        </div>
                        <p className={cn('text-xs', textSecondary)}>{spell.protocol}</p>
                      </div>
                      <ChevronRight size={20} className={textSecondary} strokeWidth={1.5} />
                    </div>
                    <div className={cn('grid grid-cols-4 gap-1 pt-2 border-t', border)}>
                      <Stat label="Value" value={`$${spell.currentValue}`} theme={theme} />
                      <Stat label="Deposited" value={`$${spell.deposited}`} theme={theme} />
                      <Stat label="Earned" value={spell.earnedPercent} theme={theme} />
                      <Stat label="Next" value={spell.nextRun} theme={theme} />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Favorited Spells */}
            {favoriteSpellIds.length > 0 && (
              <div>
                <p className={cn('text-sm font-medium mb-2', textSecondary)}>
                  <Heart size={12} className="inline mr-1 text-red-500" fill="currentColor" />
                  Saved Spells
                </p>
                <div className="space-y-1">
                  {SPELLS.filter(spell => favoriteSpellIds.includes(spell.id)).map((spell) => (
                    <Card
                      key={spell.id}
                      theme={theme}
                      onClick={() => {
                        onSelectSpell(spell)
                        onNavigate('detail')
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={cn('font-medium mb-0.5', textPrimary)}>{spell.name}</h3>
                          <p className={cn('text-xs', textSecondary)}>{spell.description}</p>
                        </div>
                        <ChevronRight size={20} className={textSecondary} strokeWidth={1.5} />
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </Layout>
  )
}
