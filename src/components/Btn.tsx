import React from 'react'
import { C } from '../data/colors'

interface BtnProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  color?: string
  outline?: boolean
}

export function Btn({ children, onClick, disabled, color, outline }: BtnProps) {
  const bg = disabled ? C.border : outline ? 'transparent' : (color ?? C.ink)
  const fg = disabled ? C.muted : outline ? (color ?? C.ink) : 'white'
  const border = outline ? `2px solid ${color ?? C.ink}` : 'none'

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        padding: '14px',
        background: bg,
        color: fg,
        border,
        borderRadius: 13,
        fontSize: 14,
        fontWeight: 600,
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        marginBottom: 8,
        display: 'block',
        transition: 'all .15s',
      }}
    >
      {children}
    </button>
  )
}
