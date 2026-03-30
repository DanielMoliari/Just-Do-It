'use client'

import { useEffect, useState } from 'react'

export function Toast({ message }: { message: string }) {
  const [phase, setPhase] = useState<'in' | 'out'>('in')

  useEffect(() => {
    const t = setTimeout(() => setPhase('out'), 2600)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      aria-live="polite"
      className={phase === 'in' ? 'toast-in' : 'toast-out'}
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--card)',
        border: '1px solid var(--border-s)',
        borderRadius: 12,
        padding: '12px 20px',
        fontSize: 14,
        color: 'var(--t1)',
        boxShadow: '0 8px 24px rgba(0,0,0,.4)',
        zIndex: 9000,
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
      }}
    >
      {message}
    </div>
  )
}
