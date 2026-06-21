'use client'

import {
  tk,
  posts,
  platform,
  scoreColor,
  statusStyles,
  variantLabels,
  VariantKey,
} from '@/lib/engine'

const toolDefs: { key: VariantKey; label: string }[] = [
  { key: 'punchy', label: 'Rewrite for engagement' },
  { key: 'short', label: 'Shorten' },
  { key: 'long', label: 'Expand' },
  { key: 'original', label: 'Reset' },
]

interface WorkspaceScreenProps {
  visible: boolean
  selectedPost: number
  variant: VariantKey
  onSelectPost: (id: number) => void
  onSelectVariant: (v: VariantKey) => void
}

export default function WorkspaceScreen({
  visible,
  selectedPost,
  variant,
  onSelectPost,
  onSelectVariant,
}: WorkspaceScreenProps) {
  const selData = posts.find((p) => p.id === selectedPost) ?? posts[0]
  const pl = platform(selData.platform)
  const activeVariant: VariantKey = selData.drafts[variant] ? variant : 'original'
  const draftText = selData.drafts[activeVariant] ?? ''

  const isPub = selData.status === 'Published'
  const metrics = (isPub ? selData.metricsReal : selData.metricsPred) ?? []
  const selScoreColor = scoreColor(selData.score)

  return (
    <section
      data-screen-label="Content Workspace"
      className="lm-workspace"
      style={{
        position: 'absolute',
        inset: 0,
        display: visible ? 'flex' : 'none',
        flexDirection: 'row',
        overflow: 'hidden',
      }}
    >
      {/* Library */}
      <div
        className="lm-workspace-library"
        style={{
          width: 312,
          flex: 'none',
          height: '100%',
          overflowY: 'auto',
          borderRight: '1px solid rgba(0,0,0,.07)',
          background: '#faf9f7',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            background: '#faf9f7',
            padding: '24px 22px 14px',
            zIndex: 2,
            borderBottom: '1px solid rgba(0,0,0,.05)',
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-.015em' }}>Content library</div>
          <div style={{ fontSize: 12.5, color: '#8a8a8e', marginTop: 3 }}>{posts.length} pieces · this week</div>
        </div>
        <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 9 }}>
          {posts.map((p) => {
            const ppl = platform(p.platform)
            const active = p.id === selectedPost
            const st = statusStyles[p.status]
            const sColor = scoreColor(p.score)
            return (
              <button
                key={p.id}
                onClick={() => onSelectPost(p.id)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderRadius: 14,
                  padding: '14px 15px',
                  background: active ? '#fff' : 'rgba(255,255,255,.5)',
                  border: active ? '1.5px solid #1d1d1f' : '1px solid rgba(0,0,0,.08)',
                  boxShadow: active ? '0 2px 10px rgba(0,0,0,.06)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 9 }}>
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 5,
                      flex: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 9,
                      fontWeight: 700,
                      color: '#fff',
                      background: ppl.color,
                    }}
                  >
                    {ppl.short}
                  </span>
                  <span style={{ fontSize: 11.5, color: '#8a8a8e', fontWeight: 500, flex: 1, textAlign: 'left' }}>
                    {p.platform}
                  </span>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 600,
                      color: st.color,
                      background: st.bg,
                      padding: '2px 8px',
                      borderRadius: 20,
                    }}
                  >
                    {p.status}
                  </span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: '#1d1d1f', lineHeight: 1.38, textAlign: 'left' }}>
                  {p.hook}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 11 }}>
                  <span style={{ fontSize: 11, color: '#8a8a8e' }}>
                    {p.status === 'Published' ? 'Engagement' : 'Predicted'}
                  </span>
                  <div style={{ flex: 1, height: 5, background: '#ececec', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: p.score + '%', background: sColor, borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: sColor }}>{p.score}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Editor */}
      <div className="lm-workspace-editor" style={{ flex: 1, height: '100%', overflowY: 'auto', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div className="lm-workspace-editor-inner" style={{ maxWidth: 680, width: '100%', margin: '0 auto', padding: '40px 44px 80px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: 7,
                flex: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: '#fff',
                background: pl.color,
              }}
            >
              {pl.short}
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1d1d1f' }}>{selData.platform} post</span>
            <span style={{ fontSize: 12, color: '#8a8a8e' }}>· {selData.status}</span>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: '#8a8a8e' }}>{variantLabels[activeVariant]}</span>
          </div>

          <input
            defaultValue={selData.hook}
            key={`${selData.id}-${activeVariant}`}
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: '-.02em',
              color: '#1d1d1f',
              border: 'none',
              width: '100%',
              marginBottom: 18,
              background: 'none',
            }}
          />

          <div style={{ fontSize: 16, lineHeight: 1.72, color: '#2c2c2e', whiteSpace: 'pre-wrap', minHeight: 200 }}>
            {draftText}
          </div>

          <div style={{ marginTop: 26, paddingTop: 22, borderTop: '1px solid rgba(0,0,0,.07)' }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: '.05em',
                color: tk.aiBlue,
                marginBottom: 13,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: tk.aiBlue }} />
              AI TOOLS
            </div>
            <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
              {toolDefs.map((td) => {
                const has = !!selData.drafts[td.key]
                const active = activeVariant === td.key && td.key !== 'original'
                return (
                  <button
                    key={td.key}
                    onClick={() => {
                      if (has) onSelectVariant(td.key)
                    }}
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      padding: '9px 15px',
                      borderRadius: 10,
                      cursor: has ? 'pointer' : 'default',
                      border: active ? `1px solid ${tk.aiBlue}` : '1px solid rgba(0,0,0,.12)',
                      background: active ? tk.aiTint : '#fff',
                      color: active ? tk.aiBlue : has ? '#3a3a3c' : '#bdbdc2',
                    }}
                  >
                    {td.label}
                  </button>
                )
              })}
            </div>
            <div
              style={{
                marginTop: 18,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                background: tk.aiTint,
                borderRadius: 13,
                padding: '14px 16px',
              }}
            >
              <span style={{ fontSize: 14, lineHeight: 1, marginTop: 1 }}>✦</span>
              <div style={{ fontSize: 13, color: '#3a3a3c', lineHeight: 1.5 }}>{selData.hookTip}</div>
            </div>
          </div>

          <div style={{ marginTop: 30, display: 'flex', gap: 11 }}>
            <button
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#fff',
                background: '#1d1d1f',
                border: 'none',
                padding: '12px 22px',
                borderRadius: 11,
                cursor: 'pointer',
              }}
            >
              Schedule post
            </button>
            <button
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: '#1d1d1f',
                background: '#fff',
                border: '1px solid rgba(0,0,0,.13)',
                padding: '12px 20px',
                borderRadius: 11,
                cursor: 'pointer',
              }}
            >
              Save draft
            </button>
          </div>
        </div>
      </div>

      {/* Optimization */}
      <div
        className="lm-workspace-optimize"
        style={{
          width: 348,
          flex: 'none',
          height: '100%',
          overflowY: 'auto',
          borderLeft: '1px solid rgba(0,0,0,.07)',
          background: '#faf9f7',
          padding: '28px 24px 40px',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-.015em', marginBottom: 3 }}>
          {isPub ? 'Performance' : 'Predicted performance'}
        </div>
        <div style={{ fontSize: 12.5, color: '#8a8a8e', marginBottom: 22 }}>
          {isPub ? 'Live engagement · last 7 days' : 'AI forecast · before publishing'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11, marginBottom: 26 }}>
          {metrics.map((mt) => (
            <div key={mt.label} style={{ background: '#fff', border: '1px solid rgba(0,0,0,.07)', borderRadius: 13, padding: '14px 15px' }}>
              <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-.02em', color: '#1d1d1f' }}>{mt.value}</div>
              <div style={{ fontSize: 11.5, color: '#8a8a8e', marginTop: 3, display: 'flex', alignItems: 'center', gap: 5 }}>
                {mt.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,.07)', borderRadius: 14, padding: '17px 17px', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: selScoreColor }} />
            <span style={{ fontSize: 12.5, fontWeight: 600, color: '#1d1d1f' }}>
              {isPub ? 'Why it performed' : 'AI read'}
            </span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.55, color: '#3a3a3c' }}>{selData.analysis}</div>
        </div>

        <div style={{ fontSize: 12.5, fontWeight: 600, color: '#8a8a8e', margin: '18px 0 12px' }}>
          SUGGESTED IMPROVEMENTS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {selData.suggestions.map((sg) => (
            <div
              key={sg.k}
              style={{
                display: 'flex',
                gap: 11,
                background: '#fff',
                border: '1px solid rgba(0,0,0,.07)',
                borderRadius: 12,
                padding: '13px 14px',
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: tk.aiBlue,
                  background: tk.aiTint,
                  borderRadius: 6,
                  width: 22,
                  height: 22,
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {sg.k}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1d1d1f' }}>{sg.title}</div>
                <div style={{ fontSize: 12, color: '#6e6e73', lineHeight: 1.45, marginTop: 2 }}>{sg.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
