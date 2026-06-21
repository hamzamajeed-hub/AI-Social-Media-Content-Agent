'use client'

import {
  tk,
  ToneName,
  tones,
  voiceSummary,
  messagingPillars,
  personas,
  contentThemes,
  pillars,
  memory,
} from '@/lib/engine'

const cardStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid rgba(0,0,0,.07)',
  borderRadius: 18,
  boxShadow: '0 1px 2px rgba(0,0,0,.03)',
}

const inputStyle: React.CSSProperties = {
  fontSize: 14.5,
  color: '#1d1d1f',
  padding: '11px 13px',
  border: '1px solid rgba(0,0,0,.1)',
  borderRadius: 11,
  background: '#fcfbfa',
}

const labelTextStyle: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 500,
  color: '#8a8a8e',
}

const sectionLabel: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 600,
  color: '#8a8a8e',
  marginBottom: 14,
}

interface BrandScreenProps {
  visible: boolean
  tone: ToneName
  onToneChange: (t: ToneName) => void
  onRegenerate: () => void
}

export default function BrandScreen({ visible, tone, onToneChange, onRegenerate }: BrandScreenProps) {
  return (
    <section
      data-screen-label="Brand Intelligence"
      style={{
        position: 'absolute',
        inset: 0,
        overflowY: 'auto',
        display: visible ? 'flex' : 'none',
        flexDirection: 'column',
      }}
    >
      <div className="lm-pad-page" style={{ maxWidth: 880, margin: '0 auto', width: '100%', padding: '64px 40px 96px' }}>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', color: tk.aiBlue, marginBottom: 14 }}>
          BRAND INTELLIGENCE
        </div>
        <h1 className="lm-h1-hero" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-.025em', lineHeight: 1.08, marginBottom: 12 }}>
          Define how Lumen shows up.
        </h1>
        <p style={{ fontSize: 16, color: '#6e6e73', lineHeight: 1.5, maxWidth: 560 }}>
          The engine studies your inputs and builds a living brand profile — voice, audience, and the themes worth
          talking about.
        </p>

        {/* The basics */}
        <div className="lm-card-pad" style={{ ...cardStyle, marginTop: 44, padding: '30px 30px 32px' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#1d1d1f', marginBottom: 22 }}>The basics</div>
          <div className="lm-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px 26px' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={labelTextStyle}>Brand name</span>
              <input defaultValue="Lumen" style={inputStyle} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={labelTextStyle}>Industry</span>
              <input defaultValue="Sleep & wellness tech" style={inputStyle} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 8, gridColumn: '1 / -1' }}>
              <span style={labelTextStyle}>Target audience</span>
              <input
                defaultValue="Urban professionals, 28–45, who treat rest as performance"
                style={inputStyle}
              />
            </label>
          </div>
          <div style={{ marginTop: 24 }}>
            <span style={{ ...labelTextStyle, display: 'block', marginBottom: 11 }}>Tone of voice</span>
            <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
              {tones.map((t) => {
                const active = tone === t
                return (
                  <button
                    key={t}
                    onClick={() => onToneChange(t)}
                    style={{
                      fontSize: 13.5,
                      padding: '9px 16px',
                      borderRadius: 10,
                      cursor: 'pointer',
                      border: active ? '1px solid #1d1d1f' : '1px solid rgba(0,0,0,.12)',
                      background: active ? '#1d1d1f' : '#fff',
                      color: active ? '#fff' : '#3a3a3c',
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Brand profile */}
        <div className="lm-card-pad" style={{ ...cardStyle, marginTop: 18, padding: 30 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 6 }}>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-.015em' }}>Brand profile</div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                fontWeight: 600,
                color: tk.aiBlue,
                background: tk.aiTint,
                padding: '4px 9px',
                borderRadius: 20,
              }}
            >
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: tk.aiBlue }} />
              Generated
            </span>
            <button
              onClick={onRegenerate}
              style={{
                marginLeft: 'auto',
                fontSize: 12.5,
                fontWeight: 500,
                color: '#6e6e73',
                background: 'none',
                border: '1px solid rgba(0,0,0,.1)',
                padding: '7px 13px',
                borderRadius: 9,
                cursor: 'pointer',
              }}
            >
              ↻ Regenerate
            </button>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#3a3a3c', marginTop: 14, maxWidth: 660 }}>
            {voiceSummary}
          </p>

          <div style={{ height: 1, background: 'rgba(0,0,0,.06)', margin: '26px 0' }} />

          <div className="lm-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
            <div>
              <div style={sectionLabel}>MESSAGING PILLARS</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {messagingPillars.map((m) => (
                  <div key={m.title} style={{ display: 'flex', gap: 11 }}>
                    <span
                      style={{
                        width: 5,
                        borderRadius: 4,
                        background: tk.aiBlue,
                        flex: 'none',
                        marginTop: 2,
                        marginBottom: 2,
                        opacity: 0.55,
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#1d1d1f' }}>{m.title}</div>
                      <div style={{ fontSize: 13, color: '#6e6e73', lineHeight: 1.45, marginTop: 2 }}>{m.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={sectionLabel}>AUDIENCE PERSONAS</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {personas.map((pr) => (
                  <div
                    key={pr.name}
                    style={{
                      border: '1px solid rgba(0,0,0,.07)',
                      borderRadius: 13,
                      padding: '13px 15px',
                      background: '#fcfbfa',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <span style={{ fontSize: 14, fontWeight: 600 }}>{pr.name}</span>
                      <span
                        style={{
                          fontSize: 11,
                          color: '#8a8a8e',
                          background: '#efede9',
                          padding: '2px 8px',
                          borderRadius: 20,
                        }}
                      >
                        {pr.tag}
                      </span>
                    </div>
                    <div style={{ fontSize: 12.5, color: '#6e6e73', lineHeight: 1.45, marginTop: 5 }}>{pr.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ height: 1, background: 'rgba(0,0,0,.06)', margin: '26px 0' }} />

          <div style={{ ...sectionLabel, marginBottom: 13 }}>CONTENT THEMES</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {contentThemes.map((th) => (
              <span
                key={th}
                style={{ fontSize: 13, color: '#3a3a3c', background: '#f1efec', padding: '7px 13px', borderRadius: 20 }}
              >
                {th}
              </span>
            ))}
          </div>
        </div>

        {/* Content pillars distribution */}
        <div className="lm-card-pad" style={{ ...cardStyle, marginTop: 18, padding: 30 }}>
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-.015em', marginBottom: 4 }}>Content pillars</div>
          <p style={{ fontSize: 13.5, color: '#6e6e73', marginBottom: 22 }}>Suggested balance for the next 30 days.</p>
          <div style={{ display: 'flex', height: 12, borderRadius: 7, overflow: 'hidden', marginBottom: 22 }}>
            {pillars.map((pl) => (
              <div key={pl.name} style={{ width: pl.pctStr, background: pl.color }} />
            ))}
          </div>
          <div className="lm-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '13px 30px' }}>
            {pillars.map((pl) => (
              <div key={pl.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 9, height: 9, borderRadius: 3, background: pl.color, flex: 'none' }} />
                <span style={{ fontSize: 14, color: '#1d1d1f', flex: 1 }}>{pl.name}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#3a3a3c' }}>{pl.pctStr}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Brand memory */}
        <div className="lm-card-pad" style={{ ...cardStyle, marginTop: 18, padding: 30 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 4 }}>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-.015em' }}>Brand memory</div>
            <span
              style={{ fontSize: 11, color: '#8a8a8e', background: '#efede9', padding: '3px 9px', borderRadius: 20 }}
            >
              Learns over time
            </span>
          </div>
          <p style={{ fontSize: 13.5, color: '#6e6e73', marginBottom: 20 }}>
            Preferences the engine has saved and adjustments it made from engagement feedback.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {memory.map((mem) => (
              <div key={mem.text} style={{ display: 'flex', gap: 13, padding: '14px 0', borderTop: '1px solid rgba(0,0,0,.06)' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: mem.dot, flex: 'none', marginTop: 6 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: '#1d1d1f' }}>{mem.text}</div>
                  <div style={{ fontSize: 12, color: '#a1a1a6', marginTop: 3 }}>{mem.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
