import { Platform } from './types'

export const platforms: Platform[] = [
  {
    id: 'twitter',
    name: 'X / Twitter',
    handle: '@yourhandle',
    maxChars: 280,
    gradient: 'from-sky-400 to-blue-600',
    color: '#1d9bf0',
    description: 'Short, punchy & viral',
    users: '600M+',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Your Name',
    maxChars: 3000,
    gradient: 'from-blue-500 to-blue-700',
    color: '#0a66c2',
    description: 'Professional & thought leadership',
    users: '1B+',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@yourhandle',
    maxChars: 2200,
    gradient: 'from-purple-500 via-pink-500 to-orange-400',
    color: '#e1306c',
    description: 'Visual storytelling & lifestyle',
    users: '2B+',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Your Page',
    maxChars: 63206,
    gradient: 'from-blue-600 to-blue-800',
    color: '#1877f2',
    description: 'Community & long-form updates',
    users: '3B+',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@yourhandle',
    maxChars: 2200,
    gradient: 'from-pink-500 to-red-500',
    color: '#ff0050',
    description: 'Trending hooks & entertainment',
    users: '1.5B+',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'Your Channel',
    maxChars: 5000,
    gradient: 'from-red-500 to-red-700',
    color: '#ff0000',
    description: 'Video descriptions & community',
    users: '2.7B+',
  },
]

export const getPlatform = (id: string): Platform | undefined =>
  platforms.find(p => p.id === id)
