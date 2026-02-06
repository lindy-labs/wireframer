'use client'

import { useState, useRef, useCallback, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { type UserJourney } from '@/lib/data'

interface FlowDiagramScreenProps {
  onNavigate: (screen: string, flow?: string | null) => void
  currentScreen: string
  currentFlow: string | null
  theme?: 'dark' | 'light'
  activeJourney?: UserJourney | null
  journeyStepIndex?: number
}

type NodeType = 'screen' | 'decision' | 'action' | 'endpoint'

interface FlowNode {
  id: string
  label: string
  sublabel?: string
  type: NodeType
  x: number
  y: number
  screen?: string
  flow?: string
}

interface FlowConnection {
  from: string
  to: string
  label?: string
  color?: string
}

// Generate nodes from journey steps
function generateJourneyNodes(journey: UserJourney): FlowNode[] {
  const nodes: FlowNode[] = []
  const spacing = 150
  const startX = 100
  const y = 150
  
  journey.steps.forEach((step, index) => {
    const x = startX + index * spacing
    const isScreen = step.flow === null
    const isDecision = step.label.includes('?')
    const isEndpoint = index === journey.steps.length - 1
    
    nodes.push({
      id: `step-${index}`,
      label: step.label,
      type: isEndpoint ? 'endpoint' : isDecision ? 'decision' : isScreen ? 'screen' : 'action',
      x,
      y,
      screen: step.screen,
      flow: step.flow || undefined,
    })
  })
  
  return nodes
}

function generateJourneyConnections(journey: UserJourney): FlowConnection[] {
  const connections: FlowConnection[] = []
  
  for (let i = 0; i < journey.steps.length - 1; i++) {
    connections.push({
      from: `step-${i}`,
      to: `step-${i + 1}`,
      color: '#4ade80',
    })
  }
  
  return connections
}

// Default full flow nodes
const DEFAULT_NODES: FlowNode[] = [
  // Main flow - Row 1
  { id: 'home', label: 'Home Screen', type: 'screen', x: 50, y: 150, screen: 'home' },
  { id: 'browse', label: 'Browse Spells', type: 'action', x: 180, y: 150 },
  { id: 'tap-card', label: 'Tap Spell Card', type: 'action', x: 310, y: 150 },
  { id: 'detail', label: 'Spell Detail Sheet', type: 'screen', x: 440, y: 150, screen: 'detail' },
  { id: 'tap-cast', label: 'Tap Cast', type: 'action', x: 570, y: 150 },
  { id: 'wallet-check', label: 'Wallet\nConnected?', type: 'decision', x: 700, y: 150 },
  
  // Connect wallet branch (down)
  { id: 'connect-wallet', label: 'Connect Wallet', type: 'screen', x: 700, y: 280, screen: 'landing', flow: 'connect' },
  
  // Config flow (continue right) - Row 1
  { id: 'config', label: 'Config Screen', type: 'screen', x: 850, y: 80, screen: 'detail', flow: 'config' },
  { id: 'enter-amount', label: 'Enter Amount +\nParams', type: 'action', x: 980, y: 80 },
  { id: 'tap-preview', label: 'Tap Preview', type: 'action', x: 1110, y: 80 },
  { id: 'preview', label: 'Preview Sheet', type: 'screen', x: 1240, y: 80, screen: 'detail', flow: 'preview' },
  { id: 'approval-check', label: 'Approval\nNeeded?', type: 'decision', x: 1370, y: 80 },
  
  // Approval branch (up)
  { id: 'approval', label: 'Approval\nScreen', type: 'screen', x: 1370, y: -30, screen: 'detail', flow: 'approval' },
  { id: 'approve-wallet', label: 'Approve in Wallet', type: 'action', x: 1500, y: -30 },
  
  // Continue to cast
  { id: 'tap-cast-final', label: 'Tap Cast', type: 'action', x: 1500, y: 80 },
  { id: 'pending', label: 'Pending State', type: 'screen', x: 1630, y: 150, screen: 'detail', flow: 'pending' },
  { id: 'success-check', label: 'Success?', type: 'decision', x: 1760, y: 150 },
  
  // Success path
  { id: 'success', label: 'Success Screen', type: 'screen', x: 1890, y: 80, screen: 'detail', flow: 'success' },
  { id: 'goto-spellbook', label: 'Go to Spellbook', type: 'endpoint', x: 2020, y: 80, screen: 'home' },
  
  // Failure path
  { id: 'failed', label: 'Failed + Retry', type: 'screen', x: 1890, y: 220, screen: 'detail', flow: 'failed' },
  { id: 'tap-retry', label: 'Tap Retry', type: 'action', x: 2020, y: 220 },
  
  // Network error path (from pending)
  { id: 'network-error', label: 'Network Error', type: 'screen', x: 1760, y: 310, screen: 'detail', flow: 'network-error' },
  { id: 'retry-network', label: 'Tap Retry', type: 'action', x: 1630, y: 310 },
  
  // Connection error path (from connect wallet)
  { id: 'connect-error', label: 'Connection\nError', type: 'screen', x: 830, y: 280, screen: 'landing', flow: 'connect-error' },
  { id: 'retry-connect', label: 'Tap Retry', type: 'action', x: 830, y: 380 },
]

const DEFAULT_CONNECTIONS: FlowConnection[] = [
  { from: 'home', to: 'browse', color: '#4ade80' },
  { from: 'browse', to: 'tap-card', color: '#4ade80' },
  { from: 'tap-card', to: 'detail', color: '#4ade80' },
  { from: 'detail', to: 'tap-cast', color: '#4ade80' },
  { from: 'tap-cast', to: 'wallet-check', color: '#4ade80' },
  
  // Decision: wallet connected?
  { from: 'wallet-check', to: 'connect-wallet', label: 'No', color: '#f97316' },
  { from: 'connect-wallet', to: 'config', label: '', color: '#4ade80' },
  { from: 'wallet-check', to: 'config', label: 'Yes', color: '#4ade80' },
  
  // Config flow
  { from: 'config', to: 'enter-amount', color: '#4ade80' },
  { from: 'enter-amount', to: 'tap-preview', color: '#4ade80' },
  { from: 'tap-preview', to: 'preview', color: '#4ade80' },
  { from: 'preview', to: 'approval-check', color: '#4ade80' },
  
  // Approval branch
  { from: 'approval-check', to: 'approval', label: 'Yes', color: '#a855f7' },
  { from: 'approval', to: 'approve-wallet', color: '#a855f7' },
  { from: 'approve-wallet', to: 'tap-cast-final', color: '#4ade80' },
  { from: 'approval-check', to: 'tap-cast-final', label: 'No', color: '#4ade80' },
  
  // Pending and result
  { from: 'tap-cast-final', to: 'pending', color: '#4ade80' },
  { from: 'pending', to: 'success-check', color: '#4ade80' },
  
  // Success/Failure
  { from: 'success-check', to: 'success', label: 'Yes', color: '#4ade80' },
  { from: 'success', to: 'goto-spellbook', color: '#4ade80' },
  { from: 'success-check', to: 'failed', label: 'No', color: '#ef4444' },
  { from: 'failed', to: 'tap-retry', color: '#f97316' },
  { from: 'tap-retry', to: 'pending', color: '#f97316' },
  
  // Network error path
  { from: 'pending', to: 'network-error', label: 'Timeout', color: '#ef4444' },
  { from: 'network-error', to: 'retry-network', color: '#f97316' },
  { from: 'retry-network', to: 'pending', color: '#f97316' },
  
  // Connection error path
  { from: 'connect-wallet', to: 'connect-error', label: 'Fail', color: '#ef4444' },
  { from: 'connect-error', to: 'retry-connect', color: '#f97316' },
  { from: 'retry-connect', to: 'connect-wallet', color: '#f97316' },
]

function ScreenNode({ node, isActive, onClick, theme }: { node: FlowNode; isActive: boolean; onClick: () => void; theme: 'dark' | 'light' }) {
  return (
    <g onClick={onClick} className="cursor-pointer">
      {/* Cylinder shape for screens */}
      <ellipse cx={node.x + 40} cy={node.y - 15} rx={40} ry={10} fill="#c4b5fd" />
      <rect x={node.x} y={node.y - 15} width={80} height={40} fill="#c4b5fd" />
      <ellipse cx={node.x + 40} cy={node.y + 25} rx={40} ry={10} fill="#a78bfa" />
      <ellipse cx={node.x + 40} cy={node.y - 15} rx={40} ry={10} fill="#ddd6fe" stroke="#a78bfa" strokeWidth={1} />
      {isActive && (
        <rect x={node.x - 4} y={node.y - 29} width={88} height={68} rx={8} fill="none" stroke="#fff" strokeWidth={2} />
      )}
      <text x={node.x + 40} y={node.y + 8} textAnchor="middle" fill="#1e1b4b" fontSize={10} fontWeight={500}>
        {node.label.split('\n').map((line, i) => (
          <tspan key={i} x={node.x + 40} dy={i === 0 ? 0 : 12}>{line}</tspan>
        ))}
      </text>
    </g>
  )
}

function DecisionNode({ node, isActive, onClick, theme }: { node: FlowNode; isActive: boolean; onClick: () => void; theme: 'dark' | 'light' }) {
  return (
    <g onClick={onClick} className="cursor-pointer">
      <polygon 
        points={`${node.x + 40},${node.y - 25} ${node.x + 80},${node.y + 10} ${node.x + 40},${node.y + 45} ${node.x},${node.y + 10}`}
        fill="#fcd34d"
        stroke="#f59e0b"
        strokeWidth={1}
      />
      {isActive && (
        <polygon 
          points={`${node.x + 40},${node.y - 29} ${node.x + 84},${node.y + 10} ${node.x + 40},${node.y + 49} ${node.x - 4},${node.y + 10}`}
          fill="none"
          stroke="#fff"
          strokeWidth={2}
        />
      )}
      <text x={node.x + 40} y={node.y + 5} textAnchor="middle" fill="#78350f" fontSize={9} fontWeight={500}>
        {node.label.split('\n').map((line, i) => (
          <tspan key={i} x={node.x + 40} dy={i === 0 ? 0 : 11}>{line}</tspan>
        ))}
      </text>
    </g>
  )
}

function ActionNode({ node, isActive, onClick, theme }: { node: FlowNode; isActive: boolean; onClick: () => void; theme: 'dark' | 'light' }) {
  return (
    <g onClick={onClick} className="cursor-pointer">
      <rect x={node.x} y={node.y - 15} width={80} height={40} rx={4} fill="#86efac" stroke="#22c55e" strokeWidth={1} />
      {isActive && (
        <rect x={node.x - 4} y={node.y - 19} width={88} height={48} rx={6} fill="none" stroke="#fff" strokeWidth={2} />
      )}
      <text x={node.x + 40} y={node.y + 5} textAnchor="middle" fill="#14532d" fontSize={9} fontWeight={500}>
        {node.label.split('\n').map((line, i) => (
          <tspan key={i} x={node.x + 40} dy={i === 0 ? 0 : 11}>{line}</tspan>
        ))}
      </text>
    </g>
  )
}

function EndpointNode({ node, isActive, onClick, theme }: { node: FlowNode; isActive: boolean; onClick: () => void; theme: 'dark' | 'light' }) {
  return (
    <g onClick={onClick} className="cursor-pointer">
      <ellipse cx={node.x + 40} cy={node.y + 10} rx={45} ry={22} fill="#bfdbfe" stroke="#3b82f6" strokeWidth={1} />
      {isActive && (
        <ellipse cx={node.x + 40} cy={node.y + 10} rx={49} ry={26} fill="none" stroke="#fff" strokeWidth={2} />
      )}
      <text x={node.x + 40} y={node.y + 14} textAnchor="middle" fill="#1e3a8a" fontSize={9} fontWeight={500}>
        {node.label}
      </text>
    </g>
  )
}

function Connection({ from, to, label, color = '#4ade80' }: { from: FlowNode; to: FlowNode; label?: string; color?: string }) {
  const fromX = from.x + 80
  const fromY = from.y + 10
  const toX = to.x
  const toY = to.y + 10
  
  // Calculate midpoints
  const midX = (fromX + toX) / 2
  const midY = (fromY + toY) / 2
  
  // Determine connection type and create clean orthogonal paths like Figma
  const isVertical = Math.abs(toY - fromY) > Math.abs(toX - fromX) * 0.5
  const isSameRow = Math.abs(toY - fromY) < 20
  
  let path: string
  let labelX = midX
  let labelY = midY - 8
  
  if (isSameRow) {
    // Simple horizontal line
    path = `M ${fromX} ${fromY} L ${toX - 6} ${toY}`
  } else if (isVertical && toY > fromY) {
    // Going down - use right angle
    const cornerX = fromX
    const cornerY = toY
    path = `M ${fromX} ${fromY} L ${fromX} ${fromY + 15} Q ${fromX} ${cornerY}, ${fromX + 15} ${cornerY} L ${toX - 6} ${toY}`
    labelX = fromX + 12
    labelY = (fromY + toY) / 2
  } else if (isVertical && toY < fromY) {
    // Going up - use right angle
    const cornerX = fromX
    const cornerY = toY
    path = `M ${fromX} ${fromY} L ${fromX} ${fromY - 15} Q ${fromX} ${cornerY}, ${fromX + 15} ${cornerY} L ${toX - 6} ${toY}`
    labelX = fromX + 12
    labelY = (fromY + toY) / 2
  } else {
    // Diagonal - use smooth S-curve
    const ctrl1X = fromX + (toX - fromX) * 0.4
    const ctrl2X = fromX + (toX - fromX) * 0.6
    path = `M ${fromX} ${fromY} C ${ctrl1X} ${fromY}, ${ctrl2X} ${toY}, ${toX - 6} ${toY}`
  }
  
  return (
    <g>
      <path 
        d={path} 
        fill="none" 
        stroke={color} 
        strokeWidth={1.5} 
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd="url(#arrowhead)" 
      />
      {label && (
        <g>
          <rect 
            x={labelX - 10} 
            y={labelY - 8} 
            width={20} 
            height={12} 
            rx={3} 
            fill="#1a1a1a" 
          />
          <text x={labelX} y={labelY + 1} textAnchor="middle" fill={color} fontSize={8} fontWeight={500}>
            {label}
          </text>
        </g>
      )}
    </g>
  )
}

export function FlowDiagramScreen({ onNavigate, currentScreen, currentFlow, theme = 'dark', activeJourney, journeyStepIndex = 0 }: FlowDiagramScreenProps) {
  const [zoom, setZoom] = useState(0.7)
  const [pan, setPan] = useState({ x: 0, y: 50 })
  const [isPanning, setIsPanning] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const svgRef = useRef<SVGSVGElement>(null)
  
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-black'
  const textSecondary = theme === 'dark' ? 'text-dark-300' : 'text-light-400'
  
  // Generate nodes and connections based on active journey
  const { nodes, connections, title, subtitle } = useMemo(() => {
    if (activeJourney) {
      return {
        nodes: generateJourneyNodes(activeJourney),
        connections: generateJourneyConnections(activeJourney),
        title: activeJourney.label,
        subtitle: activeJourney.description,
      }
    }
    return {
      nodes: DEFAULT_NODES,
      connections: DEFAULT_CONNECTIONS,
      title: 'Cast a Spell',
      subtitle: 'User flow diagram • Click any node to preview',
    }
  }, [activeJourney])
  
  const handleNodeClick = (node: FlowNode) => {
    if (node.screen) {
      onNavigate(node.screen, node.flow || null)
    }
  }
  
  const isNodeActive = (node: FlowNode, index?: number) => {
    // If we have an active journey, highlight the current step
    if (activeJourney && index !== undefined) {
      return index === journeyStepIndex
    }
    // Otherwise use screen/flow matching
    if (node.flow && currentFlow === node.flow) return true
    if (!node.flow && node.screen === currentScreen && !currentFlow) return true
    return false
  }
  
  const nodeMap = new Map(nodes.map((n: FlowNode) => [n.id, n]))

  // Pan handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) { // Left click only
      setIsPanning(true)
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }
  }, [pan])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isPanning) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }, [isPanning, dragStart])

  const handleMouseUp = useCallback(() => {
    setIsPanning(false)
  }, [])

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.05 : 0.05
    setZoom(z => Math.max(0.3, Math.min(1.5, z + delta)))
  }, [])

  const resetView = useCallback(() => {
    setZoom(0.7)
    setPan({ x: 0, y: 50 })
  }, [])

  const exportAsJpg = useCallback(() => {
    if (!svgRef.current) return
    
    const svg = svgRef.current
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    // Set canvas size for high quality export
    canvas.width = 2200
    canvas.height = 500
    
    img.onload = () => {
      if (!ctx) return
      // Fill with background color
      ctx.fillStyle = theme === 'dark' ? '#111' : '#f9fafb'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      
      // Download as JPG
      const link = document.createElement('a')
      link.download = `spell-flow-${Date.now()}.jpg`
      link.href = canvas.toDataURL('image/jpeg', 0.95)
      link.click()
    }
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
  }, [theme])

  return (
    <div className="w-full h-full relative">
      {/* Floating Header */}
      <div className="absolute top-4 left-4 z-10">
        <h1 className={cn('text-lg font-semibold', textPrimary)}>{title}</h1>
        <p className={cn('text-xs', textSecondary)}>{subtitle}</p>
      </div>
      
      {/* Floating Controls */}
      <div className={cn(
        'absolute top-4 right-4 z-10 flex items-center gap-1 px-1.5 py-1 rounded-full',
        theme === 'dark' ? 'bg-dark-900/80 backdrop-blur-sm' : 'bg-white/80 backdrop-blur-sm'
      )}>
        <button 
          onClick={() => setZoom(z => Math.max(0.3, z - 0.1))}
          className={cn('w-6 h-6 flex items-center justify-center rounded-full text-sm', theme === 'dark' ? 'bg-dark-800 text-white hover:bg-dark-700' : 'bg-light-800 text-black hover:bg-light-700')}
        >
          −
        </button>
        <span className={cn('text-[10px] w-10 text-center', textSecondary)}>{Math.round(zoom * 100)}%</span>
        <button 
          onClick={() => setZoom(z => Math.min(1.5, z + 0.1))}
          className={cn('w-6 h-6 flex items-center justify-center rounded-full text-sm', theme === 'dark' ? 'bg-dark-800 text-white hover:bg-dark-700' : 'bg-light-800 text-black hover:bg-light-700')}
        >
          +
        </button>
        <button 
          onClick={resetView}
          className={cn('px-2 py-1 rounded-full text-[10px]', theme === 'dark' ? 'bg-dark-700 text-dark-300 hover:text-white' : 'bg-light-700 text-light-400 hover:text-black')}
        >
          Reset
        </button>
        <button 
          onClick={exportAsJpg}
          className={cn('px-2 py-1 rounded-full text-[10px]', theme === 'dark' ? 'bg-dark-700 text-dark-300 hover:text-white' : 'bg-light-700 text-light-400 hover:text-black')}
        >
          Export
        </button>
      </div>
      
      {/* Flow Diagram Canvas - Full area */}
      <div 
        className={cn('w-full h-full', isPanning ? 'cursor-grabbing' : 'cursor-grab')}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <svg 
          ref={svgRef}
          width="100%" 
          height="100%" 
          viewBox={`${-pan.x / zoom} ${-pan.y / zoom} ${2200 / zoom} ${500 / zoom}`}
          style={{ minWidth: '100%', minHeight: '100%' }}
        >
          {/* Arrow marker definition */}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#4ade80" />
            </marker>
            <marker id="arrowhead-orange" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#f97316" />
            </marker>
            <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
            </marker>
            <marker id="arrowhead-purple" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#a855f7" />
            </marker>
          </defs>
          
          {/* No background - uses main canvas dotted grid */}
          
          {/* Connections */}
          {connections.map((conn: FlowConnection, i: number) => {
            const from = nodeMap.get(conn.from)
            const to = nodeMap.get(conn.to)
            if (!from || !to) return null
            return <Connection key={i} from={from} to={to} label={conn.label} color={conn.color} />
          })}
          
          {/* Nodes */}
          {nodes.map((node: FlowNode, index: number) => {
            const isActive = isNodeActive(node, index)
            const props = { node, isActive, onClick: () => handleNodeClick(node), theme }
            
            switch (node.type) {
              case 'screen':
                return <ScreenNode key={node.id} {...props} />
              case 'decision':
                return <DecisionNode key={node.id} {...props} />
              case 'action':
                return <ActionNode key={node.id} {...props} />
              case 'endpoint':
                return <EndpointNode key={node.id} {...props} />
              default:
                return null
            }
          })}
        </svg>
      </div>
      
      {/* Floating Legend */}
      <div className={cn(
        'absolute bottom-4 left-4 z-10 flex items-center gap-4 text-[10px] px-2 py-1 rounded-full',
        theme === 'dark' ? 'bg-dark-900/80 backdrop-blur-sm' : 'bg-white/80 backdrop-blur-sm'
      )}>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2.5 rounded-sm bg-[#c4b5fd]" />
          <span className={textSecondary}>Screen</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rotate-45 bg-[#fcd34d]" />
          <span className={textSecondary}>Decision</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2.5 rounded-sm bg-[#86efac]" />
          <span className={textSecondary}>Action</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2.5 rounded-full bg-[#bfdbfe]" />
          <span className={textSecondary}>Endpoint</span>
        </div>
      </div>
      
      {/* Floating Line Legend */}
      <div className={cn(
        'absolute bottom-4 right-4 z-10 flex items-center gap-3 text-[10px] px-2 py-1 rounded-full',
        theme === 'dark' ? 'bg-dark-900/80 backdrop-blur-sm' : 'bg-white/80 backdrop-blur-sm'
      )}>
        <div className="flex items-center gap-1">
          <div className="w-4 h-0.5 bg-[#4ade80]" />
          <span className={textSecondary}>Happy path</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-0.5 bg-[#f97316]" />
          <span className={textSecondary}>Alternative</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-0.5 bg-[#ef4444]" />
          <span className={textSecondary}>Error</span>
        </div>
      </div>
    </div>
  )
}
