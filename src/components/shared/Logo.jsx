import React from 'react'

/**
 * API Collection logo — unique hexagonal API stack mark
 * Violet + Amber combination, unlike anything else
 */
export function Logo({ size = 36, showText = true, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Hex mark */}
      <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="API Collection logo"
        >
          {/* Outer hex glow */}
          <defs>
            <filter id="logo-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#8B5CF6" />
              <stop offset="55%"  stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
            <linearGradient id="logo-inner" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#1A1628" />
              <stop offset="100%" stopColor="#13101E" />
            </linearGradient>
          </defs>

          {/* Outer hexagon */}
          <polygon
            points="20,2 36,11 36,29 20,38 4,29 4,11"
            fill="url(#logo-inner)"
            stroke="url(#logo-grad)"
            strokeWidth="1.5"
            filter="url(#logo-glow)"
          />

          {/* Inner stack lines — represent API layers */}
          {/* Line 1 — top */}
          <rect x="11" y="13" width="18" height="2.2" rx="1.1" fill="url(#logo-grad)" opacity="0.9" />
          {/* Line 2 — mid */}
          <rect x="11" y="18.9" width="14" height="2.2" rx="1.1" fill="url(#logo-grad)" opacity="0.65" />
          {/* Line 3 — bottom */}
          <rect x="11" y="24.8" width="10" height="2.2" rx="1.1" fill="#FBBF24" opacity="0.8" />

          {/* Dot accent — amber */}
          <circle cx="31" cy="25.9" r="2.2" fill="#FBBF24" opacity="0.95" />
        </svg>
      </div>

      {showText && (
        <div>
          <div className="flex items-baseline gap-1">
            <span
              className="font-display font-black tracking-tight leading-none"
              style={{
                fontSize: size * 0.45,
                background: 'linear-gradient(135deg, #C4B5FD 0%, #A78BFA 50%, #FBBF24 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              API
            </span>
            <span
              className="font-display font-light tracking-widest text-white/60"
              style={{ fontSize: size * 0.3 }}
            >
              Collection
            </span>
          </div>
          <div
            className="font-mono text-white/25 tracking-[0.25em] uppercase"
            style={{ fontSize: size * 0.18 }}
          >
            Media Engine
          </div>
        </div>
      )}
    </div>
  )
}

/** Tiny version for sidebar collapsed / favicon-like */
export function LogoMark({ size = 32 }) {
  return <Logo size={size} showText={false} />
}
