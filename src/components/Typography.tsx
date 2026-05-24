import React from 'react'
import { C } from '../data/colors'

interface TypographyProps {
  children: React.ReactNode
}

export function T1({ children }: TypographyProps) {
  return (
    <div style={{
      fontFamily: 'Georgia, serif',
      fontSize: 22,
      fontWeight: 700,
      color: C.ink,
      lineHeight: 1.2,
      marginBottom: 4,
    }}>
      {children}
    </div>
  )
}

export function T2({ children }: TypographyProps) {
  return (
    <div style={{
      fontSize: 13,
      color: C.muted,
      marginBottom: 18,
    }}>
      {children}
    </div>
  )
}
