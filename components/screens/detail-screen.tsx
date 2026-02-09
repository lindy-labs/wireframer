'use client'

import { ChevronLeft, Share, AlertTriangle, TrendingUp, Heart } from 'lucide-react'
import { Card, Stat, Button, IconButton, Layout, Pill } from '@/components/ui'
import { ACTIVE_SPELLS, type Spell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface DetailScreenProps {
  spell: Spell
  onNavigate: (screen: string) => void
  onCast: () => void
  onConnect?: () => void
  isConnected?: boolean
  hasCastSpell?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
  isFavorite?: boolean
  onToggleFavorite?: () => void
}

const RECENT_ACTIVITY = [
  { address: '0x4f2...8a3', amount: '500', time: '2m ago' },
  { address: '0x8a1...2c4', amount: '1,200', time: '15m ago' },
  { address: '0x2b3...9f1', amount: '2,500', time: '1h ago' },
]

export function DetailScreen({ spell, onNavigate, onCast, onConnect, isConnected = false, hasCastSpell = false, isDesktop = false, theme = 'dark', isFavorite = false, onToggleFavorite }: DetailScreenProps) {
  const bg = theme === 'dark' ? 'bg-dark-950' : 'bg-light-950'
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-700' : 'border-light-700'
  const gradient = theme === 'dark' ? 'from-dark-950 via-dark-950' : 'from-light-950 via-light-950'
  const cardBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'
  const warnBg = theme === 'dark' ? 'bg-amber-500/10' : 'bg-amber-100'
  const warnText = theme === 'dark' ? 'text-amber-400' : 'text-amber-700'

  // Content sections shared between layouts
  const StatsSection = () => (
    <Card theme={theme}>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="APY" value={spell.yield} theme={theme} />
        <Stat label="TVL" value="$1.2M" theme={theme} />
        <Stat label="Casters" value={spell.casts} theme={theme} />
      </div>
    </Card>
  )

  // Flow steps based on spell type
  const getFlowSteps = () => {
    switch (spell.name) {
      case 'Auto-Compound':
        return [
          { label: 'Deposit USDC', desc: 'Your funds are deposited into the protocol' },
          { label: 'Earn on Aave', desc: 'Start earning yield immediately' },
          { label: 'Auto-compound', desc: 'Rewards are reinvested automatically' },
          { label: 'Withdraw anytime', desc: 'No lock-up, exit when you want' },
        ]
      case 'DCA into ETH':
        return [
          { label: 'Set amount', desc: 'Choose how much USDC to convert' },
          { label: 'Weekly swaps', desc: 'Automatic trades via Uniswap' },
          { label: 'Accumulate ETH', desc: 'Build your position over time' },
          { label: 'Withdraw anytime', desc: 'Stop or pause whenever you want' },
        ]
      case 'Liquidation Shield':
        return [
          { label: 'Monitor health', desc: 'Track your position 24/7' },
          { label: 'Detect risk', desc: 'Alert when health factor drops' },
          { label: 'Auto-repay', desc: 'Repay debt before liquidation' },
          { label: 'Stay safe', desc: 'Protect your collateral' },
        ]
      case 'Yield Optimizer':
        return [
          { label: 'Deposit USDC', desc: 'Your funds enter the vault' },
          { label: 'Find best yield', desc: 'Yearn scans all protocols' },
          { label: 'Auto-rebalance', desc: 'Move funds to highest APY' },
          { label: 'Earn more', desc: 'Maximize returns passively' },
        ]
      default:
        return [
          { label: `Deposit ${spell.asset.split(' ')[0]}`, desc: 'Your funds are deposited' },
          { label: `Use ${spell.protocol}`, desc: 'Execute via protocol' },
          { label: 'Process', desc: 'Automation runs continuously' },
          { label: 'Earn rewards', desc: 'Collect your returns' },
        ]
    }
  }

  const FlowChartSection = () => {
    const steps = getFlowSteps()
    const stepNumBg = theme === 'dark' ? 'bg-dark-700' : 'bg-light-700'
    return (
      <Card theme={theme}>
        <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>How it works</h3>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium', stepNumBg, textPrimary)}>
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn('text-sm font-medium', textPrimary)}>{step.label}</p>
                <p className={cn('text-xs', textSecondary)}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    )
  }

  // Only show position if user has actually cast a spell in the prototype
  const userPosition = hasCastSpell ? ACTIVE_SPELLS.find(s => s.name === spell.name) : null

  const UserPositionSection = () => {
    if (!userPosition) return null
    const textGreen = 'text-green-500'
    return (
      <Card theme={theme}>
        <div className="flex items-center justify-between mb-2">
          <h3 className={cn('text-sm font-medium', textPrimary)}>Your Position</h3>
          <Pill active theme={theme}>Active</Pill>
        </div>
        <div className="flex items-baseline gap-1 mb-2">
          <span className={cn('text-xl font-semibold', textPrimary)}>${userPosition.currentValue}</span>
          <div className="flex items-center gap-0.5">
            <TrendingUp size={12} className={textGreen} />
            <span className={cn('text-xs', textGreen)}>{userPosition.earnedPercent}</span>
          </div>
        </div>
        <div className={cn('grid grid-cols-3 gap-2 pt-2 border-t', border)}>
          <Stat label="Deposited" value={`$${userPosition.deposited}`} theme={theme} />
          <Stat label="Earned" value={userPosition.earned} theme={theme} />
          <Stat label="Next run" value={userPosition.nextRun} theme={theme} />
        </div>
      </Card>
    )
  }

  const RisksSection = () => (
    <div className={cn('rounded-card p-2', warnBg)}>
      <div className="flex items-start gap-2">
        <AlertTriangle size={14} className={cn('flex-shrink-0 mt-0.5', warnText)} strokeWidth={1.5} />
        <div>
          <h3 className={cn('text-sm font-medium mb-1', warnText)}>Risks</h3>
          <ul className={cn('text-xs space-y-0.5', warnText)}>
            <li>• Smart contract risk</li>
            <li>• Protocol dependency ({spell.protocol})</li>
            <li>• Variable APY</li>
          </ul>
        </div>
      </div>
    </div>
  )

  const ActivitySection = () => (
    <Card theme={theme}>
      <h3 className={cn('text-sm font-medium mb-2', textPrimary)}>Recent activity</h3>
      <div className="space-y-1.5">
        {RECENT_ACTIVITY.map((activity, i) => (
          <div key={i} className={cn('flex items-center justify-between text-xs', textSecondary)}>
            <span>{activity.address} cast {activity.amount} USDC</span>
            <span>{activity.time}</span>
          </div>
        ))}
      </div>
    </Card>
  )

  const DetailsSection = () => (
    <div className="space-y-0">
      {[
        { label: 'Protocol', value: spell.protocol },
        { label: 'Network', value: 'Ethereum' },
        { label: 'Min deposit', value: `$${spell.minimum}` },
        { label: 'Audit', value: '✓ Verified' },
      ].map((item) => (
        <div
          key={item.label}
          className={cn('flex items-center justify-between py-1.5 border-b text-xs', border)}
        >
          <span className={textSecondary}>{item.label}</span>
          <span className={textPrimary}>{item.value}</span>
        </div>
      ))}
    </div>
  )

  const SidebarContent = () => (
    <>
      <Card theme={theme} className="mb-2">
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className={textSecondary}>Est. APY</span>
            <span className={cn('font-medium', textPrimary)}>{spell.yield}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className={textSecondary}>Min deposit</span>
            <span className={cn('font-medium', textPrimary)}>${spell.minimum}</span>
          </div>
        </div>
      </Card>
      <Button onClick={onCast} className="w-full" theme={theme}>
        Cast Spell
      </Button>
      <p className={cn('text-[10px] text-center mt-2', textSecondary)}>
        Cancel anytime. Funds returned in ~5 min.
      </p>
    </>
  )

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      isDesktop={isDesktop}
      sidebar={isDesktop ? <SidebarContent /> : undefined}
      theme={theme}
    >
      <div className={cn('px-2 py-2', !isDesktop && 'pb-16')}>
        {/* Back + Title + Actions */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <IconButton variant="ghost" size="sm" theme={theme} onClick={() => onNavigate('discover')}>
              <ChevronLeft size={16} strokeWidth={1.5} />
            </IconButton>
            <h1 className={cn('text-xl font-semibold tracking-tight', textPrimary)}>
              {spell.name}
            </h1>
          </div>
          <div className="flex items-center gap-1">
            <IconButton 
              variant="ghost" 
              size="sm" 
              theme={theme} 
              onClick={onToggleFavorite}
              className={isFavorite ? 'text-red-500' : ''}
            >
              <Heart size={16} strokeWidth={1.5} fill={isFavorite ? 'currentColor' : 'none'} />
            </IconButton>
            <IconButton variant="ghost" size="sm" theme={theme}>
              <Share size={16} strokeWidth={1.5} />
            </IconButton>
          </div>
        </div>
        <p className={cn('text-sm mb-2', textSecondary)}>{spell.description}</p>

        {/* Content */}
        <div className="space-y-1">
          {userPosition && <UserPositionSection />}
          <StatsSection />
          <FlowChartSection />
          <RisksSection />
          <ActivitySection />
          <DetailsSection />
        </div>
      </div>

      {/* Mobile floating CTA */}
      {!isDesktop && (
        <div className={cn(
          'sticky bottom-0 left-0 right-0 px-2 pt-3 pb-4 bg-gradient-to-t to-transparent',
          theme === 'dark' ? 'from-dark-900 via-dark-900' : 'from-white via-white'
        )}>
          <Button onClick={onCast} size="lg" className="w-full shadow-lg" theme={theme}>
            Cast Spell
          </Button>
        </div>
      )}
    </Layout>
  )
}
