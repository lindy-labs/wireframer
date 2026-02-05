import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wire - Spells Prototype',
  description: 'Interactive prototype for the Spells DeFi app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark-950">{children}</body>
    </html>
  )
}
