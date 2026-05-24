import React from 'react'
import { C } from '../data/colors'
import type { VoteValue } from '../types'

interface VoteCardProps {
  vote: VoteValue
  children: React.ReactNode
}

export function VoteCard({ vote, children }: VoteCardProps) {
  const bg = vote === 'yes' ? '#F2F8F4' : vote === 'no' ? C.redLight : 'white'
  const border = vote === 'yes' ? C.sage : vote === 'no' ? C.red : C.border

  return (
    <div style={{
      borderRadius: 16,
      overflow: 'hidden',
      border: `2px solid ${border}`,
      background: bg,
      marginBottom: 10,
      transition: 'border-color .15s, background .15s',
    }}>
      {children}
    </div>
  )
}
