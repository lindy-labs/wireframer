'use client'

import { Header } from './header'
import { Footer } from './footer'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: React.ReactNode
  sidebar?: React.ReactNode
  showHeader?: boolean
  showFooter?: boolean
  isConnected?: boolean
  onConnect?: () => void
  onWalletClick?: () => void
  onNavigate?: (screen: string) => void
  activeTab?: string
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

export function Layout({
  children,
  sidebar,
  showHeader = true,
  showFooter = true,
  isConnected = false,
  onConnect,
  onWalletClick,
  onNavigate,
  activeTab = 'home',
  isDesktop = false,
  theme = 'dark',
}: LayoutProps) {
  const bg = theme === 'dark' ? 'bg-dark-950' : 'bg-light-800'
  const border = theme === 'dark' ? 'border-dark-800' : 'border-light-700'

  return (
    <div className={cn('min-h-full flex flex-col', bg)}>
      {showHeader && (
        <Header isConnected={isConnected} onConnect={onConnect} onWalletClick={onWalletClick} onNavigate={onNavigate} activeTab={activeTab} isDesktop={isDesktop} theme={theme} />
      )}

      <div className="flex-1 flex justify-center overflow-auto">
        <div className={cn(
          'w-full flex',
          isDesktop ? 'max-w-[960px]' : 'max-w-[480px]'
        )}>
          {/* Sidebar - desktop only */}
          {isDesktop && sidebar && (
            <div className={cn('w-[260px] flex-shrink-0 border-r', border)}>
              <div className="sticky top-0 p-4">
                {sidebar}
              </div>
            </div>
          )}

          {/* Main content */}
          <div className="flex-1 min-w-0 relative">
            {children}
          </div>
        </div>
      </div>

      {showFooter && <Footer theme={theme} />}
    </div>
  )
}
