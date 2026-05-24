import { useState } from 'react'
import { C } from '../data/colors'
import { VENUES, HOODS } from '../data'
import { Nav, Scroll, Btn, Label, T1, T2 } from '../components'
import type { Screen, PlannerState } from '../types'

interface PickVenuesProps {
  go: (s: Screen) => void
  setPlannerState: (s: PlannerState) => void
}

export function PickVenues({ go, setPlannerState }: PickVenuesProps) {
  const [selV, setSelV] = useState<number[]>([])
  const [hood, setHood] = useState(0)

  const toggleVenue = (id: number) => {
    if (selV.includes(id)) {
      setSelV(selV.filter(v => v !== id))
    } else if (selV.length < 3) {
      setSelV([...selV, id])
    }
  }

  return (
    <>
      <Nav title="Pick spots" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.sage, marginBottom: 6 }}>Step 3 of 4 · ☕ Coffee catch-up</div>
          <T1>Which spots<br />should we offer?</T1>
          <T2>Add 2–3 options — your group votes</T2>
        </div>

        <div style={{ padding: '0 20px' }}>
          <Label>Neighborhood</Label>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {HOODS.map((n, i) => (
              <div key={i} onClick={() => setHood(i)} style={{ padding: '5px 11px', borderRadius: 20, border: `2px solid ${hood === i ? C.ink : C.border}`, background: hood === i ? C.ink : 'white', fontSize: 11, fontWeight: 600, color: hood === i ? 'white' : C.charcoal, cursor: 'pointer' }}>{n}</div>
            ))}
          </div>

          <Label right={<span style={{ color: selV.length < 2 ? '#8B6B1A' : C.sage, fontWeight: 700 }}>{selV.length < 2 ? `${selV.length}/3 — add at least 2` : `${selV.length}/3 ✓`}</span>}>
            Sending to group
          </Label>
          <div style={{ background: C.cream, borderRadius: 11, padding: '9px 11px', marginBottom: 14, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', minHeight: 40 }}>
            {selV.length === 0
              ? <span style={{ fontSize: 11, color: C.muted, fontStyle: 'italic' }}>None yet — add spots below</span>
              : selV.map(id => (
                <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'white', border: `1px solid ${C.border}`, borderRadius: 20, padding: '3px 8px', fontSize: 11, fontWeight: 500, color: C.ink }}>
                  <span>{VENUES[id].emoji}</span><span>{VENUES[id].name}</span>
                  <span onClick={() => setSelV(selV.filter(v => v !== id))} style={{ color: C.muted, cursor: 'pointer', fontSize: 13 }}>×</span>
                </div>
              ))
            }
          </div>

          <Label>Nearby spots</Label>
          {VENUES.map(v => (
            <div key={v.id} style={{ background: 'white', borderRadius: 14, border: `2px solid ${selV.includes(v.id) ? C.terra : C.border}`, marginBottom: 9, overflow: 'hidden' }}>
              <div style={{ padding: '11px 13px 9px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{v.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 1 }}>{v.name}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{v.meta}</div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: C.gold }}>★ {v.rating}</span>
                    <span style={{ fontSize: 9, fontWeight: 700, color: '#2A7A4A', background: '#DCF0E4', padding: '2px 6px', borderRadius: 6 }}>Open</span>
                  </div>
                </div>
              </div>
              {v.offer && (
                <div style={{ margin: '0 13px 10px', background: 'linear-gradient(135deg,#FFF5F0,#FFF0E8)', border: `1px solid ${C.terraLight}`, borderRadius: 10, padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{v.offerIcon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.terra, marginBottom: 1 }}>{v.offerTitle}</div>
                    <div style={{ fontSize: 10, color: '#8B4A35' }}>{v.offer}</div>
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 700, color: 'white', background: C.terra, padding: '2px 6px', borderRadius: 6 }}>DEAL</span>
                </div>
              )}
              <div style={{ borderTop: `1px solid ${C.border}`, display: 'flex', justifyContent: 'flex-end', padding: '8px 13px' }}>
                <button
                  onClick={() => toggleVenue(v.id)}
                  style={{ fontSize: 11, fontWeight: 700, padding: '5px 12px', borderRadius: 20, border: 'none', cursor: 'pointer', background: selV.includes(v.id) ? C.cream : C.terra, color: selV.includes(v.id) ? C.charcoal : 'white' }}
                >
                  {selV.includes(v.id) ? '✓ Added' : '＋ Add to list'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '4px 20px 28px' }}>
          <Btn color={C.terra} disabled={selV.length < 2} onClick={() => { setPlannerState('venue_voted'); go('venuesSent') }}>
            📨 Send venues for group vote
          </Btn>
        </div>
      </Scroll>
    </>
  )
}
