'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { Smartphone, Monitor, Signal, Wifi, BatteryFull, Settings, X, Sun, Moon, FileText } from 'lucide-react'
import html2canvas from 'html2canvas'

import { TabBar } from '@/components/ui'
import { LandingScreen, HomeScreen, DiscoverScreen, DetailScreen, ActivityScreen, SpellManagementScreen, SpellSummaryScreen, StaticPageScreen, ComponentShowcase } from '@/components/screens'
import {
  ConnectSheet,
  ConfigSheet,
  PreviewSheet,
  ApprovalScreen,
  PendingScreen,
  SuccessScreen,
  FailedScreen,
  PauseConfirmationSheet,
  CancelConfirmationSheet,
  WalletSheet,
} from '@/components/flows'
import { SPELLS, SPELL_HISTORY, ACTIVE_SPELLS, CORE_SCREENS, CONNECTING_FLOW, CASTING_FLOW, FLOW_STATES, COMPONENTS, VIEWPORT_SIZES, type Spell, type ActiveSpell, type SpellHistoryItem, type ViewportMode } from '@/lib/data'
import notesData from '@/lib/notes.json'
import { cn } from '@/lib/utils'

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-slide-up">
      <div className="bg-dark-800 text-white px-3 py-2 rounded-pill shadow-xl flex items-center gap-2">
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  )
}

export default function PrototypePage() {
  const [screen, setScreen] = useState('landing')
  const [activeTab, setActiveTab] = useState('home')
  const [selectedSpell, setSelectedSpell] = useState<Spell>(SPELLS[0])
  const [selectedActiveSpell, setSelectedActiveSpell] = useState<ActiveSpell>(ACTIVE_SPELLS[0])
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<SpellHistoryItem>(SPELL_HISTORY[0])
  const [flowState, setFlowState] = useState<string | null>(null)
  const [amount, setAmount] = useState('1,000')
  const [viewerMode, setViewerMode] = useState<'dark' | 'light'>('dark')
  const [viewportMode, setViewportMode] = useState<ViewportMode>('mobile')
  const [toast, setToast] = useState<string | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)
  const [sidebarTab, setSidebarTab] = useState<'design' | 'library'>('design')
  const [showSettings, setShowSettings] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [showWallet, setShowWallet] = useState(false)
  const [favoriteSpellIds, setFavoriteSpellIds] = useState<number[]>([1, 4]) // Pre-populate with some favorites for demo
  const phoneRef = useRef<HTMLDivElement>(null)

  const toggleFavorite = useCallback((spellId: number) => {
    setFavoriteSpellIds(prev => 
      prev.includes(spellId) 
        ? prev.filter(id => id !== spellId)
        : [...prev, spellId]
    )
  }, [])

  // Get notes for current screen/flow
  const currentNotesKey = flowState || screen
  const currentNotes = notesData[currentNotesKey as keyof typeof notesData] || { designGoal: '', engineeringNotes: '' }

  const currentViewport = VIEWPORT_SIZES[viewportMode]

  // Navigation handlers
  const handleNavigate = useCallback((target: string) => {
    setFlowState(null)
    if (target === 'landing') {
      setScreen('landing')
      setActiveTab('home')
    } else if (target === 'home') {
      setScreen('home')
      setActiveTab('home')
    } else if (target === 'home-empty') {
      setScreen('home-empty')
      setActiveTab('home')
    } else if (target === 'discover') {
      setScreen('discover')
      setActiveTab('discover')
    } else if (target === 'detail') {
      setScreen('detail')
    } else if (target === 'activity') {
      setScreen('activity')
      setActiveTab('activity')
    } else if (target === 'spell-management') {
      setScreen('spell-management')
    } else if (target === 'spell-summary') {
      setScreen('spell-summary')
    } else if (['terms', 'privacy', 'docs', 'support'].includes(target)) {
      setScreen(target)
    }
  }, [])

  const handleLandingConnect = () => {
    setFlowState('connect')
  }

  const handleSelectSpell = useCallback((spell: Spell) => {
    setSelectedSpell(spell)
  }, [])

  const handleScreenChange = (id: string) => {
    setFlowState(null)
    setSelectedComponent(null)
    handleNavigate(id)
  }

  const handleComponentSelect = (id: string) => {
    setFlowState(null)
    setSelectedComponent(id)
    setSidebarTab('library')
  }

  const handleFlowChange = (id: string) => {
    if (screen !== 'detail') setScreen('detail')
    setSelectedComponent(null)
    setFlowState(id)
  }

  // Cast flow handlers
  const handleStartCast = () => setFlowState('connect')
  const handleConnect = () => {
    // If coming from landing, go to home-empty after connecting
    if (screen === 'landing') {
      setFlowState(null)
      setScreen('home-empty')
      setActiveTab('home')
    } else {
      setFlowState('config')
    }
  }
  const handlePreview = () => setFlowState('preview')
  const handleCast = () => setFlowState('approval')
  const handleApprove = () => setFlowState('pending')
  const handleComplete = () => setFlowState('success')
  const handleFail = () => setFlowState('failed')
  const handleRetry = () => setFlowState('pending')
  const handleDone = () => {
    setFlowState(null)
    setScreen('home')
    setActiveTab('home')
  }
  const handleCancel = () => setFlowState(null)

  const copyToClipboard = async () => {
    if (!phoneRef.current) return
    setIsExporting(true)

    try {
      const canvas = await html2canvas(phoneRef.current, {
        scale: 2,
        backgroundColor: viewerMode === 'dark' ? '#0a0a0a' : '#fafafa',
        logging: false,
        useCORS: true,
      })

      // Try clipboard API first (requires HTTPS)
      if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        canvas.toBlob(async (blob) => {
          if (!blob) {
            setToast('Failed to generate image')
            setIsExporting(false)
            return
          }
          try {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
            setToast('Copied to clipboard!')
          } catch (err) {
            // Fallback: download the image instead
            downloadImage(canvas)
          }
          setIsExporting(false)
        }, 'image/png')
      } else {
        // Fallback for non-HTTPS or unsupported browsers
        downloadImage(canvas)
        setIsExporting(false)
      }
    } catch (err) {
      setToast('Export failed')
      setIsExporting(false)
    }
  }

  const downloadImage = (canvas: HTMLCanvasElement) => {
    const link = document.createElement('a')
    link.download = `spells-${screen}-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    setToast('Image downloaded!')
  }

  const statusBarColor = viewerMode === 'dark' ? 'text-white' : 'text-light-50'
  const phoneBg = viewerMode === 'dark' ? 'bg-dark-950' : 'bg-light-950'
  const phoneRing = viewerMode === 'dark' ? 'ring-dark-700' : 'ring-light-600'
  const homeIndicator = viewerMode === 'dark' ? 'bg-white' : 'bg-light-50'

  return (
    <div
      className={cn(
        'min-h-screen flex transition-colors duration-300',
        viewerMode === 'dark' ? 'bg-[#1a1a1a]' : 'bg-[#e5e5e5]'
      )}
    >
      {/* Floating Sidebar */}
      <div className="fixed left-2 top-2 bottom-2 w-[240px] z-10">
        <div className={cn(
          'h-full rounded-card p-3 flex flex-col shadow-xl',
          viewerMode === 'dark' ? 'bg-dark-900/95 backdrop-blur-sm' : 'bg-white/95 backdrop-blur-sm'
        )}>
          <div className="mb-3">
            <h1 className={cn('text-base font-semibold', viewerMode === 'dark' ? 'text-white' : 'text-black')}>Spells</h1>
            <p className={cn('text-xs', viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500')}>Prototype</p>
          </div>

          {/* Design / Library segmented controller */}
          <div className="mb-3">
            <div className={cn(
              'inline-flex rounded-pill p-0.5',
              viewerMode === 'dark' ? 'bg-dark-800' : 'bg-light-800'
            )}>
              <button
                className={cn(
                  'px-3 py-1 rounded-pill text-xs font-medium transition-colors',
                  sidebarTab === 'design'
                    ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                    : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                )}
                onClick={() => {
                  setSidebarTab('design')
                  setSelectedComponent(null)
                }}
              >
                Design
              </button>
              <button
                className={cn(
                  'px-3 py-1 rounded-pill text-xs font-medium transition-colors',
                  sidebarTab === 'library'
                    ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                    : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                )}
                onClick={() => {
                  setSidebarTab('library')
                  setFlowState(null)
                }}
              >
                Library
              </button>
            </div>
          </div>

          {/* Design tab content */}
          {sidebarTab === 'design' && (
            <div className="flex-1 overflow-auto">
              {/* Core Screens */}
              <div className="mb-3">
                <p className={cn('text-[10px] uppercase tracking-wide font-medium mb-1 px-2', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                  Core Screens
                </p>
                <div className="space-y-0.5">
                  {CORE_SCREENS.map((s) => (
                    <button
                      key={s.id}
                      className={cn(
                        'block px-2 py-1 text-sm transition-colors border-l-2',
                        screen === s.id && !flowState && !selectedComponent
                          ? viewerMode === 'dark' ? 'border-white text-white' : 'border-black text-black'
                          : viewerMode === 'dark' ? 'border-transparent text-dark-300 hover:text-white' : 'border-transparent text-light-500 hover:text-black'
                      )}
                      onClick={() => handleScreenChange(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Connecting Flow */}
              <div className="mb-3">
                <p className={cn('text-[10px] uppercase tracking-wide font-medium mb-1 px-2', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                  Connecting
                </p>
                <div className="space-y-0.5">
                  {CONNECTING_FLOW.map((s) => (
                    <button
                      key={s.id}
                      className={cn(
                        'block px-2 py-1 text-sm transition-colors border-l-2',
                        flowState === s.id
                          ? viewerMode === 'dark' ? 'border-white text-white' : 'border-black text-black'
                          : viewerMode === 'dark' ? 'border-transparent text-dark-300 hover:text-white' : 'border-transparent text-light-500 hover:text-black'
                      )}
                      onClick={() => handleFlowChange(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Casting Flow */}
              <div className="mb-3">
                <p className={cn('text-[10px] uppercase tracking-wide font-medium mb-1 px-2', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                  Casting
                </p>
                <div className="space-y-0.5">
                  {CASTING_FLOW.map((s) => (
                    <button
                      key={s.id}
                      className={cn(
                        'block px-2 py-1 text-sm transition-colors border-l-2',
                        flowState === s.id
                          ? viewerMode === 'dark' ? 'border-white text-white' : 'border-black text-black'
                          : viewerMode === 'dark' ? 'border-transparent text-dark-300 hover:text-white' : 'border-transparent text-light-500 hover:text-black'
                      )}
                      onClick={() => handleFlowChange(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Library tab content */}
          {sidebarTab === 'library' && (
            <div className="flex-1 overflow-auto space-y-0.5">
              {COMPONENTS.map((c) => (
                <button
                  key={c.id}
                  className={cn(
                    'block px-2 py-1 text-sm transition-colors border-l-2',
                    selectedComponent === c.id
                      ? viewerMode === 'dark' ? 'border-white text-white' : 'border-black text-black'
                      : viewerMode === 'dark' ? 'border-transparent text-dark-300 hover:text-white' : 'border-transparent text-light-500 hover:text-black'
                  )}
                  onClick={() => handleComponentSelect(c.id)}
                  title={c.description}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className={cn('pt-2 border-t', viewerMode === 'dark' ? 'border-dark-700' : 'border-light-700')}>
            <button
              onClick={() => setShowSettings(true)}
              className={cn(
                'flex items-center gap-2 px-2 py-1.5 w-full transition-colors rounded-card text-sm',
                viewerMode === 'dark' ? 'text-dark-300 hover:text-white hover:bg-dark-800' : 'text-light-500 hover:text-black hover:bg-light-800'
              )}
            >
              <Settings size={16} />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowSettings(false)} />
          <div className={cn(
            'relative rounded-card p-3 w-[280px] shadow-xl',
            viewerMode === 'dark' ? 'bg-dark-900' : 'bg-white'
          )}>
            <div className="flex items-center justify-between mb-3">
              <h2 className={cn('font-semibold', viewerMode === 'dark' ? 'text-white' : 'text-black')}>Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className={cn('p-0.5 transition-colors', viewerMode === 'dark' ? 'text-dark-300 hover:text-white' : 'text-light-500 hover:text-black')}
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className={cn('text-xs block mb-1', viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500')}>Theme</label>
                <div className={cn('rounded-pill p-0.5 inline-flex', viewerMode === 'dark' ? 'bg-dark-800' : 'bg-light-800')}>
                  <button
                    className={cn(
                      'px-3 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center justify-center gap-1',
                      viewerMode === 'dark' ? 'bg-white text-black' : 'text-light-500'
                    )}
                    onClick={() => {
                      setViewerMode('dark')
                      setShowSettings(false)
                    }}
                  >
                    <Moon size={14} />
                    Dark
                  </button>
                  <button
                    className={cn(
                      'px-3 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center justify-center gap-1',
                      viewerMode === 'light' ? 'bg-black text-white' : 'text-dark-300'
                    )}
                    onClick={() => {
                      setViewerMode('light')
                      setShowSettings(false)
                    }}
                  >
                    <Sun size={14} />
                    Light
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Prototype area */}
      <div className="flex-1 flex flex-col ml-[232px]">
        {/* Top bar */}
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex-1" />

          {/* Viewport switcher */}
          <div
            className={cn(
              'inline-flex p-0.5 rounded-pill',
              viewerMode === 'dark' ? 'bg-dark-800' : 'bg-light-800'
            )}
          >
            <button
              onClick={() => setViewportMode('mobile')}
              className={cn(
                'p-1.5 rounded-pill transition-colors',
                viewportMode === 'mobile'
                  ? viewerMode === 'dark'
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : viewerMode === 'dark'
                  ? 'text-dark-300 hover:text-white'
                  : 'text-light-500 hover:text-black'
              )}
              title="Mobile view"
            >
              <Smartphone size={16} />
            </button>
            <button
              onClick={() => setViewportMode('desktop')}
              className={cn(
                'p-1.5 rounded-pill transition-colors',
                viewportMode === 'desktop'
                  ? viewerMode === 'dark'
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : viewerMode === 'dark'
                  ? 'text-dark-300 hover:text-white'
                  : 'text-light-500 hover:text-black'
              )}
              title="Desktop view"
            >
              <Monitor size={16} />
            </button>
          </div>

          {/* Notes toggle */}
          <div
            className={cn(
              'inline-flex p-0.5 rounded-pill ml-2',
              viewerMode === 'dark' ? 'bg-dark-800' : 'bg-light-800'
            )}
          >
            <button
              onClick={() => setShowNotes(!showNotes)}
              className={cn(
                'p-1.5 rounded-pill transition-colors',
                showNotes
                  ? viewerMode === 'dark'
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : viewerMode === 'dark'
                  ? 'text-dark-300 hover:text-white'
                  : 'text-light-500 hover:text-black'
              )}
              title="Toggle notes"
            >
              <FileText size={16} />
            </button>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Prototype viewer */}
          <div
            className={cn(
              'flex-1 flex items-center justify-center p-4 overflow-auto',
              viewerMode === 'dark' ? 'dotted-grid' : 'dotted-grid-light'
            )}
          >
            {/* Component Showcase - no device frame */}
            {selectedComponent ? (
              <div className="overflow-auto max-w-[600px] w-full max-h-full p-2">
                <ComponentShowcase componentId={selectedComponent} theme={viewerMode} />
              </div>
            ) : (
              <div className="flex flex-col items-center">
              <div
                ref={phoneRef}
                className={cn('overflow-hidden relative shadow-2xl ring-1 transition-all duration-300', phoneBg, phoneRing)}
                style={{
                  width: currentViewport.width,
                  height: currentViewport.height,
                  borderRadius: viewportMode === 'mobile' ? 48 : 16,
                }}
              >
              {/* Status bar - mobile only */}
              {viewportMode === 'mobile' && (
                <div
                  className={cn(
                    'absolute top-0 left-0 right-0 h-6 flex items-center justify-between px-4 pt-2 z-20',
                    statusBarColor
                  )}
                >
                  <span className="text-sm font-medium">9:41</span>
                  <div className="flex items-center gap-0.5">
                    <Signal size={16} strokeWidth={1.5} />
                    <Wifi size={16} strokeWidth={1.5} />
                    <BatteryFull size={20} strokeWidth={1.5} />
                  </div>
                </div>
              )}

              {/* Dynamic Island - mobile only */}
              {viewportMode === 'mobile' && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-[120px] h-[32px] bg-black rounded-pill z-30" />
              )}

              {/* Content */}
              <div
                className={cn(
                  'h-full overflow-auto no-scrollbar relative flex flex-col',
                  viewportMode === 'desktop' ? 'pt-0' : ''
                )}
              >
                {/* Screens */}
                {screen === 'landing' && !flowState && (
                  <LandingScreen onConnect={handleLandingConnect} onExplore={() => handleNavigate('discover')} theme={viewerMode} isDesktop={viewportMode === 'desktop'} />
                )}
                {(screen === 'home' || screen === 'home-empty') && !flowState && (
                  <HomeScreen
                    onNavigate={handleNavigate}
                    onSelectSpell={handleSelectSpell}
                    onSelectActiveSpell={(spell: ActiveSpell) => {
                      setSelectedActiveSpell(spell)
                      handleNavigate('spell-management')
                    }}
                    onConnect={handleLandingConnect}
                    onWalletClick={() => setShowWallet(true)}
                    isEmpty={screen === 'home-empty'}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                    favoriteSpellIds={favoriteSpellIds}
                  />
                )}
                {screen === 'discover' && !flowState && (
                  <DiscoverScreen
                    onNavigate={handleNavigate}
                    onSelectSpell={handleSelectSpell}
                    onConnect={handleLandingConnect}
                    onWalletClick={() => setShowWallet(true)}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                    favoriteSpellIds={favoriteSpellIds}
                    onToggleFavorite={toggleFavorite}
                  />
                )}
                {screen === 'detail' && !flowState && (
                  <DetailScreen
                    spell={selectedSpell}
                    onNavigate={handleNavigate}
                    onCast={handleStartCast}
                    onConnect={handleLandingConnect}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                    isFavorite={favoriteSpellIds.includes(selectedSpell.id)}
                    onToggleFavorite={() => toggleFavorite(selectedSpell.id)}
                  />
                )}
                {screen === 'activity' && !flowState && (
                  <ActivityScreen
                    onNavigate={handleNavigate}
                    onSelectHistoryItem={(item: SpellHistoryItem) => {
                      setSelectedHistoryItem(item)
                      handleNavigate('spell-summary')
                    }}
                    onConnect={handleLandingConnect}
                    onWalletClick={() => setShowWallet(true)}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                  />
                )}
                {screen === 'spell-management' && !flowState && (
                  <SpellManagementScreen
                    spell={selectedActiveSpell}
                    onNavigate={handleNavigate}
                    onPause={() => setFlowState('pause-confirm')}
                    onResume={() => setToast('Spell resumed')}
                    onCancel={() => setFlowState('cancel-confirm')}
                    onConnect={handleLandingConnect}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                  />
                )}
                {screen === 'spell-summary' && !flowState && (
                  <SpellSummaryScreen
                    spell={selectedHistoryItem}
                    onNavigate={handleNavigate}
                    onRecast={() => {
                      const matchingSpell = SPELLS.find(s => s.name === selectedHistoryItem.name)
                      if (matchingSpell) {
                        setSelectedSpell(matchingSpell)
                        setFlowState('config')
                      }
                    }}
                    onConnect={handleLandingConnect}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                  />
                )}
                {['terms', 'privacy', 'docs', 'support'].includes(screen) && !flowState && (
                  <StaticPageScreen
                    pageId={screen}
                    onNavigate={handleNavigate}
                    onConnect={handleLandingConnect}
                    isConnected={true}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                  />
                )}

                {viewportMode === 'mobile' && ['home', 'home-empty', 'discover', 'activity'].includes(screen) && !flowState && (
                  <TabBar activeTab={activeTab} onNavigate={handleNavigate} theme={viewerMode} />
                )}

                {flowState === 'connect' && (
                  <ConnectSheet
                    onClose={() => {
                      setFlowState(null)
                    }}
                    onConnect={handleConnect}
                    variant={viewportMode === 'desktop' ? 'modal' : 'sheet'}
                    theme={viewerMode}
                  />
                )}
                {flowState === 'config' && (
                  <ConfigSheet
                    spell={selectedSpell}
                    onClose={handleCancel}
                    onPreview={handlePreview}
                    amount={amount}
                    setAmount={setAmount}
                    variant={viewportMode === 'desktop' ? 'modal' : 'sheet'}
                    theme={viewerMode}
                  />
                )}
                {flowState === 'preview' && (
                  <PreviewSheet
                    spell={selectedSpell}
                    amount={amount}
                    onClose={() => setFlowState('config')}
                    onCast={handleCast}
                    variant={viewportMode === 'desktop' ? 'modal' : 'sheet'}
                    theme={viewerMode}
                  />
                )}
                {flowState === 'approval' && <ApprovalScreen onApprove={handleApprove} theme={viewerMode} />}
                {flowState === 'pending' && <PendingScreen onComplete={handleComplete} onFail={handleFail} theme={viewerMode} />}
                {flowState === 'success' && (
                  <SuccessScreen 
                    spell={selectedSpell} 
                    amount={amount} 
                    onDone={handleDone} 
                    onCastAnother={() => {
                      setFlowState(null)
                      handleNavigate('discover')
                    }}
                    theme={viewerMode} 
                  />
                )}
                {flowState === 'failed' && <FailedScreen onRetry={handleRetry} onCancel={handleCancel} theme={viewerMode} />}
                {flowState === 'pause-confirm' && (
                  <PauseConfirmationSheet
                    spellName={selectedActiveSpell.name}
                    onConfirm={() => {
                      setFlowState(null)
                      setToast('Spell paused')
                    }}
                    onClose={() => setFlowState(null)}
                    variant={viewportMode === 'desktop' ? 'modal' : 'sheet'}
                    theme={viewerMode}
                  />
                )}
                {flowState === 'cancel-confirm' && (
                  <CancelConfirmationSheet
                    spellName={selectedActiveSpell.name}
                    currentPosition={`$${selectedActiveSpell.currentValue}`}
                    estimatedReturn={`~$${selectedActiveSpell.deposited}`}
                    unwindingFee="~$3.20"
                    onConfirm={() => {
                      setFlowState(null)
                      handleNavigate('home')
                      setToast('Spell cancelled')
                    }}
                    onClose={() => setFlowState(null)}
                    variant={viewportMode === 'desktop' ? 'modal' : 'sheet'}
                    theme={viewerMode}
                  />
                )}
                {showWallet && (
                  <WalletSheet
                    onClose={() => setShowWallet(false)}
                    onDisconnect={() => {
                      setShowWallet(false)
                      handleNavigate('landing')
                      setToast('Wallet disconnected')
                    }}
                    variant={viewportMode === 'desktop' ? 'modal' : 'sheet'}
                    theme={viewerMode}
                  />
                )}
              </div>

                {/* Home indicator - mobile only */}
                {viewportMode === 'mobile' && (
                  <div className={cn('absolute bottom-1 left-1/2 -translate-x-1/2 w-[128px] h-[4px] rounded-pill z-20', homeIndicator)} />
                )}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <p className={cn(
                  'text-xs',
                  viewerMode === 'dark' ? 'text-dark-300' : 'text-light-400'
                )}>
                  {currentViewport.label} · {currentViewport.width}×{currentViewport.height}
                </p>
                <button
                  onClick={copyToClipboard}
                  disabled={isExporting}
                  className={cn(
                    'px-1 py-0.5 rounded-pill text-[10px] font-medium transition-colors disabled:opacity-50',
                    viewerMode === 'dark'
                      ? 'bg-dark-900 text-dark-200 hover:bg-dark-600'
                      : 'bg-light-700 text-light-400 hover:bg-light-600'
                  )}
                >
                  {isExporting ? '...' : 'Copy'}
                </button>
              </div>
            </div>
          )}
          </div>

          {/* Notes Sidebar */}
          {showNotes && (
            <div className={cn(
              'w-[280px] flex-shrink-0 border-l p-3 overflow-auto',
              viewerMode === 'dark' ? 'bg-dark-900 border-dark-700' : 'bg-light-900 border-light-700'
            )}>
              <h2 className={cn('text-sm font-semibold mb-3', viewerMode === 'dark' ? 'text-white' : 'text-black')}>
                Notes
              </h2>

              {/* Design Goal */}
              <div className="mb-4">
                <h3 className={cn('text-xs font-medium mb-2', viewerMode === 'dark' ? 'text-amber-400' : 'text-amber-600')}>
                  Design Goal
                </h3>
                {Array.isArray(currentNotes.designGoal) ? (
                  <ul className={cn('text-sm space-y-1', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-400')}>
                    {currentNotes.designGoal.map((item: string, i: number) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-amber-500">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={cn('text-sm', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-400')}>
                    {currentNotes.designGoal || 'No notes yet'}
                  </p>
                )}
              </div>

              {/* Engineering Notes */}
              <div>
                <h3 className={cn('text-xs font-medium mb-2', viewerMode === 'dark' ? 'text-green-400' : 'text-green-600')}>
                  Constraints
                </h3>
                {Array.isArray(currentNotes.engineeringNotes) ? (
                  <ul className={cn('text-sm space-y-1', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-400')}>
                    {currentNotes.engineeringNotes.map((item: string, i: number) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-green-500">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={cn('text-sm', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-400')}>
                    {currentNotes.engineeringNotes || 'No notes yet'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
