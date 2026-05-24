import { C } from '../data/colors'
import type { TimeSlot, SlotResult } from '../types'

interface SlotRowProps {
  slot: TimeSlot
  selected?: boolean
  onToggle?: () => void
  result?: SlotResult
}

export function SlotRow({ slot, selected, onToggle, result }: SlotRowProps) {
  return (
    <div
      onClick={onToggle}
      style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: 12,
        border: `2px solid ${selected ? C.terra : result ? '#DCF0E4' : C.border}`,
        borderRadius: 13,
        cursor: onToggle ? 'pointer' : 'default',
        background: selected ? '#FFF5F2' : result ? '#F2F8F4' : 'white',
        marginBottom: 9,
      }}
    >
      {onToggle && (
        <div style={{
          width: 20, height: 20, borderRadius: '50%',
          border: `2px solid ${selected ? C.terra : C.border}`,
          background: selected ? C.terra : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, color: 'white', flexShrink: 0,
        }}>{selected ? '✓' : ''}</div>
      )}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{slot.day}</div>
        <div style={{ fontSize: 11, color: C.muted }}>{slot.time}</div>
      </div>
      {result && (
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.sage }}>{result.yes}/{result.total} ✓</div>
          <div style={{ width: 60, height: 4, background: C.border, borderRadius: 2, marginTop: 3 }}>
            <div style={{
              height: '100%', background: C.sage, borderRadius: 2,
              width: `${result.total > 0 ? (result.yes / result.total) * 100 : 0}%`,
            }} />
          </div>
        </div>
      )}
    </div>
  )
}
