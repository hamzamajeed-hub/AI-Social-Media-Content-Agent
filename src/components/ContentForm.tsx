'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Hash, Smile, Target, ChevronDown } from 'lucide-react'
import { Platform, GenerateRequest, Tone, ContentLength } from '@/lib/types'
import { cn } from '@/lib/utils'

const TONES: { id: Tone; label: string; emoji: string }[] = [
  { id: 'professional', label: 'Professional', emoji: '💼' },
  { id: 'casual', label: 'Casual', emoji: '😊' },
  { id: 'humorous', label: 'Humorous', emoji: '😄' },
  { id: 'inspirational', label: 'Inspire', emoji: '🚀' },
  { id: 'educational', label: 'Educate', emoji: '🎓' },
]

const LENGTHS: { id: ContentLength; label: string; hint: string }[] = [
  { id: 'short', label: 'Short', hint: 'Quick & punchy' },
  { id: 'medium', label: 'Medium', hint: 'Balanced depth' },
  { id: 'long', label: 'Long', hint: 'Detailed & rich' },
]

interface Props {
  platform: Platform
  onGenerate: (req: GenerateRequest) => Promise<void>
  isGenerating: boolean
}

export default function ContentForm({ platform, onGenerate, isGenerating }: Props) {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState<Tone>('professional')
  const [length, setLength] = useState<ContentLength>('medium')
  const [hashtags, setHashtags] = useState(true)
  const [emojis, setEmojis] = useState(true)
  const [audience, setAudience] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const canSubmit = topic.trim().length > 0 && !isGenerating

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    await onGenerate({
      platform: platform.id,
      topic: topic.trim(),
      tone,
      length,
      includeHashtags: hashtags,
      includeEmojis: emojis,
      targetAudience: audience.trim() || undefined,
    })
  }

  return (
    <motion.section
      id="generate"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 90, damping: 22 }}
      className="mb-12"
    >
      <div
        className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl p-8"
        style={{ boxShadow: `0 0 80px ${platform.color}12` }}
      >
        {/* Section heading */}
        <div className="flex items-center gap-3 mb-8">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: platform.color + '18',
              border: `1px solid ${platform.color}35`,
            }}
          >
            <Sparkles className="w-5 h-5" style={{ color: platform.color }} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">Configure Your Post</h2>
            <p className="text-sm text-slate-500">Optimized for {platform.name}</p>
          </div>
          <span className="ml-auto text-xs font-semibold uppercase tracking-widest text-slate-500">
            Step 2
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Topic */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              What&apos;s your post about?
              <span className="text-slate-500 font-normal ml-2">*</span>
            </label>
            <div className="relative">
              <textarea
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder={`e.g. "The future of AI in healthcare", "My morning productivity tips", "Product launch announcement"…`}
                rows={3}
                maxLength={600}
                className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white placeholder-slate-600 text-sm leading-relaxed resize-none transition-all focus:border-violet-500/50 focus:bg-white/[0.05]"
              />
              <span className="absolute bottom-2.5 right-3 text-[11px] text-slate-600 select-none">
                {topic.length}/600
              </span>
            </div>
          </div>

          {/* Tone */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">Tone</label>
            <div className="flex flex-wrap gap-2">
              {TONES.map(t => (
                <motion.button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  whileTap={{ scale: 0.93 }}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all',
                    tone === t.id
                      ? 'border-violet-500/60 bg-violet-500/15 text-white'
                      : 'border-white/[0.07] text-slate-400 hover:border-white/20 hover:text-slate-300',
                  )}
                >
                  <span>{t.emoji}</span>
                  {t.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Length */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">Length</label>
            <div className="grid grid-cols-3 gap-3">
              {LENGTHS.map(l => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLength(l.id)}
                  className={cn(
                    'px-4 py-3 rounded-xl border text-sm transition-all text-left',
                    length === l.id
                      ? 'border-violet-500/60 bg-violet-500/12 text-white'
                      : 'border-white/[0.07] text-slate-400 hover:border-white/20',
                  )}
                >
                  <div className="font-semibold">{l.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{l.hint}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-3">
            <ToggleChip
              enabled={hashtags}
              onToggle={() => setHashtags(!hashtags)}
              icon={<Hash className="w-3.5 h-3.5" />}
              label="Hashtags"
              color={platform.color}
            />
            <ToggleChip
              enabled={emojis}
              onToggle={() => setEmojis(!emojis)}
              icon={<Smile className="w-3.5 h-3.5" />}
              label="Emojis"
              color={platform.color}
            />
          </div>

          {/* Advanced */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(v => !v)}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              <ChevronDown
                className={cn('w-4 h-4 transition-transform duration-200', showAdvanced && 'rotate-180')}
              />
              Advanced options
            </button>
            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-4"
                >
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                    <Target className="w-3.5 h-3.5 text-slate-400" />
                    Target Audience
                    <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={audience}
                    onChange={e => setAudience(e.target.value)}
                    placeholder='e.g. "startup founders", "fitness enthusiasts", "developers"'
                    className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white placeholder-slate-600 text-sm transition-all focus:border-violet-500/50"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Generate button */}
          <motion.button
            type="submit"
            disabled={!canSubmit}
            whileHover={canSubmit ? { scale: 1.015 } : {}}
            whileTap={canSubmit ? { scale: 0.985 } : {}}
            className={cn(
              'relative w-full py-4 rounded-xl font-semibold text-white overflow-hidden transition-opacity',
              'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-600',
              !canSubmit && 'opacity-40 cursor-not-allowed',
            )}
          >
            {/* Moving shimmer */}
            {canSubmit && !isGenerating && (
              <span className="absolute inset-0 overflow-hidden pointer-events-none">
                <span className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer" />
              </span>
            )}

            {isGenerating ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Claude is crafting your post…
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate {platform.name} Post
              </span>
            )}
          </motion.button>
        </form>
      </div>
    </motion.section>
  )
}

function ToggleChip({
  enabled,
  onToggle,
  icon,
  label,
  color,
}: {
  enabled: boolean
  onToggle: () => void
  icon: React.ReactNode
  label: string
  color: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center gap-2.5 px-4 py-2 rounded-xl border text-sm font-medium transition-all"
      style={
        enabled
          ? { borderColor: color + '50', backgroundColor: color + '14', color: '#fff' }
          : { borderColor: 'rgba(255,255,255,0.07)', color: '#94a3b8' }
      }
    >
      {/* Mini toggle track */}
      <span
        className="relative flex-shrink-0"
        style={{ width: 28, height: 16 }}
      >
        <span
          className="absolute inset-0 rounded-full transition-colors duration-200"
          style={{ background: enabled ? color : 'rgba(255,255,255,0.12)' }}
        />
        <span
          className="absolute top-0.5 rounded-full bg-white shadow transition-all duration-200"
          style={{
            width: 12,
            height: 12,
            left: enabled ? 14 : 2,
          }}
        />
      </span>
      {icon}
      {label}
    </button>
  )
}
