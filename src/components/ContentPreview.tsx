'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Copy, Check, RefreshCw, Heart, MessageCircle, Repeat2,
  Bookmark, ThumbsUp, Send, Share2, Play, MoreHorizontal,
} from 'lucide-react'
import { Platform, GeneratedPost, PlatformId } from '@/lib/types'
import { cn } from '@/lib/utils'

interface Props {
  platform: Platform
  post: GeneratedPost | null
  isLoading: boolean
  onRegenerate: () => void
}

export default function ContentPreview({ platform, post, isLoading, onRegenerate }: Props) {
  const [copied, setCopied] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (!post?.content) { setDisplayedText(''); return }
    setIsTyping(true)
    setDisplayedText('')
    let i = 0
    const chars = post.content.split('')
    const iv = setInterval(() => {
      if (i < chars.length) {
        setDisplayedText(prev => prev + chars[i])
        i++
      } else {
        clearInterval(iv)
        setIsTyping(false)
      }
    }, 14)
    return () => clearInterval(iv)
  }, [post?.content])

  const copy = async () => {
    if (!post) return
    await navigator.clipboard.writeText(post.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const charPct = post ? Math.min((post.charCount / platform.maxChars) * 100, 100) : 0

  return (
    <motion.section
      id="preview"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 90, damping: 22 }}
      className="mb-16"
    >
      <div
        className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl p-8"
        style={{ boxShadow: `0 0 90px ${platform.color}18` }}
      >
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Step 3</span>
            </div>
            <h2 className="text-base font-semibold text-white">Your {platform.name} Post</h2>
            {post && (
              <p className="text-sm text-slate-500 mt-0.5">
                {post.charCount.toLocaleString()} / {platform.maxChars.toLocaleString()} chars
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onRegenerate}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20 transition-all text-sm disabled:opacity-40"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', isLoading && 'animate-spin')} />
              Regenerate
            </button>
            <button
              onClick={copy}
              disabled={!post || isLoading}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
                copied
                  ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-400'
                  : 'bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:opacity-90',
                (!post || isLoading) && 'opacity-40 cursor-not-allowed',
              )}
            >
              {copied ? <><Check className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
            </button>
          </div>
        </div>

        {/* Mockup */}
        <div className="flex justify-center mb-8">
          {isLoading ? (
            <SkeletonMockup platform={platform} />
          ) : post ? (
            <PlatformMockup
              id={platform.id}
              color={platform.color}
              gradient={platform.gradient}
              text={displayedText}
              isTyping={isTyping}
              hashtags={post.hashtags}
            />
          ) : null}
        </div>

        {/* Char bar */}
        {post && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1.5">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Character usage</span>
              <span
                style={{
                  color: charPct > 90 ? '#ef4444' : charPct > 70 ? '#f59e0b' : '#10b981',
                }}
              >
                {charPct.toFixed(0)}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${charPct}%` }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background:
                    charPct > 90
                      ? '#ef4444'
                      : charPct > 70
                        ? '#f59e0b'
                        : `linear-gradient(to right, ${platform.color}, ${platform.color}88)`,
                }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  )
}

/* ─── Skeleton loader ─────────────────────────────────────────────────────── */
function SkeletonMockup({ platform }: { platform: Platform }) {
  return (
    <div className="w-full max-w-md space-y-3 animate-pulse">
      <div className="h-4 rounded bg-white/[0.06] w-3/4" />
      <div className="h-4 rounded bg-white/[0.06] w-full" />
      <div className="h-4 rounded bg-white/[0.06] w-5/6" />
      <div className="h-4 rounded bg-white/[0.06] w-2/3" />
      <div className="mt-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-white/[0.06]" />
        <div className="flex-1 space-y-1.5">
          <div className="h-3 rounded bg-white/[0.06] w-1/3" />
          <div className="h-3 rounded bg-white/[0.06] w-1/4" />
        </div>
      </div>
      <p className="text-sm text-slate-500 text-center pt-2 flex items-center justify-center gap-2">
        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        Claude is writing your {platform.name} post…
      </p>
    </div>
  )
}

/* ─── Router to platform-specific mockup ─────────────────────────────────── */
function PlatformMockup({
  id, color, gradient, text, isTyping, hashtags,
}: {
  id: PlatformId
  color: string
  gradient: string
  text: string
  isTyping: boolean
  hashtags: string[]
}) {
  switch (id) {
    case 'twitter': return <TwitterMockup text={text} isTyping={isTyping} color={color} />
    case 'linkedin': return <LinkedInMockup text={text} isTyping={isTyping} color={color} />
    case 'instagram': return <InstagramMockup text={text} isTyping={isTyping} gradient={gradient} />
    case 'facebook': return <FacebookMockup text={text} isTyping={isTyping} color={color} />
    case 'tiktok': return <TikTokMockup text={text} isTyping={isTyping} />
    case 'youtube': return <YouTubeMockup text={text} isTyping={isTyping} />
    default: return <GenericMockup text={text} isTyping={isTyping} color={color} />
  }
}

/* ─── Avatar placeholder ──────────────────────────────────────────────────── */
function Avatar({ gradient, size = 10 }: { gradient: string; size?: number }) {
  return (
    <div
      className={`w-${size} h-${size} rounded-full flex-shrink-0 bg-gradient-to-br ${gradient}`}
    />
  )
}

/* ─── Twitter/X ───────────────────────────────────────────────────────────── */
function TwitterMockup({ text, isTyping, color }: { text: string; isTyping: boolean; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-[520px] rounded-2xl border border-[#2f3336] bg-[#0f1419] p-5 shadow-2xl"
    >
      <div className="flex gap-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-bold text-white text-sm">Your Name</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4" style={{ color }}>
              <path fill="currentColor" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.68.88-3.34 2.19c-1.39-.46-2.9-.2-3.91.81s-1.27 2.52-.81 3.91C2.63 9.33 1.75 10.57 1.75 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91s2.52 1.27 3.91.81c.66 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
            </svg>
          </div>
          <div className="text-[#71767b] text-sm mb-3">@yourhandle · 2m</div>
          <p className={cn('text-[#e7e9ea] text-sm leading-relaxed whitespace-pre-wrap', isTyping && 'typing-cursor')}>
            {text}
          </p>
          <div className="flex items-center justify-between mt-4 text-[#71767b] max-w-xs">
            {[
              { icon: <MessageCircle className="w-4 h-4" />, count: '24' },
              { icon: <Repeat2 className="w-4 h-4" />, count: '142' },
              { icon: <Heart className="w-4 h-4" />, count: '891' },
              { icon: <Bookmark className="w-4 h-4" />, count: '' },
              { icon: <Share2 className="w-4 h-4" />, count: '' },
            ].map(({ icon, count }, i) => (
              <button key={i} className="flex items-center gap-1.5 hover:text-sky-400 transition-colors group">
                <span className="group-hover:bg-sky-400/10 p-1.5 rounded-full transition-colors">{icon}</span>
                {count && <span className="text-xs">{count}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── LinkedIn ────────────────────────────────────────────────────────────── */
function LinkedInMockup({ text, isTyping, color }: { text: string; isTyping: boolean; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-[540px] rounded-2xl border border-white/10 bg-[#1b1f23] shadow-2xl overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex-shrink-0" />
          <div>
            <p className="font-semibold text-white text-sm">Your Name</p>
            <p className="text-[#94a3b8] text-xs">Senior Marketing Manager · 1st</p>
            <p className="text-[#64748b] text-xs mt-0.5">Just now · 🌐</p>
          </div>
          <button className="ml-auto text-slate-500 hover:text-slate-300 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
        <p className={cn('text-[#cdd5df] text-sm leading-relaxed whitespace-pre-wrap', isTyping && 'typing-cursor')}>
          {text}
        </p>
      </div>
      <div className="px-5 pb-3 border-t border-white/[0.06] pt-3">
        <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
          <span className="text-base">👍💡❤️</span>
          <span>421 reactions · 34 comments</span>
        </div>
        <div className="flex items-center justify-around text-xs font-medium text-slate-400">
          {[
            { icon: <ThumbsUp className="w-4 h-4" />, label: 'Like' },
            { icon: <MessageCircle className="w-4 h-4" />, label: 'Comment' },
            { icon: <Repeat2 className="w-4 h-4" />, label: 'Repost' },
            { icon: <Send className="w-4 h-4" />, label: 'Send' },
          ].map(({ icon, label }) => (
            <button key={label} className="flex flex-col items-center gap-1 hover:text-[#0a66c2] transition-colors py-1 px-3 rounded-lg hover:bg-white/5">
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Instagram (phone frame) ────────────────────────────────────────────── */
function InstagramMockup({ text, isTyping, gradient }: { text: string; isTyping: boolean; gradient: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative mx-auto"
      style={{ width: 300 }}
    >
      {/* Phone shell */}
      <div
        className="rounded-[42px] p-[10px] shadow-2xl"
        style={{
          background: 'linear-gradient(145deg, #1a1a2e, #16213e)',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.7)',
        }}
      >
        {/* Screen */}
        <div className="rounded-[34px] overflow-hidden bg-black">
          {/* Status bar */}
          <div className="h-8 bg-black flex items-center justify-between px-6 pt-1">
            <span className="text-white text-[10px] font-semibold">9:41</span>
            <div className="w-16 h-4 bg-black rounded-full border border-white/20" />
            <div className="flex gap-1">
              <span className="text-white text-[10px]">●●●</span>
            </div>
          </div>

          {/* IG App */}
          <div className="bg-black">
            {/* Top bar */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
              <div className="w-24 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded" style={{ maskImage: 'none' }}>
                <span className="text-white text-xs font-bold ml-1">Instagram</span>
              </div>
              <div className="flex gap-3">
                <Heart className="w-5 h-5 text-white" />
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Post header */}
            <div className="flex items-center gap-2 px-3 py-2.5">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} p-0.5`}>
                <div className="w-full h-full rounded-full bg-black" />
              </div>
              <span className="text-white text-xs font-semibold">yourhandle</span>
              <span className="text-slate-500 text-xs ml-auto">· · ·</span>
            </div>

            {/* Image placeholder */}
            <div
              className={`w-full aspect-square bg-gradient-to-br ${gradient} flex items-center justify-center`}
            >
              <div className="text-white/20 text-xs">Your Image</div>
            </div>

            {/* Action row */}
            <div className="flex items-center justify-between px-3 py-2.5">
              <div className="flex gap-3">
                <Heart className="w-5 h-5 text-white" />
                <MessageCircle className="w-5 h-5 text-white" />
                <Send className="w-5 h-5 text-white" />
              </div>
              <Bookmark className="w-5 h-5 text-white" />
            </div>

            {/* Likes */}
            <div className="px-3 pb-1">
              <span className="text-white text-xs font-semibold">2,847 likes</span>
            </div>

            {/* Caption */}
            <div className="px-3 pb-4 max-h-24 overflow-hidden">
              <span className="text-white text-xs font-semibold mr-1.5">yourhandle</span>
              <span className={cn('text-white text-xs leading-relaxed', isTyping && 'typing-cursor')}>
                {text.slice(0, 120)}{text.length > 120 ? '…' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Facebook ────────────────────────────────────────────────────────────── */
function FacebookMockup({ text, isTyping, color }: { text: string; isTyping: boolean; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-[520px] rounded-2xl border border-white/10 bg-[#242526] shadow-2xl overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex-shrink-0" />
          <div>
            <p className="font-semibold text-white text-sm">Your Page</p>
            <div className="flex items-center gap-1.5 text-xs text-[#b0b3b8]">
              <span>Just now</span>
              <span>·</span>
              <span>🌐</span>
            </div>
          </div>
          <button className="ml-auto text-slate-500 hover:text-slate-300 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
        <p className={cn('text-[#e4e6eb] text-sm leading-relaxed whitespace-pre-wrap', isTyping && 'typing-cursor')}>
          {text}
        </p>
      </div>
      <div className="px-4 py-2 border-t border-white/[0.07]">
        <div className="flex items-center gap-1 text-xs text-[#b0b3b8] mb-2">
          <span>👍❤️😮</span>
          <span>247 · 18 comments · 5 shares</span>
        </div>
        <div className="flex items-center justify-around border-t border-white/[0.07] pt-2">
          {[
            { icon: <ThumbsUp className="w-4 h-4" />, label: 'Like' },
            { icon: <MessageCircle className="w-4 h-4" />, label: 'Comment' },
            { icon: <Share2 className="w-4 h-4" />, label: 'Share' },
          ].map(({ icon, label }) => (
            <button key={label} className="flex items-center gap-2 text-xs font-medium text-[#b0b3b8] hover:text-white py-1 px-4 rounded-lg hover:bg-white/5 transition-all">
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ─── TikTok (phone frame) ────────────────────────────────────────────────── */
function TikTokMockup({ text, isTyping }: { text: string; isTyping: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative mx-auto"
      style={{ width: 280 }}
    >
      <div
        className="rounded-[42px] p-[10px] shadow-2xl"
        style={{
          background: 'linear-gradient(145deg, #0a0a0a, #1a1a1a)',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.8)',
        }}
      >
        <div className="rounded-[34px] overflow-hidden" style={{ background: '#000' }}>
          {/* Status bar */}
          <div className="h-8 flex items-center justify-between px-5 pt-1">
            <span className="text-white text-[10px] font-semibold">9:41</span>
            <div className="w-14 h-3.5 bg-black rounded-full border border-white/15" />
            <div className="flex gap-0.5">
              <span className="text-white text-[9px]">●●●</span>
            </div>
          </div>

          {/* Video bg */}
          <div
            className="relative"
            style={{
              height: 420,
              background: 'linear-gradient(160deg, #1a0033, #000011, #001133)',
            }}
          >
            {/* Play indicator */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                <Play className="w-7 h-7 text-white ml-1" />
              </div>
            </div>

            {/* Right action bar */}
            <div className="absolute right-3 bottom-20 flex flex-col items-center gap-4 text-white">
              {[
                { icon: <Heart className="w-5 h-5" />, label: '2.4M' },
                { icon: <MessageCircle className="w-5 h-5" />, label: '18K' },
                { icon: <Bookmark className="w-5 h-5" />, label: '89K' },
                { icon: <Share2 className="w-5 h-5" />, label: 'Share' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-0.5">
                  {icon}
                  <span className="text-[10px]">{label}</span>
                </div>
              ))}
            </div>

            {/* Caption overlay */}
            <div className="absolute bottom-3 left-3 right-14">
              <p className="text-white text-[10px] font-semibold mb-1">@yourhandle</p>
              <p className={cn('text-white text-[10px] leading-relaxed', isTyping && 'typing-cursor')}
                style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {text}
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="text-[10px] text-white/60">♬ Original Sound</span>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="h-14 bg-black flex items-center justify-around px-4">
            {['Home', 'Discover', '+', 'Inbox', 'Me'].map(item => (
              <button key={item} className={cn('text-[10px] text-slate-500', item === '+' && 'w-8 h-6 rounded-lg bg-gradient-to-r from-[#ff0050] to-[#00f2ea] text-white text-sm flex items-center justify-center font-bold')}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── YouTube ─────────────────────────────────────────────────────────────── */
function YouTubeMockup({ text, isTyping }: { text: string; isTyping: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-[560px] rounded-2xl border border-white/10 bg-[#0f0f0f] shadow-2xl overflow-hidden"
    >
      {/* Thumbnail placeholder */}
      <div
        className="w-full aspect-video bg-gradient-to-br from-red-900 via-red-800 to-black flex items-center justify-center relative"
      >
        <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center">
          <Play className="w-8 h-8 text-white ml-1" />
        </div>
        <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-white text-xs font-semibold">
          12:47
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2">
          {text.split('\n')[0] || 'Your Video Title Goes Here'}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex-shrink-0" />
          <div>
            <p className="text-white text-xs font-medium">Your Channel</p>
            <p className="text-[#aaa] text-xs">2.4M subscribers</p>
          </div>
          <button className="ml-auto px-3 py-1 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-colors">
            Subscribe
          </button>
        </div>

        {/* Description expand */}
        <div className="bg-[#272727] rounded-xl p-3">
          <div className="flex gap-3 text-[#aaa] text-xs mb-2">
            <span>1.2M views</span>
            <span>2 days ago</span>
            <span className="text-white font-semibold">#shorts #viral</span>
          </div>
          <p className={cn('text-[#aaa] text-xs leading-relaxed whitespace-pre-wrap line-clamp-4', isTyping && 'typing-cursor')}>
            {text}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Generic fallback ────────────────────────────────────────────────────── */
function GenericMockup({ text, isTyping, color }: { text: string; isTyping: boolean; color: string }) {
  return (
    <div
      className="w-full max-w-[520px] rounded-2xl border p-6 bg-white/[0.03]"
      style={{ borderColor: color + '30' }}
    >
      <p className={cn('text-slate-200 text-sm leading-relaxed whitespace-pre-wrap', isTyping && 'typing-cursor')}>
        {text}
      </p>
    </div>
  )
}
