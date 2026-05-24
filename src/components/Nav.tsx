import React from 'react'
import { C } from '../data/colors'

interface NavProps {
  title: React.ReactNode
  onBack?: () => void
  right?: React.ReactNode
}

export function Nav({ title, onBack, right }: NavProps) {
  return (
    <div style={{
      padding: '12px 20px 10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: C.warm,
      flexShrink: 0,
      borderBottom: `1px solid ${C.border}`,
    }}>
      {onBack ? (
        <button
          onClick={onBack}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            border: 'none', background: C.cream,
            cursor: 'pointer', fontSize: 20, color: C.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >‹</button>
      ) : <div style={{ width: 36 }} />}

      <span style={{ fontFamily: 'Georgia, serif', fontSize: 16, fontWeight: 700, color: C.ink }}>
        {title}
      </span>

      {right ?? <div style={{ width: 36 }} />}
    </div>
  )
}
