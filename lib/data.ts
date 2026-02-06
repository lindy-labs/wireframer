export const SPELLS = [
  {
    id: 1,
    name: "Auto-Compound",
    description: "Reinvest yields automatically",
    category: "Yield",
    asset: "USDC",
    minimum: "100",
    casts: "2.4K",
    yield: "12.4%",
    protocol: "Aave",
  },
  {
    id: 2,
    name: "DCA into ETH",
    description: "Weekly dollar-cost averaging",
    category: "Accumulate",
    asset: "USDC → ETH",
    minimum: "50",
    casts: "1.8K",
    yield: "Variable",
    protocol: "Uniswap",
  },
  {
    id: 3,
    name: "Liquidation Shield",
    description: "Auto-repay when health drops",
    category: "Protection",
    asset: "Multi",
    minimum: "500",
    casts: "890",
    yield: "—",
    protocol: "Compound",
  },
  {
    id: 4,
    name: "Yield Optimizer",
    description: "Chase highest yields automatically",
    category: "Yield",
    asset: "USDC",
    minimum: "200",
    casts: "3.1K",
    yield: "18.2%",
    protocol: "Yearn",
  },
]

export const ACTIVE_SPELLS = [
  {
    id: 1,
    name: "Auto-Compound",
    deposited: "2,500",
    currentValue: "2,624.50",
    asset: "USDC",
    earned: "+$124.50",
    earnedPercent: "+4.98%",
    apy: "12.4%",
    nextRun: "4h",
    status: "active",
    protocol: "Aave",
    startDate: "Jan 15, 2026",
  },
  {
    id: 2,
    name: "DCA into ETH",
    deposited: "1,000",
    currentValue: "1,847.20",
    asset: "USDC",
    earned: "0.42 ETH",
    earnedPercent: "+84.7%",
    apy: "Variable",
    nextRun: "4d",
    status: "active",
    protocol: "Uniswap",
    startDate: "Jan 20, 2026",
  },
]

export const SPELL_HISTORY = [
  {
    id: 101,
    name: "Yield Optimizer",
    status: "completed",
    date: "Jan 30, 2026",
    duration: "15 days",
    entryAmount: "500",
    exitAmount: "547.50",
    pnl: "+$47.50",
    pnlPercent: "+9.5%",
    asset: "USDC",
    protocol: "Yearn",
    apy: "18.2%",
  },
  {
    id: 102,
    name: "Liquidation Shield",
    status: "cancelled",
    date: "Jan 25, 2026",
    duration: "8 days",
    entryAmount: "1,000",
    exitAmount: "998.20",
    pnl: "-$1.80",
    pnlPercent: "-0.18%",
    asset: "ETH",
    protocol: "Compound",
    apy: "—",
  },
  {
    id: 103,
    name: "Auto-Compound",
    status: "completed",
    date: "Jan 10, 2026",
    duration: "30 days",
    entryAmount: "2,000",
    exitAmount: "2,124.00",
    pnl: "+$124.00",
    pnlPercent: "+6.2%",
    asset: "USDC",
    protocol: "Aave",
    apy: "12.4%",
  },
  {
    id: 104,
    name: "DCA into ETH",
    status: "failed",
    date: "Jan 5, 2026",
    duration: "0 days",
    entryAmount: "500",
    exitAmount: "500",
    pnl: "$0",
    pnlPercent: "0%",
    asset: "USDC",
    protocol: "Uniswap",
    apy: "—",
    errorMessage: "Transaction reverted",
  },
]

export const CORE_SCREENS = [
  { id: "landing", label: "Landing" },
  { id: "home-empty", label: "Home (Empty)" },
  { id: "home", label: "Home" },
  { id: "discover", label: "Discover" },
  { id: "detail", label: "Spell Detail" },
  { id: "activity", label: "Activity" },
  { id: "spell-management", label: "Spell Management" },
  { id: "spell-summary", label: "Spell Summary" },
]

export const CONNECTING_FLOW = [
  { id: "connect", label: "Connect Wallet" },
  { id: "connect-error", label: "Connection Error" },
]

export const CASTING_FLOW = [
  { id: "config", label: "Configure" },
  { id: "preview", label: "Preview" },
  { id: "approval", label: "Approval" },
  { id: "pending", label: "Pending" },
  { id: "success", label: "Success" },
  { id: "failed", label: "Failed" },
  { id: "network-error", label: "Network Error" },
]

// Keep these for backwards compatibility
export const SCREENS = CORE_SCREENS
export const FLOW_STATES = [...CONNECTING_FLOW, ...CASTING_FLOW]

export const COMPONENTS = [
  { id: "header", label: "Header", description: "Top nav with logo and wallet" },
  { id: "footer", label: "Footer", description: "Bottom links and copyright" },
  { id: "layout", label: "Layout", description: "Page wrapper with header and optional sidebar" },
  { id: "card", label: "Card", description: "Container with rounded corners and padding" },
  { id: "button", label: "Button", description: "Primary and secondary actions" },
  { id: "icon-button", label: "Icon Button", description: "Circular button for icons" },
  { id: "pill", label: "Pill", description: "Status badges and tags" },
  { id: "stat", label: "Stat", description: "Label and value pair" },
  { id: "sheet", label: "Sheet", description: "Bottom drawer overlay (mobile)" },
  { id: "modal", label: "Modal", description: "Centered dialog (desktop)" },
  { id: "input", label: "Input", description: "Text input with label" },
  { id: "tab-bar", label: "Tab Bar", description: "Bottom navigation" },
  { id: "list-item", label: "List Item", description: "Clickable row with chevron" },
]

export const VIEWPORT_SIZES = {
  mobile: { width: 375, height: 812, label: "iPhone 14" },
  desktop: { width: 1280, height: 800, label: "Desktop" },
}

export const USER_JOURNEYS = [
  {
    id: "cast-spell",
    label: "Cast a Spell",
    description: "New user discovers and casts their first spell",
    steps: [
      { screen: "landing", flow: null, label: "Landing" },
      { screen: "landing", flow: "connect", label: "Connect Wallet" },
      { screen: "discover", flow: null, label: "Discover" },
      { screen: "detail", flow: null, label: "Spell Detail" },
      { screen: "detail", flow: "config", label: "Configure" },
      { screen: "detail", flow: "preview", label: "Preview" },
      { screen: "detail", flow: "approval", label: "Approval" },
      { screen: "detail", flow: "pending", label: "Pending" },
      { screen: "detail", flow: "success", label: "Success" },
      { screen: "home", flow: null, label: "Home (Active)" },
    ],
  },
  {
    id: "check-spell",
    label: "Check on Spell",
    description: "Monitor and manage an active spell",
    steps: [
      { screen: "home", flow: null, label: "Home" },
      { screen: "spell-management", flow: null, label: "Spell Management" },
    ],
  },
  {
    id: "close-spell",
    label: "Close a Spell",
    description: "Cancel or close an active spell",
    steps: [
      { screen: "home", flow: null, label: "Home" },
      { screen: "spell-management", flow: null, label: "Spell Management" },
      { screen: "spell-management", flow: "cancel-confirm", label: "Cancel Confirmation" },
      { screen: "activity", flow: null, label: "Activity" },
      { screen: "spell-summary", flow: null, label: "Spell Summary" },
    ],
  },
  {
    id: "browse-discover",
    label: "Browse & Discover",
    description: "Explore available spells",
    steps: [
      { screen: "discover", flow: null, label: "Discover" },
      { screen: "detail", flow: null, label: "Spell Detail" },
    ],
  },
  {
    id: "view-history",
    label: "View History",
    description: "Review past spell performance",
    steps: [
      { screen: "activity", flow: null, label: "Activity" },
      { screen: "spell-summary", flow: null, label: "Spell Summary" },
    ],
  },
  {
    id: "cast-again",
    label: "Cast Again",
    description: "Returning user casts another spell",
    steps: [
      { screen: "home", flow: null, label: "Home" },
      { screen: "discover", flow: null, label: "Discover" },
      { screen: "detail", flow: null, label: "Spell Detail" },
      { screen: "detail", flow: "config", label: "Configure" },
      { screen: "detail", flow: "preview", label: "Preview" },
      { screen: "detail", flow: "pending", label: "Pending" },
      { screen: "detail", flow: "success", label: "Success" },
      { screen: "home", flow: null, label: "Home (Updated)" },
    ],
  },
  {
    id: "failed-retry",
    label: "Failed & Retry",
    description: "Handle a failed transaction and retry",
    steps: [
      { screen: "detail", flow: "pending", label: "Pending" },
      { screen: "detail", flow: "failed", label: "Failed" },
      { screen: "detail", flow: "pending", label: "Retry Pending" },
      { screen: "detail", flow: "success", label: "Success" },
    ],
  },
  {
    id: "connection-error",
    label: "Connection Error",
    description: "Handle wallet connection failure",
    steps: [
      { screen: "landing", flow: "connect", label: "Connect Wallet" },
      { screen: "landing", flow: "connect-error", label: "Connection Error" },
      { screen: "landing", flow: "connect", label: "Retry Connect" },
      { screen: "home-empty", flow: null, label: "Connected" },
    ],
  },
  {
    id: "network-error",
    label: "Network Error",
    description: "Handle network connectivity issues",
    steps: [
      { screen: "detail", flow: "pending", label: "Pending" },
      { screen: "detail", flow: "network-error", label: "Network Error" },
      { screen: "detail", flow: "pending", label: "Retry" },
      { screen: "detail", flow: "success", label: "Success" },
    ],
  },
]

export type UserJourney = typeof USER_JOURNEYS[number]

export type Spell = typeof SPELLS[number]
export type ActiveSpell = typeof ACTIVE_SPELLS[number]
export type SpellHistoryItem = typeof SPELL_HISTORY[number]
export type Screen = typeof SCREENS[number]
export type FlowState = typeof FLOW_STATES[number]
export type Component = typeof COMPONENTS[number]
export type ViewportMode = keyof typeof VIEWPORT_SIZES
