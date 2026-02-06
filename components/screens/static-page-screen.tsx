'use client'

import { ChevronLeft } from 'lucide-react'
import { IconButton, Layout } from '@/components/ui'
import { cn } from '@/lib/utils'

interface StaticPageScreenProps {
  pageId: string
  onNavigate: (screen: string) => void
  onConnect?: () => void
  isConnected?: boolean
  isDesktop?: boolean
  theme?: 'dark' | 'light'
}

const PAGE_CONTENT: Record<string, { title: string; content: string[] }> = {
  terms: {
    title: 'Terms of Service',
    content: [
      'Last updated: February 2026',
      '1. Acceptance of Terms',
      'By accessing and using Spells, you agree to be bound by these Terms of Service and all applicable laws and regulations.',
      '2. Use of Service',
      'Spells provides non-custodial DeFi execution services. You are responsible for maintaining the security of your wallet and private keys.',
      '3. Risks',
      'DeFi protocols carry inherent risks including but not limited to smart contract vulnerabilities, market volatility, and liquidation risks.',
      '4. No Financial Advice',
      'Nothing on this platform constitutes financial, investment, or trading advice. Always do your own research.',
      '5. Limitation of Liability',
      'Spells is provided "as is" without warranties of any kind. We are not liable for any losses incurred through use of the platform.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    content: [
      'Last updated: February 2026',
      '1. Information We Collect',
      'We collect wallet addresses and transaction data necessary to provide our services. We do not collect personal identifying information.',
      '2. How We Use Information',
      'Transaction data is used solely to execute and monitor your spells. We do not sell or share your data with third parties.',
      '3. Data Storage',
      'All data is stored securely and encrypted. Transaction history is stored on-chain and is publicly accessible.',
      '4. Cookies',
      'We use essential cookies to maintain session state. No tracking or advertising cookies are used.',
      '5. Your Rights',
      'You can disconnect your wallet at any time. On-chain data cannot be deleted due to the nature of blockchain technology.',
    ],
  },
  docs: {
    title: 'Documentation',
    content: [
      'Welcome to Spells Documentation',
      'Getting Started',
      '1. Connect your wallet using the Connect button',
      '2. Browse available spells in the Discover tab',
      '3. Select a spell and configure your parameters',
      '4. Review and cast your spell',
      'Managing Spells',
      'Active spells can be paused or cancelled from your Spellbook. Pausing stops new executions while keeping your position open. Cancelling unwinds your position and returns funds.',
      'Supported Protocols',
      'Spells currently supports Aave, Uniswap, Compound, Yearn, and Lido. More protocols are being added regularly.',
      'Fees',
      'Spells charges a 0.1% fee on deposits. Gas fees are paid separately and vary based on network conditions.',
    ],
  },
  support: {
    title: 'Support',
    content: [
      'Need Help?',
      'Contact Us',
      'Email: support@spells.fun',
      'Discord: discord.gg/spells',
      'Twitter: @spellsfun',
      'FAQ',
      'Q: Are my funds safe?',
      'A: Yes, Spells is non-custodial. Your funds remain in your wallet at all times.',
      'Q: What happens if a spell fails?',
      'A: Failed transactions are reverted and your funds remain in your wallet. Gas fees are still charged.',
      'Q: Can I cancel a spell?',
      'A: Yes, you can cancel any active spell from your Spellbook. Unwinding may take a few minutes.',
      'Q: What networks are supported?',
      'A: Currently Ethereum Mainnet only. More networks coming soon.',
    ],
  },
}

export function StaticPageScreen({
  pageId,
  onNavigate,
  onConnect,
  isConnected = true,
  isDesktop = false,
  theme = 'dark',
}: StaticPageScreenProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'

  const page = PAGE_CONTENT[pageId] || { title: 'Page Not Found', content: ['This page does not exist.'] }

  return (
    <Layout
      showHeader={true}
      isConnected={isConnected}
      onConnect={onConnect}
      onNavigate={onNavigate}
      isDesktop={isDesktop}
      theme={theme}
    >
      <div className={cn('px-2 py-3', !isDesktop && 'pb-16')}>
        <div className="flex items-center gap-2 mb-3">
          <IconButton variant="ghost" size="sm" theme={theme} onClick={() => onNavigate('home')}>
            <ChevronLeft size={16} strokeWidth={1.5} />
          </IconButton>
          <h1 className={cn('text-xl font-semibold tracking-tight', textPrimary)}>
            {page.title}
          </h1>
        </div>

        <div className="space-y-3 pl-8">
          {page.content.map((paragraph, i) => (
            <p 
              key={i} 
              className={cn(
                'text-sm',
                paragraph.match(/^\d\./) || paragraph.match(/^Q:/) || paragraph === 'Getting Started' || paragraph === 'Managing Spells' || paragraph === 'Supported Protocols' || paragraph === 'Fees' || paragraph === 'Contact Us' || paragraph === 'FAQ'
                  ? cn('font-medium mt-4', textPrimary)
                  : textSecondary
              )}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Layout>
  )
}
