'use client'

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(139,92,246,0.18) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      {/* Orb 1 – violet top-left */}
      <div
        className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full animate-blob"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Orb 2 – blue top-right */}
      <div
        className="absolute -top-20 -right-40 w-[600px] h-[600px] rounded-full animate-blob"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '3s',
        }}
      />

      {/* Orb 3 – cyan bottom-center */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full animate-blob"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animationDelay: '6s',
        }}
      />

      {/* Orb 4 – pink mid-left */}
      <div
        className="absolute top-1/2 -left-20 w-[400px] h-[400px] rounded-full animate-blob"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.10) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '9s',
        }}
      />

      {/* Vignette edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(5,5,8,0.85) 100%)',
        }}
      />
    </div>
  )
}
