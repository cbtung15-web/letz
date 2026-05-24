import { C } from '../data/colors'

interface FromBadgeProps {
  init: string
  color: string
  name: string
}

export function FromBadge({ init, color, name }: FromBadgeProps) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 7,
      background: C.cream, borderRadius: 20,
      padding: '4px 11px 4px 6px', marginBottom: 11,
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: '50%', background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 9, fontWeight: 700, color: 'white',
      }}>{init}</div>
      <span style={{ fontSize: 12, color: C.charcoal }}>
        from <strong>{name}</strong>
      </span>
    </div>
  )
}
