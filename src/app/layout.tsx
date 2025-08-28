import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mercedes-Benz Thonglor - Sales Leaderboard',
  description: 'Real-time sales performance tracking',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th" data-theme="benz">
      <body className={inter.className}>{children}</body>
    </html>
  )
}