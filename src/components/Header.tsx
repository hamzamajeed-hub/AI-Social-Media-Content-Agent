'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative z-20 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto"
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
          <Sparkles className="w-4.5 h-4.5 text-white" />
        </div>
        <span className="text-white font-bold text-xl tracking-tight">
          Content
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            AI
          </span>
        </span>
      </div>

      {/* Nav links */}
      <nav className="hidden md:flex items-center gap-8">
        {['Platforms', 'Generate', 'Preview'].map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
          >
            {link}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Claude AI
        </div>
        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/20">
          Try Free
        </button>
      </div>
    </motion.header>
  )
}
