'use client'

import { useState, useRef, useEffect } from 'react'
import { ScreenId, ToneName, VariantKey } from '@/lib/engine'
import Sidebar from '@/components/engine/Sidebar'
import BrandScreen from '@/components/engine/BrandScreen'
import StrategyScreen from '@/components/engine/StrategyScreen'
import WorkspaceScreen from '@/components/engine/WorkspaceScreen'

export default function Home() {
  const [screen, setScreen] = useState<ScreenId>('brand')
  const [tone, setTone] = useState<ToneName>('Educational')
  const [selectedPost, setSelectedPost] = useState(1)
  const [variant, setVariant] = useState<VariantKey>('original')
  const [regen, setRegen] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  // Simulate the engine "regenerating" — a brief shimmer, as in the design.
  const pulse = () => {
    if (regen) return
    setRegen(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setRegen(false), 1300)
  }

  const handleSelectPost = (id: number) => {
    setSelectedPost(id)
    setVariant('original')
  }

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', overflow: 'hidden', background: '#f6f5f3' }}>
      <Sidebar screen={screen} onNavigate={setScreen} />

      <main style={{ flex: 1, height: '100%', overflow: 'hidden', position: 'relative' }}>
        <BrandScreen
          visible={screen === 'brand'}
          tone={tone}
          onToneChange={setTone}
          onRegenerate={pulse}
        />
        <StrategyScreen visible={screen === 'strategy'} regen={regen} onRegenerate={pulse} />
        <WorkspaceScreen
          visible={screen === 'workspace'}
          selectedPost={selectedPost}
          variant={variant}
          onSelectPost={handleSelectPost}
          onSelectVariant={setVariant}
        />
      </main>
    </div>
  )
}
