import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ContentAI — AI Social Media Content Agent',
  description:
    'Generate stunning, platform-optimized social media content in seconds with Claude AI. Twitter, LinkedIn, Instagram, TikTok, Facebook, YouTube.',
  keywords: ['AI content', 'social media', 'content generator', 'Claude AI', 'marketing'],
  openGraph: {
    title: 'ContentAI — AI Social Media Content Agent',
    description: 'Generate platform-optimized social media content in seconds.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#050508] text-white antialiased">{children}</body>
    </html>
  )
}
