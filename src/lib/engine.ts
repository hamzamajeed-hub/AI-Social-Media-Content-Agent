// Content Engine — design tokens, platform metadata, and seed data.
// Mirrors the "Content Engine" design (Lumen brand workspace).

export type ScreenId = 'brand' | 'strategy' | 'workspace'

export type PlatformName = 'LinkedIn' | 'Instagram' | 'X' | 'TikTok'

export type ToneName = 'Professional' | 'Casual' | 'Bold' | 'Educational'

export type PostStatus = 'Published' | 'Scheduled' | 'Draft'

export type VariantKey = 'original' | 'short' | 'long' | 'punchy'

// ---- color tokens ----
export const tk = {
  aiBlue: '#5e7ce2',
  aiTint: 'rgba(94,124,226,.10)',
  green: '#30a46c',
  greenTint: 'rgba(48,164,108,.12)',
  amber: '#d98c0c',
  amberTint: 'rgba(217,140,12,.13)',
  neutral: '#8a8a8e',
  neutralTint: '#efede9',
} as const

export interface PlatformMeta {
  short: string
  color: string
}

const PLATFORMS: Record<PlatformName, PlatformMeta> = {
  LinkedIn: { short: 'in', color: '#0a66c2' },
  Instagram: { short: 'IG', color: '#c13584' },
  X: { short: 'X', color: '#1d1d1f' },
  TikTok: { short: 'TT', color: '#10a39b' },
}

export function platform(name: string): PlatformMeta {
  return PLATFORMS[name as PlatformName] ?? { short: '?', color: '#8a8a8e' }
}

export function scoreColor(s: number): string {
  if (s >= 85) return tk.green
  if (s >= 70) return tk.aiBlue
  return tk.amber
}

// ---- brand intelligence ----
export const voiceSummary =
  'Lumen speaks like a well-rested expert: calm, precise, quietly confident. It treats sleep as performance infrastructure, leads with mechanism over marketing, and never resorts to fear or hype. Sentences are short. Claims are earned.'

export const tones: ToneName[] = ['Professional', 'Casual', 'Bold', 'Educational']

export const messagingPillars = [
  {
    title: 'Rest is performance',
    desc: 'Frame sleep as infrastructure for high-output people, never as indulgence.',
  },
  {
    title: 'Evidence over hype',
    desc: 'Lead with mechanism and data; avoid wellness buzzwords and fear.',
  },
  {
    title: 'Calm authority',
    desc: 'Confident and warm — a knowledgeable friend, not a clinic or a coach.',
  },
]

export const personas = [
  {
    name: 'The Optimizer',
    tag: 'primary',
    desc: 'Tracks everything, treats recovery as a metric. Wants the why behind each claim.',
  },
  {
    name: 'The Overstretched',
    tag: 'growth',
    desc: 'Knows sleep matters, has no system. Responds to simple, doable rituals.',
  },
]

export const contentThemes = [
  'Sleep science',
  'Evening rituals',
  'Recovery & focus',
  'Product transparency',
  'Founder notes',
  'Myth-busting',
]

export interface Pillar {
  name: string
  pct: number
  color: string
  pctStr: string
}

export const pillars: Pillar[] = [
  { name: 'Educational', pct: 40, color: tk.aiBlue },
  { name: 'Inspirational', pct: 25, color: '#8b7fd6' },
  { name: 'Storytelling', pct: 20, color: tk.green },
  { name: 'Promotional', pct: 15, color: tk.amber },
].map((p) => ({ ...p, pctStr: p.pct + '%' }))

export const memory = [
  {
    text: 'Tone nudged warmer after educational posts outperformed promotional 2.3:1',
    meta: 'Adjusted from engagement · 4 days ago',
    dot: tk.green,
  },
  {
    text: 'Avoids the word "hack" — flagged as off-brand by the team',
    meta: 'Saved preference',
    dot: tk.neutral,
  },
  {
    text: 'Long-form LinkedIn posts capped at ~120 words after drop-off analysis',
    meta: 'Adjusted from engagement · 1 week ago',
    dot: tk.green,
  },
  {
    text: 'Emoji use kept minimal across all platforms',
    meta: 'Saved preference',
    dot: tk.neutral,
  },
]

// ---- strategy & calendar ----
export const platformBreakdown = [
  { label: 'LinkedIn', count: 4, pct: 100 },
  { label: 'Instagram', count: 3, pct: 75 },
  { label: 'X', count: 3, pct: 75 },
  { label: 'TikTok', count: 2, pct: 50 },
].map((p) => ({ ...p, ...platform(p.label), pctStr: p.pct + '%' }))

export const trends = [
  {
    tag: 'EMERGING',
    tagColor: tk.aiBlue,
    tagBg: tk.aiTint,
    title: '"Sleep stacking" routines are gaining traction',
    meta: '+180% in wellness conversations this week',
  },
  {
    tag: 'VIRAL',
    tagColor: tk.green,
    tagBg: tk.greenTint,
    title: 'POV night-routine clips peaking on TikTok',
    meta: 'Best window: Fri–Sun evenings',
  },
  {
    tag: 'HASHTAG',
    tagColor: tk.amber,
    tagBg: tk.amberTint,
    title: '#restisproductive trending mid-size',
    meta: '82K posts · low saturation',
  },
]

interface CalendarSeedPost {
  p: PlatformName
  time: string
  title: string
  type: string
  pillar: string
}

interface CalendarSeedDay {
  dow: string
  date: number
  optimal: string
  posts: CalendarSeedPost[]
}

export const TODAY = 18

const calendarSeed: CalendarSeedDay[] = [
  {
    dow: 'MON',
    date: 16,
    optimal: '◷ 8:10am',
    posts: [
      { p: 'LinkedIn', time: '8:10a', title: 'Fragmented sleep is an environment problem', type: 'Educational', pillar: 'Educational' },
    ],
  },
  {
    dow: 'TUE',
    date: 17,
    optimal: '◷ 6:00pm',
    posts: [
      { p: 'TikTok', time: '6:00p', title: 'POV: your last hour, redesigned', type: 'Storytelling', pillar: 'Storytelling' },
      { p: 'X', time: '12:30p', title: "Blue light isn't the villain", type: 'Storytelling', pillar: 'Storytelling' },
    ],
  },
  {
    dow: 'WED',
    date: 18,
    optimal: '◷ 7:30pm',
    posts: [
      { p: 'Instagram', time: '7:30p', title: '5 wind-down rituals that stick', type: 'Inspirational', pillar: 'Inspirational' },
    ],
  },
  {
    dow: 'THU',
    date: 19,
    optimal: '◷ 8:00am',
    posts: [
      { p: 'LinkedIn', time: '8:00a', title: 'Why we redesigned the mask 4 times', type: 'Promotional', pillar: 'Promotional' },
    ],
  },
  {
    dow: 'FRI',
    date: 20,
    optimal: '◷ 6:00pm',
    posts: [
      { p: 'TikTok', time: '6:00p', title: 'The glow-up is the night before', type: 'Storytelling', pillar: 'Storytelling' },
      { p: 'Instagram', time: '11:00a', title: 'Behind the formula', type: 'Educational', pillar: 'Educational' },
    ],
  },
  { dow: 'SAT', date: 21, optimal: '◷ quiet day', posts: [] },
  {
    dow: 'SUN',
    date: 22,
    optimal: '◷ 5:00pm',
    posts: [
      { p: 'X', time: '5:00p', title: 'Sunday reset thread', type: 'Educational', pillar: 'Educational' },
    ],
  },
]

const pillarColorByName: Record<string, string> = {}
pillars.forEach((p) => {
  pillarColorByName[p.name] = p.color
})

export interface CalendarPost {
  time: string
  title: string
  type: string
  platShort: string
  platColor: string
  pillarColor: string
}

export interface CalendarDay {
  dow: string
  date: number
  optimal: string
  isToday: boolean
  posts: CalendarPost[]
}

export const calendarDays: CalendarDay[] = calendarSeed.map((d) => ({
  dow: d.dow,
  date: d.date,
  optimal: d.optimal,
  isToday: d.date === TODAY,
  posts: d.posts.map((p) => {
    const pl = platform(p.p)
    return {
      time: p.time,
      title: p.title,
      type: p.type,
      platShort: pl.short,
      platColor: pl.color,
      pillarColor: pillarColorByName[p.pillar] ?? tk.neutral,
    }
  }),
}))

// ---- content workspace posts ----
export interface Metric {
  value: string
  label: string
}

export interface Suggestion {
  k: string
  title: string
  desc: string
}

export interface Post {
  id: number
  platform: PlatformName
  status: PostStatus
  score: number
  pillar: string
  hook: string
  drafts: Partial<Record<VariantKey, string>>
  metricsReal?: Metric[]
  metricsPred?: Metric[]
  analysis: string
  hookTip: string
  suggestions: Suggestion[]
}

export const posts: Post[] = [
  {
    id: 1,
    platform: 'LinkedIn',
    status: 'Published',
    score: 92,
    pillar: 'Educational',
    hook: 'Fragmented sleep is quietly taxing your team',
    drafts: {
      original:
        "Fragmented sleep isn't a personal failing — it's an environment problem.\n\nWe pulled 6 months of anonymized data from Lumen users. The pattern was clear: it's not how long you sleep, it's how often the night breaks.\n\nThree shifts that moved the needle most:\n→ Cooler rooms (18–19°C)\n→ A fixed wind-down cue, not a fixed bedtime\n→ Removing the 2am phone check\n\nRest is infrastructure. Treat it like one.",
      short:
        "Fragmented sleep isn't a personal failing — it's an environment problem.\n\nIt's not how long you sleep, it's how often the night breaks.\n\nRest is infrastructure. Treat it like one.",
      long:
        "Fragmented sleep isn't a personal failing — it's an environment problem.\n\nWe pulled 6 months of anonymized data from Lumen users. The pattern was clear: it's not how long you sleep, it's how often the night breaks. A person waking 5+ times reported worse focus than someone sleeping 90 fewer minutes uninterrupted.\n\nThree shifts that moved the needle most:\n→ Cooler rooms (18–19°C)\n→ A fixed wind-down cue, not a fixed bedtime\n→ Removing the 2am phone check\n\nNone of this is about discipline. It's about designing the hours before bed so the night holds together.\n\nRest is infrastructure. Treat it like one.",
      punchy:
        "Your team isn't tired because they're lazy.\n\nThey're tired because the night keeps breaking.\n\n6 months of Lumen data, one finding: continuity beats duration. Every time.\n\n→ 18–19°C\n→ A wind-down cue, not a bedtime\n→ Kill the 2am scroll\n\nRest is infrastructure. Build it like one.",
    },
    metricsReal: [
      { value: '18.4K', label: 'Impressions' },
      { value: '1,240', label: 'Reactions' },
      { value: '96', label: 'Comments' },
      { value: '340', label: 'Reposts' },
    ],
    analysis:
      'Strong opener reframed a common belief, which drove early dwell time. The 3-point list was the most re-shared block. Posting at 8:10am Tue caught the commute window.',
    hookTip:
      'This hook reframes guilt into a systems problem — high resonance with operators. Keep the contrarian first line.',
    suggestions: [
      { k: 'A', title: 'Add one data point to the hook', desc: 'A specific number in line one lifts saves ~12%.' },
      { k: 'B', title: 'Pin a follow-up comment', desc: 'Drop the methodology link to extend the thread.' },
    ],
  },
  {
    id: 2,
    platform: 'Instagram',
    status: 'Scheduled',
    score: 78,
    pillar: 'Inspirational',
    hook: '5 wind-down rituals that actually stick',
    drafts: {
      original:
        "The 9pm version of you decides how the 7am version feels.\n\nFive rituals our community swears by:\n\n1. Dim everything 60 min before bed\n2. One page, any book\n3. Tomorrow's list — on paper\n4. Warm shower, cool room\n5. Phone charges in another room\n\nSave this for tonight. ↓",
    },
    metricsPred: [
      { value: '~9.2K', label: 'Est. reach' },
      { value: '~6.1%', label: 'Pred. eng.' },
      { value: 'High', label: 'Save signal' },
      { value: 'Thu 7:30p', label: 'Optimal' },
    ],
    analysis:
      "Carousel format predicted to over-index on saves. List hook fits the audience's 'reference content' behavior. Slightly long for a caption — trimming may lift completion.",
    hookTip:
      "Numbered list captions perform well on IG saves. Consider moving 'Save this' to the first line.",
    suggestions: [
      { k: 'A', title: 'Tighten to 4 rituals', desc: 'Carousels with 4–5 cards finish ~18% more often.' },
      { k: 'B', title: 'Swap #2 hashtag set', desc: 'Try a mid-size tag (50–200K) for better placement.' },
    ],
  },
  {
    id: 3,
    platform: 'X',
    status: 'Draft',
    score: 64,
    pillar: 'Storytelling',
    hook: "Hot take: blue light isn't the villain",
    drafts: {
      original:
        "Hot take: blue light isn't the villain.\n\nTiming is.\n\nA bright screen at 11pm tells your body it's noon. The wavelength matters less than the hour you're using it.\n\nDim + late beats blue-filtered + late, every time.",
    },
    metricsPred: [
      { value: '~4.8K', label: 'Est. reach' },
      { value: '~2.1%', label: 'Pred. eng.' },
      { value: 'Med', label: 'Reply signal' },
      { value: 'Low', label: 'Save signal' },
    ],
    analysis:
      'Contrarian hook is strong, but the payoff lands flat — no concrete takeaway for replies. Predicted engagement sits below your X median (3.0%).',
    hookTip:
      'Great hook. Add a surprising stat or a question as the last line to invite replies.',
    suggestions: [
      { k: 'A', title: 'End on a question', desc: 'Posts ending in a question get 2.4x more replies.' },
      { k: 'B', title: 'Break into a 2-tweet thread', desc: 'The payoff deserves its own line for reposts.' },
    ],
  },
  {
    id: 4,
    platform: 'TikTok',
    status: 'Scheduled',
    score: 85,
    pillar: 'Storytelling',
    hook: 'POV: your last hour before bed, redesigned',
    drafts: {
      original:
        "POV: it's 9pm and you're rebuilding your last hour.\n\n[Scene 1] Lights drop to amber\n[Scene 2] Phone goes face-down in the kitchen\n[Scene 3] One page, one breath\n[Scene 4] Room hits 18°\n\nThe glow-up isn't morning. It's the night before.",
    },
    metricsPred: [
      { value: '~22K', label: 'Est. views' },
      { value: '~8.4%', label: 'Pred. eng.' },
      { value: 'High', label: 'Share signal' },
      { value: 'Fri 6:00p', label: 'Optimal' },
    ],
    analysis:
      "POV format + scene structure matches what's trending in the wellness niche this week. Strong share signal predicted. Hook lands in the first 1.5s.",
    hookTip:
      'POV hooks are peaking right now. Keep the first scene under 2 seconds for retention.',
    suggestions: [
      { k: 'A', title: 'Add on-screen captions', desc: 'Captioned clips retain ~25% longer on TikTok.' },
      { k: 'B', title: 'Use a trending calm audio', desc: 'Pair with a rising lo-fi track for the algorithm.' },
    ],
  },
  {
    id: 5,
    platform: 'LinkedIn',
    status: 'Draft',
    score: 71,
    pillar: 'Promotional',
    hook: 'Why we redesigned the Lumen sleep mask 4 times',
    drafts: {
      original:
        "We threw out three working prototypes of the new mask.\n\nNot because they failed tests — because they failed the 3am test. If you can feel it when you roll over, it's not done.\n\nVersion 4 weighs 11g less and finally disappears.\n\nShipping next month.",
    },
    metricsPred: [
      { value: '~7.6K', label: 'Est. reach' },
      { value: '~3.4%', label: 'Pred. eng.' },
      { value: 'Med', label: 'Click signal' },
      { value: 'Tue 8:00a', label: 'Optimal' },
    ],
    analysis:
      'Promotional but framed as a build story, which softens the sell. Predicted slightly above median. The product mention is late — good for trust, modest for clicks.',
    hookTip:
      'Build-in-public framing works on LinkedIn. Consider a single product photo to lift dwell time.',
    suggestions: [
      { k: 'A', title: 'Add a process photo', desc: 'Image posts get ~2x dwell on this account.' },
      { k: 'B', title: 'Soften the CTA', desc: '"Shipping next month" reads better than a hard link.' },
    ],
  },
  {
    id: 6,
    platform: 'Instagram',
    status: 'Published',
    score: 88,
    pillar: 'Educational',
    hook: 'Behind the formula: what goes into rest',
    drafts: {
      original:
        "We get asked what's actually in our wind-down blend.\n\nNo proprietary mystery. Three things, measured:\n— Magnesium glycinate (gentle on the gut)\n— L-theanine (calm, not sedation)\n— A little tart cherry for natural melatonin\n\nThat's it. Rest shouldn't need a disclaimer.",
    },
    metricsReal: [
      { value: '14.1K', label: 'Reach' },
      { value: '2,030', label: 'Likes' },
      { value: '188', label: 'Comments' },
      { value: '910', label: 'Saves' },
    ],
    analysis:
      'Transparency angle drove an unusually high save rate (910). Ingredient breakdown format performed in the top 10% of your IG posts this quarter.',
    hookTip:
      "Transparency content saves well. Turn this into a recurring 'Behind the formula' series.",
    suggestions: [
      { k: 'A', title: 'Make it a series', desc: 'Recurring formats compound saves and follows.' },
      { k: 'B', title: 'Add a sourcing note', desc: 'Where ingredients come from lifts trust comments.' },
    ],
  },
]

export const variantLabels: Record<VariantKey, string> = {
  original: 'Original draft',
  short: 'Shortened',
  long: 'Expanded',
  punchy: 'Rewritten for engagement',
}

export const statusStyles: Record<PostStatus, { color: string; bg: string }> = {
  Published: { color: tk.green, bg: tk.greenTint },
  Scheduled: { color: tk.aiBlue, bg: tk.aiTint },
  Draft: { color: tk.neutral, bg: tk.neutralTint },
}

export const navPlatforms = (['LinkedIn', 'Instagram', 'X', 'TikTok'] as PlatformName[]).map(
  (n) => ({ label: n, ...platform(n) }),
)
