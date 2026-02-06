'use client'

import { useEffect } from 'react'
import { ShieldCheck, Loader2, Check, X, WifiOff, AlertTriangle } from 'lucide-react'
import { Card, Button, Pill } from '@/components/ui'
import { type Spell } from '@/lib/data'
import { cn } from '@/lib/utils'

interface FullScreenStateProps {
  icon: React.ReactNode
  iconBg?: string
  title: string
  subtitle: string
  children?: React.ReactNode
  theme?: 'dark' | 'light'
}

function FullScreenState({ icon, iconBg, title, subtitle, children, theme = 'dark' }: FullScreenStateProps) {
  const bg = theme === 'dark' ? 'bg-dark-950' : 'bg-light-950'
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-light-50'
  const textSecondary = theme === 'dark' ? 'text-dark-200' : 'text-light-400'
  const defaultIconBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'

  return (
    <div className={cn('min-h-full w-full flex items-center justify-center fade-in', bg)}>
      <div className="flex flex-col items-center px-4 w-full max-w-sm">
        <div className={cn('w-8 h-8 rounded-pill flex items-center justify-center mb-2', iconBg || defaultIconBg)}>
          {icon}
        </div>
        <h2 className={cn('text-xl font-semibold mb-0.5', textPrimary)}>{title}</h2>
        <p className={cn('text-center text-sm mb-3', textSecondary)}>{subtitle}</p>
        {children}
      </div>
    </div>
  )
}

interface ApprovalScreenProps {
  onApprove: () => void
  theme?: 'dark' | 'light'
}

export function ApprovalScreen({ onApprove, theme = 'dark' }: ApprovalScreenProps) {
  const iconColor = theme === 'dark' ? 'text-white' : 'text-light-50'

  return (
    <FullScreenState
      icon={<ShieldCheck size={32} className={iconColor} strokeWidth={1.5} />}
      title="Approve in Wallet"
      subtitle="Confirm the transaction in your wallet"
      theme={theme}
    >
      <Button onClick={onApprove} className="w-full" theme={theme}>
        Simulate Approval
      </Button>
    </FullScreenState>
  )
}

interface PendingScreenProps {
  onComplete: () => void
  onFail: () => void
  theme?: 'dark' | 'light'
}

export function PendingScreen({ onComplete, onFail, theme = 'dark' }: PendingScreenProps) {
  const iconColor = theme === 'dark' ? 'text-white' : 'text-light-50'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'

  useEffect(() => {
    const t = setTimeout(() => (Math.random() > 0.15 ? onComplete() : onFail()), 2500)
    return () => clearTimeout(t)
  }, [onComplete, onFail])

  return (
    <FullScreenState
      icon={<Loader2 size={32} className={cn('animate-spin', iconColor)} strokeWidth={1.5} />}
      title="Casting spell..."
      subtitle="This usually takes 15-30 seconds"
      theme={theme}
    >
      <p className={cn('text-xs', textSecondary)}>Do not close this screen</p>
    </FullScreenState>
  )
}

interface SuccessScreenProps {
  spell: Spell
  amount: string
  onDone: () => void
  onCastAnother?: () => void
  theme?: 'dark' | 'light'
}

export function SuccessScreen({ spell, amount, onDone, onCastAnother, theme = 'dark' }: SuccessScreenProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-light-50'
  const textSecondary = theme === 'dark' ? 'text-dark-200' : 'text-light-400'
  const border = theme === 'dark' ? 'border-dark-600' : 'border-light-600'
  const iconBg = 'bg-green-500'
  const iconColor = 'text-white'

  return (
    <FullScreenState
      icon={<Check size={32} className={iconColor} strokeWidth={1.5} />}
      iconBg={iconBg}
      title="Spell Cast"
      subtitle={`${spell?.name || 'Auto-Compound'} is now active`}
      theme={theme}
    >
      <Card theme={theme} className="w-full mb-4">
        <div className="space-y-1">
          <div className={cn('flex justify-between py-1 border-b', border)}>
            <span className={cn('text-sm', textSecondary)}>Amount</span>
            <span className={cn('text-sm', textPrimary)}>{amount || '1,000'} {spell?.asset?.split(' ')[0] || 'USDC'}</span>
          </div>
          <div className={cn('flex justify-between py-1 border-b', border)}>
            <span className={cn('text-sm', textSecondary)}>Est. APY</span>
            <span className={cn('text-sm', textPrimary)}>{spell?.yield || '12.4%'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className={cn('text-sm', textSecondary)}>Status</span>
            <Pill active theme={theme}>Active</Pill>
          </div>
        </div>
      </Card>
      <div className="w-full space-y-1">
        <Button onClick={onDone} className="w-full" theme={theme}>
          View in Spellbook
        </Button>
        {onCastAnother && (
          <Button onClick={onCastAnother} variant="ghost" className="w-full" theme={theme}>
            Cast Another
          </Button>
        )}
        <Button variant="ghost" className="w-full" theme={theme}>
          View on Explorer
        </Button>
      </div>
    </FullScreenState>
  )
}

interface FailedScreenProps {
  onRetry: () => void
  onCancel: () => void
  errorType?: 'rejected' | 'gas' | 'slippage' | 'reverted' | 'network'
  theme?: 'dark' | 'light'
}

const ERROR_MESSAGES = {
  rejected: 'Transaction was rejected in your wallet',
  gas: 'Not enough ETH for gas fees',
  slippage: 'Price moved too much during execution',
  reverted: 'The transaction failed on-chain',
  network: 'Unable to connect to the network',
}

export function FailedScreen({ onRetry, onCancel, errorType = 'reverted', theme = 'dark' }: FailedScreenProps) {
  const iconBg = 'bg-red-500'
  const iconColor = 'text-white'

  return (
    <FullScreenState
      icon={<X size={32} className={iconColor} strokeWidth={1.5} />}
      iconBg={iconBg}
      title="Cast Failed"
      subtitle={ERROR_MESSAGES[errorType]}
      theme={theme}
    >
      <div className="w-full space-y-1">
        <Button onClick={onRetry} className="w-full" theme={theme}>
          Try Again
        </Button>
        <Button variant="ghost" className="w-full" onClick={onCancel} theme={theme}>
          Cancel
        </Button>
      </div>
    </FullScreenState>
  )
}

// Connection Error Screen - for wallet connection failures
interface ConnectionErrorScreenProps {
  onRetry: () => void
  onCancel: () => void
  errorType?: 'rejected' | 'timeout' | 'unsupported' | 'locked'
  theme?: 'dark' | 'light'
}

const CONNECTION_ERROR_MESSAGES = {
  rejected: 'Connection request was rejected',
  timeout: 'Connection timed out. Please try again',
  unsupported: 'This wallet is not supported',
  locked: 'Wallet is locked. Please unlock and try again',
}

export function ConnectionErrorScreen({ onRetry, onCancel, errorType = 'rejected', theme = 'dark' }: ConnectionErrorScreenProps) {
  const iconBg = 'bg-amber-500'
  const iconColor = 'text-white'

  return (
    <FullScreenState
      icon={<AlertTriangle size={32} className={iconColor} strokeWidth={1.5} />}
      iconBg={iconBg}
      title="Connection Failed"
      subtitle={CONNECTION_ERROR_MESSAGES[errorType]}
      theme={theme}
    >
      <div className="w-full space-y-1">
        <Button onClick={onRetry} className="w-full" theme={theme}>
          Try Again
        </Button>
        <Button variant="ghost" className="w-full" onClick={onCancel} theme={theme}>
          Cancel
        </Button>
      </div>
    </FullScreenState>
  )
}

// Network Error Screen - for network connectivity issues
interface NetworkErrorScreenProps {
  onRetry: () => void
  theme?: 'dark' | 'light'
}

export function NetworkErrorScreen({ onRetry, theme = 'dark' }: NetworkErrorScreenProps) {
  const iconBg = theme === 'dark' ? 'bg-dark-700' : 'bg-light-700'
  const iconColor = theme === 'dark' ? 'text-white' : 'text-black'

  return (
    <FullScreenState
      icon={<WifiOff size={32} className={iconColor} strokeWidth={1.5} />}
      iconBg={iconBg}
      title="No Connection"
      subtitle="Please check your internet connection and try again"
      theme={theme}
    >
      <Button onClick={onRetry} className="w-full" theme={theme}>
        Retry
      </Button>
    </FullScreenState>
  )
}
