'use client'

import { ScreenId, navPlatforms } from '@/lib/engine'

interface NavItem {
  id: ScreenId
  label: string
  icon: React.ReactNode
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'brand',
    label: 'Brand Intelligence',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="8.2" />
        <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'strategy',
    label: 'Strategy & Calendar',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="4" y="5" width="16" height="15" rx="2.5" />
        <line x1="4" y1="9.5" x2="20" y2="9.5" />
        <line x1="9" y1="3.5" x2="9" y2="6.5" />
        <line x1="15" y1="3.5" x2="15" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'workspace',
    label: 'Content Workspace',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M5 19l2.5-.6 9-9a2 2 0 0 0-2.8-2.8l-9 9L4 15z" />
        <line x1="13.5" y1="7.5" x2="16.5" y2="10.5" />
      </svg>
    ),
  },
]

function navStyle(active: boolean): React.CSSProperties {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '9px 11px',
    borderRadius: 10,
    border: 'none',
    cursor: 'pointer',
    fontSize: 13.5,
    width: '100%',
    textAlign: 'left',
    background: active ? '#1d1d1f' : 'transparent',
    color: active ? '#fff' : '#3a3a3c',
    fontWeight: active ? 600 : 500,
  }
}

interface SidebarProps {
  screen: ScreenId
  onNavigate: (screen: ScreenId) => void
}

export default function Sidebar({ screen, onNavigate }: SidebarProps) {
  return (
    <aside
      style={{
        width: 248,
        flex: 'none',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#fbfaf8',
        borderRight: '1px solid rgba(0,0,0,.07)',
        padding: '22px 16px',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '6px 8px 22px' }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 9,
            background: '#1d1d1f',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#f6f5f3' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-.01em' }}>Lumen</span>
          <span style={{ fontSize: 11, color: '#8a8a8e', fontWeight: 500 }}>Content Engine</span>
        </div>
      </div>

      {/* Workspace nav */}
      <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '.07em', color: '#a1a1a6', padding: '8px 10px 7px' }}>
        WORKSPACE
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {NAV_ITEMS.map((item) => (
          <button key={item.id} onClick={() => onNavigate(item.id)} style={navStyle(screen === item.id)}>
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Connected platforms */}
      <div style={{ marginTop: 26, fontSize: 10.5, fontWeight: 600, letterSpacing: '.07em', color: '#a1a1a6', padding: '8px 10px 7px' }}>
        CONNECTED
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navPlatforms.map((p) => (
          <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px' }}>
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                flex: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 9.5,
                fontWeight: 700,
                color: '#fff',
                background: p.color,
              }}
            >
              {p.short}
            </span>
            <span style={{ fontSize: 13, color: '#444', flex: 1 }}>{p.label}</span>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34c759' }} />
          </div>
        ))}
      </div>

      {/* User */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: 10,
          borderTop: '1px solid rgba(0,0,0,.06)',
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'linear-gradient(135deg,#c6c2bb,#9a948b)',
            flex: 'none',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2, flex: 1 }}>
          <span style={{ fontSize: 12.5, fontWeight: 500 }}>Maya Okafor</span>
          <span style={{ fontSize: 11, color: '#8a8a8e' }}>Brand Lead</span>
        </div>
        <span style={{ color: '#b8b8bd', fontSize: 16 }}>⌄</span>
      </div>
    </aside>
  )
}
