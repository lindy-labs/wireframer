'use client'

import { Home, Compass, ChevronRight, ChevronLeft, Wallet, X, Plus, ArrowRight } from 'lucide-react'
import { Button, Card, Pill, Stat, IconButton, Header, Footer } from '@/components/ui'
import { cn } from '@/lib/utils'

interface ComponentShowcaseProps {
  componentId: string
  theme?: 'dark' | 'light'
}

export function ComponentShowcase({ componentId, theme = 'dark' }: ComponentShowcaseProps) {
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-light-50'
  const textSecondary = theme === 'dark' ? 'text-dark-200' : 'text-light-400'
  const cardBg = theme === 'dark' ? 'bg-dark-800' : 'bg-light-800'
  const sheetBg = theme === 'dark' ? 'bg-dark-900' : 'bg-light-900'
  const borderColor = theme === 'dark' ? 'border-dark-700' : 'border-light-700'
  const activeColor = theme === 'dark' ? 'text-white' : 'text-light-50'
  const inactiveColor = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  const iconBg = theme === 'dark' ? 'bg-dark-600' : 'bg-light-600'

  const renderComponent = () => {
    switch (componentId) {
      case 'header':
        return (
          <div className="space-y-4">
            <Section title="Disconnected" theme={theme}>
              <div className={cn('rounded-card overflow-hidden', sheetBg)}>
                <Header theme={theme} isConnected={false} />
              </div>
            </Section>
            <Section title="Connected" theme={theme}>
              <div className={cn('rounded-card overflow-hidden', sheetBg)}>
                <Header theme={theme} isConnected={true} />
              </div>
            </Section>
          </div>
        )

      case 'footer':
        return (
          <div className="space-y-4">
            <Section title="Default" theme={theme}>
              <div className={cn('rounded-card overflow-hidden', sheetBg)}>
                <Footer theme={theme} />
              </div>
            </Section>
          </div>
        )

      case 'button':
        return (
          <div className="space-y-4">
            <Section title="Variants" theme={theme}>
              <div className="flex flex-wrap gap-2">
                <Button theme={theme}>Default</Button>
                <Button variant="secondary" theme={theme}>Secondary</Button>
                <Button variant="ghost" theme={theme}>Ghost</Button>
              </div>
            </Section>
            <Section title="Sizes" theme={theme}>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" theme={theme}>Small</Button>
                <Button size="default" theme={theme}>Default</Button>
                <Button size="lg" theme={theme}>Large</Button>
              </div>
            </Section>
            <Section title="States" theme={theme}>
              <div className="flex flex-wrap gap-2">
                <Button theme={theme}>Enabled</Button>
                <Button disabled theme={theme}>Disabled</Button>
              </div>
            </Section>
            <Section title="Full width" theme={theme}>
              <Button className="w-full" theme={theme}>Cast Spell</Button>
            </Section>
          </div>
        )

      case 'icon-button':
        return (
          <div className="space-y-4">
            <Section title="Variants" theme={theme}>
              <div className="flex flex-wrap gap-2">
                <IconButton theme={theme}>
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </IconButton>
                <IconButton variant="ghost" theme={theme}>
                  <X size={18} strokeWidth={1.5} />
                </IconButton>
              </div>
            </Section>
            <Section title="Sizes" theme={theme}>
              <div className="flex flex-wrap items-center gap-2">
                <IconButton size="sm" theme={theme}>
                  <ChevronLeft size={16} strokeWidth={1.5} />
                </IconButton>
                <IconButton size="md" theme={theme}>
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </IconButton>
                <IconButton size="lg" theme={theme}>
                  <ChevronLeft size={20} strokeWidth={1.5} />
                </IconButton>
              </div>
            </Section>
            <Section title="Common uses" theme={theme}>
              <div className="flex flex-wrap gap-2">
                <IconButton theme={theme}>
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </IconButton>
                <IconButton theme={theme}>
                  <X size={18} strokeWidth={1.5} />
                </IconButton>
                <IconButton theme={theme}>
                  <Plus size={18} strokeWidth={1.5} />
                </IconButton>
                <IconButton theme={theme}>
                  <ArrowRight size={18} strokeWidth={1.5} />
                </IconButton>
              </div>
            </Section>
          </div>
        )

      case 'card':
        return (
          <div className="space-y-4">
            <Section title="Basic" theme={theme}>
              <Card theme={theme}>
                <p className={textPrimary}>Card content goes here</p>
              </Card>
            </Section>
            <Section title="With stats" theme={theme}>
              <Card theme={theme}>
                <div className="grid grid-cols-4 gap-2">
                  <Stat label="Min" value="$100" theme={theme} />
                  <Stat label="Asset" value="USDC" theme={theme} />
                  <Stat label="Casts" value="2.4K" theme={theme} />
                  <Stat label="Yield" value="12.4%" theme={theme} />
                </div>
              </Card>
            </Section>
            <Section title="Clickable" theme={theme}>
              <Card theme={theme} onClick={() => {}}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={cn('font-medium', textPrimary)}>Auto-Compound</h3>
                    <p className={cn('text-sm', textSecondary)}>Reinvest yields automatically</p>
                  </div>
                  <ChevronRight size={20} className={textSecondary} strokeWidth={1.5} />
                </div>
              </Card>
            </Section>
          </div>
        )

      case 'pill':
        return (
          <div className="space-y-4">
            <Section title="States" theme={theme}>
              <div className="flex flex-wrap gap-2">
                <Pill theme={theme}>Inactive</Pill>
                <Pill active theme={theme}>Active</Pill>
              </div>
            </Section>
            <Section title="In context" theme={theme}>
              <Card theme={theme}>
                <div className="flex items-center justify-between">
                  <span className={textPrimary}>Status</span>
                  <Pill active theme={theme}>Active</Pill>
                </div>
              </Card>
            </Section>
          </div>
        )

      case 'stat':
        return (
          <div className="space-y-4">
            <Section title="Individual" theme={theme}>
              <div className="flex flex-wrap gap-4">
                <Stat label="Balance" value="$5,000" theme={theme} />
                <Stat label="Earned" value="+$124.50" theme={theme} />
                <Stat label="Next" value="4h" theme={theme} />
              </div>
            </Section>
            <Section title="In grid" theme={theme}>
              <Card theme={theme}>
                <div className="grid grid-cols-4 gap-2">
                  <Stat label="Min" value="$100" theme={theme} />
                  <Stat label="Asset" value="USDC" theme={theme} />
                  <Stat label="Casts" value="2.4K" theme={theme} />
                  <Stat label="Yield" value="12.4%" theme={theme} />
                </div>
              </Card>
            </Section>
          </div>
        )

      case 'sheet':
        return (
          <div className="space-y-4">
            <Section title="Mobile bottom drawer" theme={theme}>
              <p className={cn('text-sm mb-2', textSecondary)}>
                Sheets slide up from the bottom on mobile devices.
              </p>
              <div className={cn('rounded-sheet p-3', sheetBg)}>
                <div className="flex justify-center pb-2">
                  <div className={cn('w-5 h-0.5 rounded-pill', theme === 'dark' ? 'bg-dark-500' : 'bg-light-500')} />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className={cn('text-xl font-semibold', textPrimary)}>Sheet Title</span>
                  <IconButton variant="ghost" size="sm" theme={theme}>
                    <X size={20} strokeWidth={1.5} />
                  </IconButton>
                </div>
                <p className={cn('text-sm', textSecondary)}>Sheet content goes here...</p>
              </div>
            </Section>
          </div>
        )

      case 'modal':
        return (
          <div className="space-y-4">
            <Section title="Desktop centered dialog" theme={theme}>
              <p className={cn('text-sm mb-2', textSecondary)}>
                Modals appear centered on desktop for better UX.
              </p>
              <div className={cn('rounded-card p-3', sheetBg)}>
                <div className="flex items-center justify-between mb-2">
                  <span className={cn('text-xl font-semibold', textPrimary)}>Modal Title</span>
                  <IconButton variant="ghost" size="sm" theme={theme}>
                    <X size={20} strokeWidth={1.5} />
                  </IconButton>
                </div>
                <p className={cn('text-sm mb-3', textSecondary)}>Modal content goes here...</p>
                <Button className="w-full" theme={theme}>Confirm</Button>
              </div>
            </Section>
          </div>
        )

      case 'input':
        return (
          <div className="space-y-4">
            <Section title="Basic" theme={theme}>
              <div className={cn('rounded-card p-2', cardBg)}>
                <input
                  type="text"
                  placeholder="Enter amount..."
                  className={cn('bg-transparent text-lg font-medium outline-none w-full', textPrimary)}
                />
              </div>
            </Section>
            <Section title="With label and suffix" theme={theme}>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={cn('text-sm', textSecondary)}>Amount</label>
                  <span className={cn('text-sm', inactiveColor)}>Balance: 5,000 USDC</span>
                </div>
                <div className={cn('rounded-card p-2 flex items-center justify-between', cardBg)}>
                  <input
                    type="text"
                    defaultValue="1,000"
                    className={cn('bg-transparent text-2xl font-medium outline-none w-full', textPrimary)}
                  />
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Button variant="ghost" size="sm" className="h-auto px-1 py-0" theme={theme}>
                      MAX
                    </Button>
                    <span className={cn('font-medium', textPrimary)}>USDC</span>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        )

      case 'tab-bar':
        return (
          <div className="space-y-4">
            <Section title="Navigation" theme={theme}>
              <div className={cn('rounded-card border pt-1 pb-2', sheetBg, borderColor)}>
                <div className="flex justify-around">
                  <div className={cn('flex flex-col items-center p-1', activeColor)}>
                    <Home size={24} strokeWidth={1.5} />
                    <span className="text-[10px] mt-0.5">Home</span>
                  </div>
                  <div className={cn('flex flex-col items-center p-1', inactiveColor)}>
                    <Compass size={24} strokeWidth={1.5} />
                    <span className="text-[10px] mt-0.5">Discover</span>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        )

      case 'list-item':
        return (
          <div className="space-y-4">
            <Section title="Wallet list" theme={theme}>
              <div className="space-y-1">
                {['MetaMask', 'WalletConnect', 'Coinbase'].map((wallet) => (
                  <Card key={wallet} theme={theme} onClick={() => {}}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={cn('w-5 h-5 rounded-card flex items-center justify-center', iconBg)}>
                          <Wallet size={20} className={textSecondary} strokeWidth={1.5} />
                        </div>
                        <span className={cn('font-medium', textPrimary)}>{wallet}</span>
                      </div>
                      <ChevronRight size={20} className={textSecondary} strokeWidth={1.5} />
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
          </div>
        )

      default:
        return (
          <div className="flex items-center justify-center h-full">
            <p className={textSecondary}>Select a component from the sidebar</p>
          </div>
        )
    }
  }

  const componentName = {
    header: 'Header',
    footer: 'Footer',
    button: 'Button',
    'icon-button': 'Icon Button',
    card: 'Card',
    pill: 'Pill',
    stat: 'Stat',
    sheet: 'Sheet',
    modal: 'Modal',
    input: 'Input',
    'tab-bar': 'Tab Bar',
    'list-item': 'List Item',
  }[componentId] || 'Component'

  return (
    <div>
      <div className="mb-4">
        <h1 className={cn('text-2xl font-semibold tracking-tight', textPrimary)}>
          {componentName}
        </h1>
      </div>
      <div>
        {renderComponent()}
      </div>
    </div>
  )
}

function Section({ title, children, theme = 'dark' }: { title: string; children: React.ReactNode; theme?: 'dark' | 'light' }) {
  const textSecondary = theme === 'dark' ? 'text-dark-200' : 'text-light-400'

  return (
    <div>
      <h3 className={cn('text-sm font-medium mb-2', textSecondary)}>{title}</h3>
      {children}
    </div>
  )
}
