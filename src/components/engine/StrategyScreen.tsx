'use client'

import { tk, pillars, platformBreakdown, trends, calendarDays } from '@/lib/engine'

const colLabel: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 600,
  color: '#8a8a8e',
  marginBottom: 14,
}

interface StrategyScreenProps {
  visible: boolean
  regen: boolean
  onRegenerate: () => void
}

export default function StrategyScreen({ visible, regen, onRegenerate }: StrategyScreenProps) {
  return (
    <section
      data-screen-label="Strategy & Calendar"
      style={{
        position: 'absolute',
        inset: 0,
        display: visible ? 'flex' : 'none',
        flexDirection: 'column',
      }}
    >
      <header
        className="lm-strategy-header"
        style={{
          flex: 'none',
          padding: '26px 36px 22px',
          borderBottom: '1px solid rgba(0,0,0,.07)',
          display: 'flex',
          alignItems: 'flex-end',
          gap: 18,
          background: '#fbfaf8',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', color: tk.aiBlue, marginBottom: 8 }}>
            STRATEGY &amp; CALENDAR
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-.02em' }}>June plan · Week of the 16th</h1>
        </div>
        <button
          onClick={onRegenerate}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13,
            fontWeight: 600,
            padding: '9px 16px',
            borderRadius: 10,
            cursor: 'pointer',
            border: 'none',
            background: regen ? tk.aiTint : '#1d1d1f',
            color: regen ? tk.aiBlue : '#fff',
          }}
        >
          {regen && (
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: tk.aiBlue,
                animation: 'lm-shimmer 1s infinite',
              }}
            />
          )}
          {regen ? 'Regenerating plan…' : '↻ Regenerate plan'}
        </button>
      </header>

      <div className="lm-strategy-body" style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Strategy engine */}
        <div
          className="lm-strategy-aside"
          style={{
            width: 380,
            flex: 'none',
            height: '100%',
            overflowY: 'auto',
            borderRight: '1px solid rgba(0,0,0,.07)',
            padding: 28,
            background: '#faf9f7',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 26 }}>
            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,.07)', borderRadius: 14, padding: '16px 17px' }}>
              <div style={{ fontSize: 27, fontWeight: 600, letterSpacing: '-.02em' }}>12</div>
              <div style={{ fontSize: 12, color: '#8a8a8e', marginTop: 2 }}>posts / week</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,.07)', borderRadius: 14, padding: '16px 17px' }}>
              <div style={{ fontSize: 27, fontWeight: 600, letterSpacing: '-.02em' }}>4</div>
              <div style={{ fontSize: 12, color: '#8a8a8e', marginTop: 2 }}>platforms</div>
            </div>
          </div>

          <div style={colLabel}>PLATFORM BREAKDOWN</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15, marginBottom: 30 }}>
            {platformBreakdown.map((pb) => (
              <div key={pb.label}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 7 }}>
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
                      background: pb.color,
                    }}
                  >
                    {pb.short}
                  </span>
                  <span style={{ fontSize: 13.5, color: '#1d1d1f', flex: 1 }}>{pb.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#3a3a3c' }}>{pb.count}/wk</span>
                </div>
                <div style={{ height: 6, background: '#ececec', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: pb.pctStr, background: pb.color, borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ ...colLabel, marginBottom: 13 }}>PILLAR FOCUS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 30 }}>
            {pillars.map((pl) => (
              <div key={pl.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 9, height: 9, borderRadius: 3, background: pl.color, flex: 'none' }} />
                <span style={{ fontSize: 13.5, color: '#1d1d1f', flex: 1 }}>{pl.name}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#3a3a3c' }}>{pl.pctStr}</span>
              </div>
            ))}
          </div>

          <div style={{ ...colLabel, marginBottom: 13 }}>TREND OPPORTUNITIES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {trends.map((tr) => (
              <div key={tr.title} style={{ border: '1px solid rgba(0,0,0,.07)', borderRadius: 13, padding: '14px 15px', background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 600,
                      letterSpacing: '.04em',
                      color: tr.tagColor,
                      background: tr.tagBg,
                      padding: '3px 8px',
                      borderRadius: 6,
                    }}
                  >
                    {tr.tag}
                  </span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1d1d1f', lineHeight: 1.35 }}>{tr.title}</div>
                <div style={{ fontSize: 12, color: '#8a8a8e', marginTop: 4 }}>{tr.meta}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="lm-strategy-calendar" style={{ flex: 1, height: '100%', overflowY: 'auto', padding: '24px 28px 40px' }}>
          <div className="lm-calendar-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 12 }}>
            {calendarDays.map((day) => (
              <div
                key={day.dow}
                style={{
                  borderRadius: 14,
                  padding: '14px 11px 12px',
                  minHeight: 200,
                  background: day.isToday ? '#fff' : 'rgba(255,255,255,.45)',
                  border: day.isToday ? `1px solid ${tk.aiBlue}` : '1px solid rgba(0,0,0,.06)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    paddingBottom: 12,
                    marginBottom: 4,
                    borderBottom: '1px solid rgba(0,0,0,.06)',
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.04em', color: '#a1a1a6' }}>
                    {day.dow}
                  </span>
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      marginTop: 3,
                      color: day.isToday ? tk.aiBlue : '#1d1d1f',
                    }}
                  >
                    {day.date}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minHeight: 60 }}>
                  {day.posts.map((post, i) => (
                    <div
                      key={i}
                      style={{
                        border: '1px solid rgba(0,0,0,.07)',
                        borderLeft: `3px solid ${post.pillarColor}`,
                        borderRadius: 9,
                        padding: '9px 10px',
                        background: '#fff',
                        boxShadow: '0 1px 2px rgba(0,0,0,.03)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                        <span
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: 5,
                            flex: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 8.5,
                            fontWeight: 700,
                            color: '#fff',
                            background: post.platColor,
                          }}
                        >
                          {post.platShort}
                        </span>
                        <span style={{ fontSize: 10.5, color: '#8a8a8e', fontWeight: 500 }}>{post.time}</span>
                      </div>
                      <div style={{ fontSize: 12, lineHeight: 1.35, color: '#1d1d1f', fontWeight: 500 }}>
                        {post.title}
                      </div>
                      <div style={{ fontSize: 10.5, color: '#a1a1a6', marginTop: 5 }}>{post.type}</div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 10.5,
                    color: tk.aiBlue,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    opacity: 0.9,
                  }}
                >
                  {day.optimal}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
