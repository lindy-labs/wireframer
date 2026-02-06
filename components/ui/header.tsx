'use client'

import { Book, Compass, Clock } from 'lucide-react'
import { Button } from './button'
import { cn } from '@/lib/utils'

interface HeaderProps {
  isConnected?: boolean
  onConnect?: () => void
  onWalletClick?: () => void
  onNavigate?: (screen: string) => void
  activeTab?: string
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

export function Header({ isConnected = false, onConnect, onWalletClick, onNavigate, activeTab = 'home', isDesktop = false, theme = 'dark' }: HeaderProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-800' : 'border-light-700'

  const navItems = [
    { id: 'home', icon: Book, label: 'Spellbook' },
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'activity', icon: Clock, label: 'Activity' },
  ]

  return (
    <header
      className={cn('flex items-center justify-between px-2 py-3 border-b', border, !isDesktop && 'pt-8')}
      data-component="Header"
      data-file="components/ui/header.tsx"
      data-props={`isConnected="${isConnected}"`}
    >
      <div className="flex items-center gap-4">
        <span className={cn('text-sm font-semibold', textPrimary)}>Spells</span>
        
        {/* Desktop navigation */}
        {isDesktop && onNavigate && (
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'flex items-center gap-1.5 px-2 py-1 rounded-md text-sm transition-colors',
                  activeTab === item.id 
                    ? textPrimary 
                    : cn(textSecondary, 'hover:' + textPrimary)
                )}
              >
                <item.icon size={14} strokeWidth={1.5} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        )}
      </div>

      {isConnected ? (
        <button
          onClick={onWalletClick}
          className={cn(
            'flex items-center gap-2 text-sm px-2 py-1 rounded-full',
            theme === 'dark' ? 'bg-dark-800 text-white' : 'bg-black text-white'
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span>0x4f2</span>
        </button>
      ) : (
        <Button onClick={onConnect} size="sm" variant="default" theme={theme}>
          Connect
        </Button>
      )}
    </header>
  )
}
