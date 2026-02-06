'use client'

import { cn } from '@/lib/utils'

interface FooterProps {
  theme?: 'dark' | 'light'
  onNavigate?: (page: string) => void
}

export function Footer({ theme = 'dark', onNavigate }: FooterProps) {
  const bg = theme === 'dark' ? 'bg-dark-950' : 'bg-light-800'
  const textPrimary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const textSecondary = theme === 'dark' ? 'text-dark-400' : 'text-light-500'
  const border = theme === 'dark' ? 'border-dark-800' : 'border-light-700'

  const footerLinks = [
    { id: 'terms', label: 'Terms' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'docs', label: 'Docs' },
    { id: 'support', label: 'Support' },
  ]

  return (
    <footer
      className={cn('px-4 py-2 border-t', bg, border)}
      data-component="Footer"
      data-file="components/ui/footer.tsx"
    >
      <div className="flex items-center justify-between">
        <span className={cn('text-xs', textSecondary)}>© 2025 Spells</span>
        <div className={cn('flex gap-3 text-xs', textPrimary)}>
          {footerLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate?.(link.id)}
              className="hover:underline"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}
