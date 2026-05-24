import { C } from '../data/colors'
import { FRIENDS, TIMESLOTS } from '../data'
import { Nav, Scroll, Tabs, Btn, Label, SlotRow, T1 } from '../components'
import type { Screen, PlannerState } from '../types'

interface PlanDetailProps {
  go: (s: Screen) => void
  setPlannerState: (s: PlannerState) => void
}

const RESPONSES = [
  { f: FRIENDS[0], slots: [{ yes: true }, { yes: false }, { yes: true }] },
  { f: FRIENDS[1], slots: [{ yes: true }, { yes: true }, { yes: false }] },
  { f: FRIENDS[2], slots: [{ yes: null }, { yes: null }, { yes: null }] },
]

export function PlanDetail({ go, setPlannerState }: PlanDetailProps) {
  const slotResults = TIMESLOTS.map((_, si) => ({
    yes: RESPONSES.filter(r => r.slots[si].yes === true).length,
    total: RESPONSES.filter(r => r.slots[si].yes !== null).length,
  }))

  return (
    <>
      <Nav title="Catching up w/ crew" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.terra, marginBottom: 6 }}>
            ☕ Coffee · You're the organizer
          </div>
          <T1>Response<br />breakdown</T1>
          <div style={{ display: 'flex', gap: 5, marginBottom: 16 }}>
            <span style={{ background: '#DCF0E4', borderRadius: 20, padding: '3px 9px', fontSize: 10, fontWeight: 600, color: '#2A7A4A' }}>2 responded</span>
            <span style={{ background: C.goldLight, borderRadius: 20, padding: '3px 9px', fontSize: 10, fontWeight: 600, color: '#8B6B1A' }}>1 pending</span>
          </div>
        </div>

        <div style={{ padding: '0 20px' }}>
          <Label>Who said what</Label>
          {RESPONSES.map(({ f, slots }) => (
            <div key={f.id} style={{ background: 'white', borderRadius: 14, border: `1px solid ${C.border}`, marginBottom: 9, overflow: 'hidden' }}>
              <div style={{ padding: '10px 13px 8px', display: 'flex', alignItems: 'center', gap: 9, borderBottom: `1px solid ${C.border}` }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'white' }}>{f.init}</div>
                <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, flex: 1 }}>{f.name}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: slots[0].yes === null ? C.muted : '#2A7A4A' }}>
                  {slots[0].yes === null ? '⏳ Pending' : '✓ Responded'}
                </span>
              </div>
              <div style={{ display: 'flex' }}>
                {TIMESLOTS.map((s, i) => (
                  <div key={i} style={{
                    flex: 1, padding: '8px 6px', textAlign: 'center',
                    borderRight: i < 2 ? `1px solid ${C.border}` : 'none',
                    background: slots[i].yes === true ? '#F2F8F4' : slots[i].yes === false ? C.redLight : 'white',
                  }}>
                    <div style={{ fontSize: 9, color: C.muted, marginBottom: 3, lineHeight: 1.2 }}>
                      {s.day.split(',')[1]?.trim() ?? s.day}<br />{s.time.split('(')[1]?.replace(')', '')}
                    </div>
                    <div style={{ fontSize: 14, color: slots[i].yes === false ? C.red : slots[i].yes === true ? C.sage : 'inherit' }}>
                      {slots[i].yes === null ? '—' : slots[i].yes ? '✓' : '✕'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <Label>Best times so far</Label>
          {TIMESLOTS.map((s, i) => (
            <SlotRow key={i} slot={s} result={slotResults[i]} />
          ))}
        </div>

        <div style={{ padding: '8px 20px 28px' }}>
          <div style={{ background: C.goldLight, borderRadius: 13, padding: '12px 14px', marginBottom: 8, display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 20 }}>💡</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#8B6B1A', marginBottom: 2 }}>Tip: you can confirm early</div>
              <div style={{ fontSize: 11, color: '#8B6B1A', lineHeight: 1.4 }}>2 of 3 responded. Sat morning works for both. Lock it in now.</div>
            </div>
          </div>
          <Btn color={C.terra} onClick={() => { setPlannerState('all_responded'); go('home') }}>
            → Simulate: all friends respond
          </Btn>
        </div>
      </Scroll>
      <Tabs go={go} active="home" />
    </>
  )
}
