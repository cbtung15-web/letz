import { C } from '../data/colors'
import { FRIENDS } from '../data'
import { Nav, Scroll, Tabs } from '../components'
import type { Screen } from '../types'

interface Props { go: (s: Screen) => void }

export function Friends({ go }: Props) {
  return (
    <>
      <Nav title="Friends" />
      <Scroll>
        <div style={{ padding: '16px 20px 8px' }}>
          <div style={{ fontSize: 12, color: C.muted, fontWeight: 600, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
            My Contacts
          </div>
          {FRIENDS.map(friend => (
            <div
              key={friend.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px', borderRadius: 14,
                background: 'white', border: `1px solid ${C.border}`,
                marginBottom: 8,
              }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: '50%', background: friend.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 700, color: 'white', flexShrink: 0,
              }}>
                {friend.init}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.ink }}>{friend.name}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>On Letz</div>
              </div>
              <button
                onClick={() => go('create')}
                style={{
                  padding: '6px 13px', borderRadius: 20,
                  border: `1.5px solid ${C.sage}`, background: 'transparent',
                  color: C.sage, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                }}
              >
                Invite
              </button>
            </div>
          ))}
        </div>
        <div style={{ height: 16 }} />
      </Scroll>
      <Tabs go={go} active="friends" />
    </>
  )
}
