import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lumen — Content Engine',
  description:
    'An AI content engine that builds a living brand profile, plans a posting strategy, and drafts platform-optimized social content.',
  keywords: ['AI content', 'social media', 'content engine', 'brand intelligence', 'Claude AI', 'marketing'],
  openGraph: {
    title: 'Lumen — Content Engine',
    description: 'Brand intelligence, strategy, and AI-assisted content in one workspace.',
    type: 'website',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
