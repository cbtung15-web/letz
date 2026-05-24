import { C } from '../data/colors'
import type { Activity } from '../types'

interface ActTileProps {
  activity: Activity
  selected: boolean
  onToggle: () => void
}

export function ActTile({ activity, selected, onToggle }: ActTileProps) {
  return (
    <div
      onClick={onToggle}
      style={{
        aspectRatio: '1',
        borderRadius: 14,
        border: `2px solid ${selected ? C.terra : C.border}`,
        background: selected ? '#FFF5F2' : 'white',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 4, cursor: 'pointer',
        fontSize: 10, fontWeight: 500,
        color: selected ? C.terra : C.charcoal,
      }}
    >
      <span style={{ fontSize: 22 }}>{activity.emoji}</span>
      <span>{activity.label}</span>
    </div>
  )
}
