'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Zap, Globe, TrendingUp } from 'lucide-react'
import AnimatedBackground from '@/components/AnimatedBackground'
import Header from '@/components/Header'
import PlatformSelector from '@/components/PlatformSelector'
import ContentForm from '@/components/ContentForm'
import ContentPreview from '@/components/ContentPreview'
import { Platform, GenerateRequest, GeneratedPost } from '@/lib/types'

const STATS = [
  { icon: <Zap className="w-4 h-4" />, value: '< 10s', label: 'Generation time' },
  { icon: <Globe className="w-4 h-4" />, value: '6', label: 'Platforms' },
  { icon: <TrendingUp className="w-4 h-4" />, value: '10×', label: 'Faster than manual' },
]

export default function Home() {
  const [platform, setPlatform] = useState<Platform | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [post, setPost] = useState<GeneratedPost | null>(null)
  const [error, setError] = useState<string | null>(null)
  const lastRequest = useRef<GenerateRequest | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  const handleGenerate = async (req: GenerateRequest) => {
    lastRequest.current = req
    setIsGenerating(true)
    setPost(null)
    setError(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? `Request failed (${res.status})`)
      }

      const data: GeneratedPost = await res.json()
      setPost(data)

      // Scroll to preview
      setTimeout(() => previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleRegenerate = () => {
    if (lastRequest.current) handleGenerate(lastRequest.current)
  }

  return (
    <div className="relative min-h-screen bg-[#050508] text-white overflow-x-hidden">
      <AnimatedBackground />
      <Header />

      <main className="relative z-10 max-w-5xl mx-auto px-5 pb-32">
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center pt-28 pb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-wide mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Powered by Claude AI
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            Create{' '}
            <span
              className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
              style={{ backgroundSize: '200%', animation: 'shimmer 4s linear infinite' }}
            >
              Viral Content
            </span>
            <br />
            in Seconds
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            AI-powered social media posts tailored for every platform.
            Pick your channel, describe your idea — Claude does the rest.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
            {STATS.map(s => (
              <div
                key={s.label}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm"
              >
                <span className="text-violet-400">{s.icon}</span>
                <span className="font-bold text-white text-sm">{s.value}</span>
                <span className="text-slate-500 text-sm">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Scroll cue */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-slate-600 text-xs"
          >
            <ArrowDown className="w-5 h-5" />
            Select a platform to start
          </motion.div>
        </motion.div>

        {/* ── Platform selector ─────────────────────────────────────────── */}
        <PlatformSelector selected={platform} onSelect={p => { setPlatform(p); setPost(null) }} />

        {/* ── Content form ──────────────────────────────────────────────── */}
        <AnimatePresence>
          {platform && (
            <ContentForm
              key={platform.id}
              platform={platform}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          )}
        </AnimatePresence>

        {/* ── Error banner ──────────────────────────────────────────────── */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm flex items-start gap-3"
            >
              <span className="text-lg leading-none mt-0.5">⚠️</span>
              <div>
                <p className="font-semibold mb-0.5">Generation failed</p>
                <p className="text-red-400/80">{error}</p>
                {error.toLowerCase().includes('api key') && (
                  <p className="mt-1 text-red-400/60">
                    Add <code className="bg-red-500/20 px-1 rounded">ANTHROPIC_API_KEY</code> to{' '}
                    <code className="bg-red-500/20 px-1 rounded">.env.local</code>
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Preview ───────────────────────────────────────────────────── */}
        <div ref={previewRef}>
          <AnimatePresence>
            {(isGenerating || post) && platform && (
              <ContentPreview
                platform={platform}
                post={post}
                isLoading={isGenerating}
                onRegenerate={handleRegenerate}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.05] py-8 text-center text-slate-600 text-sm">
        Built with{' '}
        <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
          Claude AI
        </span>{' '}
        · Deploy on Vercel
      </footer>
    </div>
  )
}
