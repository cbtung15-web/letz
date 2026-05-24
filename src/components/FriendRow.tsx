import { C } from '../data/colors'
import type { Friend } from '../types'

interface FriendRowProps {
  friend: Friend
  selected: boolean
  onToggle?: () => void
  statusLabel?: string
  statusColor?: string
}

export function FriendRow({ friend, selected, onToggle, statusLabel, statusColor }: FriendRowProps) {
  return (
    <div
      onClick={onToggle}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 13px', borderRadius: 13,
        cursor: onToggle ? 'pointer' : 'default',
        border: `2px solid ${selected ? C.sage : C.border}`,
        background: selected ? '#F2F8F4' : 'white',
        marginBottom: 7,
      }}
    >
      <div style={{
        width: 34, height: 34, borderRadius: '50%', background: friend.color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, fontWeight: 700, color: 'white',
      }}>{friend.init}</div>
      <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: C.ink }}>{friend.name}</span>
      {statusLabel ? (
        <span style={{ fontSize: 11, fontWeight: 600, color: statusColor ?? C.muted }}>{statusLabel}</span>
      ) : (
        <div style={{
          width: 20, height: 20, borderRadius: '50%',
          border: `2px solid ${selected ? C.sage : C.border}`,
          background: selected ? C.sage : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, color: 'white',
        }}>{selected ? '✓' : ''}</div>
      )}
    </div>
  )
}
