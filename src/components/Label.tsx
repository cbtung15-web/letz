import React from 'react'
import { C } from '../data/colors'

interface LabelProps {
  children: React.ReactNode
  right?: React.ReactNode
}

export function Label({ children, right }: LabelProps) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
      color: C.muted, marginBottom: 8,
    }}>
      <span>{children}</span>
      {right}
    </div>
  )
}
