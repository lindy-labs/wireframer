'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { Smartphone, Monitor, Signal, Wifi, BatteryFull, Settings, X, Sun, Moon, FileText, GitBranch, ChevronDown, ChevronLeft, ChevronRight, Play, MonitorSmartphone } from 'lucide-react'
import html2canvas from 'html2canvas'

import { TabBar } from '@/components/ui'
import { LandingScreen, HomeScreen, DiscoverScreen, DetailScreen, ActivityScreen, SpellManagementScreen, SpellSummaryScreen, StaticPageScreen, ComponentShowcase, FlowDiagramScreen } from '@/components/screens'
import {
  ConnectSheet,
  ConfigSheet,
  PreviewSheet,
  ApprovalScreen,
  PendingScreen,
  SuccessScreen,
  FailedScreen,
  ConnectionErrorScreen,
  NetworkErrorScreen,
  PauseConfirmationSheet,
  CancelConfirmationSheet,
  WalletSheet,
} from '@/components/flows'
import { SPELLS, SPELL_HISTORY, ACTIVE_SPELLS, CORE_SCREENS, CONNECTING_FLOW, CASTING_FLOW, FLOW_STATES, COMPONENTS, VIEWPORT_SIZES, USER_JOURNEYS, type Spell, type ActiveSpell, type SpellHistoryItem, type ViewportMode, type UserJourney } from '@/lib/data'
import notesData from '@/lib/notes.json'
import { cn } from '@/lib/utils'

// Format ID to display name (capitalize, remove hyphens)
function formatDisplayName(id: string): string {
  return id
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-slide-up">
      <div className="bg-dark-800 text-white px-2 py-2 rounded-pill shadow-xl flex items-center gap-2">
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
  const [themePreference, setThemePreference] = useState<'dark' | 'light' | 'system'>('dark')
  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>('dark')
  const viewerMode = themePreference === 'system' ? systemTheme : themePreference
  const setViewerMode = (mode: 'dark' | 'light') => setThemePreference(mode)
  const [viewportMode, setViewportMode] = useState<ViewportMode>('mobile')
  const [toast, setToast] = useState<string | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)
  const [sidebarTab, setSidebarTab] = useState<'design' | 'library'>('design')
  const [showSettings, setShowSettings] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [showWallet, setShowWallet] = useState(false)
  const [showFlowDiagram, setShowFlowDiagram] = useState(false)
  const [showScreenPicker, setShowScreenPicker] = useState(false)
  const [screenPickerTab, setScreenPickerTab] = useState<'screens' | 'components'>('screens')
  const [showJourneyPicker, setShowJourneyPicker] = useState(false)
  const [activeJourney, setActiveJourney] = useState<UserJourney | null>(null)
  const [journeyStepIndex, setJourneyStepIndex] = useState(0)
  const [favoriteSpellIds, setFavoriteSpellIds] = useState<number[]>([])
  const phoneRef = useRef<HTMLDivElement>(null)

  // FTUX state: tracks what the user has actually done in the prototype
  const [isConnected, setIsConnected] = useState(false)
  const [hasCastSpell, setHasCastSpell] = useState(false)

  // Listen for OS theme changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    setSystemTheme(mq.matches ? 'dark' : 'light')
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light')
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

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
    // Screen picker sets FTUX state based on target screen
    if (id === 'landing') {
      setIsConnected(false)
      setHasCastSpell(false)
      setFavoriteSpellIds([])
    } else if (id === 'home-empty') {
      setIsConnected(true)
      setHasCastSpell(false)
      setFavoriteSpellIds([])
    } else if (['home', 'activity', 'spell-management', 'spell-summary'].includes(id)) {
      setIsConnected(true)
      setHasCastSpell(true)
    }
    // discover + detail preserve current state (user might be browsing before or after casting)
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
  const handleStartCast = () => setFlowState(isConnected ? 'config' : 'connect')
  const handleConnect = () => {
    setIsConnected(true)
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
  const handleNetworkError = () => setFlowState('network-error')
  const handleConnectionError = () => setFlowState('connect-error')
  const handleRetry = () => setFlowState('pending')
  const handleRetryConnect = () => setFlowState('connect')
  const handleDone = () => {
    setFlowState(null)
    setHasCastSpell(true)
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
        viewerMode === 'dark' ? 'bg-[#1a1a1a]' : 'bg-[#f5f5f0]'
      )}
    >

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/5 backdrop-blur-sm" onClick={() => setShowSettings(false)} />
          <div className={cn(
            'relative rounded-2xl p-2 w-[320px] shadow-xl',
            viewerMode === 'dark' ? 'bg-dark-900' : 'bg-white'
          )}>
            <div className="flex items-center justify-between mb-3">
              <h2 className={cn('font-medium', viewerMode === 'dark' ? 'text-white' : 'text-black')}>Settings</h2>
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
                      'px-2 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center justify-center gap-1',
                      themePreference === 'dark' ? 'bg-white text-black' : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                    )}
                    onClick={() => {
                      setThemePreference('dark')
                      setShowSettings(false)
                    }}
                  >
                    <Moon size={14} />
                    Dark
                  </button>
                  <button
                    className={cn(
                      'px-2 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center justify-center gap-1',
                      themePreference === 'light' ? 'bg-black text-white' : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                    )}
                    onClick={() => {
                      setThemePreference('light')
                      setShowSettings(false)
                    }}
                  >
                    <Sun size={14} />
                    Light
                  </button>
                  <button
                    className={cn(
                      'px-2 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center justify-center gap-1',
                      themePreference === 'system'
                        ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                        : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                    )}
                    onClick={() => {
                      setThemePreference('system')
                      setShowSettings(false)
                    }}
                  >
                    <MonitorSmartphone size={14} />
                    System
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Journey Picker Modal */}
      {showJourneyPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/5 backdrop-blur-sm" onClick={() => setShowJourneyPicker(false)} />
          <div className={cn(
            'relative rounded-2xl p-2 w-[400px] max-h-[80vh] overflow-auto shadow-xl',
            viewerMode === 'dark' ? 'bg-dark-900' : 'bg-white'
          )}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={cn('font-medium', viewerMode === 'dark' ? 'text-white' : 'text-black')}>User Journeys</h2>
              <button
                onClick={() => setShowJourneyPicker(false)}
                className={cn('p-0.5 transition-colors', viewerMode === 'dark' ? 'text-dark-300 hover:text-white' : 'text-light-500 hover:text-black')}
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-1">
              {USER_JOURNEYS.map((journey) => (
                <button
                  key={journey.id}
                  className={cn(
                    'w-full px-2 py-2 rounded-card text-left transition-colors',
                    activeJourney?.id === journey.id
                      ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                      : viewerMode === 'dark' ? 'bg-dark-800 text-dark-200 hover:bg-dark-700' : 'bg-light-800 text-black hover:bg-light-700'
                  )}
                  onClick={() => {
                    setActiveJourney(journey)
                    setJourneyStepIndex(0)
                    const firstStep = journey.steps[0]
                    setScreen(firstStep.screen)
                    setFlowState(firstStep.flow)
                    setSelectedComponent(null)
                    setShowJourneyPicker(false)
                    // Reset FTUX state for new-user journeys, set active state for returning-user journeys
                    const newUserJourneys = ['cast-spell', 'connection-error']
                    if (newUserJourneys.includes(journey.id)) {
                      setIsConnected(false)
                      setHasCastSpell(false)
                      setFavoriteSpellIds([])
                    } else {
                      setIsConnected(true)
                      setHasCastSpell(true)
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm  font-medium">{journey.label}</p>
                    </div>
                    <span className={cn('text-xs', activeJourney?.id === journey.id ? 'opacity-70' : viewerMode === 'dark' ? 'text-dark-400' : 'text-light-500')}>
                      {journey.steps.length} steps
                    </span>
                  </div>
                </button>
              ))}
            </div>
            {activeJourney && (
              <button
                onClick={() => {
                  setActiveJourney(null)
                  setShowJourneyPicker(false)
                }}
                className={cn('w-full mt-3 px-2 py-2 rounded-card text-sm transition-colors', viewerMode === 'dark' ? 'text-dark-400 hover:text-white' : 'text-light-500 hover:text-black')}
              >
                Exit Journey Mode
              </button>
            )}
          </div>
        </div>
      )}

      {/* Prototype area - full width */}
      <div className="flex-1 flex flex-col">
        {/* Top bar - centered device switcher */}
        <div className="flex items-center justify-between px-4 py-2">
          {/* Left side - Journey picker */}
          <div className="flex items-center gap-2 flex-1">
            {/* Journey Picker */}
            <button
              onClick={() => setShowJourneyPicker(true)}
              className={cn(
                'flex items-center gap-1 px-2 py-1.5 rounded-pill text-sm font-medium transition-colors',
                activeJourney
                  ? 'bg-black text-white hover:bg-grey-900'
                  : viewerMode === 'dark' ? 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white' : 'bg-white text-light-500 hover:bg-light-700'
              )}
            >
              <span>{activeJourney ? activeJourney.label : 'Journeys'}</span>
              <ChevronDown size={12} />
            </button>

            {/* Journey Step Navigation */}
            {activeJourney && (
              <div className={cn(
                'flex items-center gap-0.5 px-1 py-1.5 rounded-pill text-sm',
                viewerMode === 'dark' ? 'bg-dark-800' : 'bg-white'
              )}>
                <button
                  onClick={() => {
                    if (journeyStepIndex > 0) {
                      const newIndex = journeyStepIndex - 1
                      setJourneyStepIndex(newIndex)
                      const step = activeJourney.steps[newIndex]
                      setScreen(step.screen)
                      setFlowState(step.flow)
                    }
                  }}
                  disabled={journeyStepIndex === 0}
                  className={cn(
                    'p-0.5 rounded-full transition-colors',
                    journeyStepIndex === 0
                      ? 'opacity-30 cursor-not-allowed'
                      : viewerMode === 'dark' ? 'hover:bg-dark-700 text-dark-300' : 'hover:bg-light-700 text-light-500'
                  )}
                >
                  <ChevronLeft size={12} />
                </button>
                <span className={cn('text-xs px-1 min-w-[40px] text-center', viewerMode === 'dark' ? 'text-white' : 'text-black')}>
                  {journeyStepIndex + 1} / {activeJourney.steps.length}
                </span>
                <button
                  onClick={() => {
                    if (journeyStepIndex < activeJourney.steps.length - 1) {
                      const newIndex = journeyStepIndex + 1
                      setJourneyStepIndex(newIndex)
                      const step = activeJourney.steps[newIndex]
                      setScreen(step.screen)
                      setFlowState(step.flow)
                    }
                  }}
                  disabled={journeyStepIndex === activeJourney.steps.length - 1}
                  className={cn(
                    'p-0.5 rounded-full transition-colors',
                    journeyStepIndex === activeJourney.steps.length - 1
                      ? 'opacity-30 cursor-not-allowed'
                      : viewerMode === 'dark' ? 'hover:bg-dark-700 text-dark-300' : 'hover:bg-light-700 text-light-500'
                  )}
                >
                  <ChevronRight size={12} />
                </button>
              </div>
            )}
          </div>

          {/* Center - Viewport switcher */}
          <div
            className={cn(
              'inline-flex p-0.5 rounded-pill',
              viewerMode === 'dark' ? 'bg-dark-800' : 'bg-white'
            )}
          >
            <button
              onClick={() => { setViewportMode('mobile'); setShowFlowDiagram(false) }}
              className={cn(
                'p-1.5 rounded-pill transition-colors',
                viewportMode === 'mobile' && !showFlowDiagram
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
              onClick={() => { setViewportMode('desktop'); setShowFlowDiagram(false) }}
              className={cn(
                'p-1.5 rounded-pill transition-colors',
                viewportMode === 'desktop' && !showFlowDiagram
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
            <button
              onClick={() => setShowFlowDiagram(true)}
              className={cn(
                'p-1.5 rounded-pill transition-colors',
                showFlowDiagram
                  ? viewerMode === 'dark'
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : viewerMode === 'dark'
                  ? 'text-dark-300 hover:text-white'
                  : 'text-light-500 hover:text-black'
              )}
              title="Flow diagram"
            >
              <GitBranch size={16} />
            </button>
          </div>

          {/* Right side - Notes and Settings */}
          <div className="flex items-center gap-1 flex-1 justify-end">
            <div
              className={cn(
                'inline-flex p-0.5 rounded-pill',
                viewerMode === 'dark' ? 'bg-dark-800' : 'bg-white'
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
              <button
                onClick={() => setShowSettings(true)}
                className={cn(
                  'p-1.5 rounded-pill transition-colors',
                  viewerMode === 'dark'
                    ? 'text-dark-300 hover:text-white'
                    : 'text-light-500 hover:text-black'
                )}
                title="Settings"
              >
                <Settings size={16} />
              </button>
            </div>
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
              <div className="flex flex-col items-center">
                {/* Screen Picker - above component */}
                <div className="relative mb-3">
                  <button
                    onClick={() => setShowScreenPicker(!showScreenPicker)}
                    className={cn(
                      'flex items-center gap-2 px-2 py-1.5 rounded-pill text-sm font-medium transition-colors',
                      viewerMode === 'dark' ? 'bg-dark-800 text-white hover:bg-dark-700' : 'bg-light-800 text-black hover:bg-light-700'
                    )}
                  >
                    <span>{formatDisplayName(selectedComponent)}</span>
                    <ChevronDown size={14} className={cn('transition-transform', showScreenPicker && 'rotate-180')} />
                  </button>
                  
                  {/* Contextual Dropdown */}
                  {showScreenPicker && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowScreenPicker(false)} />
                      <div className={cn(
                        'absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 rounded-2xl shadow-xl w-[280px] max-h-[400px] overflow-hidden',
                        viewerMode === 'dark' ? 'bg-dark-900 border border-dark-700' : 'bg-white border border-light-700'
                      )}>
                        {/* Segmented Controller */}
                        <div className={cn('p-2 border-b', viewerMode === 'dark' ? 'border-dark-700' : 'border-light-700')}>
                          <div className={cn(
                            'inline-flex w-full rounded-pill p-0.5',
                            viewerMode === 'dark' ? 'bg-dark-800' : 'bg-light-800'
                          )}>
                            <button
                              className={cn(
                                'flex-1 px-2 py-1 rounded-pill text-xs font-medium transition-colors',
                                screenPickerTab === 'screens'
                                  ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                                  : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                              )}
                              onClick={() => setScreenPickerTab('screens')}
                            >
                              Screens
                            </button>
                            <button
                              className={cn(
                                'flex-1 px-2 py-1 rounded-pill text-xs font-medium transition-colors',
                                screenPickerTab === 'components'
                                  ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                                  : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                              )}
                              onClick={() => setScreenPickerTab('components')}
                            >
                              Components
                            </button>
                          </div>
                        </div>
                        
                        {/* List Content */}
                        <div className="overflow-auto max-h-[340px] p-1">
                          {screenPickerTab === 'screens' ? (
                            <>
                              {/* Core Screens */}
                              <div className="mb-2">
                                <p className={cn('text-sm font-medium px-2 py-1', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                                  Core Screens
                                </p>
                                {CORE_SCREENS.map((s) => (
                                  <button
                                    key={s.id}
                                    className={cn(
                                      'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                      screen === s.id && !flowState && !selectedComponent
                                        ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                        : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                    )}
                                    onClick={() => {
                                      handleScreenChange(s.id)
                                      setShowScreenPicker(false)
                                    }}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                              
                              {/* Connecting Flow */}
                              <div className="mb-2">
                                <p className={cn('text-sm font-medium px-2 py-1', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                                  Connecting
                                </p>
                                {CONNECTING_FLOW.map((s) => (
                                  <button
                                    key={s.id}
                                    className={cn(
                                      'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                      flowState === s.id
                                        ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                        : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                    )}
                                    onClick={() => {
                                      handleFlowChange(s.id)
                                      setShowScreenPicker(false)
                                    }}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                              
                              {/* Casting Flow */}
                              <div>
                                <p className={cn('text-sm font-medium px-2 py-1', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                                  Casting
                                </p>
                                {CASTING_FLOW.map((s) => (
                                  <button
                                    key={s.id}
                                    className={cn(
                                      'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                      flowState === s.id
                                        ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                        : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                    )}
                                    onClick={() => {
                                      handleFlowChange(s.id)
                                      setShowScreenPicker(false)
                                    }}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                            </>
                          ) : (
                            /* Components */
                            <div>
                              {COMPONENTS.map((c) => (
                                <button
                                  key={c.id}
                                  className={cn(
                                    'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                    selectedComponent === c.id
                                      ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                      : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                  )}
                                  onClick={() => {
                                    handleComponentSelect(c.id)
                                    setShowScreenPicker(false)
                                  }}
                                >
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="overflow-auto max-w-[600px] w-full max-h-full p-2">
                  <ComponentShowcase componentId={selectedComponent} theme={viewerMode} />
                </div>
              </div>
            ) : showFlowDiagram ? (
              <div className="flex-1 w-full h-full">
                <FlowDiagramScreen
                  onNavigate={(targetScreen, targetFlow) => {
                    setScreen(targetScreen)
                    setFlowState(targetFlow || null)
                    setShowFlowDiagram(false)
                  }}
                  currentScreen={screen}
                  currentFlow={flowState}
                  theme={viewerMode}
                  activeJourney={activeJourney}
                  journeyStepIndex={journeyStepIndex}
                />
              </div>
            ) : (
              <div className="flex flex-col items-center relative">
                {/* Screen Picker - above device */}
                <div className="relative mb-3">
                  <button
                    onClick={() => setShowScreenPicker(!showScreenPicker)}
                    className={cn(
                      'flex items-center gap-2 px-2 py-1.5 rounded-pill text-sm font-medium transition-colors',
                      viewerMode === 'dark' ? 'bg-black text-white hover:bg-dark-800' : 'bg-white text-black hover:bg-light-800'
                    )}
                  >
                    <span>{formatDisplayName(flowState || selectedComponent || screen)}</span>
                    <ChevronDown size={14} className={cn('transition-transform', showScreenPicker && 'rotate-180')} />
                  </button>
                  
                  {/* Contextual Dropdown */}
                  {showScreenPicker && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowScreenPicker(false)} />
                      <div className={cn(
                        'absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 rounded-card shadow-xl w-[280px] max-h-[400px] overflow-hidden',
                        viewerMode === 'dark' ? 'bg-dark-900 border border-dark-700' : 'bg-white border border-light-700'
                      )}>
                        {/* Segmented Controller */}
                        <div className={cn('p-2 border-b', viewerMode === 'dark' ? 'border-dark-700' : 'border-light-700')}>
                          <div className={cn(
                            'inline-flex w-full rounded-pill p-0.5',
                            viewerMode === 'dark' ? 'bg-dark-800' : 'bg-light-800'
                          )}>
                            <button
                              className={cn(
                                'flex-1 px-2 py-1 rounded-pill text-xs font-medium transition-colors',
                                screenPickerTab === 'screens'
                                  ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                                  : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                              )}
                              onClick={() => setScreenPickerTab('screens')}
                            >
                              Screens
                            </button>
                            <button
                              className={cn(
                                'flex-1 px-2 py-1 rounded-pill text-xs font-medium transition-colors',
                                screenPickerTab === 'components'
                                  ? viewerMode === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                                  : viewerMode === 'dark' ? 'text-dark-300' : 'text-light-500'
                              )}
                              onClick={() => setScreenPickerTab('components')}
                            >
                              Components
                            </button>
                          </div>
                        </div>
                        
                        {/* List Content */}
                        <div className="overflow-auto max-h-[340px] p-1">
                          {screenPickerTab === 'screens' ? (
                            <>
                              {/* Core Screens */}
                              <div className="mb-2">
                                <p className={cn('text-sm font-medium px-2 py-1', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                                  Core Screens
                                </p>
                                {CORE_SCREENS.map((s) => (
                                  <button
                                    key={s.id}
                                    className={cn(
                                      'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                      screen === s.id && !flowState && !selectedComponent
                                        ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                        : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                    )}
                                    onClick={() => {
                                      handleScreenChange(s.id)
                                      setShowScreenPicker(false)
                                    }}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                              
                              {/* Connecting Flow */}
                              <div className="mb-2">
                                <p className={cn('text-sm font-medium px-2 py-1', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                                  Connecting
                                </p>
                                {CONNECTING_FLOW.map((s) => (
                                  <button
                                    key={s.id}
                                    className={cn(
                                      'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                      flowState === s.id
                                        ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                        : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                    )}
                                    onClick={() => {
                                      handleFlowChange(s.id)
                                      setShowScreenPicker(false)
                                    }}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                              
                              {/* Casting Flow */}
                              <div>
                                <p className={cn('text-sm font-medium px-2 py-1', viewerMode === 'dark' ? 'text-dark-400' : 'text-light-400')}>
                                  Casting
                                </p>
                                {CASTING_FLOW.map((s) => (
                                  <button
                                    key={s.id}
                                    className={cn(
                                      'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                      flowState === s.id
                                        ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                        : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                    )}
                                    onClick={() => {
                                      handleFlowChange(s.id)
                                      setShowScreenPicker(false)
                                    }}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                            </>
                          ) : (
                            /* Components */
                            <div>
                              {COMPONENTS.map((c) => (
                                <button
                                  key={c.id}
                                  className={cn(
                                    'w-full px-2 py-1.5 text-sm text-left transition-colors rounded-pill',
                                    selectedComponent === c.id
                                      ? viewerMode === 'dark' ? 'bg-dark-700 text-white' : 'bg-light-700 text-black'
                                      : viewerMode === 'dark' ? 'text-dark-200 hover:bg-dark-800' : 'text-light-600 hover:bg-light-800'
                                  )}
                                  onClick={() => {
                                    handleComponentSelect(c.id)
                                    setShowScreenPicker(false)
                                  }}
                                >
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                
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
                    isEmpty={!hasCastSpell}
                    isConnected={isConnected}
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
                    isConnected={isConnected}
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
                    isConnected={isConnected}
                    hasCastSpell={hasCastSpell}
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
                    isEmpty={!hasCastSpell}
                    isConnected={isConnected}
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
                    isConnected={isConnected}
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
                    isConnected={isConnected}
                    isDesktop={viewportMode === 'desktop'}
                    theme={viewerMode}
                  />
                )}
                {['terms', 'privacy', 'docs', 'support'].includes(screen) && !flowState && (
                  <StaticPageScreen
                    pageId={screen}
                    onNavigate={handleNavigate}
                    onConnect={handleLandingConnect}
                    isConnected={isConnected}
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
                      setHasCastSpell(true)
                      handleNavigate('discover')
                    }}
                    theme={viewerMode} 
                  />
                )}
                {flowState === 'failed' && <FailedScreen onRetry={handleRetry} onCancel={handleCancel} theme={viewerMode} />}
                {flowState === 'connect-error' && <ConnectionErrorScreen onRetry={handleRetryConnect} onCancel={handleCancel} theme={viewerMode} />}
                {flowState === 'network-error' && <NetworkErrorScreen onRetry={handleRetry} theme={viewerMode} />}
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
                    variant={viewportMode === 'desktop' ? 'dropdown' : 'sheet'}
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
                    'px-1 py-0.5 rounded-pill text-sm font-medium transition-colors disabled:opacity-50',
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

          {/* Floating Notes Cards */}
          {showNotes && (
            <div className="absolute top-14 right-4 z-30 flex flex-col items-end gap-2 w-[240px]">
              {/* Design Goal Card */}
              <div className={cn(
                'w-full rounded-xl shadow-lg p-2 transition-all',
                viewerMode === 'dark' ? 'bg-dark-900 border border-dark-700' : 'bg-white border border-light-700'
              )}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <h3 className={cn('text-xs font-medium', viewerMode === 'dark' ? 'text-amber-400' : 'text-amber-600')}>
                    Design Goal
                  </h3>
                </div>
                {Array.isArray(currentNotes.designGoal) ? (
                  <ul className={cn('text-xs space-y-0.5 list-disc pl-4', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-300')}>
                    {currentNotes.designGoal.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={cn('text-xs', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-300')}>
                    {currentNotes.designGoal || 'No notes yet'}
                  </p>
                )}
              </div>

              {/* Constraints Card */}
              <div className={cn(
                'w-full rounded-xl shadow-lg p-2 transition-all',
                viewerMode === 'dark' ? 'bg-dark-900 border border-dark-700' : 'bg-white border border-light-700'
              )}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <h3 className={cn('text-xs font-medium', viewerMode === 'dark' ? 'text-green-400' : 'text-green-600')}>
                    Constraints
                  </h3>
                </div>
                {Array.isArray(currentNotes.engineeringNotes) ? (
                  <ul className={cn('text-xs space-y-0.5 list-disc pl-4', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-300')}>
                    {currentNotes.engineeringNotes.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={cn('text-xs', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-300')}>
                    {currentNotes.engineeringNotes || 'No notes yet'}
                  </p>
                )}
              </div>

              {/* Screen Info Card */}
              <div className={cn(
                'w-full rounded-xl shadow-lg p-2 transition-all',
                viewerMode === 'dark' ? 'bg-dark-900 border border-dark-700' : 'bg-white border border-light-700'
              )}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <h3 className={cn('text-xs font-medium', viewerMode === 'dark' ? 'text-blue-400' : 'text-blue-600')}>
                    Current Screen
                  </h3>
                </div>
                <p className={cn('text-xs', viewerMode === 'dark' ? 'text-dark-200' : 'text-light-300')}>
                  {formatDisplayName(flowState || screen)} • {viewportMode}
                </p>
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
