import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { GenerateRequest, GeneratedPost } from '@/lib/types'
import { getPlatform } from '@/lib/platforms'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const PLATFORM_GUIDES: Record<string, string> = {
  twitter: 'Twitter/X posts must be ≤280 characters. Use punchy, direct language. Hooks matter — the first sentence must grab attention. Abbreviate naturally.',
  linkedin: 'LinkedIn posts reward professional insight and vulnerability. Use line breaks for readability. Start with a bold claim or story hook. Ideal length: 150–300 words for engagement.',
  instagram: 'Instagram captions complement visual content. Open with an attention-grabbing first line (shown before "more"). Use whitespace (line breaks) for clarity. Emojis used naturally increase engagement.',
  facebook: 'Facebook posts can be longer and more conversational. Ask a question to drive comments. Stories and relatable content perform well. Avoid clickbait.',
  tiktok: 'TikTok captions are short hooks (≤150 chars ideally) that complement the video. Be playful, use trending language, call-to-action to comment or duet.',
  youtube: 'YouTube descriptions appear below the video. Lead with the key info (first 2 lines visible without expanding). Include timestamps, links, and keywords for SEO. Can be long-form.',
}

const LENGTH_GUIDE: Record<string, string> = {
  short: 'Keep it very brief and punchy (1–3 sentences).',
  medium: 'Write a well-rounded post (1–3 short paragraphs).',
  long: 'Write a detailed, engaging post with depth and structure.',
}

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: 'Missing API key. Add ANTHROPIC_API_KEY to your environment variables.' },
      { status: 500 },
    )
  }

  let body: GenerateRequest
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { platform: platformId, topic, tone, length, includeHashtags, includeEmojis, targetAudience } = body

  if (!platformId || !topic) {
    return NextResponse.json({ error: 'platform and topic are required' }, { status: 400 })
  }

  const platform = getPlatform(platformId)
  if (!platform) {
    return NextResponse.json({ error: 'Unknown platform' }, { status: 400 })
  }

  const systemPrompt = `You are an elite social media content strategist and copywriter with 10+ years of experience creating viral posts.
Your goal is to write a single, polished ${platform.name} post that feels authentic, platform-native, and highly engaging.

Platform rules: ${PLATFORM_GUIDES[platformId] ?? ''}
Character limit: ${platform.maxChars} characters.

Tone: ${tone}
Length guidance: ${LENGTH_GUIDE[length] ?? ''}
${targetAudience ? `Target audience: ${targetAudience}` : ''}
${includeHashtags ? 'Include relevant hashtags naturally at the end.' : 'Do NOT include hashtags.'}
${includeEmojis ? 'Use emojis naturally to enhance the post.' : 'Do NOT use emojis.'}

CRITICAL: Return ONLY the post content — no preambles like "Here is your post:", no quotation marks wrapping the whole post, no meta-commentary. Just the raw post text ready to copy-paste.`

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Write a ${platform.name} post about: ${topic}`,
        },
      ],
      system: systemPrompt,
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      return NextResponse.json({ error: 'Unexpected response type from Claude' }, { status: 500 })
    }

    const text = content.text.trim()

    // Extract hashtags from the generated content
    const hashtagMatches = text.match(/#[\w]+/g) ?? []
    const uniqueHashtags = [...new Set(hashtagMatches)]

    const result: GeneratedPost = {
      content: text,
      hashtags: uniqueHashtags,
      platform: platformId,
      charCount: text.length,
    }

    return NextResponse.json(result)
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unknown error'
    console.error('[generate] Claude API error:', msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
