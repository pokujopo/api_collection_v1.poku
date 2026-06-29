import React from 'react'

/**
 * Unique background for API Collection
 * Deep ink base + violet/amber orbital blobs + mesh grid — NOT a Supabase clone
 */
export function SceneBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Base */}
      <div className="absolute inset-0" style={{ background: '#08070D' }} />

      {/* Orbital blob — violet, top-right */}
      <div
        className="absolute rounded-full"
        style={{
          width: 700, height: 700,
          top: -200, right: -180,
          background: 'radial-gradient(circle at 40% 40%, rgba(139,92,246,0.12) 0%, rgba(139,92,246,0.04) 50%, transparent 75%)',
          animation: 'orbDrift 14s ease-in-out infinite',
        }}
      />

      {/* Orbital blob — amber, bottom-left */}
      <div
        className="absolute rounded-full"
        style={{
          width: 550, height: 550,
          bottom: -150, left: -120,
          background: 'radial-gradient(circle at 60% 60%, rgba(251,191,36,0.08) 0%, rgba(251,191,36,0.03) 50%, transparent 75%)',
          animation: 'orbDrift 18s ease-in-out infinite reverse',
        }}
      />

      {/* Small accent — rose, center */}
      <div
        className="absolute rounded-full"
        style={{
          width: 300, height: 300,
          top: '40%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(244,63,94,0.05) 0%, transparent 70%)',
          animation: 'float 9s ease-in-out infinite',
        }}
      />

      {/* Mesh grid — violet tinted, tight */}
      <div
        className="absolute inset-0 grid-overlay opacity-100"
      />

      {/* Diagonal accent lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.025]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bg-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="1" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[...Array(6)].map((_, i) => (
          <line
            key={i}
            x1={`${-20 + i * 25}%`} y1="0%"
            x2={`${30 + i * 25}%`}  y2="100%"
            stroke="url(#bg-line-grad)"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Top vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 120% 60% at 50% 0%, transparent 40%, rgba(8,7,13,0.9) 100%)',
        }}
      />
      {/* Bottom vignette */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: 'linear-gradient(to top, #08070D, transparent)' }}
      />
    </div>
  )
}
