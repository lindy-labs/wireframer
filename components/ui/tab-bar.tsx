'use client'

import { Book, Compass, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TabBarProps {
  activeTab: string
  onNavigate: (tab: string) => void
  theme?: 'dark' | 'light'
}

export function TabBar({ activeTab, onNavigate, theme = 'dark' }: TabBarProps) {
  const bg = theme === 'dark' ? 'bg-dark-950 border-dark-700' : 'bg-light-950 border-light-700'
  const activeColor = theme === 'dark' ? 'text-white' : 'text-light-50'
  const inactiveColor = theme === 'dark' ? 'text-dark-300' : 'text-light-400'

  const tabs = [
    { id: 'home', icon: Book, label: 'Spellbook' },
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'activity', icon: Clock, label: 'Activity' },
  ]

  return (
    <div className={cn('absolute bottom-0 left-0 right-0 pb-4 pt-1 border-t', bg)}>
      <div className="flex justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={cn(
              'flex flex-col items-center p-1',
              activeTab === tab.id ? activeColor : inactiveColor
            )}
            onClick={() => onNavigate(tab.id)}
          >
            <tab.icon size={24} strokeWidth={1.5} />
            <span className="text-[10px] mt-0.5">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
