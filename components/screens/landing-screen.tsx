'use client'

import { Image as ImageIcon } from 'lucide-react'
import { Button, Footer } from '@/components/ui'
import { cn } from '@/lib/utils'

const PROTOCOLS = [
  { name: 'Aave', logo: '/images/protocols/aave.svg' },
  { name: 'Uniswap', logo: '/images/protocols/uniswap.svg' },
  { name: 'Compound', logo: '/images/protocols/compound.svg' },
  { name: 'Yearn', logo: '/images/protocols/yearn.svg' },
  { name: 'Curve', logo: '/images/protocols/curve.svg' },
]

interface LandingScreenProps {
  onConnect: () => void
  onExplore?: () => void
  theme?: 'dark' | 'light'
  isDesktop?: boolean
}

export function LandingScreen({ onConnect, onExplore, theme = 'dark', isDesktop = false }: LandingScreenProps) {
  const bg = theme === 'dark' ? 'bg-dark-950' : 'bg-light-950'
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-500'
  const cardBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'

  if (isDesktop) {
    return (
      <div className={cn('min-h-full flex flex-col', bg)}>
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            {/* Replace with: <img src="/images/logo.svg" alt="Spells" className="h-5" /> */}
            <span className={cn('text-sm font-semibold', textPrimary)}>Spells</span>
          </div>
          <Button onClick={onConnect} size="sm" theme={theme}>
            Connect Wallet
          </Button>
        </nav>

        {/* Hero */}
        <div className="flex-1 flex items-center px-6">
          <div className="flex items-center gap-8 w-full">
            {/* Left content */}
            <div className="flex-1">
              <h1 className={cn('text-[40px] font-semibold tracking-tight mb-2 leading-tight', textPrimary)}>
                Automate your<br />DeFi strategies
              </h1>
              <p className={cn('text-sm mb-4 max-w-[320px]', textSecondary)}>
                Set up automated strategies that work while you sleep. Compound yields, DCA, and more.
              </p>

              {/* Protocol logos */}
              <div className="flex items-center gap-2 mb-4">
                {PROTOCOLS.map((protocol) => (
                  <div
                    key={protocol.name}
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-medium overflow-hidden',
                      theme === 'dark' ? 'bg-dark-700 text-dark-200' : 'bg-light-700 text-light-400'
                    )}
                    title={protocol.name}
                  >
                    {/* Will show image when available, fallback to initial */}
                    {protocol.name.charAt(0)}
                  </div>
                ))}
                <span className={cn('text-xs ml-1', textSecondary)}>+12 more</span>
              </div>

              <div className="flex gap-2">
                <Button onClick={onExplore || onConnect} size="default" theme={theme}>
                  Explore Spells
                </Button>
                <Button onClick={onConnect} variant="ghost" size="default" theme={theme}>
                  Learn More
                </Button>
              </div>

              {/* Stats */}
              <div className={cn('flex gap-6 mt-6 pt-6 border-t', theme === 'dark' ? 'border-dark-700' : 'border-light-700')}>
                {[
                  { value: '$2.4M', label: 'Total Volume' },
                  { value: '12.4%', label: 'Avg. APY' },
                  { value: '8.2K', label: 'Active Spells' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className={cn('text-lg font-semibold', textPrimary)}>{stat.value}</p>
                    <p className={cn('text-xs', textSecondary)}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Image placeholder */}
            <div className={cn('w-[400px] h-[320px] rounded-card flex items-center justify-center', cardBg)}>
              {/* Replace with: <img src="/images/hero.png" alt="" className="w-full h-full object-cover rounded-card" /> */}
              <ImageIcon size={48} className={textSecondary} strokeWidth={1} />
            </div>
          </div>
        </div>

        <Footer theme={theme} />
      </div>
    )
  }

  // Mobile layout
  return (
    <div className={cn('min-h-full flex flex-col', bg)}>
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        {/* Replace with: <img src="/images/logo.svg" alt="Spells" className="h-6 mb-3" /> */}
        <h1 className={cn('text-2xl font-semibold tracking-tight mb-1', textPrimary)}>
          Spells
        </h1>
        <p className={cn('text-sm mb-1', textSecondary)}>
          Automate your DeFi
        </p>
        <p className={cn('text-xs mb-4 max-w-[240px]', textSecondary)}>
          Set up automated strategies that work while you sleep.
        </p>
        <div className="flex flex-col gap-2 w-full max-w-[180px]">
          <Button onClick={onConnect} size="default" theme={theme} className="w-full">
            Connect Wallet
          </Button>
          {onExplore && (
            <Button onClick={onExplore} variant="ghost" size="default" theme={theme} className="w-full">
              Explore Spells
            </Button>
          )}
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex justify-center gap-4">
          {[
            { value: '$2.4M', label: 'TVL' },
            { value: '12.4%', label: 'APY' },
            { value: '8.2K', label: 'Spells' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className={cn('text-sm font-semibold', textPrimary)}>{stat.value}</p>
              <p className={cn('text-[10px]', textSecondary)}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer theme={theme} />
    </div>
  )
}
