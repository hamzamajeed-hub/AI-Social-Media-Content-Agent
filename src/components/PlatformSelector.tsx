'use client'

import { motion } from 'framer-motion'
import { Check, Users, Twitter, Linkedin, Instagram, Facebook, Youtube, Music2 } from 'lucide-react'
import { Platform, PlatformId } from '@/lib/types'
import { platforms } from '@/lib/platforms'
import { cn } from '@/lib/utils'

const ICONS: Record<PlatformId, React.ReactNode> = {
  twitter: <Twitter className="w-5 h-5" />,
  linkedin: <Linkedin className="w-5 h-5" />,
  instagram: <Instagram className="w-5 h-5" />,
  facebook: <Facebook className="w-5 h-5" />,
  tiktok: <Music2 className="w-5 h-5" />,
  youtube: <Youtube className="w-5 h-5" />,
}

interface Props {
  selected: Platform | null
  onSelect: (p: Platform) => void
}

export default function PlatformSelector({ selected, onSelect }: Props) {
  return (
    <section id="platforms" className="mb-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="text-center mb-10"
      >
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
          Step 1
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Choose Your Platform</h2>
        <p className="text-slate-400">Each post is uniquely crafted for its platform's tone and format</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {platforms.map((platform, i) => {
          const isSelected = selected?.id === platform.id
          return (
            <motion.button
              key={platform.id}
              onClick={() => onSelect(platform)}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i + 0.4, duration: 0.45, ease: 'easeOut' }}
              whileHover={{ scale: 1.035, y: -4 }}
              whileTap={{ scale: 0.965 }}
              className={cn(
                'relative group p-5 rounded-2xl border text-left transition-all duration-300 overflow-hidden',
                isSelected
                  ? 'bg-white/[0.05]'
                  : 'bg-white/[0.02] border-white/[0.07] hover:border-white/[0.15] hover:bg-white/[0.04]',
              )}
              style={
                isSelected
                  ? {
                      borderColor: platform.color + '55',
                      boxShadow: `0 0 0 1px ${platform.color}30, 0 8px 40px ${platform.color}20`,
                    }
                  : {}
              }
            >
              {/* Hover radial glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at 20% 20%, ${platform.color}12, transparent 65%)`,
                }}
              />

              {/* Selected tick */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: platform.color }}
                >
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </motion.div>
              )}

              {/* Icon badge */}
              <div
                className={cn(
                  'w-11 h-11 rounded-xl flex items-center justify-center mb-4 text-white',
                  `bg-gradient-to-br ${platform.gradient}`,
                )}
              >
                {ICONS[platform.id]}
              </div>

              <p className="font-semibold text-white text-sm mb-1">{platform.name}</p>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">{platform.description}</p>

              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="w-3 h-3" />
                {platform.users} users
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
