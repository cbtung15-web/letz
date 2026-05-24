import React from 'react'

interface ScrollProps {
  children: React.ReactNode
}

export function Scroll({ children }: ScrollProps) {
  return (
    <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
      {children}
    </div>
  )
}
