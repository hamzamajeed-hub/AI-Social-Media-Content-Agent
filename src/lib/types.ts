export type PlatformId = 'twitter' | 'linkedin' | 'instagram' | 'facebook' | 'tiktok' | 'youtube'

export type Tone = 'professional' | 'casual' | 'humorous' | 'inspirational' | 'educational'

export type ContentLength = 'short' | 'medium' | 'long'

export interface Platform {
  id: PlatformId
  name: string
  handle: string
  maxChars: number
  gradient: string
  color: string
  description: string
  users: string
}

export interface GenerateRequest {
  platform: PlatformId
  topic: string
  tone: Tone
  length: ContentLength
  includeHashtags: boolean
  includeEmojis: boolean
  targetAudience?: string
}

export interface GeneratedPost {
  content: string
  hashtags: string[]
  platform: PlatformId
  charCount: number
}
