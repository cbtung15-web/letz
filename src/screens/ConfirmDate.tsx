import { useState } from 'react'
import { C } from '../data/colors'
import { TIMESLOTS } from '../data'
import { Nav, Scroll, Btn, T1, T2 } from '../components'
import type { Screen, PlannerState } from '../types'

interface ConfirmDateProps {
  go: (s: Screen) => void
  setPlannerState: (s: PlannerState) => void
}

const RESULTS = [
  { slotIdx: 0, yes: 2, no: 0, pending: 1, pct: 100, who: ['Morgan', 'Riley'], winner: true },
  { slotIdx: 1, yes: 1, no: 1, pending: 1, pct: 50,  who: ['Morgan'],          winner: false },
  { slotIdx: 2, yes: 0, no: 1, pending: 1, pct: 0,   who: [],                  winner: false },
]

export function ConfirmDate({ go, setPlannerState }: ConfirmDateProps) {
  const [selected, setSelected] = useState(0)

  return (
    <>
      <Nav title="Confirm a date" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.sage, marginBottom: 6 }}>
            Step 2 of 4 · ☕ Coffee catch-up
          </div>
          <T1>Pick the date<br />to lock in</T1>
          <T2>Tap to select, then confirm</T2>
        </div>

        <div style={{ padding: '0 20px' }}>
          {RESULTS.map((r, i) => (
            <div
              key={i}
              onClick={() => setSelected(i)}
              style={{
                borderRadius: 16,
                border: `2px solid ${selected === i ? C.terra : r.winner ? '#B8D4C0' : C.border}`,
                background: selected === i ? '#FFF5F2' : r.winner ? '#F8FCF9' : 'white',
                marginBottom: 10, overflow: 'hidden', cursor: 'pointer',
              }}
            >
              {r.winner && (
                <div style={{ background: 'linear-gradient(90deg,#7B9E87,#5A8A70)', padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 12 }}>🏆</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'white' }}>BEST MATCH — 2 of 2 who responded</span>
                </div>
              )}
              <div style={{ padding: '13px 14px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 2 }}>{TIMESLOTS[r.slotIdx].day}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>{TIMESLOTS[r.slotIdx].time}</div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {r.who.map(n => <span key={n} style={{ fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 9, background: '#DCF0E4', color: '#2A7A4A' }}>{n} ✓</span>)}
                    {r.pending > 0 && <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 9, background: C.goldLight, color: '#8B6B1A' }}>Parker ?</span>}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 12 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: r.pct > 50 ? C.sage : C.muted }}>{r.yes}/{r.yes + r.no}</div>
                  <div style={{ fontSize: 9, color: C.muted }}>said yes</div>
                </div>
              </div>
              <div style={{ height: 4, background: C.border, margin: '0 14px 12px' }}>
                <div style={{ height: '100%', background: r.pct > 50 ? C.sage : C.red, borderRadius: 2, width: `${r.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '4px 20px 28px' }}>
          <Btn color={C.terra} onClick={() => { setPlannerState('date_confirmed'); go('dateLocked') }}>
            🎯 Lock in {TIMESLOTS[RESULTS[selected].slotIdx].day}
          </Btn>
        </div>
      </Scroll>
    </>
  )
}
