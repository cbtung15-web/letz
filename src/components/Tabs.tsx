import { C } from '../data/colors'
import type { Screen } from '../types'

interface TabsProps {
  go: (s: Screen) => void
  active: Screen
}

const TAB_ITEMS: [string, string, Screen | null][] = [
  ['🏠', 'Home', 'home'],
  ['＋', 'Create', 'create'],
  ['👥', 'Friends', 'friends'],
]

export function Tabs({ go, active }: TabsProps) {
  return (
    <div style={{
      height: 64,
      background: C.warm,
      borderTop: `1px solid ${C.border}`,
      display: 'flex',
      alignItems: 'flex-start',
      paddingTop: 8,
      flexShrink: 0,
    }}>
      {TAB_ITEMS.map(([icon, label, screen]) => (
        <button
          key={label}
          onClick={screen ? () => go(screen) : undefined}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            border: 'none',
            background: 'none',
            cursor: screen ? 'pointer' : 'default',
            fontSize: 9,
            fontWeight: 600,
            color: active === screen ? C.ink : C.muted,
          }}
        >
          <span style={{ fontSize: 20 }}>{icon}</span>
          {label}
        </button>
      ))}
    </div>
  )
}
